import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Play } from "lucide-react";

const TRADING_OPTIONS = [
  {
    title: "Convert Crypto",
    desc: "Instantly swap cryptocurrencies with ease and flexibility, ensuring seamless and secure transactions.",
    href: "https://trade.paybito.com/basic",
  },
  {
    title: "Spot Market Trading",
    desc: "Trade cryptocurrencies in real-time with precision and speed, enabling instant settlements.",
    href: "https://trade.paybito.com/spot",
  },
  {
    title: "OTC Trading",
    desc: "Execute high-volume trades with privacy and efficiency through our OTC trading platform for maximum flexibility.",
    href: "https://trade.paybito.com/otc",
  },
  {
    title: "Futures Trading",
    desc: "Leverage advanced tools and strategic options to trade futures, optimizing market opportunities.",
    href: "https://trade.paybito.com/futures",
  },
  {
    title: "Options Trading",
    desc: "Find out how options trading works on PayBitoPro. Learn to buy or sell crypto assets at pre-set prices.",
    href: "https://trade.paybito.com/",
  },
];

const VIDEO_TUTORIALS = [
  {
    title: "How to Download and Log in to the PayBitoPro Desktop App",
    desc: "Learn how to easily download and log in to the PayBitoPro desktop app. Follow this step-by-step guide to start your crypto trading journey.",
  },
  {
    title: "Side Panel of the PayBitoPro Desktop App",
    desc: "Explore the side panel of PayBitoPro's desktop app, featuring profile settings, identity verification, wallet, deposits, withdrawals, history, and more.",
  },
  {
    title: "Basic, Spot, and OTC Trading in PayBitoPro Desktop App",
    desc: "Understand the basics of crypto trading, including spot and OTC trades, and see how to access each feature on the PayBitoPro desktop app.",
  },
  {
    title: "Futures Trading in the PayBitoPro Desktop App",
    desc: "Learn how futures trading works on PayBitoPro. Discover how to speculate on crypto prices through contracts with future settlement dates.",
  },
  {
    title: "Options Trading in the PayBitoPro Desktop App",
    desc: "Find out how options trading works on PayBitoPro. Learn to buy or sell crypto assets at pre-set prices using flexible trading strategies.",
  },
];

const FEATURES = [
  "Multi-currency support: BTC, ETH, USDT, and 30+ more",
  "Advanced order types: limit, market, stop-loss",
  "Real-time matching engine with ultra-low latency",
  "Institutional-grade security with cold storage",
  "KYC/KYB verification built-in",
  "Mobile apps for iOS and Android",
  "White-label branding — your logo, your domain",
  "24/7 customer support",
  "Comprehensive admin dashboard",
  "Multi-language support",
];

export default function WhiteLabelExchangePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0a0e1a] py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              White Label Cryptocurrency Exchange
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              PayBitoPro offers a powerful white label crypto exchange solution that supports Bitcoin, Ethereum, and a wide range of popular digital assets. Designed to empower hundreds of business owners, entrepreneurs, and businesses worldwide, it enables you to launch and operate the exchange platform of your dreams quickly and efficiently.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-600 transition-all"
            >
              Contact Sales <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Video Tutorials */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How PayBitoPro Cryptocurrency Exchange Works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VIDEO_TUTORIALS.map((video, i) => (
              <div key={i} className="group rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer">
                <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 h-40 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[#1652f0]/90 flex items-center justify-center group-hover:bg-[#1652f0] transition-colors">
                    <Play className="w-6 h-6 text-white ml-1" />
                  </div>
                  <div className="absolute top-3 left-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                    Tutorial {i + 1}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-tight">{video.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{video.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trading Options */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Trading Options Available on Your White Label Crypto Exchange</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRADING_OPTIONS.map((option) => (
              <a
                key={option.title}
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-2xl border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#1652f0]/10 flex items-center justify-center mb-4 group-hover:bg-[#1652f0]/20 transition-colors">
                  <div className="w-5 h-5 rounded-full bg-[#1652f0]"></div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#1652f0] transition-colors">{option.title}</h3>
                <p className="text-sm text-gray-600">{option.desc}</p>
              </a>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Everything You Need to Run Your Exchange</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {FEATURES.map((feature) => (
              <div key={feature} className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-[#1652f0] flex-shrink-0" />
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="mb-16 bg-gradient-to-br from-[#1652f0] to-[#0d3db3] rounded-2xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white text-center">
            {[
              { value: "500+", label: "Business Partners" },
              { value: "30+", label: "Crypto Assets" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "< 1ms", label: "Match Engine Latency" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-200 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Start Your Journey Today
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            With a trusted, scalable, and feature-rich white crypto exchange solution, launch the exchange platform of your dreams.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact-us"
              className="px-8 py-4 bg-[#1652f0] text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Contact Sales
            </Link>
            <a
              href="https://trade.paybito.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-[#1652f0] text-[#1652f0] font-bold rounded-xl hover:bg-blue-50 transition-colors"
            >
              View Live Exchange
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
