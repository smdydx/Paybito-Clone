import { useState } from "react";
import { TrendingUp, TrendingDown, Search } from "lucide-react";

const ALL_COINS = [
  { pair: "BTC/USD", symbol: "BTC", volume: "$19,360,085.14", change: -0.10, price: "$67,039.27" },
  { pair: "ETH/USD", symbol: "ETH", volume: "$12,552,495.72", change: 2.30, price: "$3,512.80" },
  { pair: "SOL/USD", symbol: "SOL", volume: "$22,370,392.11", change: 3.45, price: "$182.40" },
  { pair: "ADA/USD", symbol: "ADA", volume: "$8,395,230.91", change: -1.20, price: "$0.485" },
  { pair: "DOGE/USD", symbol: "DOGE", volume: "$4,625,264.62", change: 5.10, price: "$0.1658" },
  { pair: "XRP/USD", symbol: "XRP", volume: "$3,121,743.44", change: 1.80, price: "$0.6234" },
  { pair: "UNI/USD", symbol: "UNI", volume: "$2,318,496.98", change: -2.30, price: "$7.82" },
  { pair: "HBAR/USD", symbol: "HBAR", volume: "$3,226,742.16", change: 0.90, price: "$0.0852" },
  { pair: "HCX/USD", symbol: "HCX", volume: "$2,115,839.99", change: -0.07, price: "$13.96" },
  { pair: "MKR/USD", symbol: "MKR", volume: "$977,627.48", change: 4.20, price: "$2,134.50" },
  { pair: "BCH/USD", symbol: "BCH", volume: "$963,808.02", change: -0.80, price: "$437.20" },
  { pair: "LTC/USD", symbol: "LTC", volume: "$375,739.27", change: 1.20, price: "$76.43" },
  { pair: "LINK/USD", symbol: "LINK", volume: "$348,364.21", change: 2.10, price: "$13.87" },
  { pair: "ETC/USD", symbol: "ETC", volume: "$347,188.27", change: -0.50, price: "$22.14" },
  { pair: "AAVE/USD", symbol: "AAVE", volume: "$394,578.47", change: 3.20, price: "$102.30" },
  { pair: "DAI/USD", symbol: "DAI", volume: "$94,125.57", change: 0.01, price: "$1.00" },
  { pair: "SHIB/USD", symbol: "SHIB", volume: "$27,762.99", change: -1.80, price: "$0.0000248" },
  { pair: "WBTC/USD", symbol: "WBTC", volume: "$9,867.01", change: -0.12, price: "$67,021.00" },
  { pair: "DOT/USD", symbol: "DOT", volume: "$32,515.78", change: 0.60, price: "$6.34" },
  { pair: "XLM/USD", symbol: "XLM", volume: "$91,202.88", change: 1.10, price: "$0.1143" },
  { pair: "TRX/USD", symbol: "TRX", volume: "$642,279.41", change: 0.30, price: "$0.1089" },
  { pair: "BAT/USD", symbol: "BAT", volume: "$3,451.57", change: -0.90, price: "$0.2145" },
  { pair: "YFI/USD", symbol: "YFI", volume: "$227,084.84", change: 2.80, price: "$6,420.00" },
  { pair: "SNX/USD", symbol: "SNX", volume: "$20,715.78", change: -1.50, price: "$2.15" },
  { pair: "COMP/USD", symbol: "COMP", volume: "$17,722.89", change: 1.90, price: "$44.32" },
  { pair: "GRT/USD", symbol: "GRT", volume: "$16,717.14", change: 0.80, price: "$0.1784" },
  { pair: "VET/USD", symbol: "VET", volume: "$220,859.99", change: -0.30, price: "$0.0287" },
  { pair: "THETA/USD", symbol: "THETA", volume: "$25,763.72", change: 1.40, price: "$1.32" },
  { pair: "NEAR/USD", symbol: "NEAR", volume: "$27,150.90", change: 2.60, price: "$4.82" },
  { pair: "AVAX/USD", symbol: "AVAX", volume: "$4.83", change: -0.20, price: "$26.43" },
];

export default function MarketsPage() {
  const [search, setSearch] = useState("");

  const filtered = ALL_COINS.filter(
    (c) =>
      c.symbol.toLowerCase().includes(search.toLowerCase()) ||
      c.pair.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-[#0a0e1a] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-2">Markets</h1>
          <p className="text-gray-400">Live cryptocurrency prices and 24h trading volumes</p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-[#111827] border-b border-white/10 px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-8">
          {[
            { label: "24H Volume", value: "$1,215,971,366.24" },
            { label: "Active Pairs", value: "30+" },
            { label: "BTC/USD", value: "$67,039.27 ▼" },
            { label: "HCX/USD", value: "$13.96 ▼" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</div>
              <div className="text-sm font-bold text-white">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="relative mb-6 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search markets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1652f0]/30 focus:border-[#1652f0]"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-2xl border border-gray-100">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Pair</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">24H Change</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">24H Volume</th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((coin, i) => (
                <tr key={coin.pair} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-400">{i + 1}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#1652f0]/10 flex items-center justify-center text-xs font-bold text-[#1652f0]">
                        {coin.symbol[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900 text-sm">{coin.symbol}</div>
                        <div className="text-xs text-gray-400">{coin.pair}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium text-gray-900">{coin.price}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center gap-1 text-sm font-medium px-2 py-0.5 rounded-full ${
                      coin.change >= 0
                        ? "text-green-700 bg-green-50"
                        : "text-red-700 bg-red-50"
                    }`}>
                      {coin.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {coin.change >= 0 ? "+" : ""}{coin.change}%
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-gray-600">{coin.volume}</td>
                  <td className="px-6 py-4 text-right">
                    <a
                      href={`https://trade.paybito.com/view-exchange/#/?pair=${coin.symbol.toLowerCase()}-usd`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#1652f0] hover:text-blue-700 transition-colors"
                    >
                      Trade →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
