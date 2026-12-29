import SwiftUI
import SafariServices

// MARK: - Настройки: поделиться, оценить, написать разработчикам, условия, EULA, конфиденциальность

enum Links {
    static let appStore = URL(string: "https://apps.apple.com/app/id6837738468")!
    static let writeReview = URL(string: "https://apps.apple.com/app/id6837738468?action=write-review")!
    static let eula = URL(string: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/")!
    static let supportEmail = "tmonchak@gmail.com"
}

struct SettingsView: View {
    @EnvironmentObject var model: AppModel
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL
    @State private var web: WebPage?

    private var version: String {
        let v = Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "1.0"
        let b = Bundle.main.infoDictionary?["CFBundleVersion"] as? String ?? "1"
        return "\(v) (\(b))"
    }

    var body: some View {
        NavigationStack {
            List {
                Section {
                    ShareLink(item: Links.appStore, subject: Text("SnapDance"), message: Text(L("set.shareMsg"))) {
                        row("square.and.arrow.up", L("set.share"))
                    }
                    Button { openURL(Links.writeReview) } label: { row("star.fill", L("set.rate")) }
                    Button { writeToUs() } label: { row("envelope.fill", L("set.write")) }
                }
                .listRowBackground(SDConfig.panel)

                Section {
                    Button { web = WebPage(url: SDConfig.termsURL) } label: { row("doc.text", L("set.terms")) }
                    Button { web = WebPage(url: Links.eula) } label: { row("checkmark.seal", L("set.eula")) }
                    Button { web = WebPage(url: SDConfig.privacyURL) } label: { row("hand.raised.fill", L("set.privacy")) }
                    Button { web = WebPage(url: SDConfig.reportURL) } label: { row("exclamationmark.bubble", L("report")) }
                    if model.aiConsent {
                        Button { model.aiConsent = false; model.toast = AIText.t.revoked; dismiss() } label: { row("hand.raised.slash", AIText.t.revoke) }
                    }
                }
                .listRowBackground(SDConfig.panel)

                Section {
                    Button { dismiss(); DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { model.walletReason = nil; model.showWallet = true } } label: {
                        row("diamond.fill", "\(L("wallet")): 💎 \(model.credits)")
                    }
                } footer: {
                    Text("SnapDance \(version)").frame(maxWidth: .infinity).padding(.top, 12)
                }
                .listRowBackground(SDConfig.panel)
            }
            .scrollContentBackground(.hidden)
            .background(SDConfig.bg)
            .navigationTitle(L("set.title"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button(L("close")) { dismiss() } } }
            .sheet(item: $web) { SafariView(url: $0.url).ignoresSafeArea() }
        }
        .preferredColorScheme(.dark)
    }

    private func row(_ icon: String, _ title: String) -> some View {
        Label {
            Text(title).foregroundStyle(.white).lineLimit(1).minimumScaleFactor(0.7)
        } icon: {
            Image(systemName: icon).foregroundStyle(SDConfig.lime)
        }
    }

    private func writeToUs() {
        let subject = "SnapDance \(version)"
        let body = "\n\n—\nID: \(model.key.isEmpty ? "-" : model.key)\niOS \(UIDevice.current.systemVersion), \(UIDevice.current.model)"
        var c = URLComponents()
        c.scheme = "mailto"
        c.path = Links.supportEmail
        c.queryItems = [URLQueryItem(name: "subject", value: subject), URLQueryItem(name: "body", value: body)]
        if let url = c.url { openURL(url) }
    }
}

struct WebPage: Identifiable {
    let url: URL
    var id: String { url.absoluteString }
}

/// Страница сайта внутри приложения (Safari View Controller).
struct SafariView: UIViewControllerRepresentable {
    let url: URL
    func makeUIViewController(context: Context) -> SFSafariViewController {
        let vc = SFSafariViewController(url: url)
        vc.preferredControlTintColor = UIColor(SDConfig.lime)
        vc.preferredBarTintColor = UIColor(SDConfig.bg)
        vc.dismissButtonStyle = .close
        return vc
    }
    func updateUIViewController(_ vc: SFSafariViewController, context: Context) {}
}

// MARK: - Согласие на передачу фото и видео сторонним ИИ-сервисам (App Review 5.1.1 / 5.1.2)

struct AIText {
    let title, intro, whatH, what, whoH, who, whyH, why, agree, deny, revoke, revoked: String

    static var t: AIText { all[appLang] ?? all[.en]! }

    private static let all: [Lang: AIText] = [
        .en: AIText(title: "Your photos and AI services", intro: "To make the video, SnapDance has to send your files to third-party AI services.", whatH: "What is sent", what: "The photos you choose (including the face of the person) and the dance video you choose (picture and sound).", whoH: "Who receives it", who: "Our server snapdance.us, then fal.ai (Features & Labels, Inc., USA), which runs the AI models Google Nano Banana Pro and Kling (Kuaishou) / Wan (Alibaba).", whyH: "Why and how long", why: "Only to create your video. No face recognition. Uploads are deleted from our server after 3 days, finished videos after 7 days.", agree: "I agree, send", deny: "Don't allow", revoke: "Withdraw AI data permission", revoked: "Permission withdrawn"),
        .ru: AIText(title: "Ваши фото и ИИ-сервисы", intro: "Чтобы сделать видео, SnapDance должен передать ваши файлы сторонним ИИ-сервисам.", whatH: "Что передаётся", what: "Выбранные фото (включая лицо человека) и выбранный ролик с танцем (изображение и звук).", whoH: "Кто получает", who: "Наш сервер snapdance.us, затем fal.ai (Features & Labels, Inc., США), где работают ИИ-модели Google Nano Banana Pro и Kling (Kuaishou) / Wan (Alibaba).", whyH: "Зачем и как долго", why: "Только для создания вашего видео. Распознавания лиц нет. Загрузки удаляются с нашего сервера через 3 дня, готовые видео — через 7 дней.", agree: "Согласен, отправить", deny: "Не разрешаю", revoke: "Отозвать разрешение для ИИ", revoked: "Разрешение отозвано"),
        .uk: AIText(title: "Ваші фото та ШІ-сервіси", intro: "Щоб зробити відео, SnapDance має передати ваші файли стороннім ШІ-сервісам.", whatH: "Що передається", what: "Вибрані фото (разом з обличчям людини) та вибраний ролик із танцем (зображення і звук).", whoH: "Хто отримує", who: "Наш сервер snapdance.us, потім fal.ai (Features & Labels, Inc., США), де працюють ШІ-моделі Google Nano Banana Pro та Kling (Kuaishou) / Wan (Alibaba).", whyH: "Навіщо і як довго", why: "Лише щоб створити ваше відео. Розпізнавання облич немає. Завантаження видаляються з нашого сервера через 3 дні, готові відео — через 7 днів.", agree: "Згоден, надіслати", deny: "Не дозволяю", revoke: "Відкликати дозвіл для ШІ", revoked: "Дозвіл відкликано"),
        .es: AIText(title: "Tus fotos y los servicios de IA", intro: "Para crear el vídeo, SnapDance tiene que enviar tus archivos a servicios de IA de terceros.", whatH: "Qué se envía", what: "Las fotos que elijas (incluida la cara de la persona) y el vídeo de baile que elijas (imagen y sonido).", whoH: "Quién lo recibe", who: "Nuestro servidor snapdance.us y después fal.ai (Features & Labels, Inc., EE. UU.), que ejecuta los modelos de IA Google Nano Banana Pro y Kling (Kuaishou) / Wan (Alibaba).", whyH: "Para qué y cuánto tiempo", why: "Solo para crear tu vídeo. Sin reconocimiento facial. Los archivos subidos se borran de nuestro servidor a los 3 días y los vídeos terminados a los 7 días.", agree: "Acepto, enviar", deny: "No permitir", revoke: "Retirar el permiso de IA", revoked: "Permiso retirado"),
        .de: AIText(title: "Deine Fotos und KI-Dienste", intro: "Um das Video zu erstellen, muss SnapDance deine Dateien an KI-Dienste von Drittanbietern senden.", whatH: "Was gesendet wird", what: "Die gewählten Fotos (einschließlich des Gesichts der Person) und das gewählte Tanzvideo (Bild und Ton).", whoH: "Wer es erhält", who: "Unser Server snapdance.us und danach fal.ai (Features & Labels, Inc., USA), wo die KI-Modelle Google Nano Banana Pro und Kling (Kuaishou) / Wan (Alibaba) laufen.", whyH: "Wozu und wie lange", why: "Nur um dein Video zu erstellen. Keine Gesichtserkennung. Uploads werden nach 3 Tagen von unserem Server gelöscht, fertige Videos nach 7 Tagen.", agree: "Zustimmen und senden", deny: "Nicht erlauben", revoke: "KI-Erlaubnis widerrufen", revoked: "Erlaubnis widerrufen"),
        .fr: AIText(title: "Vos photos et les services d'IA", intro: "Pour créer la vidéo, SnapDance doit envoyer vos fichiers à des services d'IA tiers.", whatH: "Ce qui est envoyé", what: "Les photos choisies (y compris le visage de la personne) et la vidéo de danse choisie (image et son).", whoH: "Qui les reçoit", who: "Notre serveur snapdance.us, puis fal.ai (Features & Labels, Inc., États-Unis), qui exécute les modèles d'IA Google Nano Banana Pro et Kling (Kuaishou) / Wan (Alibaba).", whyH: "Pourquoi et combien de temps", why: "Uniquement pour créer votre vidéo. Aucune reconnaissance faciale. Les fichiers envoyés sont supprimés de notre serveur après 3 jours, les vidéos terminées après 7 jours.", agree: "J'accepte, envoyer", deny: "Ne pas autoriser", revoke: "Retirer l'autorisation IA", revoked: "Autorisation retirée"),
        .sv: AIText(title: "Dina foton och AI-tjänster", intro: "För att skapa videon måste SnapDance skicka dina filer till AI-tjänster från tredje part.", whatH: "Vad som skickas", what: "Fotona du väljer (inklusive personens ansikte) och dansvideon du väljer (bild och ljud).", whoH: "Vem som får det", who: "Vår server snapdance.us och sedan fal.ai (Features & Labels, Inc., USA), som kör AI-modellerna Google Nano Banana Pro och Kling (Kuaishou) / Wan (Alibaba).", whyH: "Varför och hur länge", why: "Endast för att skapa din video. Ingen ansiktsigenkänning. Uppladdningar raderas från vår server efter 3 dagar, färdiga videor efter 7 dagar.", agree: "Jag godkänner, skicka", deny: "Tillåt inte", revoke: "Återkalla AI-tillståndet", revoked: "Tillståndet återkallat")
    ]
}

struct AIConsentView: View {
    @EnvironmentObject var model: AppModel
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        let t = AIText.t
        VStack(spacing: 0) {
            ScrollView {
                VStack(alignment: .leading, spacing: 14) {
                    Text(t.title).font(.title2.bold())
                    Text(t.intro)
                    block(t.whatH, t.what)
                    block(t.whoH, t.who)
                    block(t.whyH, t.why)
                    Link(L("set.privacy"), destination: SDConfig.privacyURL).font(.subheadline.weight(.semibold))
                }
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(20)
            }
            VStack(spacing: 10) {
                Button(t.agree) {
                    model.aiConsent = true
                    dismiss()
                    Task { await model.generate() }
                }
                .buttonStyle(PrimaryButton())
                Button(t.deny) { dismiss() }.buttonStyle(SecondaryButton())
            }
            .padding(16)
        }
        .background(SDConfig.bg)
        .preferredColorScheme(.dark)
    }

    private func block(_ title: String, _ text: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(title).font(.headline).foregroundStyle(SDConfig.lime)
            Text(text).font(.subheadline)
        }
    }
}
