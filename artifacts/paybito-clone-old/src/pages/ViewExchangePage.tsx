import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

const PAIRS = ["BTC/USDT", "ETH/USDT", "SOL/USDT", "ADA/USDT", "XRP/USDT", "DOGE/USDT"];

const ORDER_BOOK_DATA = [
  { amount: "0.412000", price: "67171.842401", total: "27674.799069" },
  { amount: "0.633000", price: "67171.821082", total: "42519.762745" },
  { amount: "0.396200", price: "67171.775965", total: "26613.457637" },
  { amount: "0.300000", price: "67171.493528", total: "20151.448058" },
  { amount: "0.300000", price: "67171.447136", total: "20151.434141" },
  { amount: "0.245900", price: "67171.351027", total: "16517.435218" },
  { amount: "0.830000", price: "67171.293582", total: "55752.173673" },
  { amount: "0.808000", price: "67171.143377", total: "54274.283849" },
  { amount: "0.383000", price: "67169.845333", total: "25726.050763" },
  { amount: "0.417500", price: "67169.487659", total: "28043.261098" },
];

const BID_DATA = [
  { amount: "0.500000", price: "67155.877823", total: "33577.938912" },
  { amount: "0.570000", price: "67155.831733", total: "38278.824088" },
  { amount: "0.620900", price: "67155.555297", total: "41696.884284" },
  { amount: "0.650000", price: "67155.473723", total: "43651.057920" },
  { amount: "0.780000", price: "67155.342335", total: "52381.167021" },
  { amount: "0.900000", price: "67141.878623", total: "60427.690761" },
  { amount: "0.197700", price: "67141.626091", total: "13273.899478" },
  { amount: "0.700000", price: "67141.365730", total: "46998.956011" },
  { amount: "0.834000", price: "67137.440153", total: "55992.625088" },
  { amount: "0.570000", price: "67137.396656", total: "38268.316094" },
];

const RECENT_TRADES = [
  { time: "11:15:23", price: "67165.32", amount: "0.1250", type: "buy" },
  { time: "11:15:19", price: "67163.15", amount: "0.0820", type: "sell" },
  { time: "11:15:14", price: "67168.90", amount: "0.3410", type: "buy" },
  { time: "11:15:09", price: "67161.44", amount: "0.0612", type: "sell" },
  { time: "11:15:03", price: "67170.22", amount: "0.9800", type: "buy" },
  { time: "11:14:58", price: "67158.75", amount: "0.2200", type: "sell" },
  { time: "11:14:52", price: "67164.10", amount: "0.1050", type: "buy" },
  { time: "11:14:47", price: "67155.30", amount: "0.4400", type: "sell" },
];

export default function ViewExchangePage() {
  const [selectedPair, setSelectedPair] = useState("BTC/USDT");
  const [orderType, setOrderType] = useState<"limit" | "market">("limit");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [price, setPrice] = useState("67165.00");
  const [amount, setAmount] = useState("");

  return (
    <div className="min-h-screen bg-[#0d1321] text-white">
      {/* Top Bar */}
      <div className="bg-[#111827] border-b border-white/10 px-4 py-3">
        <div className="max-w-full flex flex-wrap items-center gap-4">
          {PAIRS.map((pair) => (
            <button
              key={pair}
              onClick={() => setSelectedPair(pair)}
              className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${
                selectedPair === pair
                  ? "bg-[#1652f0] text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {pair}
            </button>
          ))}
        </div>
      </div>

      {/* Price Bar */}
      <div className="bg-[#111827] border-b border-white/10 px-4 py-3">
        <div className="flex flex-wrap items-center gap-8">
          <div>
            <div className="text-2xl font-bold text-white">67,165.32</div>
            <div className="flex items-center gap-1 text-red-400 text-sm">
              <TrendingDown className="w-3 h-3" />
              <span>-0.10%</span>
            </div>
          </div>
          {[
            { label: "24h High", value: "68,421.50" },
            { label: "24h Low", value: "66,102.30" },
            { label: "24h Volume", value: "19,360,085.14" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-xs text-gray-400">{stat.label}</div>
              <div className="text-sm font-medium text-white">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Exchange Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-0 h-[calc(100vh-160px)]">
        {/* Order Book */}
        <div className="bg-[#111827] border-r border-white/10 flex flex-col">
          <div className="px-3 py-2 border-b border-white/10">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Order Book</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {/* Asks */}
            <div>
              <div className="grid grid-cols-3 px-3 py-1.5 text-xs font-medium text-gray-500">
                <span>Amount</span>
                <span className="text-center">Price</span>
                <span className="text-right">Total</span>
              </div>
              {ORDER_BOOK_DATA.map((row, i) => (
                <div key={i} className="grid grid-cols-3 px-3 py-0.5 text-xs hover:bg-white/5 cursor-pointer relative">
                  <div className="absolute inset-0 bg-red-500/5" style={{ width: `${Math.random() * 60 + 20}%` }}></div>
                  <span className="text-white z-10">{row.amount}</span>
                  <span className="text-center text-red-400 z-10">{row.price}</span>
                  <span className="text-right text-gray-400 z-10">{row.total}</span>
                </div>
              ))}
            </div>

            {/* Current Price */}
            <div className="px-3 py-2 bg-green-500/10 border-y border-white/10">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-3 h-3 text-green-400" />
                <span className="text-green-400 font-bold text-sm">67,165.32</span>
              </div>
            </div>

            {/* Bids */}
            <div>
              {BID_DATA.map((row, i) => (
                <div key={i} className="grid grid-cols-3 px-3 py-0.5 text-xs hover:bg-white/5 cursor-pointer relative">
                  <div className="absolute inset-0 bg-green-500/5" style={{ width: `${Math.random() * 60 + 20}%` }}></div>
                  <span className="text-white z-10">{row.amount}</span>
                  <span className="text-center text-green-400 z-10">{row.price}</span>
                  <span className="text-right text-gray-400 z-10">{row.total}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart placeholder + Order Form */}
        <div className="lg:col-span-2 flex flex-col">
          {/* Chart Area */}
          <div className="flex-1 bg-[#0d1321] flex items-center justify-center border-b border-white/10">
            <div className="text-center text-gray-500">
              <div className="text-5xl mb-4">📊</div>
              <p className="text-sm">TradingView Chart</p>
              <a
                href="https://trade.paybito.com/view-exchange/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-xs text-[#1652f0] hover:underline"
              >
                View Full Exchange →
              </a>
            </div>
          </div>

          {/* Recent Trades */}
          <div className="h-48 overflow-y-auto bg-[#111827]">
            <div className="px-3 py-2 border-b border-white/10">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Recent Trades</h3>
            </div>
            <div className="grid grid-cols-3 px-3 py-1 text-xs font-medium text-gray-500">
              <span>Time</span>
              <span className="text-center">Price</span>
              <span className="text-right">Amount</span>
            </div>
            {RECENT_TRADES.map((trade, i) => (
              <div key={i} className="grid grid-cols-3 px-3 py-0.5 text-xs hover:bg-white/5">
                <span className="text-gray-400">{trade.time}</span>
                <span className={`text-center ${trade.type === "buy" ? "text-green-400" : "text-red-400"}`}>
                  {trade.price}
                </span>
                <span className="text-right text-gray-400">{trade.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Order Form */}
        <div className="bg-[#111827] border-l border-white/10 p-4">
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setSide("buy")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
                side === "buy" ? "bg-green-500 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              Buy
            </button>
            <button
              onClick={() => setSide("sell")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
                side === "sell" ? "bg-red-500 text-white" : "bg-white/5 text-gray-400 hover:bg-white/10"
              }`}
            >
              Sell
            </button>
          </div>

          <div className="flex gap-2 mb-4">
            {(["limit", "market"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setOrderType(type)}
                className={`px-3 py-1 rounded-md text-xs font-medium capitalize transition-colors ${
                  orderType === type ? "bg-white/20 text-white" : "text-gray-500 hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {orderType === "limit" && (
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Price (USDT)</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#1652f0]"
                />
              </div>
            )}
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Amount (BTC)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.0000"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-[#1652f0]"
              />
            </div>

            {/* Amount percentages */}
            <div className="grid grid-cols-4 gap-1">
              {["25%", "50%", "75%", "100%"].map((pct) => (
                <button
                  key={pct}
                  className="py-1 rounded text-xs text-gray-400 bg-white/5 hover:bg-white/10 transition-colors"
                >
                  {pct}
                </button>
              ))}
            </div>

            <div>
              <label className="text-xs text-gray-400 mb-1 block">Total (USDT)</label>
              <div className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-gray-400">
                {amount && price ? (parseFloat(amount) * parseFloat(price)).toFixed(2) : "0.00"}
              </div>
            </div>

            <a
              href="https://trade.paybito.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={`block w-full py-3 rounded-xl text-sm font-bold text-center transition-colors ${
                side === "buy"
                  ? "bg-green-500 hover:bg-green-600 text-white"
                  : "bg-red-500 hover:bg-red-600 text-white"
              }`}
            >
              {side === "buy" ? "Buy BTC" : "Sell BTC"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
