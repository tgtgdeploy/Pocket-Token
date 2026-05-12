import { useLang } from "@/i18n/context";
import { Link } from "wouter";

const TP_BASE = "https://www.tokenpocket.pro";

export default function Footer() {
  const { lang, t } = useLang();
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  const cols = [
    {
      title: t.footer.products,
      links: [
        { label: t.footer.mobile, href: `${base}/download/app` },
        { label: t.footer.extension, href: `${TP_BASE}/${lang}/extension`, ext: true },
        { label: t.footer.keypal, href: `${TP_BASE}/${lang}/keypal`, ext: true },
        { label: t.footer.tpConnect, href: `${TP_BASE}/${lang}/tp-connect`, ext: true },
      ],
    },
    {
      title: t.footer.services,
      links: [
        { label: t.footer.dappStore, href: `${base}/dappstore` },
        { label: t.footer.fiat, href: `${TP_BASE}/${lang}/fiat`, ext: true },
        { label: t.footer.bridge, href: `${TP_BASE}/${lang}/bridge`, ext: true },
      ],
    },
    {
      title: t.footer.developer,
      links: [
        { label: t.footer.docs, href: "https://help.tokenpocket.pro/developer-zh", ext: true },
        { label: t.footer.github, href: "https://github.com/TP-Lab", ext: true },
        { label: t.footer.tpLab, href: "https://www.tplab.io", ext: true },
      ],
    },
    {
      title: t.footer.support,
      links: [
        { label: t.footer.helpCenter, href: `${TP_BASE}/${lang}/support`, ext: true },
        { label: t.footer.submitDapp, href: "https://github.com/TP-Lab/BlockChain-Project", ext: true },
        { label: t.footer.blog, href: `${base}/blog` },
      ],
    },
    {
      title: t.footer.community,
      links: [
        { label: "Twitter", href: "https://twitter.com/TokenPocket_TP", ext: true },
        { label: "Telegram", href: "https://t.me/tokenPocket_en", ext: true },
        { label: "Discord", href: "https://discord.com/invite/tokenpocket", ext: true },
        { label: "Reddit", href: "https://www.reddit.com/r/TokenPocket", ext: true },
      ],
    },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Logo + description */}
        <div className="flex flex-col lg:flex-row gap-10 mb-10">
          <div className="lg:w-56 shrink-0">
            <Link href={`${base}/`}>
              <div className="flex items-center gap-2 mb-4 cursor-pointer">
                <img
                  src="/img/logo.30210bd.png"
                  alt="TokenPocket"
                  className="h-7"
                />
              </div>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {lang === "zh"
                ? "去中心化的多链加密钱包，轻松安全地管理您的数字资产"
                : "Decentralized multi-chain crypto wallet, manage your digital assets easily and securely"}
            </p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 flex-1">
            {cols.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-foreground mb-3">{col.title}</h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.ext ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-muted-foreground hover:text-[#2980FE] transition-colors"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href}>
                          <span className="text-xs text-muted-foreground hover:text-[#2980FE] transition-colors cursor-pointer">
                            {link.label}
                          </span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">{t.footer.copyright}</p>
          <div className="flex gap-4">
            <a
              href={`${TP_BASE}/${lang}/privacy`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-[#2980FE] transition-colors"
            >
              {t.footer.privacy}
            </a>
            <a
              href={`${TP_BASE}/${lang}/terms`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-[#2980FE] transition-colors"
            >
              {t.footer.terms}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
