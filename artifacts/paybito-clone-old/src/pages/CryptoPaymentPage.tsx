import { Link } from "wouter";
import { ArrowRight, CheckCircle2, Zap, Shield, Globe } from "lucide-react";

const CAPABILITIES = [
  {
    title: "Instant Payment Links & QR Codes",
    desc: "Generate a shareable payment link, embeddable button, hyperlink, or QR code in seconds from the dashboard. No coding required — share via email, SMS, or any channel.",
  },
  {
    title: "Recurring & One-Time Billing",
    desc: "Offer subscription plans or single-charge payments. Set billing cycles, assign products from your catalogue, and automate invoice delivery — all within one checkout profile.",
  },
  {
    title: "Shipping, Tax & Discount Profiles",
    desc: "Configure shipping percentages, tax rates, and rule-based discounts per checkout profile. Up to 50 discount rules — apply automatically when cart thresholds are met.",
  },
  {
    title: "Multi-Channel Settlement",
    desc: "Withdraw to a crypto wallet (BTC, ETH, USDT, and more) or to a bank account via IBAN/IFSC. Settlements available in multiple currencies.",
  },
  {
    title: "REST API + Webhooks",
    desc: "Full REST API with webhook support and domain whitelisting for developers. Integrate payment processing directly into your application.",
  },
  {
    title: "Sub-Merchant Accounts",
    desc: "Create sub-merchant accounts with granular access permissions. Manage your merchant network from a single dashboard.",
  },
];

const WHY_PAYBITO = [
  "Three crypto checkout modes: Brand Wallet, External Wallet, Guest Checkout",
  "10+ supported assets: BTC, ETH, USDT, USDC, BCH, LTC, XRP, DOGE, HCX, INR",
  "Stripe + PayPal fully integrated — no separate account required",
  "Flexible fee handling: customer pays or merchant absorbs",
  "Rule-based discount engine — up to 50 discount rules per profile",
  "Sub-merchant accounts with granular access permissions",
  "REST API + Webhooks + Domain Whitelisting for developers",
];

const STATS = [
  { value: "10+", label: "Cryptocurrencies" },
  { value: "3", label: "Crypto Checkout Modes" },
  { value: "$0", label: "Setup Fee" },
  { value: "2-in-1", label: "Fiat + Crypto Gateway" },
];

export default function CryptoPaymentPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0a0e1a] via-[#111827] to-[#0a0e1a] py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">₿</span>
              <span className="text-2xl">Ξ</span>
              <span className="text-2xl text-green-400">$</span>
              <span className="ml-2 text-sm text-gray-400 font-medium">Stablecoin Payments</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              The Crypto Payment Gateway Built for Modern Merchants
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              Accept Bitcoin, Ethereum, USDT, USDC, and 10+ digital assets at checkout — alongside Stripe card payments and PayPal. One gateway. Every payment method.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href="https://paybito.com/bitopay/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-600 transition-all"
              >
                Start Accepting Crypto
              </a>
              <Link
                href="/contact-us"
                className="px-6 py-3 border border-white/30 text-white font-semibold rounded-xl hover:bg-white/10 transition-all"
              >
                Talk to Sales
              </Link>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
                <Shield className="w-4 h-4 text-green-400" />
                <span className="text-xs text-white">KYC/KYB Verified</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-xs text-white">Instant Settlement</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-[#111827] py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">

        {/* Live Transactions */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                What Is a <em className="text-[#1652f0] not-italic">Crypto Payment Gateway</em>?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                A crypto payment gateway is the infrastructure that lets online businesses receive cryptocurrency from customers and convert or settle those funds into usable balances. PayBito's gateway handles the entire flow — from checkout presentation to blockchain confirmation to settlement wallet — so merchants receive funds without managing raw wallet complexity.
              </p>
              <div className="space-y-3">
                {[
                  "Accepts stablecoins (USDT, USDC) and major cryptos in a single checkout",
                  "Works alongside Stripe card processing and PayPal — one unified platform",
                  "Supports one-time payments, recurring subscriptions, and invoicing",
                  "Generates shareable payment links, embeddable buttons, and QR codes",
                  "Full transaction history, analytics, and CSV export built in",
                  "KYC/KYB business verification with tiered withdrawal limits",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#1652f0] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <a
                  href="https://paybito.com/bitopay/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Create Your Gateway <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="bg-gray-900 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-xs text-green-400 font-semibold">Live Transactions</span>
              </div>
              <div className="space-y-3">
                {[
                  { icon: "₿", type: "Bitcoin — Brand Wallet", tag: "One-time · #TX-4821", amount: "+$312.00", currency: "BTC" },
                  { icon: "₮", type: "USDT — External Wallet", tag: "Recurring · #TX-4822", amount: "+$99.00", currency: "USDT" },
                  { icon: "Ξ", type: "Ethereum — Guest Checkout", tag: "One-time · #TX-4823", amount: "+$540.00", currency: "ETH" },
                  { icon: "$", type: "USDC — MetaMask", tag: "Subscription · #TX-4824", amount: "+$200.00", currency: "USDC" },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1652f0]/20 flex items-center justify-center text-white font-bold">
                        {tx.icon}
                      </div>
                      <div>
                        <div className="text-xs font-medium text-white">{tx.type}</div>
                        <div className="text-xs text-gray-500">{tx.tag}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-green-400">{tx.amount}</div>
                      <div className="text-xs text-gray-500">{tx.currency}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why PayBito Stands Out */}
        <section className="mb-16 bg-blue-50 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Why PayBito's Gateway Stands Out</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {WHY_PAYBITO.map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white rounded-xl p-4">
                <CheckCircle2 className="w-5 h-5 text-[#1652f0] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Gateway Capabilities That Drive Revenue</h2>
          <p className="text-gray-600 mb-8">Everything you need to accept, manage, and settle crypto payments at scale.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES.map((cap) => (
              <div key={cap.title} className="p-6 rounded-2xl border border-gray-100 hover:border-[#1652f0]/30 hover:shadow-md transition-all">
                <h3 className="font-bold text-gray-900 mb-3">{cap.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#1652f0] to-[#0d3db3] rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Start Accepting Crypto Today</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Join thousands of merchants worldwide who trust PayBito to process their crypto payments.
          </p>
          <a
            href="https://paybito.com/bitopay/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1652f0] font-bold rounded-xl hover:bg-blue-50 transition-all"
          >
            Create Your Gateway <ArrowRight className="w-5 h-5" />
          </a>
        </section>
      </div>
    </div>
  );
}
