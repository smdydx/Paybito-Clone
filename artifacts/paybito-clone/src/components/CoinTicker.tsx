const TICKER_COINS = [
  { symbol: "BAT/USD", price: "$0.0955", change: "+0.27%", up: true, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/bat.png" },
  { symbol: "HBAR/USD", price: "$0.0867", change: "-0.74%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/hbar.png" },
  { symbol: "BTC/USD", price: "$67,039.27", change: "-0.10%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/bitcoin.svg" },
  { symbol: "ETH/USD", price: "$2,044.68", change: "-0.33%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/ether.svg" },
  { symbol: "HCX/USD", price: "$13.96", change: "-0.07%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/hcx.png" },
  { symbol: "BCH/USD", price: "$435.53", change: "-1.59%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/bitcoin-cash.svg" },
  { symbol: "LTC/USD", price: "$52.89", change: "-1.00%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/litecoin.svg" },
  { symbol: "ADA/USD", price: "$0.2418", change: "-1.34%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/ada.png" },
  { symbol: "LINK/USD", price: "$8.53", change: "-1.53%", up: false, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/link.svg" },
  { symbol: "SOL/USD", price: "$182.40", change: "+3.45%", up: true, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/sol.png" },
  { symbol: "DOGE/USD", price: "$0.1658", change: "+5.10%", up: true, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/doge.png" },
  { symbol: "XRP/USD", price: "$0.6234", change: "+1.80%", up: true, icon: "https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/xrp.png" },
];

export default function CoinTicker() {
  const doubled = [...TICKER_COINS, ...TICKER_COINS];

  return (
    <div className="bg-[#0d1321] border-b border-white/10 overflow-hidden py-2">
      <div className="flex animate-ticker whitespace-nowrap">
        {doubled.map((coin, i) => (
          <a
            key={i}
            href={`https://trade.paybito.com/view-exchange/#/?pair=${coin.symbol.replace("/USD", "").toLowerCase()}-usd`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 shrink-0 group"
          >
            <img
              src={coin.icon}
              alt={coin.symbol}
              className="w-4 h-4 rounded-full object-contain"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <span className="text-[12px] font-semibold text-gray-300 group-hover:text-white transition-colors">{coin.symbol}</span>
            <span className="text-[12px] text-white font-bold">{coin.price}</span>
            <span className={`text-[11px] font-medium ${coin.up ? "text-green-400" : "text-red-400"}`}>{coin.change}</span>
            <span className="text-white/20 ml-3">|</span>
          </a>
        ))}
      </div>
    </div>
  );
}
