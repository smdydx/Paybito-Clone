import { Link } from "wouter";
import { CheckCircle2, ArrowRight } from "lucide-react";

const WHAT_WE_OFFER = [
  "As an exchange affiliate, we will deliver you a cryptocurrency exchange interface under the brand name of your company.",
  "All offers from multiple Global exchanges, PayBitoPro, and other exchange affiliates will be shown in your exchange order book",
  "You can bring in customers by marketing the exchange",
  "Customers can place trading offers that will match your exchange or the PayBitoPro exchange ecosystem",
  "The offer maker and the offer taker can be from different exchanges in the PayBitoPro ecosystem.",
  "As an exchange affiliate, every month the commission will be disbursed to you",
  "From your account's reporting module, we make a report of your customers, payment schedule, and fees along with other details.",
  "In the beginning, there is a refundable retainer of $5,000. When your earnings exceed $15,000, the retainer is fully refundable.",
];

export default function ExchangePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div
        className="relative bg-cover bg-center py-24 px-4"
        style={{ background: "linear-gradient(135deg, #0a0e1a 0%, #1a2744 100%)" }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p className="text-[#1652f0] font-semibold text-sm uppercase tracking-wider mb-3">Exchange Affiliate</p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              PayBitoPro Exchange Affiliate
            </h1>
            <p className="text-gray-400 text-lg">
              Leverage our state-of-the-art technology and earn commissions on every referral you make to PayBitoPro.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* How it works */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">How it works</h2>
          <p className="text-gray-600 leading-relaxed max-w-3xl">
            Welcome to the PayBitoPro exchange Affiliate Program! Our platform offers all-inclusive white-label cryptocurrency exchange solutions. PayBitoPro is a leading exchange with access to a vast array of digital assets and trading pairs. Our secure and seamless exchange provides an excellent user experience. By joining our affiliate program, you can leverage our state-of-the-art technology and earn commissions on every referral you make to PayBitoPro.
          </p>
        </section>

        {/* Why Choose */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Choose PayBitoPro?</h2>
          <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
            PayBitoPro is a leading cryptocurrency exchange platform that offers a broad range of white-label solutions for businesses. It delivers a secure, dependable, and user-friendly exchange experience to its users with access to a vast selection of digital assets and trading pairs.
          </p>
          <p className="text-gray-600 leading-relaxed max-w-3xl">
            What distinguishes PayBitoPro from other exchanges is its advanced technology, which ensures seamless and prompt processing of transactions. Moreover, the platform's affiliate program presents an enticing opportunity for individuals to earn commissions on each referral they make.
          </p>
        </section>

        {/* What we offer */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Here's What We Offer for Exchange Affiliate:</h2>
          <div className="space-y-4">
            {WHAT_WE_OFFER.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <CheckCircle2 className="w-5 h-5 text-[#1652f0] flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Fees */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Fee Structure</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl">
            {[
              { role: "Maker", fee: "0.2%" },
              { role: "Taker", fee: "0.2%" },
            ].map((item) => (
              <div key={item.role} className="p-8 rounded-2xl bg-gradient-to-br from-[#1652f0] to-[#0d3db3] text-white text-center">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-2">FEES</div>
                <div className="text-xl font-bold mb-1">{item.role}</div>
                <div className="text-5xl font-bold">{item.fee}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-gray-600 font-medium">
            Affiliates earn 40% of maker taker fees paid monthly to them.
          </p>
        </section>

        {/* Also Learn */}
        <section className="bg-gray-50 rounded-2xl p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Also Learn</h3>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/white-label-cryptocurrency-exchange"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              White Label Crypto Exchange <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="https://trade.paybito.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#1652f0] text-[#1652f0] font-semibold rounded-xl hover:bg-blue-50 transition-colors"
            >
              View Exchange <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
