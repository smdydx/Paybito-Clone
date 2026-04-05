import { Link } from "wouter";

const footerColumns = [
  {
    title: "Payments",
    links: [
      { label: "Crypto Payment Gateway", href: "/crypto-payment-gateway" },
      { label: "High Risk Credit Card Processing", href: "#" },
      { label: "Stablecoin Payments", href: "#" },
      { label: "Wallet Payment Processing", href: "#" },
      { label: "Subscription Processing", href: "#" },
      { label: "International Business", href: "#" },
      { label: "Payment Gateway USA", href: "#" },
      { label: "Payment Gateway Europe", href: "#" },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "White-Label Payment Gateway", href: "/white-label" },
      { label: "Exchange Infrastructure", href: "/white-label-cryptocurrency-exchange" },
      { label: "Digital Asset Issuance", href: "/white-label" },
      { label: "Spot Trading Engine", href: "/view-exchange" },
      { label: "NFT Marketplace Infrastructure", href: "#" },
      { label: "Payment API Platform", href: "#" },
      { label: "CRM System", href: "#" },
      { label: "Affiliate Management", href: "/exchange" },
    ],
  },
  {
    title: "Custom Solutions",
    links: [
      { label: "Custom Payment Processor", href: "#" },
      { label: "Custom Crypto Exchange", href: "/white-label-cryptocurrency-exchange" },
      { label: "Custom DEX Solution", href: "#" },
      { label: "Custom P2P Exchange", href: "#" },
      { label: "Portfolio Management System", href: "#" },
      { label: "Crypto Banking Solution", href: "#" },
      { label: "NFT Marketplace Solution", href: "#" },
      { label: "Custom Blockchain Network", href: "#" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "High Risk Processing", href: "#" },
      { label: "CBD Payments", href: "#" },
      { label: "Forex Payments", href: "#" },
      { label: "Adult Payments", href: "#" },
      { label: "Tobacco & Vape", href: "#" },
      { label: "SaaS Payments", href: "#" },
      { label: "Ecommerce Payments", href: "#" },
      { label: "Marketplace Payments", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Markets", href: "/markets" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Blog", href: "https://www.paybito.com/blog/", external: true },
      { label: "App Store", href: "https://apps.paybito.com/", external: true },
      { label: "Compliance", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "https://www.paybito.com/privacy-policy/", external: true },
      { label: "Terms of Service", href: "https://www.paybito.com/terms-and-conditions/", external: true },
      { label: "AML Policy", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Risk Disclosure", href: "#" },
      { label: "Acceptable Use Policy", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#060b18] text-gray-400">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">

        {/* Top section: brand + columns */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-8 mb-12">

          {/* Brand column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-[8px] bg-[#1652f0] flex items-center justify-center shrink-0">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-[1rem] font-semibold text-white tracking-tight">
                PayBito<span className="text-[#1652f0]">Pro</span>
              </span>
            </Link>
            <p className="text-[12.5px] text-gray-500 leading-relaxed mb-6 max-w-[200px]">
              Complete crypto payment processing and trading infrastructure platform.
            </p>
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Download Apps</p>
            <div className="flex flex-col gap-2">
              <a href="https://apps.apple.com/us/app/trading-terminal-trade-crypto/id6468268578"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-white/[0.06] border border-white/10 rounded-lg text-[12px] text-gray-300 hover:text-white hover:bg-white/10 transition-colors w-fit">
                <span>🍎</span> App Store
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.hashcash.tradingterminal"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-white/[0.06] border border-white/10 rounded-lg text-[12px] text-gray-300 hover:text-white hover:bg-white/10 transition-colors w-fit">
                <span>🤖</span> Google Play
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerColumns.map((col) => (
            <div key={col.title} className="col-span-1">
              <h3 className="text-[11px] font-bold text-white uppercase tracking-widest mb-4">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer"
                        className="text-[12px] text-gray-500 hover:text-white transition-colors leading-relaxed">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}
                        className="text-[12px] text-gray-500 hover:text-white transition-colors leading-relaxed">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Compliance Jurisdictions */}
        <div className="pt-8 border-t border-white/[0.07]">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-3">Compliance Jurisdictions</p>
          <div className="flex flex-wrap gap-2 mb-8">
            {[
              "Australia", "United Arab Emirates", "Singapore",
              "United States", "United Kingdom", "European Union",
              "India", "Rest of the World (FATF)"
            ].map((country) => (
              <span key={country}
                className="px-2.5 py-1 text-[11px] font-medium bg-white/[0.04] border border-white/[0.08] rounded-full text-gray-400 hover:text-white hover:border-white/20 transition-colors cursor-pointer">
                {country}
              </span>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-white/[0.05]">
            <p className="text-[12px] text-gray-600">
              © {new Date().getFullYear()} PayBitoPro. All rights reserved.
            </p>
            <p className="text-[11px] text-gray-600 sm:text-right max-w-lg leading-relaxed">
              Trading cryptocurrencies involves significant risk. Please be aware of the risks involved and trade responsibly. PayBitoPro is not responsible for any financial losses.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
