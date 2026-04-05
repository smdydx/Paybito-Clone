import { useState, useEffect } from "react";
import { Link } from "wouter";
import { TrendingUp, TrendingDown, ArrowRight, CheckCircle2, Shield, Zap, Globe, ChevronRight } from "lucide-react";

const COINS = [
  { pair: "BTC/USD", symbol: "BTC", volume: "$19,360,085.14", change: -0.10, price: "$67,039.27", color: "#F7931A" },
  { pair: "ETH/USD", symbol: "ETH", volume: "$12,552,495.72", change: 2.30, price: "$3,512.80", color: "#627EEA" },
  { pair: "SOL/USD", symbol: "SOL", volume: "$22,370,392.11", change: 3.45, price: "$182.40", color: "#9945FF" },
  { pair: "ADA/USD", symbol: "ADA", volume: "$8,395,230.91", change: -1.20, price: "$0.485", color: "#0033AD" },
  { pair: "DOGE/USD", symbol: "DOGE", volume: "$4,625,264.62", change: 5.10, price: "$0.1658", color: "#C3A634" },
  { pair: "XRP/USD", symbol: "XRP", volume: "$3,121,743.44", change: 1.80, price: "$0.6234", color: "#346AA9" },
  { pair: "UNI/USD", symbol: "UNI", volume: "$2,318,496.98", change: -2.30, price: "$7.82", color: "#FF007A" },
  { pair: "HBAR/USD", symbol: "HBAR", volume: "$3,226,742.16", change: 0.90, price: "$0.0852", color: "#00ADED" },
  { pair: "HCX/USD", symbol: "HCX", volume: "$2,115,839.99", change: -0.07, price: "$13.96", color: "#1652f0" },
  { pair: "MKR/USD", symbol: "MKR", volume: "$977,627.48", change: 4.20, price: "$2,134.50", color: "#1AAB9B" },
];

const FEATURES = [
  {
    title: "Higher Success Rates",
    desc: "Route transactions intelligently to maximize payment success across all channels.",
    icon: "✓",
  },
  {
    title: "Fewer Chargebacks",
    desc: "Advanced fraud detection and smart routing to minimize disputes.",
    icon: "🛡️",
  },
  {
    title: "Lower Processing Costs",
    desc: "Optimize routing to use the most cost-effective payment method per transaction.",
    icon: "💰",
  },
  {
    title: "Faster Settlements",
    desc: "Settle instantly in stablecoins or receive USD payouts the same day.",
    icon: "⚡",
  },
];

const HOW_IT_WORKS = [
  { step: "1", title: "Connect Platform", desc: "Integrate checkout or API" },
  { step: "2", title: "Onboard Merchants", desc: "Add and manage your merchant network seamlessly" },
  { step: "3", title: "Process Payment", desc: "Start processing transactions across multiple rails" },
  { step: "4", title: "Settle", desc: "Settle instantly in stablecoins or receive USD payouts the same day" },
];

const PLATFORM_FEATURES = [
  { title: "Operate Under Your Brand", desc: "Offer payments under your own name, domain, and experience." },
  { title: "Set Your Own Pricing", desc: "Define fees, margins, and monetization across your platform." },
  { title: "Manage Merchants", desc: "Onboard, monitor, and support businesses within your system." },
  { title: "Control Settlement Flows", desc: "Define how and when funds move across your network." },
  { title: "Expand into Financial Services", desc: "Add wallets, assets, and additional financial capabilities over time." },
  { title: "Scale as a Platform", desc: "Grow from accepting payments to operating a full financial ecosystem." },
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
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0a0e1a] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Not Every Payment Should Be Processed the Same Way
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              A payment gateway that lets you route transactions across cards, wallets and crypto — to reduce chargebacks, failures and costs.
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              <a
                href="https://trade.paybito.com/payments/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-600 transition-all hover:shadow-lg hover:shadow-blue-500/30"
              >
                Start Accepting Payments
              </a>
              <a
                href="https://myaccount.paybito.com/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
              >
                Build Your Payment Platform
              </a>
            </div>
            <p className="text-sm text-gray-400">
              No integration required — create a checkout or payment link and start accepting payments immediately
            </p>
          </div>
        </div>
      </section>

      {/* Volume & Market Table */}
      <section className="bg-[#0d1321] text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">Business owner transaction volume (last 24 hours)</p>
            <p className="text-3xl font-bold text-white">{volume}</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full market-table">
              <thead>
                <tr className="text-left border-b border-white/10">
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Pair</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Coin</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Price</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">24H Change</th>
                  <th className="pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">24H Volume</th>
                </tr>
              </thead>
              <tbody>
                {COINS.map((coin) => (
                  <tr key={coin.pair} className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="py-3 text-sm font-medium text-white">
                      <a href={`https://trade.paybito.com/view-exchange/#/?pair=${coin.symbol.toLowerCase()}-usd`} target="_blank" rel="noopener noreferrer" className="hover:text-[#1652f0] transition-colors">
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

          <div className="mt-6 text-center">
            <Link href="/markets" className="inline-flex items-center gap-2 text-[#1652f0] hover:text-blue-400 font-medium text-sm transition-colors">
              See all market activity <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pain Points */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <p className="text-sm font-semibold text-[#1652f0] uppercase tracking-wider">Different payments have different outcomes</p>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Payments Fail in Ways You Can't See
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Customers drop off, transactions get declined, and revenue is lost — without a clear reason or control.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Customers Drop Off at Checkout", desc: "Failed or limited payment options cost you conversions.", icon: "😔" },
              { title: "Payments Get Declined", desc: "Banks reject valid transactions based on risk, region, or rules.", icon: "❌" },
              { title: "Chargebacks Reverse Revenue", desc: "Payments can be disputed long after the sale is complete.", icon: "↩️" },
              { title: "You Depend on One Provider", desc: "If it fails, slows down, or blocks you — your business is affected.", icon: "⚠️" },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-xs font-bold text-[#1652f0] uppercase tracking-wider px-3 py-1 bg-blue-50 rounded-full">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Decide How Each Payment Is Handled
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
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
              <div key={item} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100">
                <CheckCircle2 className="w-5 h-5 text-[#1652f0] flex-shrink-0" />
                <span className="text-sm text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://trade.paybito.com/payments/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              See How It Works <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Live Dashboard Preview */}
      <section className="py-20 px-4 bg-[#0a0e1a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-[#1652f0] uppercase tracking-wider px-3 py-1 bg-blue-900/30 rounded-full">Payment Dashboard</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 mb-6">
                Real-Time Payment Intelligence
              </h2>
              <p className="text-gray-400 mb-8">
                Monitor every transaction in real-time. Get insights into revenue, success rates, and payment flows across all channels.
              </p>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: "Revenue", value: "$847K" },
                  { label: "Transactions", value: "12,450" },
                  { label: "Success Rate", value: "99.2%" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-white/10 rounded-xl p-4">
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                    <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-xs text-green-400 font-semibold">Live</span>
              </div>
              <div className="space-y-3">
                {[
                  { type: "BTC", method: "Brand Wallet", amount: "+$312.00", status: "Confirmed" },
                  { type: "USDT", method: "External Wallet", amount: "+$99.00", status: "Confirmed" },
                  { type: "ETH", method: "Guest Checkout", amount: "+$540.00", status: "Confirmed" },
                  { type: "USDC", method: "MetaMask", amount: "+$200.00", status: "Processing" },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1652f0]/20 flex items-center justify-center text-xs font-bold text-[#1652f0]">
                        {tx.type[0]}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-white">{tx.type}</div>
                        <div className="text-xs text-gray-500">{tx.method}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-green-400">{tx.amount}</div>
                      <div className="text-xs text-gray-500">{tx.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* From Deployment to Scale */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-xs font-bold text-[#1652f0] uppercase tracking-wider px-3 py-1 bg-blue-50 rounded-full">How It Works</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            From Deployment to Scale in Four Steps
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-xl mx-auto">
            A streamlined onboarding process designed to get your infrastructure operational quickly.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.step} className="relative">
                <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-full bg-[#1652f0] text-white flex items-center justify-center font-bold text-lg mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-sm text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Build Your Payment Platform */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#1652f0] to-[#0d3db3] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-xs font-bold text-blue-200 uppercase tracking-wider px-3 py-1 bg-white/10 rounded-full">Build Your Payment Platform</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
            Go Beyond Payments — Run Your Own Platform
          </h2>
          <p className="text-center text-blue-100 mb-12 max-w-2xl mx-auto">
            Start by accepting payments. Expand into a fully branded payment and financial system — under your control.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {PLATFORM_FEATURES.map((f) => (
              <div key={f.title} className="p-6 bg-white/10 rounded-2xl hover:bg-white/20 transition-all">
                <CheckCircle2 className="w-6 h-6 text-blue-200 mb-3" />
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-blue-100">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://myaccount.paybito.com/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1652f0] font-bold rounded-xl hover:bg-blue-50 transition-all"
            >
              Build Your Payment Platform <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Extend Beyond Payments */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-4">
            <span className="text-xs font-bold text-[#1652f0] uppercase tracking-wider px-3 py-1 bg-blue-50 rounded-full">Expand Further</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-4">
            Extend Beyond Payments — When You're Ready
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Once you control how payments work, you can expand into additional financial capabilities — without rebuilding your system.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Spot Trading", desc: "High-performance matching engine", icon: "📈" },
              { title: "Liquidity Integration", desc: "Deep pools across major markets", icon: "💧" },
              { title: "Market Connectivity", desc: "Connect to global trading venues", icon: "🌐" },
              { title: "Futures Trading", desc: "Enjoy higher bottom line and hedge risks", icon: "📊" },
              { title: "Crypto Loan", desc: "Get instant loans using your crypto assets as collateral", icon: "🏦" },
              { title: "OTC Trading", desc: "Execute high-volume trades with privacy and efficiency", icon: "🤝" },
            ].map((item) => (
              <div key={item.title} className="p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 bg-[#0a0e1a] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
          <p className="text-gray-400 mb-8">
            Join thousands of businesses using PayBitoPro to process payments globally.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://trade.paybito.com/payments/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#1652f0] text-white font-bold rounded-xl hover:bg-blue-600 transition-all"
            >
              Start Accepting Payments
            </a>
            <Link
              href="/contact-us"
              className="px-8 py-4 border border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
