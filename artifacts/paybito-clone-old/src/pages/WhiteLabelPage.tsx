import { Link } from "wouter";
import { CheckCircle2, Shield, TrendingUp, Settings, ArrowRight } from "lucide-react";

const KEY_BENEFITS_INVESTORS = [
  "Enhance security with permission controls and personalized access.",
  "Maintain exclusive ownership of funds.",
  "Access asset balances and trade history anytime.",
];

const KEY_BENEFITS_MANAGERS = [
  "Secure capital from investors and implement diverse strategies.",
  "Expand the fund's scale and accrue management fees.",
  "Utilize traded volume to benefit the trading team.",
];

const WHY_CHOOSE = [
  {
    title: "Tailored Solutions",
    desc: "We offer custom digital asset services specifically crafted for asset managers and sophisticated investors, encompassing family offices, hedge funds, trading firms, brokers, and liquidity providers.",
    icon: <Settings className="w-6 h-6" />,
  },
  {
    title: "Security-First Approach",
    desc: "Recognizing the paramount importance of security in the crypto space, we prioritize a security-first mindset. Our implementation adheres to industry best practices to safeguard your digital assets.",
    icon: <Shield className="w-6 h-6" />,
  },
  {
    title: "Real-Time Risk Monitoring",
    desc: "Empower users to monitor account risks and make real-time adjustments to trading strategies based on their risk appetite.",
    icon: <TrendingUp className="w-6 h-6" />,
  },
  {
    title: "Flexible Account Structures",
    desc: "Effortlessly manage transactions by creating multiple sub-accounts for asset segregation, facilitating the execution of diverse trading strategies through a seamless sub-account system.",
    icon: <Settings className="w-6 h-6" />,
  },
];

export default function WhiteLabelPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-br from-[#0a0e1a] to-[#1a2744] py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              White Label Asset Management Solution
            </h1>
            <p className="text-gray-300 text-lg mb-8">
              Unleash your business potential with PayBitoPro's white label asset management solutions
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-600 transition-all"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* About */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">White Label Asset Management Solution by PayBitoPro</h2>
          <p className="text-gray-600 leading-relaxed max-w-3xl mb-4">
            Asset management involves monitoring, buying, and selling investments to optimize portfolio diversification, balance risk, and potentially increase returns. PayBitoPro's asset management solutions cater to both asset managers and sophisticated investors, including liquidity providers, brokers, hedge funds, proprietary trading companies, and more.
          </p>
          <p className="text-gray-600 leading-relaxed max-w-3xl">
            With PayBitoPro's white label asset management solution, businesses can tailor their platform by incorporating their branding and advanced features. They can launch their customized platform within a few weeks.
          </p>
        </section>

        {/* Key Benefits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Key Benefits of White Label Asset Management Solutions</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-blue-50 rounded-2xl border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Key Benefits for Investors:</h3>
              <div className="space-y-4">
                {KEY_BENEFITS_INVESTORS.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1652f0] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-8 bg-green-50 rounded-2xl border border-green-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Key Benefits for Account Managers:</h3>
              <div className="space-y-4">
                {KEY_BENEFITS_MANAGERS.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1652f0] text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* Why Choose */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Why Choose PayBitoPro's White Label Asset Management Solutions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {WHY_CHOOSE.map((item) => (
              <div key={item.title} className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all hover:border-[#1652f0]/30">
                <div className="w-12 h-12 rounded-xl bg-[#1652f0]/10 text-[#1652f0] flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-br from-[#1652f0] to-[#0d3db3] rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Launch Your Asset Management Platform?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Get started with PayBitoPro's white label asset management solution and launch within a few weeks.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#1652f0] font-bold rounded-xl hover:bg-blue-50 transition-all"
          >
            Contact Us Today <ArrowRight className="w-5 h-5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
