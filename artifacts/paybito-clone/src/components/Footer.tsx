import { Link } from "wouter";

const footerLinks = [
  {
    title: "Products",
    links: [
      { label: "Crypto Payment Gateway", href: "/crypto-payment-gateway" },
      { label: "White Label Exchange", href: "/white-label-cryptocurrency-exchange" },
      { label: "White Label Asset Management", href: "/white-label" },
      { label: "Exchange Affiliate", href: "/exchange" },
      { label: "App Store", href: "https://apps.paybito.com/", external: true },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "Payments", href: "https://trade.paybito.com/payments/", external: true },
      { label: "View Exchange", href: "/view-exchange" },
      { label: "Launch Platform", href: "https://launch-platform.paybito.com/", external: true },
      { label: "BitoDesk", href: "https://www.paybito.com/bitodesk/", external: true },
      { label: "SalesBito", href: "https://www.paybito.com/salesbito/", external: true },
    ],
  },
  {
    title: "Who We Serve",
    links: [
      { label: "Merchants", href: "#" },
      { label: "Payment Providers", href: "#" },
      { label: "Trading Platforms", href: "#" },
      { label: "Digital Asset Businesses", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Markets", href: "/markets" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Compliance", href: "#" },
      { label: "Blog", href: "https://www.paybito.com/blog/", external: true },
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
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#060b18] text-gray-400">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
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
            <p className="text-[12.5px] text-gray-500 leading-relaxed mb-5 max-w-[200px]">
              A complete crypto payment processor and trading infrastructure platform.
            </p>
            <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3">Download Apps</p>
            <div className="flex flex-col gap-2">
              <a href="https://apps.apple.com/us/app/trading-terminal-trade-crypto/id6468268578"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-white/8 border border-white/10 rounded-lg text-[12px] text-gray-300 hover:text-white hover:bg-white/15 transition-colors w-fit">
                🍎 <span>App Store</span>
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.hashcash.tradingterminal"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 bg-white/8 border border-white/10 rounded-lg text-[12px] text-gray-300 hover:text-white hover:bg-white/15 transition-colors w-fit">
                🤖 <span>Google Play</span>
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title} className="col-span-1">
              <h3 className="text-[12px] font-bold text-white uppercase tracking-widest mb-4">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a href={link.href} target="_blank" rel="noopener noreferrer"
                        className="text-[12.5px] text-gray-500 hover:text-white transition-colors leading-relaxed">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href}
                        className="text-[12.5px] text-gray-500 hover:text-white transition-colors leading-relaxed">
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
        <div className="mt-12 pt-10 border-t border-white/8">
          <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-4">Compliance Jurisdictions</p>
          <div className="flex flex-wrap gap-3">
            {["Australia", "United Arab Emirates", "Singapore", "United States", "United Kingdom", "European Union", "India", "Rest of the World (FATF)"].map((country) => (
              <span key={country} className="px-2.5 py-1 text-[11px] font-medium bg-white/5 border border-white/10 rounded-full text-gray-400 hover:text-white hover:border-white/25 transition-colors cursor-pointer">
                {country}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-[12px] text-gray-600">
            © {new Date().getFullYear()} PayBitoPro. All rights reserved.
          </p>
          <p className="text-[11.5px] text-gray-600 sm:text-right max-w-md leading-relaxed">
            Trading cryptocurrencies involves significant risk. Please be aware of the risks involved and trade responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}
