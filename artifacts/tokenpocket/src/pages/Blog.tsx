import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/i18n/context";
import Footer from "@/components/Footer";
import { ChevronLeft, ChevronRight, Tag } from "lucide-react";

const TP = "https://www.tokenpocket.pro";

interface Article {
  id: string;
  title: string;
  titleZh: string;
  excerpt: string;
  excerptZh: string;
  category: string;
  date: string;
  dateZh: string;
  image: string;
  url: string;
}

const ARTICLES: Article[] = [
  {
    id: "1",
    title: "Multisig Wallet Scams and Prevention Tutorial",
    titleZh: "多签钱包诈骗与防范教程",
    excerpt: "This article explains the two main types of multisig scams — mnemonic leakage and permission modification — along with practical prevention tips and FAQs to help users stay safe.",
    excerptZh: "本文解释了多签诈骗的两种主要类型——助记词泄露和权限修改——以及实用的防范技巧和常见问题解答。",
    category: "security",
    date: "April 14, 2026",
    dateZh: "2026年4月14日",
    image: "/images/blog/what-is-multisig-scam.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "2",
    title: "EIP-7702 Batch Approval Scams and Prevention Guide",
    titleZh: "EIP-7702 批量授权诈骗与防范指南",
    excerpt: "This article provides a detailed breakdown of EIP-7702 principles, common scam tactics, real cases, and practical prevention methods to help users stay safe.",
    excerptZh: "本文详细介绍了 EIP-7702 原理、常见诈骗手段、真实案例及实用防范方法，帮助用户保持安全。",
    category: "security",
    date: "April 8, 2026",
    dateZh: "2026年4月8日",
    image: "/images/blog/eip-7702-batch-approval-scam-and-prevention-guide.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "3",
    title: "TokenPocket Now Supports Zero-Gas USDC Transfers on Polygon",
    titleZh: "TokenPocket 现支持 Polygon 上的零 Gas USDC 转账",
    excerpt: "TokenPocket now supports zero-gas USDC transfers on Polygon! Send USDC without holding any POL for gas fees. Learn how to enable the feature.",
    excerptZh: "TokenPocket 现已支持 Polygon 上的零 Gas USDC 转账！无需持有任何 POL 作为 Gas 费用即可发送 USDC。",
    category: "announcement",
    date: "April 2, 2026",
    dateZh: "2026年4月2日",
    image: "/images/blog/tokenpocket-now-supports-zero-gas-usdc-transfers-on-polygon.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "4",
    title: "What is DeFi? A Beginner's Guide",
    titleZh: "什么是 DeFi？去中心化金融入门指南",
    excerpt: "DeFi (Decentralized Finance) refers to financial services built on blockchain technology. This guide introduces the basics of DeFi for beginners.",
    excerptZh: "DeFi（去中心化金融）是指建立在区块链技术上的金融服务。本文为初学者介绍 DeFi 的基础知识。",
    category: "defi",
    date: "March 28, 2026",
    dateZh: "2026年3月28日",
    image: "/images/blog/what-is-defi.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "5",
    title: "How to Use Zero-Gas Stablecoin Transfers",
    titleZh: "如何使用零 Gas 稳定币转账",
    excerpt: "Learn how to take advantage of zero-gas stablecoin transfers on TokenPocket for seamless, low-cost transactions across multiple networks.",
    excerptZh: "了解如何利用 TokenPocket 上的零 Gas 稳定币转账进行无缝、低成本的多网络交易。",
    category: "guide",
    date: "March 20, 2026",
    dateZh: "2026年3月20日",
    image: "/images/blog/how-to-use-zero-gas-stablecoin-transfers-service.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "6",
    title: "What is Blockchain? A Complete Introduction",
    titleZh: "什么是区块链？完整介绍",
    excerpt: "Blockchain is a distributed ledger technology that powers cryptocurrencies and decentralized applications. This article explains how it works.",
    excerptZh: "区块链是一种分布式账本技术，为加密货币和去中心化应用提供支持。本文解释了其工作原理。",
    category: "basic",
    date: "March 15, 2026",
    dateZh: "2026年3月15日",
    image: "/images/blog/what-is-block-chain.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "7",
    title: "What is X402? The New Payment Protocol",
    titleZh: "什么是 X402？新支付协议介绍",
    excerpt: "X402 is a new open standard for machine-to-machine payments on the internet. Learn how it works and why it matters for Web3.",
    excerptZh: "X402 是互联网机器间支付的新开放标准。了解它的工作原理以及它对 Web3 的重要性。",
    category: "basic",
    date: "March 10, 2026",
    dateZh: "2026年3月10日",
    image: "/images/blog/what-is-x402.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "8",
    title: "Liquidity Mining Tutorial: How to Earn with LP",
    titleZh: "流动性挖矿教程：如何通过 LP 获益",
    excerpt: "Liquidity mining lets you earn rewards by providing liquidity to DeFi protocols. This tutorial walks you through the full process step by step.",
    excerptZh: "流动性挖矿让您通过向 DeFi 协议提供流动性来获得奖励。本教程带您逐步了解全过程。",
    category: "defi",
    date: "March 5, 2026",
    dateZh: "2026年3月5日",
    image: "/images/blog/liquidity-mining.png",
    url: `${TP}/en/blog`,
  },
  {
    id: "9",
    title: "How to Create a Crypto Wallet: Step-by-Step Guide",
    titleZh: "如何创建加密货币钱包：分步指南",
    excerpt: "Creating a crypto wallet is easy with TokenPocket. This guide walks you through the entire setup process from download to your first transaction.",
    excerptZh: "使用 TokenPocket 创建加密货币钱包非常简单。本指南带您从下载到完成第一笔交易的全过程。",
    category: "guide",
    date: "February 28, 2026",
    dateZh: "2026年2月28日",
    image: "/images/blog/how-to-create-crypto-wallet.png",
    url: `${TP}/en/blog`,
  },
];

const CATEGORIES = ["all", "security", "announcement", "basic", "guide", "dapps", "defi", "swap"] as const;
const FEATURED_COUNT = 5;

const CAT_COLORS: Record<string, string> = {
  security: "bg-red-100 text-red-600 dark:bg-red-950/30 dark:text-red-400",
  announcement: "bg-blue-100 text-[#2980FE] dark:bg-blue-950/30",
  basic: "bg-green-100 text-green-600 dark:bg-green-950/30 dark:text-green-400",
  guide: "bg-purple-100 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400",
  dapps: "bg-orange-100 text-orange-600 dark:bg-orange-950/30 dark:text-orange-400",
  defi: "bg-teal-100 text-teal-600 dark:bg-teal-950/30 dark:text-teal-400",
  swap: "bg-pink-100 text-pink-600 dark:bg-pink-950/30 dark:text-pink-400",
};

function ArticleImg({ src, title, idx }: { src: string; title: string; idx: number }) {
  const [err, setErr] = useState(false);
  const gradients = [
    "from-blue-500 to-blue-700",
    "from-blue-600 to-indigo-700",
    "from-blue-500 to-cyan-600",
    "from-indigo-500 to-blue-600",
    "from-blue-600 to-violet-700",
    "from-cyan-500 to-blue-600",
  ];
  const g = gradients[idx % gradients.length];
  if (err) {
    return (
      <div className={`w-full h-full bg-gradient-to-br ${g} flex flex-col items-center justify-center p-5 gap-2`}>
        <div className="flex items-center gap-1.5">
          <img src="/img/logo.30210bd.png" alt="TP" className="h-5 brightness-0 invert opacity-80" onError={() => {}} />
          <span className="text-white/80 text-xs font-bold tracking-widest">TOKEN POCKET</span>
        </div>
        <p className="text-white text-sm font-semibold text-center leading-snug line-clamp-3 max-w-[200px]">
          {title}
        </p>
      </div>
    );
  }
  return <img src={src} alt={title} className="w-full h-full object-cover" onError={() => setErr(true)} />;
}

export default function Blog() {
  const { lang, t } = useLang();
  const [category, setCategory] = useState("all");
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const featured = ARTICLES.slice(0, FEATURED_COUNT);
  const filtered = category === "all" ? ARTICLES : ARTICLES.filter((a) => a.category === category);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setFeaturedIdx((i) => (i + 1) % FEATURED_COUNT), 5000);
  };

  useEffect(() => {
    resetTimer();
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const goTo = (idx: number) => {
    setFeaturedIdx(idx);
    resetTimer();
  };

  const catLabels: Record<string, string> = {
    all: t.blog.categories.all,
    security: t.blog.categories.security,
    announcement: t.blog.categories.announcement,
    basic: t.blog.categories.basic,
    guide: t.blog.categories.guide,
    dapps: t.blog.categories.dapps,
    defi: t.blog.categories.defi,
    swap: t.blog.categories.swap,
  };

  const art = featured[featuredIdx];

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-5 sm:mb-6">
            {t.blog.title}
          </h1>

          {/* ── Featured carousel ── */}
          <div className="mb-8 sm:mb-10">
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
              <AnimatePresence mode="wait">
                <motion.a
                  key={art.id}
                  href={art.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col sm:flex-row group cursor-pointer"
                >
                  {/* Cover image */}
                  <div className="w-full sm:w-[38%] shrink-0 h-48 sm:h-64 overflow-hidden">
                    <ArticleImg src={art.image} title={lang === "zh" ? art.titleZh : art.title} idx={featuredIdx} />
                  </div>
                  {/* Text */}
                  <div className="flex-1 flex flex-col justify-center p-5 sm:p-7 bg-white dark:bg-gray-900">
                    <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground mb-3 group-hover:text-[#2980FE] transition-colors leading-snug">
                      {lang === "zh" ? art.titleZh : art.title}
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                      {lang === "zh" ? art.excerptZh : art.excerpt}
                    </p>
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="text-xs text-muted-foreground">
                        {lang === "zh" ? art.dateZh : art.date}
                      </span>
                      <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium capitalize ${CAT_COLORS[art.category] || "bg-gray-100 text-gray-600"}`}>
                        {catLabels[art.category] || art.category}
                      </span>
                    </div>
                  </div>
                </motion.a>
              </AnimatePresence>
            </div>

            {/* Dots + arrows */}
            <div className="flex items-center justify-center gap-3 mt-3">
              <button
                onClick={() => goTo((featuredIdx - 1 + FEATURED_COUNT) % FEATURED_COUNT)}
                className="p-1 rounded-full hover:bg-accent transition-colors text-muted-foreground"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex gap-1.5">
                {featured.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-1.5 rounded-full transition-all ${i === featuredIdx ? "bg-gray-700 dark:bg-gray-200 w-5" : "bg-gray-300 dark:bg-gray-600 w-1.5"}`}
                  />
                ))}
              </div>
              <button
                onClick={() => goTo((featuredIdx + 1) % FEATURED_COUNT)}
                className="p-1 rounded-full hover:bg-accent transition-colors text-muted-foreground"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ── Category tabs ── */}
          <div className="flex gap-2 overflow-x-auto pb-1 mb-6 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 border ${
                  category === cat
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-border hover:bg-accent"
                }`}
              >
                {catLabels[cat]}
              </button>
            ))}
          </div>

          {/* ── Article grid ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filtered.map((article, i) => (
              <motion.a
                key={article.id}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: i * 0.04 }}
                className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-white dark:bg-gray-900 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all"
              >
                <div className="h-44 overflow-hidden shrink-0">
                  <ArticleImg src={article.image} title={lang === "zh" ? article.titleZh : article.title} idx={i} />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-semibold text-sm text-foreground mb-2 leading-snug group-hover:text-[#2980FE] transition-colors line-clamp-2">
                    {lang === "zh" ? article.titleZh : article.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3 leading-relaxed line-clamp-2 flex-1">
                    {lang === "zh" ? article.excerptZh : article.excerpt}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">
                      {lang === "zh" ? article.dateZh : article.date}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${CAT_COLORS[article.category] || "bg-gray-100 text-gray-600"}`}>
                      {catLabels[article.category] || article.category}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
