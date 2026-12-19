import Foundation
import StoreKit

/// Покупка рубинов через App Store (StoreKit 2).
/// Каждая покупка — расходуемый товар (Consumable). Подписанную Apple транзакцию проверяет сервер
/// (POST /api/iap/verify) и начисляет рубины на код SD-…; только после этого транзакция закрывается.
@MainActor
final class Store: ObservableObject {
    struct Pack: Identifiable {
        let product: Product
        let credits: Int
        let popular: Bool
        var id: String { product.id }
    }

    @Published var packs: [Pack] = []
    @Published var loading = false
    @Published var buying: String?
    @Published var loadError: String?

    private weak var model: AppModel?
    private var updates: Task<Void, Never>?

    init(model: AppModel) {
        self.model = model
        // Покупки, которые завершились вне приложения или не успели дойти до сервера (сеть, закрыли приложение).
        updates = Task { [weak self] in
            for await result in Transaction.updates { await self?.handle(result) }
        }
        Task { [weak self] in
            for await result in Transaction.unfinished { await self?.handle(result) }
        }
    }

    deinit { updates?.cancel() }

    /// Ответ сервера с количеством рубинов; ждём не дольше 5 секунд, при сбое возвращаем пустой список.
    nonisolated private static func serverProducts() async -> [IAPProduct] {
        await withTaskGroup(of: [IAPProduct].self) { group in
            group.addTask { (try? await API.shared.products()) ?? [] }
            group.addTask { try? await Task.sleep(nanoseconds: 5_000_000_000); return [] }
            let first = await group.next() ?? []
            group.cancelAll()
            return first
        }
    }

    /// Пакеты и количество рубинов, известные приложению без сервера (те же, что в App Store Connect).
    private static let builtIn: [(id: String, credits: Int, popular: Bool)] = [("start", 480, false), ("pop", 960, true), ("pro", 1440, false)]

    /// Загружает товары из App Store. Список товаров не зависит от нашего сервера: ID собираются из bundle id,
    /// сервер лишь уточняет количество рубинов. Временные сбои StoreKit повторяются, а пользователь может нажать «Повторить».
    func load(force: Bool = false) async {
        if loading { return }
        if !force, !packs.isEmpty { return }
        loading = true; loadError = nil
        defer { loading = false }

        let local = Self.builtIn.map { (id: SDConfig.productPrefix + $0.id, credits: $0.credits, popular: $0.popular) }
        let ids = local.map(\.id)

        // Сервер не ждём дольше 5 секунд: он нужен только для уточнения числа рубинов.
        async let serverInfo = Self.serverProducts()

        var products: [Product] = []
        var lastError: Error?
        for attempt in 0..<4 {
            do {
                products = try await Product.products(for: ids)
                lastError = nil
                if !products.isEmpty { break }
            } catch {
                lastError = error
            }
            if attempt < 3 { try? await Task.sleep(nanoseconds: UInt64(1_500_000_000 * (attempt + 1))) }
        }

        let server = await serverInfo
        packs = products.map { p in
            let info = server.first { $0.productId == p.id }
            let base = local.first { $0.id == p.id }
            return Pack(product: p, credits: info?.credits ?? base?.credits ?? 0, popular: info?.popular ?? base?.popular ?? false)
        }.sorted { $0.product.price < $1.product.price }

        if packs.isEmpty {
            loadError = L("buy.none")
            #if DEBUG
            if let lastError { loadError = L("buy.none") + " (\(lastError.localizedDescription))" }
            #endif
        }
    }

    /// Возвращает текст для пользователя (успех, ожидание или ошибка) либо nil, если покупку отменили.
    func buy(_ pack: Pack) async -> String? {
        buying = pack.id
        defer { buying = nil }
        do {
            switch try await pack.product.purchase() {
            case .success(let result):
                return await handle(result)
            case .pending:
                return L("buy.pending")
            case .userCancelled:
                return nil
            @unknown default:
                return nil
            }
        } catch {
            return L("buy.fail", ["e": error.localizedDescription])
        }
    }

    @discardableResult
    private func handle(_ result: VerificationResult<Transaction>) async -> String? {
        guard case .verified(let tx) = result else { return L("buy.fail", ["e": "verification"]) }
        guard tx.productType == .consumable, tx.revocationDate == nil else { await tx.finish(); return nil }
        #if DEBUG
        // Локальный тест StoreKit в Xcode (Products.storekit): Apple не подписывает такие покупки, сервер их не примет
        if tx.environment == .xcode {
            await tx.finish()
            return L("buy.xcode")
        }
        #endif
        do {
            let r = try await API.shared.verifyPurchase(jws: result.jwsRepresentation)
            await tx.finish()
            if let model { model.credited(key: r.key, credits: r.credits, added: r.added) }
            else { UserDefaults.standard.set(r.key, forKey: "sd-key") }
            return L("buy.ok", ["n": String(r.added)])
        } catch {
            // Не закрываем транзакцию: StoreKit отдаст её снова (Transaction.unfinished), рубины не пропадут.
            return L("buy.fail", ["e": error.localizedDescription])
        }
    }
}
