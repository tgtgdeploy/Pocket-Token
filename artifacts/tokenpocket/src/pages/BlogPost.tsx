import { useRoute, Link } from "wouter";
import { useLang } from "@/i18n/context";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import Footer from "@/components/Footer";
import { ARTICLES, CAT_COLORS } from "@/data/articles";

/* ── Simple markdown-ish renderer ─────────────────────────── */
function renderContent(text: string) {
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  let inList = false;
  let listItems: React.ReactNode[] = [];

  const flushList = () => {
    if (listItems.length) {
      elements.push(
        <ul key={key++} className="list-disc pl-6 mb-4 space-y-1 text-gray-700 dark:text-gray-300 text-base leading-relaxed">
          {listItems}
        </ul>
      );
      listItems = [];
    }
    inList = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // H2
    if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h2 key={key++} className="text-xl font-bold text-gray-900 dark:text-gray-100 mt-8 mb-3 pb-2 border-b border-gray-200 dark:border-gray-700">
          {line.slice(3)}
        </h2>
      );
      continue;
    }

    // H3
    if (line.startsWith("### ")) {
      flushList();
      elements.push(
        <h3 key={key++} className="text-base font-bold text-gray-900 dark:text-gray-100 mt-5 mb-2">
          {line.slice(4)}
        </h3>
      );
      continue;
    }

    // Code block
    if (line.startsWith("```")) {
      flushList();
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={key++} className="bg-gray-100 dark:bg-gray-800 rounded-xl p-4 mb-4 overflow-x-auto text-sm font-mono text-gray-800 dark:text-gray-200 leading-relaxed">
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      continue;
    }

    // Table
    if (line.startsWith("|")) {
      flushList();
      const tableLines: string[] = [line];
      let j = i + 1;
      while (j < lines.length && lines[j].startsWith("|")) {
        tableLines.push(lines[j]);
        j++;
      }
      i = j - 1;

      // Parse table
      const rows = tableLines
        .filter((l) => !l.replace(/[\s|:-]/g, ""))
        .map((l) =>
          l
            .split("|")
            .map((c) => c.trim())
            .filter(Boolean)
        );

      if (rows.length > 1) {
        elements.push(
          <div key={key++} className="overflow-x-auto mb-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800">
                  {rows[0].map((cell, ci) => (
                    <th key={ci} className="px-4 py-2 text-left font-semibold text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(1).map((row, ri) => (
                  <tr key={ri} className="even:bg-gray-50 dark:even:bg-gray-900/50">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    // Bullet list
    if (line.startsWith("- ")) {
      inList = true;
      const raw = line.slice(2);
      listItems.push(
        <li key={key++} dangerouslySetInnerHTML={{ __html: inlineParse(raw) }} />
      );
      continue;
    }

    // Numbered list
    if (/^\d+\.\s/.test(line)) {
      flushList();
      const raw = line.replace(/^\d+\.\s/, "");
      elements.push(
        <p key={key++} className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-1 pl-4" dangerouslySetInnerHTML={{ __html: `<span class="font-semibold text-gray-900 dark:text-gray-100">${line.match(/^\d+/)![0]}.</span> ${inlineParse(raw)}` }} />
      );
      continue;
    }

    // Blank line
    if (!line.trim()) {
      flushList();
      continue;
    }

    // Normal paragraph
    flushList();
    elements.push(
      <p key={key++} className="text-gray-700 dark:text-gray-300 text-base leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: inlineParse(line) }} />
    );
  }

  flushList();
  return elements;
}

function inlineParse(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-gray-900 dark:text-gray-100">$1</strong>')
    .replace(/`([^`]+)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-sm font-mono text-[#2980FE]">$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-[#2980FE] hover:underline" target="_blank" rel="noopener noreferrer">$1</a>');
}

/* ── Component ─────────────────────────────────────────────── */
export default function BlogPost() {
  const { lang, t } = useLang();
  const [, params] = useRoute("/blog/:id");
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");

  const article = ARTICLES.find((a) => a.id === params?.id);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <h1 className="text-2xl font-bold text-foreground">Article not found</h1>
        <Link href={base + "/blog"} className="text-[#2980FE] hover:underline flex items-center gap-1.5">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>
      </div>
    );
  }

  const title = lang === "zh" ? article.titleZh : article.title;
  const date = lang === "zh" ? article.dateZh : article.date;
  const content = lang === "zh" ? article.contentZh : article.content;
  const catLabel = t.blog.categories[article.category as keyof typeof t.blog.categories] ?? article.category;
  const catColor = CAT_COLORS[article.category] ?? "bg-gray-100 text-gray-600";

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

          {/* Back button */}
          <Link
            href={base + "/blog"}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-[#2980FE] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "zh" ? "返回博客" : "Back to Blog"}
          </Link>

          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className={`inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${catColor}`}>
                <Tag className="w-3 h-3" />
                {catLabel}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {date}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-gray-100 leading-tight mb-4">
              {title}
            </h1>
          </div>

          {/* Cover image */}
          <div className="w-full rounded-2xl overflow-hidden mb-8 border border-border shadow-sm">
            <img
              src={article.image}
              alt={title}
              className="w-full object-cover max-h-80"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>

          {/* Article body */}
          <article className="prose-custom">
            {renderContent(content)}
          </article>

          {/* Divider + Related articles */}
          <div className="mt-12 pt-8 border-t border-border">
            <h2 className="text-base font-bold text-foreground mb-4">
              {lang === "zh" ? "更多文章" : "More Articles"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ARTICLES.filter((a) => a.id !== article.id)
                .slice(0, 4)
                .map((a) => (
                  <Link
                    key={a.id}
                    href={base + `/blog/${a.id}`}
                    className="group flex gap-3 items-start p-3 rounded-xl border border-border hover:border-blue-200 dark:hover:border-blue-800 hover:shadow-sm transition-all"
                  >
                    <img
                      src={a.image}
                      alt=""
                      className="w-16 h-12 rounded-lg object-cover shrink-0"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground group-hover:text-[#2980FE] transition-colors leading-snug line-clamp-2">
                        {lang === "zh" ? a.titleZh : a.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{lang === "zh" ? a.dateZh : a.date}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

        </div>
      </main>
      <Footer />
    </div>
  );
}
