import { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  TrendingUp, TrendingDown, ArrowRight, CheckCircle2,
  Shield, Zap, Globe, Star
} from "lucide-react";

const COINS = [
  { pair: "ETC/USD", symbol: "ETC", volume: "$347,188.27", change: 0.80, price: "$26.45", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/etc.png" },
  { pair: "ETH/USD", symbol: "ETH", volume: "$12,552,495.72", change: 2.30, price: "$3,512.80", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/ether.svg" },
  { pair: "HCX/USD", symbol: "HCX", volume: "$2,115,839.99", change: -0.07, price: "$13.96", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/hcx.png" },
  { pair: "BCH/USD", symbol: "BCH", volume: "$963,808.02", change: 1.10, price: "$463.20", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/bitcoin-cash.svg" },
  { pair: "XRP/USD", symbol: "XRP", volume: "$3,121,743.44", change: 1.80, price: "$0.6234", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/xrp.png" },
  { pair: "LTC/USD", symbol: "LTC", volume: "$375,739.27", change: -0.40, price: "$84.72", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/litecoin.svg" },
  { pair: "ADA/USD", symbol: "ADA", volume: "$8,395,230.91", change: -1.20, price: "$0.485", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/ada.png" },
  { pair: "SOL/USD", symbol: "SOL", volume: "$22,370,392.11", change: 3.45, price: "$182.40", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/sol.png" },
  { pair: "DOGE/USD", symbol: "DOGE", volume: "$4,625,264.62", change: 5.10, price: "$0.1658", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/doge.png" },
  { pair: "BTC/USD", symbol: "BTC", volume: "$19,360,085.14", change: -0.10, price: "$67,039.27", icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/bitcoin.svg" },
];

const REVIEWS = [
  { platform: "Trustpilot", name: "Joshua S. Smith", date: "June 05, 2025", title: "The Support Helped Get Everything Set…", text: "The Support helped get everything set up without making things harder on me. As long-term support will indeed enable my company to create a view of inspiration for everyone moving forward 😀" },
  { platform: "G2", name: "Brian S", date: "April 8, 2025", title: "Had A Pleasant Experience", text: "I sincerely appreciate PayBitoPro for playing a crucial role in establishing my business. The platform made the entire journey effortless and hassle-free." },
  { platform: "Trustpilot", name: "J Breezy", date: "June 04, 2025", title: "Great Customer Service", text: "Great customer service. Very informative and helpful with my website deployment. I look forward to this opportunity in the future." },
  { platform: "SourceForge", name: "Chris Hasson", date: "November 27, 2024", title: "User-Friendly Interface with Impressive Security", text: "I've been using PayBitoPro for a few months now, and the platform's user-friendly interface has made trading a breeze." },
  { platform: "Trustpilot", name: "TomCo", date: "July 03, 2025", title: "The PayBito People were Great Getting…", text: "The PayBito People were great getting me set up & running Very Helpful." },
  { platform: "G2", name: "Ritaja M.", date: "May 13, 2024", title: "Unique Platform For Cryptocurrency Trading", text: "I appreciate the clean layout and straightforward design, which makes trading hassle-free." },
];

const PLATFORM_COLOR: Record<string, string> = {
  Trustpilot: "#00b67a",
  G2: "#ff492c",
  SourceForge: "#ff6600",
};

const COMPLIANCE_FLAGS = [
  { country: "Australia", url: "https://www.paybito.com/wp-content/uploads/2024/05/australia.png" },
  { country: "United Arab Emirates", url: "https://www.paybito.com/wp-content/uploads/2024/07/uae-flag-150-150.png" },
  { country: "Singapore", url: "https://www.paybito.com/wp-content/uploads/2024/05/singapore.png" },
  { country: "Rest of the World", url: "https://www.paybito.com/wp-content/uploads/2024/05/Rest-of-the-World.png" },
  { country: "United States", url: "https://www.paybito.com/wp-content/uploads/2024/06/pngtree-american-flag-usa-circle-icon-png-image_4742100.png" },
  { country: "United Kingdom", url: "https://www.paybito.com/wp-content/uploads/2024/05/united-kingdom.png" },
  { country: "European Union", url: "https://www.paybito.com/wp-content/uploads/2024/05/european-union.png" },
  { country: "India", url: "https://www.paybito.com/wp-content/uploads/2024/05/india.png" },
];

export default function HomePage() {
  const [volume, setVolume] = useState("$1,215,971,366.24");

  useEffect(() => {
    const interval = setInterval(() => {
      const base = 1215971366;
      const rand = Math.floor(Math.random() * 2000000 - 1000000);
      setVolume(`$${(base + rand).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-[#0a0e1a] via-[#0d1530] to-[#0a0e1a] text-white py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight">
              Not Every Payment Should Be Processed the Same Way
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed">
              A payment gateway that lets you route transactions across cards, wallets and crypto — to reduce chargebacks, failures and costs.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="https://trade.paybito.com/payments/" target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-[#1244d6] transition-all hover:shadow-lg hover:shadow-blue-500/30">
                Start Accepting Payments
              </a>
              <a href="https://myaccount.paybito.com/signin?continue=https%3A%2F%2Flaunch-platform.paybito.com%2F&app=Launch%20platform"
                target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
                Build Your Payment Platform
              </a>
            </div>
            <p className="text-sm text-gray-400">
              No integration required — create a checkout or payment link and start accepting payments immediately
            </p>
          </div>
        </div>
      </section>

      {/* ── VOLUME & MARKET TABLE ─────────────────────────── */}
      <section className="bg-[#0d1321] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Business owner transaction volume (last 24 hours)</p>
          <p className="text-3xl font-bold text-white mb-8">{volume}</p>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Pair</th>
                  <th className="pb-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Coin</th>
                  <th className="pb-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Price</th>
                  <th className="pb-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">24H Change</th>
                  <th className="pb-3 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">24H Volume</th>
                </tr>
              </thead>
              <tbody>
                {COINS.map((coin) => (
                  <tr key={coin.pair} className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="py-3">
                      <a href={`https://trade.paybito.com/view-exchange/#/?pair=${coin.symbol.toLowerCase()}-usd`}
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-white hover:text-[#1652f0] transition-colors">
                        <img src={coin.icon} alt={coin.symbol} className="w-5 h-5 rounded-full object-contain" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                        {coin.pair}
                      </a>
                    </td>
                    <td className="py-3 text-sm font-bold text-white">{coin.symbol}</td>
                    <td className="py-3 text-sm text-right text-white">{coin.price}</td>
                    <td className={`py-3 text-sm text-right font-medium ${coin.change >= 0 ? "text-green-400" : "text-red-400"}`}>
                      <span className="flex items-center justify-end gap-1">
                        {coin.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                        {coin.change >= 0 ? "+" : ""}{coin.change}%
                      </span>
                    </td>
                    <td className="py-3 text-sm text-right text-gray-300">{coin.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center gap-8 pt-4 border-t border-white/10">
            <div>
              <p className="text-xs text-gray-400">BTC/USD</p>
              <p className="text-sm font-bold text-white">$67,039.27 <span className="text-red-400 text-xs">-0.10%</span></p>
            </div>
            <div>
              <p className="text-xs text-gray-400">HCX/USD</p>
              <p className="text-sm font-bold text-white">$13.96 <span className="text-red-400 text-xs">-0.07%</span></p>
            </div>
            <div className="ml-auto">
              <Link href="/markets" className="inline-flex items-center gap-2 text-[#1652f0] hover:text-blue-400 font-medium text-sm transition-colors">
                See all market activity <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUTCOMES BANNER ──────────────────────────────── */}
      <section className="bg-[#0a0e1a] border-y border-white/10 py-5 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center gap-8 flex-wrap text-sm font-medium">
          {["Higher Success Rates", "Fewer Chargebacks", "Lower Processing Costs", "Faster Settlements", "Global Payment Coverage"].map((item) => (
            <span key={item} className="flex items-center gap-2 text-gray-300 whitespace-nowrap">
              <CheckCircle2 className="w-4 h-4 text-[#1652f0]" /> {item}
            </span>
          ))}
          <span className="flex items-center gap-2 text-red-400 whitespace-nowrap">
            ✗ Lost Revenue at Checkout
          </span>
        </div>
      </section>

      {/* ── PAYMENTS FAIL ────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-sm font-semibold text-[#1652f0] uppercase tracking-wider mb-4">
            Different payments have different outcomes — route them based on what works best.
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Payments Fail in Ways You Can't See
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Customers drop off, transactions get declined, and revenue is lost — without a clear reason or control.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Customers Drop Off at Checkout", desc: "Failed or limited payment options cost you conversions." },
              { title: "Payments Get Declined", desc: "Banks reject valid transactions based on risk, region, or rules." },
              { title: "Chargebacks Reverse Revenue", desc: "Payments can be disputed long after the sale is complete." },
              { title: "You Depend on One Provider", desc: "If it fails, slows down, or blocks you — your business is affected." },
            ].map((item, i) => (
              <div key={item.title} className="p-6 rounded-2xl bg-gray-50 border border-gray-200 hover:border-[#1652f0]/30 hover:shadow-lg transition-all">
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-4 text-xl">
                  {["😔", "❌", "↩️", "⚠️"][i]}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-[15px]">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS — ROUTING ───────────────────────── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Decide How Each Payment Is Handled
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Not every payment should follow the same path. Set simple rules to route transactions across cards, wallets, and crypto — based on what works best.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {[
              "Route payments based on risk",
              "Retry failed transactions with alternative methods",
              "Optimize for cost and success rate",
              "Adapt by customer, region, or behavior",
              "Use different methods based on transaction type",
              "Improve success rates without changing checkout",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-[#1652f0] flex-shrink-0" />
                <span className="text-sm text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="https://trade.paybito.com/payments/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-[#1244d6] transition-colors">
              See How It Works <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── PAYMENT DASHBOARD ────────────────────────────── */}
      <section className="py-20 px-4 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-bold text-[#1652f0] uppercase tracking-widest px-3 py-1 bg-blue-900/30 rounded-full mb-4">Payment Dashboard</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Real-Time Payment Intelligence</h2>
              <p className="text-gray-400 mb-8">Monitor every transaction in real-time. Get insights into revenue, success rates, and payment flows across all channels.</p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Revenue", value: "$847K" },
                  { label: "Transactions", value: "12,450" },
                  { label: "Success Rate", value: "99.2%" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/10 rounded-xl p-4 border border-white/10">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-xs text-green-400 font-semibold uppercase tracking-wider">Live</span>
              </div>
              <div className="space-y-3">
                {[
                  { type: "BTC", method: "Brand Wallet", amount: "+$312.00", status: "Confirmed" },
                  { type: "USDT", method: "External Wallet", amount: "+$99.00", status: "Confirmed" },
                  { type: "ETH", method: "Guest Checkout", amount: "+$540.00", status: "Confirmed" },
                  { type: "USDC", method: "MetaMask", amount: "+$200.00", status: "Processing" },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#1652f0]/20 flex items-center justify-center text-xs font-bold text-[#1652f0]">{tx.type[0]}</div>
                      <div>
                        <div className="text-[13px] font-semibold text-white">{tx.type}</div>
                        <div className="text-xs text-gray-500">{tx.method}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[13px] font-bold text-green-400">{tx.amount}</div>
                      <div className="text-xs text-gray-500">{tx.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4-STEP ONBOARDING ─────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            From Deployment to Scale in Four Steps
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
            A streamlined onboarding process designed to get your infrastructure operational quickly.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "1", title: "Connect Platform", desc: "Integrate checkout or API" },
              { step: "2", title: "Onboard Merchants", desc: "Add and manage your merchant network seamlessly" },
              { step: "3", title: "Process Payment", desc: "Start processing transactions across multiple rails" },
              { step: "4", title: "Settle", desc: "Settle instantly in stablecoins or receive USD payouts the same day" },
            ].map((s) => (
              <div key={s.step} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-full bg-[#1652f0] text-white flex items-center justify-center font-bold text-lg mb-4">{s.step}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BUILD YOUR PAYMENT PLATFORM ───────────────────── */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1652f0] to-[#0d3db3] text-white">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-blue-200 uppercase tracking-widest mb-4">Build Your Payment Platform</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Go Beyond Payments — Run Your Own Platform
          </h2>
          <p className="text-center text-blue-100 mb-12 max-w-2xl mx-auto">
            Start by accepting payments. Expand into a fully branded payment and financial system — under your control.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {[
              { title: "Operate Under Your Brand", desc: "Offer payments under your own name, domain, and experience." },
              { title: "Set Your Own Pricing", desc: "Define fees, margins, and monetization across your platform." },
              { title: "Manage Merchants", desc: "Onboard, monitor, and support businesses within your system." },
              { title: "Control Settlement Flows", desc: "Define how and when funds move across your network." },
              { title: "Expand into Financial Services", desc: "Add wallets, assets, and additional financial capabilities over time." },
              { title: "Scale as a Platform", desc: "Grow from accepting payments to operating a full financial ecosystem." },
            ].map((f) => (
              <div key={f.title} className="p-6 bg-white/10 rounded-2xl border border-white/10 hover:bg-white/20 transition-all">
                <CheckCircle2 className="w-6 h-6 text-blue-200 mb-3" />
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-blue-100">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="https://myaccount.paybito.com/signin?continue=https%3A%2F%2Flaunch-platform.paybito.com%2F&app=Launch%20platform"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1652f0] font-bold rounded-xl hover:bg-blue-50 transition-all shadow-lg">
              Build Your Payment Platform <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* ── EXTEND BEYOND PAYMENTS ────────────────────────── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">Expand Further</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Extend Beyond Payments — When You're Ready
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Once you control how payments work, you can expand into additional financial capabilities — without rebuilding your system.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { title: "Spot Trading", desc: "High-performance matching engine" },
              { title: "Liquidity Integration", desc: "Deep pools across major markets" },
              { title: "Market Connectivity", desc: "Connect to global trading venues" },
              { title: "Futures Trading", desc: "Enjoy higher bottom line and hedge risks" },
              { title: "Crypto Loan", desc: "Get instant loans using your crypto assets" },
              { title: "Web3 Dex Wallet", desc: "Secure decentralized wallets for your assets" },
              { title: "Custody Support", desc: "Secure multi-sig asset custody" },
              { title: "Options Trading", desc: "Trade European Vanilla Options" },
              { title: "Earn Interest", desc: "Make your cryptos work for you" },
              { title: "Launch ICO", desc: "Launch your own ICO" },
              { title: "DApps", desc: "Build your own DApps" },
              { title: "NFT Marketplace", desc: "Find the most useful NFTs here" },
              { title: "Portfolio Management", desc: "Create your investment portfolio" },
              { title: "Asset Management", desc: "Delegate trading activity to asset managers" },
              { title: "Mining Pool", desc: "Get more rewards via shared liquidity pool" },
            ].map((item) => (
              <div key={item.title} className="p-4 bg-white rounded-xl border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                <h3 className="font-semibold text-gray-900 text-[13px] mb-1">{item.title}</h3>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="https://www.paybito.com/launch-your-exchange/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-[#1244d6] transition-colors">
              Launch Full Financial Services <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── EXCHANGE ORDER BOOK ──────────────────────────── */}
      <section className="py-20 px-4 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <span className="inline-block text-xs font-bold text-[#1652f0] uppercase tracking-widest px-3 py-1 bg-blue-900/30 rounded-full mb-4">Advanced Capabilities</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Launch Digital Assets — If Your Business Needs It
              </h2>
              <p className="text-gray-400 mb-8">
                Extend your platform with tokenized assets and crypto-native capabilities — without building separate infrastructure.
              </p>
              <div className="space-y-6">
                {[
                  { title: "Token Creation", desc: "Design and deploy custom tokens with configurable parameters, supply management, and governance structures." },
                  { title: "Asset Lifecycle", desc: "Manage the complete lifecycle from issuance through distribution, trading, and compliance reporting." },
                  { title: "Distribution Tools", desc: "Built-in tools for token distribution, airdrops, vesting schedules, and investor management." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-[#1652f0] mt-2 shrink-0"></div>
                    <div>
                      <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mt-4">
                {["Create", "Verify", "Distribute", "Manage"].map((step) => (
                  <span key={step} className="px-3 py-1.5 text-xs font-semibold bg-white/10 text-gray-300 rounded-lg border border-white/10">{step}</span>
                ))}
              </div>
            </div>

            {/* Order Book */}
            <div className="bg-[#0d1321] border border-white/10 rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <span className="text-white font-bold text-sm">BTC / USDT</span>
                <span className="text-2xl font-bold text-white">$69,000</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-white/10">
                <div className="p-4">
                  <p className="text-xs font-semibold text-green-400 mb-3 uppercase tracking-wider">Bids</p>
                  {[["68,985.86", "0.244"], ["68,997.18", "0.219"], ["68,982.6", "0.756"], ["68,982.53", "0.686"], ["68,987.21", "0.188"], ["68,989.77", "0.717"], ["68,987.4", "0.095"], ["68,990.41", "0.344"]].map(([price, qty], i) => (
                    <div key={i} className="flex justify-between py-0.5 text-xs">
                      <span className="text-green-400">{price}</span>
                      <span className="text-gray-400">{qty}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-red-400 mb-3 uppercase tracking-wider">Asks</p>
                  {[["69,010.04", "0.644"], ["69,011.29", "0.700"], ["69,018.15", "0.111"], ["69,009.87", "0.727"], ["69,004.3", "0.070"], ["69,003.93", "0.990"], ["69,009.42", "0.064"], ["69,011.9", "0.892"]].map(([price, qty], i) => (
                    <div key={i} className="flex justify-between py-0.5 text-xs">
                      <span className="text-red-400">{price}</span>
                      <span className="text-gray-400">{qty}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 p-4 border-t border-white/10">
                <button className="py-2.5 bg-green-500 hover:bg-green-400 text-white text-sm font-semibold rounded-lg transition-colors">Buy BTC</button>
                <button className="py-2.5 bg-red-500 hover:bg-red-400 text-white text-sm font-semibold rounded-lg transition-colors">Sell BTC</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PLATFORM — RUN EVERYTHING IN ONE PLACE ────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">Platform</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Run Payments and Everything Around Them — In One Place
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Payments, routing, and financial capabilities — all connected, so you don't have to stitch multiple tools together.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                label: "Core Infrastructure",
                color: "blue",
                items: [
                  { name: "Payments", sub: "Processing engine", href: "/crypto-payment-gateway" },
                  { name: "Exchange", sub: "Trading platform", href: "/view-exchange" },
                  { name: "Asset Issuance", sub: "Token creation", href: "/white-label" },
                ]
              },
              {
                label: "Growth & Distribution",
                color: "green",
                items: [
                  { name: "Affiliate System", sub: "Referral engine", href: "/exchange" },
                  { name: "Teamups", sub: "Partnerships", href: "#" },
                  { name: "BitoCircle", sub: "Community", href: "#" },
                ]
              },
              {
                label: "Operations",
                color: "purple",
                items: [
                  { name: "BitoDesk", sub: "Support platform", href: "#" },
                  { name: "SalesBito", sub: "CRM & sales", href: "#" },
                  { name: "BitoHRIS", sub: "HR management", href: "#" },
                  { name: "BitoBooks", sub: "Accounting", href: "#" },
                  { name: "BitoLink", sub: "URL management", href: "#" },
                ]
              },
            ].map((group) => (
              <div key={group.label}>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">{group.label}</p>
                <div className="space-y-2">
                  {group.items.map((item) => (
                    <Link key={item.name} href={item.href}
                      className="flex items-start gap-3 p-3 rounded-xl border border-gray-100 hover:border-[#1652f0]/30 hover:bg-blue-50/50 transition-all group">
                      <div>
                        <p className="text-[13px] font-semibold text-gray-900 group-hover:text-[#1652f0] transition-colors">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.sub}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APP STORE ─────────────────────────────────────── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">Extensions</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            App Store for Your Payment Platform
          </h2>
          <p className="text-center text-gray-500 mb-10 max-w-2xl mx-auto">
            Extend your platform with pre-built integrations and third-party applications. Browse, install, and configure apps to add new capabilities to your infrastructure.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["Payments", "Analytics", "Security", "Compliance", "Trading", "Identity"].map((cat) => (
              <span key={cat} className="px-4 py-2 text-sm font-medium bg-white border border-gray-200 rounded-full text-gray-700 hover:border-[#1652f0] hover:text-[#1652f0] cursor-pointer transition-colors">
                {cat}
              </span>
            ))}
          </div>
          <div className="text-center">
            <a href="https://apps.paybito.com/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-[#1244d6] transition-colors">
              Explore App Store <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── WHO WE SERVE ─────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">Who We Serve</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Built for businesses who want control.
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            PayBito powers businesses that need infrastructure-level control over their financial operations.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Merchants", desc: "Accept payments globally with zero chargeback and no rolling reserves", num: "01" },
              { title: "Payment Providers", desc: "Infrastructure for PSPs, acquirers, and payment facilitators", num: "02" },
              { title: "Trading Platforms", desc: "White-label exchange infrastructure with deep liquidity", num: "03" },
              { title: "Digital Asset Businesses", desc: "End-to-end solutions for token issuers and digital asset managers", num: "04" },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-lg transition-all">
                <p className="text-4xl font-bold text-gray-100 mb-4">{item.num}</p>
                <h3 className="font-semibold text-gray-900 mb-2 text-[15px]">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY DIFFERENT ────────────────────────────────── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">Why Different</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Built for Advanced Financial Operations
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Unlike generic platforms, PayBito is purpose-built for businesses that need infrastructure-level control over their financial operations.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Self Branding", desc: "Complete white-label customization — your brand, your identity, your platform experience.", icon: "🎨" },
              { title: "Infrastructure Control", desc: "Full control over configuration, economics, and operational parameters.", icon: "⚙️" },
              { title: "Scalability", desc: "Enterprise-grade infrastructure that scales with your transaction volumes.", icon: "📈" },
              { title: "Complex Environments", desc: "Built to handle multi-entity, multi-currency, multi-jurisdiction operations.", icon: "🌐" },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-lg transition-all">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── USE CASES ────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">Use Cases</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
            Powering Diverse Financial Operations
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { num: "01", title: "High-risk merchants", desc: "Designed for merchants with elevated risk profiles and demanding payment requirements." },
              { num: "02", title: "Payment providers", desc: "Launch and operate your payment service business with full control under your own brand." },
              { num: "03", title: "Exchange operators", desc: "Operate a fully integrated digital asset exchange with trading, wallets, and settlement infrastructure under your brand." },
              { num: "04", title: "Launch asset ecosystems", desc: "Create, distribute, and manage digital asset ecosystems." },
            ].map((item) => (
              <div key={item.num} className="flex gap-6 p-6 rounded-2xl border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                <span className="text-4xl font-bold text-gray-100 shrink-0">{item.num}</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMPLIANCE ───────────────────────────────────── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-10">
            Built With Compliance at the Core
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {COMPLIANCE_FLAGS.map((flag) => (
              <div key={flag.country} className="flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gray-200 group-hover:border-[#1652f0] transition-colors">
                  <img src={flag.url} alt={flag.country} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                </div>
                <span className="text-xs text-gray-600 font-medium text-center max-w-[80px] group-hover:text-[#1652f0] transition-colors">{flag.country}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MOBILE APP ───────────────────────────────────── */}
      <section className="py-20 px-4 bg-[#0a0e1a] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-xs font-bold text-[#1652f0] uppercase tracking-widest px-3 py-1 bg-blue-900/30 rounded-full mb-4">Mobile App</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Manage Payments and Financial Operations, Anywhere
              </h2>
              <p className="text-gray-400 mb-8">
                Monitor transactions, track settlements, manage merchants, and oversee your financial operations — all from your mobile device.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {["Real-Time Transaction Monitoring", "Trading & Asset Management", "Settlement Tracking", "Merchant Dashboard", "Instant Payment Alerts", "Biometric Access"].map((f) => (
                  <div key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-[#1652f0] shrink-0" /> {f}
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <a href="https://apps.apple.com/us/app/trading-terminal-trade-crypto/id6468268578" target="_blank" rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors flex items-center gap-2">
                  🍎 App Store
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.hashcash.tradingterminal" target="_blank" rel="noopener noreferrer"
                  className="px-5 py-3 bg-white/10 border border-white/20 rounded-xl text-sm font-semibold hover:bg-white/20 transition-colors flex items-center gap-2">
                  🤖 Google Play
                </a>
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 flex flex-col items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-[#1652f0]/20 flex items-center justify-center">
                <Globe className="w-10 h-10 text-[#1652f0]" />
              </div>
              <div className="grid grid-cols-3 gap-4 w-full text-center">
                {[{ v: "100+", l: "Countries Supported" }, { v: "3 Min", l: "Platform setup" }, { v: "24/7", l: "Expert Support" }].map((s) => (
                  <div key={s.l}>
                    <p className="text-2xl font-bold text-white">{s.v}</p>
                    <p className="text-xs text-gray-400 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
              <a href="https://myaccount.paybito.com/signup?continue=https%3A%2F%2Flaunch-platform.paybito.com%2F&app=Launch%20platform"
                target="_blank" rel="noopener noreferrer"
                className="w-full py-3 bg-[#1652f0] text-white font-bold rounded-xl hover:bg-[#1244d6] transition-colors text-center">
                Get Started
              </a>
              <p className="text-xs text-gray-500 text-center">Launch your platform in minutes</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-3">
            See How Clients Rate Us on Review Sites Such as Trustpilot, G2, and SourceForge
          </h2>
          <p className="text-center text-gray-500 mb-10">Trusted by thousands of businesses worldwide</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <div key={i} className="p-6 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold" style={{ color: PLATFORM_COLOR[review.platform] }}>{review.platform}</span>
                  <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}</div>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-[14px]">{review.title}</h3>
                <p className="text-xs text-gray-500 mb-3">{review.name} · {review.date}</p>
                <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── INFRASTRUCTURE RELIABILITY ───────────────────── */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <span className="block text-center text-xs font-bold text-[#1652f0] uppercase tracking-widest mb-4">Why PayBito</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Infrastructure Designed for Reliability
          </h2>
          <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
            Enterprise-grade foundation built to handle the demands of modern financial operations.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              { title: "Security", desc: "Multi-layered security with encryption, multi-sig custody, and continuous monitoring.", icon: <Shield className="w-6 h-6 text-[#1652f0]" /> },
              { title: "Integration", desc: "Comprehensive APIs and SDKs for seamless integration with existing systems.", icon: <Zap className="w-6 h-6 text-[#1652f0]" /> },
              { title: "Scalability", desc: "Infrastructure that grows with your business from startup to enterprise scale.", icon: <TrendingUp className="w-6 h-6 text-[#1652f0]" /> },
              { title: "Support", desc: "Dedicated support with deep expertise in payments and digital asset infrastructure.", icon: <Globe className="w-6 h-6 text-[#1652f0]" /> },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl bg-white border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Testimonial Quote */}
          <div className="max-w-3xl mx-auto bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
            <p className="text-4xl text-[#1652f0] font-serif mb-4">"</p>
            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              PayBito enabled us to deploy our payment infrastructure in weeks instead of months. The white-label capabilities and comprehensive API suite gave us everything we needed to launch our branded platform with full operational control.
            </p>
            <div>
              <p className="font-semibold text-gray-900">Director of Operations</p>
              <p className="text-sm text-gray-500">Finserv</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────── */}
      <section className="py-20 px-4 bg-white" id="pricing">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">Pricing Model</h2>
          <p className="text-center text-gray-500 mb-12">Simple, transparent pricing built for flexibility.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl border-2 border-gray-200 hover:border-[#1652f0]/40 transition-all">
              <h3 className="text-xl font-bold text-gray-900 mb-2">BitoPay Processor</h3>
              <p className="text-4xl font-bold text-[#1652f0] mb-6">1% <span className="text-base font-normal text-gray-500">per transaction</span></p>
              <ul className="space-y-3">
                {["Flat 1% transaction fee", "No subscription required"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-[#1652f0] shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <a href="https://trade.paybito.com/payments/" target="_blank" rel="noopener noreferrer"
                className="mt-8 block text-center py-3 border-2 border-[#1652f0] text-[#1652f0] font-semibold rounded-xl hover:bg-blue-50 transition-colors">
                Start Processing
              </a>
            </div>
            <div className="p-8 rounded-2xl border-2 border-[#1652f0] bg-blue-50/30 relative">
              <span className="absolute top-4 right-4 px-3 py-1 bg-[#1652f0] text-white text-xs font-bold rounded-full">Popular</span>
              <h3 className="text-xl font-bold text-gray-900 mb-2">PayBito Operators</h3>
              <p className="text-4xl font-bold text-[#1652f0] mb-6">Custom <span className="text-base font-normal text-gray-500">subscription</span></p>
              <ul className="space-y-3">
                {["Subscription-based model", "Fully self-branded platform", "Complete revenue control"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <CheckCircle2 className="w-5 h-5 text-[#1652f0] shrink-0" /> {item}
                  </li>
                ))}
              </ul>
              <a href="https://myaccount.paybito.com/signup" target="_blank" rel="noopener noreferrer"
                className="mt-8 block text-center py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-[#1244d6] transition-colors">
                Operate Under Your Brand
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────── */}
      <section className="py-20 px-4 bg-[#0a0e1a] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Power Your Financial Infrastructure</h2>
          <p className="text-gray-400 mb-10 text-lg">Join thousands of businesses using PayBitoPro to process payments globally.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://trade.paybito.com/payments/" target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 bg-[#1652f0] text-white font-bold rounded-xl hover:bg-[#1244d6] transition-all hover:shadow-lg hover:shadow-blue-500/30">
              Start Processing Payments
            </a>
            <a href="https://myaccount.paybito.com/signup" target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 border border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all">
              Operate Under Your Brand
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
