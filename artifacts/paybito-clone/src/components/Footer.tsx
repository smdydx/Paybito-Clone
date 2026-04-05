import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#0a0e1a] text-gray-400 mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#1652f0] flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-xl font-bold text-white">PayBito<span className="text-[#1652f0]">Pro</span></span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-xs">
              A complete cryptocurrency exchange and payment gateway platform. Trade, invest, and build on top of our infrastructure.
            </p>
            <div className="mt-6">
              <p className="text-sm font-semibold text-white mb-3">Download the Mobile Apps</p>
              <div className="flex gap-3">
                <a href="https://apps.apple.com/us/app/trading-terminal-trade-crypto/id6468268578" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-3 py-2 text-xs text-white">
                  <span>App Store</span>
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.hashcash.tradingterminal" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors rounded-lg px-3 py-2 text-xs text-white">
                  <span>Google Play</span>
                </a>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Products</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/crypto-payment-gateway" className="hover:text-white transition-colors">Crypto Payment Gateway</Link></li>
              <li><Link href="/white-label-cryptocurrency-exchange" className="hover:text-white transition-colors">White Label Exchange</Link></li>
              <li><Link href="/white-label" className="hover:text-white transition-colors">Asset Management</Link></li>
              <li><Link href="/exchange" className="hover:text-white transition-colors">Exchange Affiliate</Link></li>
              <li><a href="https://trade.paybito.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Trade Now</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact-us" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/markets" className="hover:text-white transition-colors">Markets</Link></li>
              <li><Link href="/view-exchange" className="hover:text-white transition-colors">View Exchange</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4">Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AML Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} PayBitoPro. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 text-center md:text-right max-w-md">
            Trading cryptocurrencies involves risk. Please be aware of the risks involved and trade responsibly.
          </p>
        </div>
      </div>
    </footer>
  );
}
