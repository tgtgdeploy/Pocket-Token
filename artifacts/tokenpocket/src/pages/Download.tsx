import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ChevronRight, QrCode } from "lucide-react";
import { useLang } from "@/i18n/context";
import Footer from "@/components/Footer";

const TP_BASE = "https://www.tokenpocket.pro";

type Tab = "android" | "ios" | "extension";

function QRModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-2xl max-w-xs w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <h3 className="font-semibold text-foreground mb-4">Scan QR Code</h3>
          <img
            src="/img/qr-code-tp-en.d7c78b9.png"
            alt="QR Code"
            className="w-40 h-40 mx-auto"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=https://tokenpocket.pro";
            }}
          />
          <p className="text-xs text-muted-foreground mt-3">
            Scan to download TokenPocket
          </p>
          <button
            onClick={onClose}
            className="mt-4 w-full py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm text-foreground hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Download() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState<Tab>("android");
  const [showQR, setShowQR] = useState(false);

  const tabs: { key: Tab; label: string; icon: string }[] = [
    { key: "android", label: t.download.tabAndroid, icon: "🤖" },
    { key: "ios", label: t.download.tabIos, icon: "🍎" },
    { key: "extension", label: t.download.tabExtension, icon: "🧩" },
  ];

  const content = {
    android: {
      title: t.download.androidTitle,
      desc: t.download.androidDesc,
      phoneImg: "/img/android-mobile-en.bbcac08.png",
      actions: (
        <div className="flex flex-wrap gap-3 mb-4">
          <a
            href="https://play.google.com/store/apps/details?id=vip.mytokenpocket"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/img/android-2-en.3a52edb.png"
              alt="Google Play"
              className="h-12 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </a>
          <a
            href="https://tokenpocket.pro/tokenpocket-latest.apk"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors"
          >
            <span className="text-base">📦</span>
            <span>
              <div className="text-[10px] text-gray-400">Download</div>
              <div>Android APK</div>
            </span>
          </a>
          <button
            onClick={() => setShowQR(true)}
            className="flex items-center justify-center w-12 h-12 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-[#2980FE] transition-colors"
            title="Show QR Code"
          >
            <QrCode className="w-5 h-5 text-foreground" />
          </button>
        </div>
      ),
      extraLink: (
        <a
          href={`${TP_BASE}/${lang}/download/app`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-[#2980FE] hover:underline inline-flex items-center gap-1 mb-6"
        >
          {t.download.download32bit} <ChevronRight className="w-4 h-4" />
        </a>
      ),
    },
    ios: {
      title: t.download.iosTitle,
      desc: t.download.iosDesc,
      phoneImg: "/img/ios-mobile-en.a46e044.png",
      actions: (
        <div className="flex flex-wrap gap-3 mb-4">
          <a
            href="https://apps.apple.com/app/id1436028697"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/img/ios-2-en.b0dc58d.png"
              alt="App Store"
              className="h-12 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </a>
          <button
            onClick={() => setShowQR(true)}
            className="flex items-center justify-center w-12 h-12 border-2 border-gray-200 dark:border-gray-700 rounded-lg hover:border-[#2980FE] transition-colors"
          >
            <QrCode className="w-5 h-5 text-foreground" />
          </button>
        </div>
      ),
      extraLink: null,
    },
    extension: {
      title: t.download.extensionTitle,
      desc: t.download.extensionDesc,
      phoneImg: "/img/extension-en.a3d1d11.png",
      actions: (
        <div className="flex flex-wrap gap-3 mb-4">
          <a
            href="https://chrome.google.com/webstore/detail/tokenpocket/mfgccjchihfkkindfppnaooecgfneiii"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="/img/chrome-en.bafe53e.png"
              alt="Chrome Web Store"
              className="h-12 object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </a>
        </div>
      ),
      extraLink: null,
    },
  };

  const active = content[tab];

  return (
    <div className="min-h-screen flex flex-col">
      {showQR && <QRModal onClose={() => setShowQR(false)} />}

      <main className="flex-1">
        {/* Tab bar */}
        <div className="flex justify-center pt-8 pb-4 px-4">
          <div className="inline-flex border border-gray-200 dark:border-gray-700 rounded-full p-1 bg-white dark:bg-gray-900 shadow-sm">
            {tabs.map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  tab === key
                    ? "bg-white dark:bg-gray-800 shadow-sm text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
          >
            <div className="grid md:grid-cols-2 gap-10 items-center">
              {/* Phone mockup */}
              <div className="flex justify-center">
                <img
                  src={active.phoneImg}
                  alt={active.title}
                  className="w-full max-w-xs object-contain drop-shadow-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.opacity = "0.2";
                  }}
                />
              </div>

              {/* Details */}
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
                  {active.title}
                </h1>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {active.desc}
                </p>

                {active.actions}
                {active.extraLink}

                {/* Security Tips Box */}
                <div className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div className="p-4 space-y-3">
                    <SecurityTip>
                      <span className="text-sm">
                        {t.download.securityTip1}
                      </span>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 border border-green-200 text-xs text-green-600">
                          <div className="w-3 h-3 rounded-full bg-green-100 border border-green-400 flex items-center justify-center">
                            <svg viewBox="0 0 12 12" className="w-2 h-2 fill-green-500"><path d="M2 6l3 3 5-5"/></svg>
                          </div>
                          <span>🔒 https://tokenpocket.pro/</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-xs text-red-500">
                          <div className="w-3 h-3 rounded-full bg-red-100 border border-red-400 flex items-center justify-center">
                            <svg viewBox="0 0 12 12" className="w-2 h-2 fill-red-500"><path d="M3 3l6 6M9 3l-6 6"/></svg>
                          </div>
                          <span>❌ ———</span>
                        </div>
                      </div>
                    </SecurityTip>
                    <SecurityTip>{t.download.securityTip2}</SecurityTip>
                    <a
                      href={`${TP_BASE}/${lang}/security`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-[#2980FE] font-medium hover:underline"
                    >
                      {t.download.learnSecurityTips} <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Blue footer bar */}
                  <div className="bg-[#2980FE] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div className="text-xs text-white">
                      <div className="font-medium mb-0.5">{t.download.latestVersion}</div>
                      <div className="text-blue-100">{t.download.androidApkVersion}</div>
                      <div className="text-blue-100">{t.download.googlePlayVersion}</div>
                    </div>
                    <a
                      href={`${TP_BASE}/${lang}/blog`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-white font-medium hover:underline"
                    >
                      {t.download.verifyApp} <ChevronRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

function SecurityTip({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-2">
      <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-red-100 flex items-center justify-center">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
      </span>
      <div className="text-sm text-foreground leading-snug">{children}</div>
    </div>
  );
}
