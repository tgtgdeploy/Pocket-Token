import { Link } from "wouter";
import { motion } from "framer-motion";
import { Download, HardDrive, ArrowRight, Shield, RefreshCw, Layers } from "lucide-react";
import { useLang } from "@/i18n/context";
import Footer from "@/components/Footer";

const chains = [
  { name: "Ethereum", logo: "https://cryptologos.cc/logos/ethereum-eth-logo.png" },
  { name: "BNB Chain", logo: "https://cryptologos.cc/logos/bnb-bnb-logo.png" },
  { name: "Polygon", logo: "https://cryptologos.cc/logos/polygon-matic-logo.png" },
  { name: "Solana", logo: "https://cryptologos.cc/logos/solana-sol-logo.png" },
  { name: "Arbitrum", logo: "https://cryptologos.cc/logos/arbitrum-arb-logo.png" },
  { name: "Optimism", logo: "https://cryptologos.cc/logos/optimism-ethereum-op-logo.png" },
  { name: "Avalanche", logo: "https://cryptologos.cc/logos/avalanche-avax-logo.png" },
  { name: "TRON", logo: "https://cryptologos.cc/logos/tron-trx-logo.png" },
  { name: "Bitcoin", logo: "https://cryptologos.cc/logos/bitcoin-btc-logo.png" },
  { name: "Cosmos", logo: "https://cryptologos.cc/logos/cosmos-atom-logo.png" },
  { name: "Aptos", logo: "https://cryptologos.cc/logos/aptos-apt-logo.png" },
  { name: "Sui", logo: "https://cryptologos.cc/logos/sui-sui-logo.png" },
  { name: "TON", logo: "https://cryptologos.cc/logos/toncoin-ton-logo.png" },
  { name: "Base", logo: "https://assets.coingecko.com/asset_platforms/images/131/small/base-network-logo.png" },
  { name: "zkSync", logo: "https://assets.coingecko.com/asset_platforms/images/121/small/zksync.jpeg" },
  { name: "Polkadot", logo: "https://cryptologos.cc/logos/polkadot-new-dot-logo.png" },
];

const TP_BASE = "https://www.tokenpocket.pro";

export default function Home() {
  const { lang, t } = useLang();
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-white dark:bg-background">
        {/* Decorations — behind content via z-0 */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-8 right-[38%] w-48 h-48 sm:w-64 sm:h-64 rounded-2xl bg-blue-50 dark:bg-blue-950/20 rotate-12 opacity-70" />
          <div className="absolute top-12 right-[12%] w-16 h-16 rounded-xl bg-blue-100 dark:bg-blue-900/30 opacity-80" />
          <div className="absolute top-28 right-[22%] w-10 h-10 rounded-lg bg-blue-200 dark:bg-blue-800/30 opacity-60" />
          <div className="absolute bottom-24 left-[8%] w-14 h-14 rounded-xl bg-blue-100 dark:bg-blue-900/30 opacity-50 hidden sm:block" />
          <div className="absolute bottom-10 right-[30%] w-8 h-8 rounded-lg bg-blue-200 dark:bg-blue-800/30 opacity-40 hidden sm:block" />
          <div className="absolute top-36 right-[26%] w-12 h-12 rounded-full bg-[#2980FE] opacity-90" />
          <div className="absolute bottom-8 left-[4%] w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-800/30 opacity-40 hidden lg:block" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-10 pb-0 sm:py-16 lg:py-20">
          <div className="flex flex-col lg:grid lg:grid-cols-2 lg:gap-12 lg:items-center">

            {/* Text — always on top on mobile */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="order-1"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4 sm:mb-6">
                {t.home.heroTitle}
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed max-w-xl">
                {t.home.heroSubtitle}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href={`${base}/download/app`}>
                  <button className="flex items-center gap-2 px-6 py-3 bg-[#2980FE] text-white rounded-full font-medium text-sm hover:bg-blue-600 transition-colors shadow-sm">
                    <Download className="w-4 h-4" />
                    {t.home.downloadBtn}
                  </button>
                </Link>
                <a
                  href={`${TP_BASE}/${lang}/keypal`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 border-2 border-gray-200 dark:border-gray-700 text-foreground rounded-full font-medium text-sm hover:border-[#2980FE] hover:text-[#2980FE] transition-colors"
                >
                  <HardDrive className="w-4 h-4" />
                  {t.home.keypalBtn}
                </a>
              </div>
            </motion.div>

            {/* Phone mockup — below text on mobile, right col on desktop */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="order-2 flex justify-center lg:justify-end mt-8 sm:mt-10 lg:mt-0"
            >
              <img
                src="/img/header-img-en.9f2bd5c.png"
                alt="TokenPocket App"
                className="w-[85%] sm:w-[70%] md:w-[60%] lg:w-full max-w-sm lg:max-w-md xl:max-w-lg object-contain drop-shadow-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/img/header-img-en.8963840.png";
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Stats (blue) ── */}
      <section className="bg-[#2980FE] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">
              {t.home.trustedTitle}
            </h2>
            <p className="text-blue-100 text-sm sm:text-base mb-8 max-w-xl mx-auto">
              {t.home.trustedSubtitle}
            </p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { value: t.home.stat1Value, label: t.home.stat1Label },
              { value: t.home.stat2Value, label: t.home.stat2Label },
              { value: t.home.stat3Value, label: t.home.stat3Label },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur rounded-2xl p-5 sm:p-6 text-white"
              >
                <div className="text-3xl sm:text-4xl font-bold mb-1">{s.value}</div>
                <div className="text-blue-100 text-sm">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Security ── */}
      <section className="py-14 sm:py-20 bg-white dark:bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="order-2 lg:order-1"
            >
              <img
                src="/img/security-img-en.201821c.png"
                alt="Security"
                className="w-full max-w-xs sm:max-w-sm mx-auto lg:mx-0 object-contain"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="order-1 lg:order-2"
            >
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-[#2980FE]" />
                <span className="text-xs font-semibold text-[#2980FE] uppercase tracking-wider">Security</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                {t.home.securityTitle}
              </h2>
              <p className="text-muted-foreground mb-5 leading-relaxed text-sm sm:text-base">
                {t.home.securityDesc}
              </p>
              <a
                href={`${TP_BASE}/${lang}/security`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#2980FE] font-medium text-sm hover:underline"
              >
                {t.home.learnMore} <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Exchange ── */}
      <section className="py-14 sm:py-20 bg-gray-50 dark:bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="order-1"
            >
              <div className="flex items-center gap-2 mb-3">
                <RefreshCw className="w-5 h-5 text-[#2980FE]" />
                <span className="text-xs font-semibold text-[#2980FE] uppercase tracking-wider">Trade</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                {t.home.exchangeTitle}
              </h2>
              <p className="text-muted-foreground mb-5 leading-relaxed text-sm sm:text-base">
                {t.home.exchangeDesc}
              </p>
              <a
                href={`${TP_BASE}/${lang}/trade`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#2980FE] font-medium text-sm hover:underline"
              >
                {t.home.learnMore} <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="order-2"
            >
              <img
                src="/img/exchange-img.46b709e.png"
                alt="Exchange"
                className="w-full max-w-xs sm:max-w-sm mx-auto object-contain"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── DApp Store ── */}
      <section className="py-14 sm:py-20 bg-white dark:bg-background">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="order-2 lg:order-1"
            >
              <img
                src="/img/dapp-store-img.f218e4a.png"
                alt="DApp Store"
                className="w-full max-w-xs sm:max-w-sm mx-auto object-contain"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="order-1 lg:order-2"
            >
              <div className="flex items-center gap-2 mb-3">
                <Layers className="w-5 h-5 text-[#2980FE]" />
                <span className="text-xs font-semibold text-[#2980FE] uppercase tracking-wider">DApp Store</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                {t.home.dappTitle}
              </h2>
              <p className="text-muted-foreground mb-5 leading-relaxed text-sm sm:text-base">
                {t.home.dappDesc}
              </p>
              <Link href={`${base}/dappstore`}>
                <button className="inline-flex items-center gap-1.5 text-[#2980FE] font-medium text-sm hover:underline">
                  {t.home.learnMore} <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Supported Chains ── */}
      <section className="py-12 sm:py-16 bg-gray-50 dark:bg-gray-900/40">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-8 sm:mb-10"
          >
            {t.home.supportedChains}
          </motion.h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-16 gap-3 sm:gap-4 justify-items-center max-w-4xl mx-auto">
            {chains.map((chain, i) => (
              <motion.div
                key={chain.name}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-center overflow-hidden p-1.5">
                  <img
                    src={chain.logo}
                    alt={chain.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      img.style.display = "none";
                      const parent = img.parentElement;
                      if (parent) parent.innerHTML = `<span class="text-xs font-bold text-gray-400">${chain.name[0]}</span>`;
                    }}
                  />
                </div>
                <span className="text-[10px] text-muted-foreground truncate max-w-[48px] hidden sm:block">
                  {chain.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Download CTA ── */}
      <section className="py-14 sm:py-20 bg-[#2980FE]">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-3">
              {t.home.downloadTitle}
            </h2>
            <p className="text-blue-100 text-sm sm:text-base mb-8">{t.home.downloadSubtitle}</p>
            <div className="flex justify-center gap-3 sm:gap-4 flex-wrap">
              <Link href={`${base}/download/app`}>
                <button className="px-7 py-3 bg-white text-[#2980FE] rounded-full font-semibold text-sm hover:bg-blue-50 transition-colors shadow-sm">
                  {t.home.downloadBtn}
                </button>
              </Link>
              <a
                href={`${TP_BASE}/${lang}/keypal`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 border-2 border-white text-white rounded-full font-semibold text-sm hover:bg-white/10 transition-colors"
              >
                {t.home.keypalBtn}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
