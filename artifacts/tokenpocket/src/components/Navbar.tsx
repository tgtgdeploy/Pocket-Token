import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useLang, LANGUAGES } from "@/i18n/context";
import { Menu, X, Moon, Sun, ChevronDown } from "lucide-react";

const TP = "https://www.tokenpocket.pro";

/* ─── Types ────────────────────────────────────────────────── */
type NavItem = { icon: string; label: string; desc: string; href: string; internal?: boolean };
type NavGroup = { key: string; sideImg: string; items: NavItem[] };

/* ─── Nav data ─────────────────────────────────────────────── */
const getNavGroups = (lang: string): NavGroup[] => {
  const l = lang === "zh";
  return [
    {
      key: "products",
      sideImg: "/img/products.5bfa46e.png",
      items: [
        { icon: "/img/nav-icon-1.png", label: l ? "手机钱包" : "Mobile Wallet",       desc: l ? "iOS & Android 移动钱包"       : "Crypto & DeFi mobile wallet",               href: `${TP}/${lang}/download/app` },
        { icon: "/img/nav-icon-3.png", label: l ? "浏览器扩展" : "Extension Wallet",  desc: l ? "电脑端更好的钱包体验"         : "A better wallet on your computer",          href: `${TP}/${lang}/extension` },
        { icon: "/img/nav-icon-2.png", label: l ? "硬件钱包" : "Hardware Wallet",     desc: l ? "获取 KeyPal，守护你的资产"    : "Get your KeyPal, to guard your assets",     href: `https://www.keypal.pro/?locale=${lang}` },
        { icon: "/img/nav-icon-26.png", label: "TP Card",                             desc: l ? "去中心化运营的银行卡"         : "A bank card in a decentralized way",        href: `${TP}/${lang}/tpcard` },
      ],
    },
    {
      key: "tools",
      sideImg: "/img/tools.1755d52.png",
      items: [
        { icon: "/img/nav-icon-4.png",  label: l ? "真伪鉴定" : "Authenticity Check", desc: l ? "验证你的钱包真伪"             : "Verify your wallet authenticity",           href: `${TP}/${lang}/tools` },
        { icon: "/img/nav-icon-28.png", label: l ? "安全提示" : "Safety Tips",        desc: l ? "真实骗局案例与防御指南"       : "Real scam cases and defense guides",        href: `${TP}/${lang}/security` },
        { icon: "/img/nav-icon-6.png",  label: "BatchSender",                         desc: l ? "批量发送代币给多个地址"       : "Send tokens to multiple recipients",        href: "https://batchsender.pro" },
        { icon: "/img/nav-icon-7.png",  label: l ? "代币安全检测" : "Token Security", desc: l ? "验证代币合约是否安全"         : "Verify if the token contract is secure",    href: `${TP}/${lang}/tools` },
        { icon: "/img/nav-icon-11.png", label: l ? "授权检测" : "Approval Detector",  desc: l ? "查看并撤销合约授权"           : "View and revoke contract approvals",        href: `${TP}/${lang}/tools` },
        { icon: "/img/nav-icon-9.png",  label: l ? "代币领取" : "Token Claim",        desc: l ? "领取你的空投奖励"             : "Claim your airdrop rewards",                href: `${TP}/${lang}/tools` },
      ],
    },
    {
      key: "trade",
      sideImg: "/img/trade.44fdcdb.png",
      items: [
        { icon: "/img/nav-icon-13.png", label: "Transit Swap",                        desc: l ? "以最优价格进行交易"           : "Trade with the best prices",                href: "https://www.transit.finance/" },
        { icon: "/img/nav-icon-14.png", label: l ? "跨链桥" : "Bridge",              desc: l ? "无缝跨链转移资产"             : "Seamlessly bridge assets across chains",    href: "https://www.transit.finance/bridge" },
        { icon: "/img/nav-icon-15.png", label: l ? "购买加密货币" : "Buy Crypto",    desc: l ? "用信用卡购买加密货币"         : "Buy cryptocurrency with your credit card",  href: `${TP}/${lang}/buy` },
        { icon: "/img/nav-icon-16.png", label: l ? "行情" : "Market",                desc: l ? "实时洞察热门代币动态"         : "Real-time insights on token trends",        href: `${TP}/${lang}/market` },
      ],
    },
    {
      key: "build",
      sideImg: "/img/build.99acb85.png",
      items: [
        { icon: "/img/nav-icon-17.png", label: l ? "开发者文档" : "Developers",       desc: l ? "TokenPocket 开发者文档"      : "TokenPocket developer documentation",       href: "https://help.tokenpocket.pro/developer-en" },
        { icon: "/img/nav-icon-19.png", label: l ? "提交 DApp" : "Submit DApp",       desc: l ? "上架你的 DApp"               : "Submit your DApp to be shown to users",     href: "https://github.com/TP-Lab/BlockChain-Project" },
        { icon: "/img/nav-icon-21.png", label: l ? "提交代币" : "Submit Token",       desc: l ? "提交你的代币和 NFT"          : "Submit your token & NFT",                   href: "https://github.com/TP-Lab/tokens" },
        { icon: "/img/nav-icon-20.png", label: l ? "提交公链" : "Submit Chain",       desc: l ? "提交你的区块链"              : "Submit your blockchain network",            href: "https://github.com/TP-Lab/networklist-org" },
      ],
    },
    {
      key: "support",
      sideImg: "/img/support.eb64193.png",
      items: [
        { icon: "/img/nav-icon-22.png", label: l ? "帮助中心" : "Help Center",        desc: l ? "获取问题解答与指南"           : "Your go-to resources for answers",          href: `https://help.tokenpocket.pro/${lang}` },
        { icon: "/img/nav-icon-23.png", label: l ? "联系我们" : "Contact Us",         desc: l ? "分享建议并咨询问题"           : "Share suggestions and ask questions",       href: `${TP}/${lang}/contact` },
        { icon: "/img/nav-icon-24.png", label: l ? "社区论坛" : "Forum",              desc: l ? "与社区成员交流讨论"           : "Connect with community members",            href: "https://community.tokenpocket.pro" },
        { icon: "/img/nav-icon-27.png", label: "Blog",                                desc: l ? "获取最新洞察，拓展知识"       : "Get the latest insights and knowledge",     href: "/blog", internal: true },
      ],
    },
  ];
};

/* ─── Mobile accordion ─────────────────────────────────────── */
function MobileAccordion({
  label, group, onClose,
}: { label: string; group: NavGroup; onClose: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors"
      >
        {label}
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="pl-3 pb-1">
          {group.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-[#2980FE] hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors"
            >
              <img src={item.icon} alt="" width={18} height={18} className="object-contain shrink-0" />
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/* ─── Main Navbar ─────────────────────────────────────────────── */
export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [langOpen, setLangOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const navGroups = getNavGroups(lang);
  const activeGroup = navGroups.find((g) => g.key === openKey) ?? null;

  const navLabels: Record<string, string> = {
    products: t.nav.products,
    tools: t.nav.tools,
    trade: t.nav.trade,
    build: t.nav.build,
    support: t.nav.support,
  };

  /* Delayed close so mouse can travel from button → panel */
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpenKey(null), 80);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const toggleDark = () => {
    setDark((d) => !d);
    document.documentElement.classList.toggle("dark");
  };

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenKey(null);
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur border-b border-border"
    >
      {/* ── Top bar ──────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-3">

          {/* Logo */}
          <Link href={base + "/"} className="shrink-0 flex items-center">
            <img src="/img/logo.30210bd.png" alt="TokenPocket" className="h-7 sm:h-8" />
          </Link>

          {/* Desktop nav items */}
          <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center">
            {navGroups.map((group) => (
              <button
                key={group.key}
                onMouseEnter={() => { cancelClose(); setOpenKey(group.key); }}
                onMouseLeave={scheduleClose}
                className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  openKey === group.key ? "text-[#2980FE]" : "text-foreground hover:text-[#2980FE]"
                }`}
              >
                {navLabels[group.key]}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openKey === group.key ? "rotate-180" : ""}`} />
              </button>
            ))}

            {/* DApp Store — internal */}
            <Link
              href={base + "/dappstore"}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                location.startsWith("/dappstore") ? "text-[#2980FE]" : "text-foreground hover:text-[#2980FE]"
              }`}
            >
              {t.nav.dappStore}
            </Link>
          </div>

          {/* Right controls */}
          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleDark}
              className="p-2 rounded-full hover:bg-accent transition-colors text-foreground"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
            </button>

            {/* Language */}
            <div className="relative" onMouseLeave={() => setLangOpen(false)}>
              <button
                onMouseEnter={() => setLangOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border text-sm hover:bg-accent transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth={1.8}>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>{LANGUAGES.find((l) => l.code === lang)?.label ?? "English"}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full pt-2 z-50">
                  <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-700 rounded-xl shadow-xl overflow-hidden py-1 min-w-[150px] max-h-80 overflow-y-auto">
                    {LANGUAGES.map(({ code, label }) => (
                      <button
                        key={code}
                        onClick={() => { setLang(code); setLangOpen(false); }}
                        className={`flex items-center gap-2 w-full text-left px-4 py-2.5 text-sm hover:bg-accent transition-colors ${
                          lang === code ? "text-[#2980FE] font-medium" : "text-foreground"
                        }`}
                      >
                        {label}
                        {lang === code && (
                          <svg className="ml-auto w-3.5 h-3.5 text-[#2980FE]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Mobile hamburger */}
          <div className="lg:hidden flex items-center gap-1">
            <button onClick={toggleDark} className="p-2 rounded-full hover:bg-accent transition-colors">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg hover:bg-accent transition-colors"
              aria-label="Open menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Full-width desktop dropdown panel ────────────── */}
      {activeGroup && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full z-40 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 shadow-xl"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="max-w-7xl mx-auto px-8 py-8 flex gap-10 items-center">
            {/* LEFT — promotional image */}
            <div className="w-64 xl:w-72 shrink-0 flex items-center justify-center">
              <img
                src={activeGroup.sideImg}
                alt=""
                className="w-full max-h-52 object-contain"
              />
            </div>

            {/* RIGHT — items grid */}
            <div className="flex-1 grid grid-cols-2 gap-x-4 gap-y-1">
              {activeGroup.items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  {...(!item.internal && { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-[#F5F8FF] dark:hover:bg-blue-950/20 transition-colors group"
                >
                  <img
                    src={item.icon}
                    alt=""
                    width={26}
                    height={26}
                    className="shrink-0 object-contain"
                  />
                  <div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 group-hover:text-[#2980FE] transition-colors leading-snug">
                      {item.label}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                      {item.desc}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Mobile drawer ─────────────────────────────────── */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="max-w-7xl mx-auto px-4 py-3 space-y-0.5">
            {[
              { href: base + "/",            label: lang === "zh" ? "首页" : lang === "ja" ? "ホーム" : lang === "ko" ? "홈" : lang === "ru" ? "Главная" : lang === "es" ? "Inicio" : lang === "vi" ? "Trang chủ" : lang === "pt" ? "Início" : lang === "th" ? "หน้าหลัก" : lang === "fil" ? "Home" : lang === "hi" ? "होम" : "Home" },
              { href: base + "/download/app", label: t.nav.download },
              { href: base + "/dappstore",    label: t.nav.dappStore },
              { href: base + "/blog",         label: "Blog" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors"
              >
                {label}
              </Link>
            ))}

            <div className="my-1 border-t border-border" />

            {navGroups.map((group) => (
              <MobileAccordion
                key={group.key}
                label={navLabels[group.key]}
                group={group}
                onClose={() => setMobileOpen(false)}
              />
            ))}

            <div className="px-3 pt-3 mt-1 border-t border-border">
              <div className="flex items-center gap-1.5 mb-2">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current text-muted-foreground" strokeWidth={1.8}>
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span className="text-xs text-muted-foreground">Language</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGES.map(({ code, label }) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
                      lang === code
                        ? "border-[#2980FE] text-[#2980FE] bg-blue-50 dark:bg-blue-950/30"
                        : "border-border text-muted-foreground"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
