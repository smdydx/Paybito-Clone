import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0a0e1a] to-[#1a2744] py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About Quarterly Futures Contract
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose max-w-none">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Definition of Quarterly Futures Contract</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            A Quarterly futures contract (QFC) refers to an agreement to purchase or sell the underlying asset at a fixed price at a particular time (delivery date) in the future. Other than perpetual futures contracts, quarterly futures contracts can expire. When the QFC is due, both the contract buyer and seller are obligated to execute the contract. This is regardless of where the price of the underlying asset is actually at.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            The buyer gains if the settlement price is higher than the entry price while the seller gains if the settlement is lower than the entry price.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">What is BTCUSD Quarterly 0925 Futures Contract?</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            The first QFC launched by PayBitoPro Futures is BTCUSD Quarterly 0925 futures contract. The ticker name indicates the underlying asset and expiry date.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            BTCUSD Quarterly 0925 futures contract is quoted and settled in the denominated BTC tokens.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            BTCUSD Quarterly 0925 futures contract uses BTC tokens as collateral, which means you need to have BTC tokens to trade on a QFC.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            The contract of BTCUSD Quarterly 0925 futures will expire on the last Friday of the corresponding three-month period, which is on 25 September 2020 at 08:00:00 UTC.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            A flat 0.015% delivery fee will be charged for all positions settled on the delivery date.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            BTCUSD Quarterly 0925 futures contract is a cash-delivered futures contract. Cash delivery is also known as cash settlement. When the contract is due, the underlying asset is not exchanged directly. Instead, all open positions will be settled in BTC at the delivery price.
          </p>
        </div>

        {/* Company Info */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {[
            { value: "2017", label: "Founded" },
            { value: "500+", label: "Business Partners" },
            { value: "$1B+", label: "Daily Volume" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 bg-gray-50 rounded-2xl">
              <div className="text-4xl font-bold text-[#1652f0] mb-2">{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1652f0] text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Get in Touch <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
