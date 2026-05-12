import { useState, useEffect } from "react";
import { Search, ExternalLink, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { useLang } from "@/i18n/context";
import Footer from "@/components/Footer";

interface DApp {
  id: string;
  name: string;
  desc: string;
  category: string;
  logo: string;
  url: string;
  chains: string[];
}

const MOCK_DAPPS: DApp[] = [
  { id: "1", name: "Uniswap", desc: "The leading decentralized exchange protocol", category: "defi", logo: "https://cryptologos.cc/logos/uniswap-uni-logo.png", url: "https://app.uniswap.org", chains: ["ETH"] },
  { id: "2", name: "OpenSea", desc: "The world's largest NFT marketplace", category: "nft", logo: "https://storage.googleapis.com/opensea-static/Logomark/Logomark-Blue.png", url: "https://opensea.io", chains: ["ETH"] },
  { id: "3", name: "PancakeSwap", desc: "The top DEX on BNB Chain", category: "defi", logo: "https://cryptologos.cc/logos/pancakeswap-cake-logo.png", url: "https://pancakeswap.finance", chains: ["BSC"] },
  { id: "4", name: "Aave", desc: "The most liquid protocol for lending and borrowing", category: "defi", logo: "https://cryptologos.cc/logos/aave-aave-logo.png", url: "https://app.aave.com", chains: ["ETH", "MATIC"] },
  { id: "5", name: "dYdX", desc: "Advanced decentralized derivatives exchange", category: "exchange", logo: "https://assets.coingecko.com/coins/images/17500/small/hjnIm9bV.jpg", url: "https://dydx.exchange", chains: ["ETH"] },
  { id: "6", name: "Axie Infinity", desc: "Play-to-earn NFT game", category: "game", logo: "https://cryptologos.cc/logos/axie-infinity-axs-logo.png", url: "https://axieinfinity.com", chains: ["RON"] },
  { id: "7", name: "Curve", desc: "Efficient stablecoin exchange", category: "defi", logo: "https://cryptologos.cc/logos/curve-dao-token-crv-logo.png", url: "https://curve.fi", chains: ["ETH"] },
  { id: "8", name: "SushiSwap", desc: "Multi-chain DeFi platform", category: "defi", logo: "https://cryptologos.cc/logos/sushiswap-sushi-logo.png", url: "https://www.sushi.com", chains: ["ETH", "BSC"] },
  { id: "9", name: "JustSwap", desc: "Automated token exchange on TRON", category: "exchange", logo: "https://cryptologos.cc/logos/tron-trx-logo.png", url: "https://justswap.io", chains: ["TRX"] },
  { id: "10", name: "Blur", desc: "The fastest NFT marketplace", category: "nft", logo: "https://assets.coingecko.com/coins/images/28453/small/blur.png", url: "https://blur.io", chains: ["ETH"] },
  { id: "11", name: "1inch", desc: "DEX aggregator for best swap rates", category: "defi", logo: "https://cryptologos.cc/logos/1inch-1inch-logo.png", url: "https://1inch.io", chains: ["ETH", "BSC"] },
  { id: "12", name: "Compound", desc: "Decentralized lending protocol", category: "defi", logo: "https://cryptologos.cc/logos/compound-comp-logo.png", url: "https://compound.finance", chains: ["ETH"] },
  { id: "13", name: "Lido", desc: "Liquid staking for Ethereum", category: "defi", logo: "https://cryptologos.cc/logos/lido-dao-ldo-logo.png", url: "https://lido.fi", chains: ["ETH"] },
  { id: "14", name: "Star Atlas", desc: "Epic space exploration game on Solana", category: "game", logo: "https://assets.coingecko.com/coins/images/17659/small/Icon_Reverse.png", url: "https://staratlas.com", chains: ["SOL"] },
  { id: "15", name: "Lens Protocol", desc: "Decentralized social graph", category: "social", logo: "https://assets.coingecko.com/coins/images/27694/small/lens.png", url: "https://lens.xyz", chains: ["MATIC"] },
  { id: "16", name: "Multichain", desc: "Cross-chain bridge infrastructure", category: "bridge", logo: "https://assets.coingecko.com/coins/images/22087/small/1_Wyot-SDGZuxbjdkaOeT2-A.png", url: "https://multichain.org", chains: ["ETH"] },
  { id: "17", name: "Maker", desc: "Decentralized stablecoin protocol", category: "defi", logo: "https://cryptologos.cc/logos/maker-mkr-logo.png", url: "https://makerdao.com", chains: ["ETH"] },
  { id: "18", name: "The Sandbox", desc: "Virtual gaming metaverse", category: "game", logo: "https://cryptologos.cc/logos/the-sandbox-sand-logo.png", url: "https://www.sandbox.game", chains: ["ETH"] },
];

const CATEGORIES = ["trend", "defi", "nft", "exchange", "game", "social", "bridge"] as const;

export default function DAppStore() {
  const { t } = useLang();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("trend");
  const [loading, setLoading] = useState(true);
  const [dapps, setDapps] = useState<DApp[]>([]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      let filtered = MOCK_DAPPS;
      if (category !== "trend" && category !== "all") {
        filtered = filtered.filter((d) => d.category === category);
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        filtered = filtered.filter(
          (d) =>
            d.name.toLowerCase().includes(q) ||
            d.desc.toLowerCase().includes(q)
        );
      }
      setDapps(filtered);
      setLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [category, search]);

  const categoryLabels: Record<string, string> = {
    trend: t.dappstore.categories.trend,
    defi: t.dappstore.categories.defi,
    nft: t.dappstore.categories.nft,
    exchange: t.dappstore.categories.exchange,
    game: t.dappstore.categories.game,
    social: t.dappstore.categories.social,
    bridge: t.dappstore.categories.bridge,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl font-bold text-foreground">{t.dappstore.title}</h1>
            {/* Search */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.dappstore.searchPlaceholder}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-[#2980FE]/30 focus:border-[#2980FE] transition-all"
              />
            </div>
          </div>

          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
                  category === cat
                    ? "bg-[#2980FE] text-white shadow-sm"
                    : "bg-gray-100 dark:bg-gray-800 text-muted-foreground hover:text-foreground hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>

          {/* DApp grid / loading */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
              <Layers className="w-14 h-14 mb-4 opacity-20" />
              <p className="text-sm">{t.dappstore.loading}</p>
            </div>
          ) : dapps.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
              <Search className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm">No DApps found</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {dapps.map((dapp, i) => (
                <motion.a
                  key={dapp.id}
                  href={dapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: i * 0.04 }}
                  className="group flex items-start gap-3 p-4 rounded-2xl border border-border bg-white dark:bg-gray-900 hover:shadow-md hover:border-[#2980FE]/30 transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-800 border border-border flex items-center justify-center shrink-0 overflow-hidden">
                    <img
                      src={dapp.logo}
                      alt={dapp.name}
                      className="w-8 h-8 object-contain"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        img.style.display = "none";
                        const parent = img.parentElement;
                        if (parent) {
                          parent.innerHTML = `<span class="text-lg font-bold text-gray-400">${dapp.name[0]}</span>`;
                        }
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-foreground truncate">
                        {dapp.name}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-muted-foreground shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2 leading-snug">
                      {dapp.desc}
                    </p>
                    <div className="flex gap-1 mt-2 flex-wrap">
                      {dapp.chains.map((chain) => (
                        <span
                          key={chain}
                          className="px-1.5 py-0.5 rounded text-[10px] bg-blue-50 dark:bg-blue-950/30 text-[#2980FE] font-medium"
                        >
                          {chain}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
