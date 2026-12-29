import SwiftUI
import PhotosUI

// MARK: - Главный экран

@MainActor
struct ContentView: View {
    @EnvironmentObject var model: AppModel
    @EnvironmentObject var store: Store
    @State private var showMine = false
    @State private var showSettings = false

    var body: some View {
        NavigationStack {
            ZStack {
                SDConfig.bg.ignoresSafeArea()
                if let job = model.activeJob {
                    JobView(job: job)
                } else {
                    CreateView()
                }
            }
            .navigationTitle("SnapDance")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .navigationBarLeading) {
                    HStack(spacing: 14) {
                        Button { showSettings = true } label: { Image(systemName: "gearshape") }
                            .accessibilityLabel(L("set.title"))
                        Button { showMine = true } label: { Image(systemName: "square.stack") }
                            .accessibilityLabel(L("mine"))
                    }
                }
                ToolbarItem(placement: .navigationBarTrailing) {
                    Button { model.walletReason = nil; model.showWallet = true } label: {
                        Text("💎 \(model.credits)").font(.subheadline.weight(.bold)).monospacedDigit()
                            .padding(.horizontal, 10).padding(.vertical, 5)
                            .background(SDConfig.panel2, in: Capsule())
                    }
                    .accessibilityLabel(L("wallet"))
                }
            }
            .toolbarBackground(SDConfig.bg, for: .navigationBar)
            .sheet(isPresented: $showMine) { MyVideosView(close: { showMine = false }) }
            .sheet(isPresented: $showSettings) { SettingsView() }
            .sheet(isPresented: $model.showWallet) { WalletView() }
            .sheet(isPresented: $model.showAIConsent) { AIConsentView() }
            .overlay(alignment: .bottom) { ToastView() }
        }
        .tint(SDConfig.lime)
        .preferredColorScheme(.dark)
        .dynamicTypeSize(.xSmall ... .xxLarge)
        .task {
            #if DEBUG
            if ProcessInfo.processInfo.arguments.contains("-sdSettings") { showSettings = true }
            if ProcessInfo.processInfo.arguments.contains("-sdWallet") { model.showWallet = true }
            if ProcessInfo.processInfo.arguments.contains("-sdConsent") { model.showAIConsent = true }
            if ProcessInfo.processInfo.arguments.contains("-sdGlasses") { model.place = "beach"; model.glasses = "aviator" }
            if ProcessInfo.processInfo.arguments.contains("-sdPhoto") {
                // широкое фото 4000×3000 — проверка, что ячейка не раздвигает экран
                let img = UIGraphicsImageRenderer(size: CGSize(width: 4000, height: 3000)).image { c in
                    UIColor.systemTeal.setFill(); c.fill(CGRect(x: 0, y: 0, width: 4000, height: 3000))
                    UIColor.systemPink.setFill(); c.fill(CGRect(x: 1700, y: 600, width: 600, height: 2400))
                }
                if let d = img.jpegData(compressionQuality: 0.8) { model.setPhoto(d, slot: 0) }
            }
            #endif
            await model.start()
        }
    }
}

// MARK: - Создание

@MainActor
struct CreateView: View {
    @EnvironmentObject var model: AppModel
    @State private var photoItems: [PhotosPickerItem?] = [nil, nil, nil]
    @State private var movieItem: PhotosPickerItem?

    var body: some View {
        ScrollViewReader { proxy in
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                HeroView { withAnimation { proxy.scrollTo("step1", anchor: .top) } }
                    .padding(.top, 4)

                if let ex = model.config?.examples, !ex.isEmpty {
                    ExamplesSection(examples: ex).id("examples")
                }

                Card(step: "1", title: L("step1"), subtitle: L("step1s")) {
                    HStack(spacing: 10) {
                        ForEach(0..<3, id: \.self) { i in photoSlot(i) }
                    }
                }
                .id("step1")

                Card(step: "2", title: L("step2"), subtitle: L("step2s")) {
                    let thumb = model.ref?.thumb, refSecs = model.ref?.seconds
                    VStack(alignment: .leading, spacing: 10) {
                        PhotosPicker(selection: $movieItem, matching: .videos, photoLibrary: .shared()) {
                            HStack(spacing: 12) {
                                RoundedRectangle(cornerRadius: 10).fill(SDConfig.panel2)
                                    .frame(width: 64, height: 96)
                                    .overlay {
                                        if let t = thumb {
                                            Image(uiImage: t).resizable().scaledToFill()
                                        } else {
                                            Image(systemName: "film").font(.title2).foregroundStyle(SDConfig.muted)
                                        }
                                    }
                                    .clipShape(RoundedRectangle(cornerRadius: 10))
                                VStack(alignment: .leading, spacing: 4) {
                                    Text(refSecs == nil ? L("ref.pick") : L("ref.change")).font(.headline).lineLimit(2).minimumScaleFactor(0.8)
                                    if let secs = refSecs { Text(L("secs", ["s": String(Int(secs.rounded()))])).font(.subheadline).foregroundStyle(SDConfig.muted) }
                                }
                                Spacer()
                                Image(systemName: "chevron.right").foregroundStyle(SDConfig.muted)
                            }
                            .padding(10)
                            .background(SDConfig.panel2.opacity(0.5), in: RoundedRectangle(cornerRadius: 14))
                        }
                        .buttonStyle(.plain)
                        Link(destination: SDConfig.trendsURL) {
                            Label(L("ref.trends"), systemImage: "arrow.up.right.square").font(.subheadline.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.7)
                        }
                    }
                }

                Card(step: "3", title: L("step3"), subtitle: L("step3s")) {
                    VStack(alignment: .leading, spacing: 12) {
                        // выпадающий список мест
                        Menu {
                            Picker(L("place"), selection: $model.place) {
                                ForEach(PLACES, id: \.self) { p in
                                    Label(L("pl." + p), systemImage: PLACE_ICONS[p] ?? "mappin").tag(p)
                                }
                            }
                        } label: {
                            HStack(spacing: 10) {
                                Image(systemName: PLACE_ICONS[model.place] ?? "mappin").foregroundStyle(SDConfig.lime).frame(width: 22)
                                VStack(alignment: .leading, spacing: 1) {
                                    Text(L("place")).font(.caption).foregroundStyle(SDConfig.muted)
                                    Text(L("pl." + model.place)).font(.headline).foregroundStyle(.white)
                                }
                                .lineLimit(1).minimumScaleFactor(0.8)
                                Spacer(minLength: 4)
                                Image(systemName: "chevron.up.chevron.down").foregroundStyle(SDConfig.muted)
                            }
                            .padding(12)
                            .background(SDConfig.panel2.opacity(0.6), in: RoundedRectangle(cornerRadius: 12))
                        }

                        // очки — например, если человек стесняется
                        Toggle(isOn: Binding(get: { model.glasses != "none" }, set: { model.glasses = $0 ? (GLASSES.first ?? "black") : "none" })) {
                            VStack(alignment: .leading, spacing: 1) {
                                Label(L("gl.on"), systemImage: "eyeglasses").font(.headline)
                                Text(L("gl.hint")).font(.caption).foregroundStyle(SDConfig.muted)
                            }
                        }
                        .tint(SDConfig.lime)

                        if model.glasses != "none" {
                            ScrollView(.horizontal, showsIndicators: false) {
                                HStack(spacing: 8) {
                                    ForEach(GLASSES, id: \.self) { g in
                                        Button { model.glasses = g } label: {
                                            Text(L("gl." + g)).font(.subheadline.weight(.semibold)).lineLimit(1)
                                                .padding(.horizontal, 12).padding(.vertical, 8)
                                                .foregroundStyle(model.glasses == g ? .black : .white)
                                                .background(model.glasses == g ? SDConfig.lime : SDConfig.panel2, in: Capsule())
                                        }
                                        .buttonStyle(.plain)
                                    }
                                }
                            }
                        }
                    }
                }

                Toggle(isOn: $model.consent) {
                    Text(L("consent")).font(.footnote).foregroundStyle(SDConfig.muted).fixedSize(horizontal: false, vertical: true)
                }
                .toggleStyle(CheckToggle())

                if let e = model.error {
                    Text(e).font(.subheadline.weight(.semibold)).foregroundStyle(.red)
                        .frame(maxWidth: .infinity, alignment: .leading)
                }

                VStack(spacing: 8) {
                    Button { Task { await model.generate() } } label: {
                        HStack(spacing: 10) {
                            if model.busyText != nil { ProgressView().tint(.black) }
                            Text(model.busyText ?? L("go")).minimumScaleFactor(0.7)
                            if model.busyText == nil, let p = model.price {
                                Text(model.freeTrial ? L("free") : "💎 \(p)").font(.system(size: 14, weight: .bold))
                                    .padding(.horizontal, 9).padding(.vertical, 4)
                                    .background(Color.black.opacity(0.1), in: Capsule())
                            }
                        }
                        .lineLimit(1)
                    }
                    .buttonStyle(PrimaryButton())
                    .disabled(model.busyText != nil)
                    if model.freeTrial {
                        Text(L("trial.line", ["s": String(model.trialSeconds)]))
                            .font(.footnote.weight(.semibold)).foregroundStyle(SDConfig.lime)
                    } else if let p = model.price, p > 0 {
                        let secs = String(Int(min(SDConfig.maxRefSeconds, (model.ref?.seconds ?? 10).rounded(.up))))
                        Text(model.credits >= p ? L("bal.videos", ["v": videosText(model.credits / p), "s": secs]) : L("bal.none", ["s": secs, "p": String(p)]))
                            .font(.footnote.weight(.semibold)).foregroundStyle(model.credits >= p ? SDConfig.lime : SDConfig.muted)
                    }
                    Text(L("inc")).font(.caption).foregroundStyle(SDConfig.muted)
                }

                Color.clear.frame(height: 8).id("bottom")
            }
            .padding(16)
            .frame(maxWidth: .infinity, alignment: .leading)
        }
        .scrollDismissesKeyboard(.interactively)
        .onAppear {
            #if DEBUG
            if ProcessInfo.processInfo.arguments.contains("-sdBottom") {
                DispatchQueue.main.asyncAfter(deadline: .now() + 4) { proxy.scrollTo("bottom", anchor: .bottom) }
            }
            if ProcessInfo.processInfo.arguments.contains("-sdExamples") {
                DispatchQueue.main.asyncAfter(deadline: .now() + 5) { proxy.scrollTo("examples", anchor: .top) }
            }
            if ProcessInfo.processInfo.arguments.contains("-sdSteps") {
                DispatchQueue.main.asyncAfter(deadline: .now() + 4) { proxy.scrollTo("step1", anchor: .top) }
            }
            #endif
        }
        }
        .onChange(of: movieItem) { item in
            guard let item else { return }
            Task {
                model.busyText = L("busy.ref")
                if let movie = try? await item.loadTransferable(type: PickedMovie.self) {
                    await model.setReference(movie.url)
                } else {
                    model.busyText = nil
                    model.error = L("err.video")
                }
                movieItem = nil
            }
        }
    }

    @ViewBuilder private func photoSlot(_ i: Int) -> some View {
        let binding = Binding<PhotosPickerItem?>(get: { photoItems[i] }, set: { photoItems[i] = $0 })
        let image = model.photos[i]?.image
        PhotosPicker(selection: binding, matching: .images, photoLibrary: .shared()) {
            VStack(spacing: 6) {
                // размер ячейки задаёт только рамка 3:4; фото рисуется поверх и обрезается, не раздвигая экран
                RoundedRectangle(cornerRadius: 12).fill(SDConfig.panel2)
                    .aspectRatio(3 / 4, contentMode: .fit)
                    .frame(maxWidth: .infinity)
                    .overlay {
                        if let image {
                            Image(uiImage: image).resizable().scaledToFill()
                        } else {
                            Image(systemName: i == 0 ? "person.fill" : "plus").font(.title2).foregroundStyle(i == 0 ? SDConfig.lime : SDConfig.muted)
                        }
                    }
                    .clipShape(RoundedRectangle(cornerRadius: 12))
                .overlay(RoundedRectangle(cornerRadius: 12).stroke(i == 0 && image == nil ? SDConfig.lime.opacity(0.6) : SDConfig.line, lineWidth: 1))
                Text(L("slot.\(i + 1)")).font(.caption.weight(.semibold)).lineLimit(1).minimumScaleFactor(0.7)
                Text(i == 0 ? L("slot.1s") : L("opt")).font(.caption2).foregroundStyle(SDConfig.muted).lineLimit(1).minimumScaleFactor(0.7)
            }
        }
        .buttonStyle(.plain)
        .contextMenu {
            if model.photos[i] != nil { Button(role: .destructive) { model.photos[i] = nil } label: { Label(L("del"), systemImage: "trash") } }
        }
        .onChange(of: photoItems[i]) { item in
            guard let item else { return }
            Task {
                if let data = try? await item.loadTransferable(type: Data.self) { model.setPhoto(data, slot: i) }
                photoItems[i] = nil
            }
        }
    }
}

// MARK: - Ход создания и результат

@MainActor
struct JobView: View {
    @EnvironmentObject var model: AppModel
    let job: Job

    private var index: Int { model.jobs.firstIndex { $0.id == job.id } ?? 0 }

    /// Листает историю: -1 — более новое видео, +1 — более старое.
    private func step(_ d: Int) {
        let i = index + d
        guard model.jobs.indices.contains(i) else { return }
        withAnimation { model.activeJobID = model.jobs[i].id }
    }

    var body: some View {
        ScrollView {
            VStack(spacing: 16) {
                HStack {
                    if model.jobs.count > 1 {
                        Button { step(-1) } label: { Image(systemName: "chevron.left").frame(width: 40, height: 36) }
                            .disabled(index == 0)
                        Text("\(index + 1) / \(model.jobs.count)").font(.subheadline.weight(.semibold)).monospacedDigit()
                        Button { step(1) } label: { Image(systemName: "chevron.right").frame(width: 40, height: 36) }
                            .disabled(index >= model.jobs.count - 1)
                    }
                    Spacer()
                    Button { model.activeJobID = nil } label: {
                        Label(L("close"), systemImage: "xmark").font(.subheadline.weight(.bold))
                            .padding(.horizontal, 14).padding(.vertical, 8)
                            .background(SDConfig.panel2, in: Capsule())
                    }
                }
                if job.status == "done", let url = job.resultURL {
                    ResultView(job: job, url: url).id(job.id)
                } else if job.status == "failed" {
                    VStack(spacing: 12) {
                        Image(systemName: "exclamationmark.triangle.fill").font(.system(size: 44)).foregroundStyle(.orange)
                        Text(L("st.failed")).font(.title3.bold()).multilineTextAlignment(.center)
                    }
                    .padding(.top, 60)
                } else {
                    VStack(spacing: 18) {
                        ProgressView(value: job.progress).tint(SDConfig.lime).scaleEffect(x: 1, y: 2)
                        Text(L("work.title")).font(.title2.bold())
                        Text(L("work.sub")).font(.subheadline).foregroundStyle(SDConfig.muted).multilineTextAlignment(.center)
                    }
                    .padding(.top, 80).padding(.horizontal, 12)
                    .animation(.easeInOut, value: job.progress)
                }
                Button(L("again")) { model.resetCreate() }
                    .buttonStyle(SecondaryButton())
                    .padding(.top, 8)
            }
            .padding(16)
        }
        // свайп влево/вправо — следующее или предыдущее видео
        .simultaneousGesture(DragGesture(minimumDistance: 40).onEnded { g in
            let x = g.translation.width, y = g.translation.height
            if abs(x) > 60 && abs(x) > abs(y) * 1.5 { step(x < 0 ? 1 : -1) }
        })
    }
}

@MainActor
struct ResultView: View {
    @EnvironmentObject var model: AppModel
    let job: Job
    let url: URL
    @State private var working = false
    @State private var share: ShareItem?
    @State private var showReport = false

    var body: some View {
        VStack(spacing: 14) {
            Text(L("done")).font(.title2.bold())
            LoopingVideo(url: url)
                .aspectRatio(9 / 16, contentMode: .fit)
                .frame(maxHeight: 460)
                .clipShape(RoundedRectangle(cornerRadius: 18))
                .overlay(RoundedRectangle(cornerRadius: 18).stroke(SDConfig.line))

            Button { Task { await postToTikTok() } } label: {
                Label(L("tiktok"), systemImage: "music.note").lineLimit(1).minimumScaleFactor(0.7)
            }
            .buttonStyle(TikTokButton())
            .disabled(working)

            HStack(spacing: 10) {
                Button { Task { await save() } } label: { Label(L("save"), systemImage: "square.and.arrow.down").lineLimit(1).minimumScaleFactor(0.6) }
                    .buttonStyle(SecondaryButton())
                Button { Task { await shareFile() } } label: { Label(L("share"), systemImage: "square.and.arrow.up").lineLimit(1).minimumScaleFactor(0.6) }
                    .buttonStyle(SecondaryButton())
            }
            .disabled(working)
            if working { ProgressView().tint(SDConfig.lime) }
            Text(L("videos7")).font(.caption).foregroundStyle(SDConfig.muted)
            Button { showReport = true } label: {
                Label(L("report.btn"), systemImage: "exclamationmark.bubble").font(.footnote)
            }
            .foregroundStyle(SDConfig.muted)
        }
        // скачиваем заранее, чтобы «Сохранить» и «Поделиться» срабатывали сразу
        .task(id: job.id) { _ = try? await Media.download(url, id: job.id) }
        .sheet(item: $share) { ShareSheet(items: $0.items).ignoresSafeArea() }
        .confirmationDialog(L("report.why"), isPresented: $showReport, titleVisibility: .visible) {
            Button(L("report.sexual")) { Task { await sendReport("sexual") } }
            Button(L("report.minor")) { Task { await sendReport("minor") } }
            Button(L("report.consent")) { Task { await sendReport("consent") } }
            Button(L("report.other")) { Task { await sendReport("other") } }
            Button(L("cancel"), role: .cancel) {}
        }
    }

    private func sendReport(_ reason: String) async {
        do { try await API.shared.report(job: job.id, reason: reason); model.toast = L("report.sent") } catch { model.toast = error.localizedDescription }
    }

    private func file() async -> URL? {
        working = true
        defer { working = false }
        do { return try await Media.download(url, id: job.id) } catch { model.toast = error.localizedDescription; return nil }
    }

    private func save() async {
        guard let f = await file() else { return }
        do { try await Media.saveToPhotos(f); model.toast = L("saved") } catch { model.toast = error.localizedDescription }
    }

    private func shareFile() async {
        guard let f = await file() else { return }
        share = ShareItem(items: [f])
    }

    /// TikTok: копируем подпись и открываем меню «Поделиться» с готовым файлом — пользователь выбирает TikTok.
    private func postToTikTok() async {
        guard let f = await file() else { return }
        let caption = (try? await API.shared.caption(for: job)) ?? "#dance #trend #fyp #AI"
        UIPasteboard.general.string = caption
        model.toast = L("tt.hint")
        share = ShareItem(items: [f])
    }
}

// MARK: - Мои видео

@MainActor
struct MyVideosView: View {
    @EnvironmentObject var model: AppModel
    let close: () -> Void
    @State private var toDelete: Job?

    var body: some View {
        NavigationStack {
            List {
                if model.jobs.isEmpty {
                    Text(L("mine.empty")).foregroundStyle(SDConfig.muted).listRowBackground(SDConfig.panel)
                }
                ForEach(model.jobs) { job in
                    Button {
                        model.activeJobID = job.id
                        close()
                    } label: {
                        HStack(spacing: 12) {
                            AsyncImage(url: job.posterURL) { img in img.resizable().scaledToFill() } placeholder: { SDConfig.panel2 }
                                .frame(width: 48, height: 72).clipShape(RoundedRectangle(cornerRadius: 8))
                            VStack(alignment: .leading, spacing: 4) {
                                Text(Date(timeIntervalSince1970: job.created / 1000), style: .date).font(.subheadline.weight(.semibold))
                                Text(job.status == "done" ? L("st.done") : job.status == "failed" ? L("st.failed") : L("st.working"))
                                    .font(.caption).foregroundStyle(job.status == "failed" ? .orange : SDConfig.muted)
                            }
                            Spacer()
                            if job.isWorking { ProgressView() } else {
                                Button { toDelete = job } label: {
                                    Image(systemName: "trash").font(.system(size: 17, weight: .semibold)).foregroundStyle(.red)
                                        .frame(width: 40, height: 40).contentShape(Rectangle())
                                }
                                .buttonStyle(.borderless)
                                .accessibilityLabel(L("del"))
                            }
                        }
                    }
                    .listRowBackground(SDConfig.panel)
                    .swipeActions {
                        if !job.isWorking { Button(L("del"), role: .destructive) { toDelete = job } }
                    }
                    .contextMenu {
                        if !job.isWorking { Button(role: .destructive) { toDelete = job } label: { Label(L("del"), systemImage: "trash") } }
                    }
                }
            }
            .scrollContentBackground(.hidden)
            .background(SDConfig.bg)
            .navigationTitle(L("mine"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button(L("close"), action: close) } }
            .refreshable { await model.loadJobs() }
            .confirmationDialog(L("del.q"), isPresented: Binding(get: { toDelete != nil }, set: { if !$0 { toDelete = nil } }), titleVisibility: .visible) {
                Button(L("del"), role: .destructive) { if let j = toDelete { Task { await model.delete(j) } } }
                Button(L("cancel"), role: .cancel) {}
            }
        }
        .preferredColorScheme(.dark)
        .task { await model.loadJobs() }
    }
}

// MARK: - Рубины: покупка в App Store и код

@MainActor
struct WalletView: View {
    @EnvironmentObject var model: AppModel
    @EnvironmentObject var store: Store
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        NavigationStack {
            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    HStack {
                        Text(L("balance")).foregroundStyle(SDConfig.muted)
                        Spacer()
                        Text("💎 \(model.credits)").font(.title2.bold()).monospacedDigit()
                    }
                    .padding(14).background(SDConfig.panel, in: RoundedRectangle(cornerRadius: 16))

                    if let r = model.walletReason { Text(r).font(.subheadline.weight(.semibold)).foregroundStyle(.orange) }

                    Text(L("buy")).font(.headline)
                    if store.loading { HStack { ProgressView(); Text(L("buy.load")).foregroundStyle(SDConfig.muted) } }
                    if let e = store.loadError {
                        VStack(alignment: .leading, spacing: 10) {
                            Text(e).foregroundStyle(SDConfig.muted)
                            Button { Task { await store.load(force: true) } } label: {
                                Text(L("buy.retry")).font(.system(size: 15, weight: .bold))
                                    .padding(.horizontal, 16).padding(.vertical, 10)
                                    .background(Color.white, in: Capsule()).foregroundStyle(SDConfig.bg)
                            }
                            .buttonStyle(.plain)
                        }
                    }
                    ForEach(store.packs) { pack in
                        Button {
                            Task {
                                if let msg = await store.buy(pack) {
                                    model.toast = msg
                                    if msg == L("buy.ok", ["n": String(pack.credits)]) { dismiss() }
                                }
                            }
                        } label: {
                            // как на сайте: 💎 число · название (ХИТ) · «N видео до 15 сек» · цена
                            HStack(spacing: 12) {
                                HStack(spacing: 6) {
                                    Text("💎").font(.system(size: 18))
                                    Text(String(pack.credits)).font(.system(size: 24, weight: .heavy, design: .rounded)).monospacedDigit()
                                }
                                .lineLimit(1).fixedSize()
                                VStack(alignment: .leading, spacing: 2) {
                                    HStack(spacing: 6) {
                                        Text(L("pack." + (pack.id.components(separatedBy: ".").last ?? ""))).font(.system(size: 16, weight: .bold))
                                        if pack.popular {
                                            Text(L("pack.hit")).font(.system(size: 10.5, weight: .heavy))
                                                .padding(.horizontal, 6).padding(.vertical, 2)
                                                .background(Color(red: 1, green: 0.18, blue: 0.36), in: RoundedRectangle(cornerRadius: 6))
                                                .foregroundStyle(.white)
                                        }
                                    }
                                    if let per = model.config?.price(seconds: SDConfig.maxRefSeconds), per > 0 {
                                        Text(L("pack.videos", ["v": videosText(max(1, pack.credits / per))]))
                                            .font(.system(size: 12.5)).foregroundStyle(SDConfig.muted)
                                    }
                                }
                                .lineLimit(1).minimumScaleFactor(0.7)
                                Spacer(minLength: 4)
                                if store.buying == pack.id { ProgressView() } else {
                                    Text(pack.product.displayPrice).font(.system(size: 16, weight: .heavy)).foregroundStyle(SDConfig.bg)
                                        .lineLimit(1).fixedSize()
                                        .padding(.horizontal, 12).padding(.vertical, 8)
                                        .background(Color.white, in: Capsule())
                                }
                            }
                            .padding(14)
                            .background(SDConfig.panel2, in: RoundedRectangle(cornerRadius: 16))
                            .overlay(RoundedRectangle(cornerRadius: 16).stroke(pack.popular ? Color(red: 1, green: 0.18, blue: 0.36) : SDConfig.line, lineWidth: 2))
                        }
                        .buttonStyle(.plain)
                        .disabled(store.buying != nil)
                    }

                    HStack(spacing: 16) {
                        Link(L("privacy"), destination: SDConfig.privacyURL)
                        Link(L("terms"), destination: SDConfig.termsURL)
                        Link("EULA", destination: Links.eula)
                    }
                    .font(.caption).foregroundStyle(SDConfig.muted).frame(maxWidth: .infinity)
                }
                .padding(16)
            }
            .background(SDConfig.bg)
            .navigationTitle(L("wallet"))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button(L("close")) { dismiss() } } }
        }
        .preferredColorScheme(.dark)
        .presentationDetents([.large])
        .task { await store.load() }
    }
}
