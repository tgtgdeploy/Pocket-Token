import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { useLang } from "@/i18n/context";
import Footer from "@/components/Footer";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ARTICLES, CAT_COLORS } from "@/data/articles";

const CATEGORIES = ["all", "security", "announcement", "basic", "guide", "dapps", "defi", "swap"] as const;
const FEATURED_COUNT = 5;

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
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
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
                <motion.div
                  key={art.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    href={base + `/blog/${art.id}`}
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
                  </Link>
                </motion.div>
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
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: i * 0.04 }}
              >
                <Link
                  href={base + `/blog/${article.id}`}
                  className="group flex flex-col rounded-2xl overflow-hidden border border-border bg-white dark:bg-gray-900 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all h-full"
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
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
