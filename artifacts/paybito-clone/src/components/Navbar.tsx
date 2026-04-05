import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  {
    label: "Products",
    children: [
      { label: "Crypto Payment Gateway", href: "/crypto-payment-gateway" },
      { label: "White Label Exchange", href: "/white-label-cryptocurrency-exchange" },
      { label: "White Label Asset Management", href: "/white-label" },
      { label: "Exchange Affiliate", href: "/exchange" },
    ],
  },
  { label: "Markets", href: "/markets" },
  { label: "View Exchange", href: "/view-exchange" },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const [location] = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-8 h-8 rounded-lg bg-[#1652f0] flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-xl font-bold text-gray-900">PayBito<span className="text-[#1652f0]">Pro</span></span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(link.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#1652f0] transition-colors rounded-md hover:bg-gray-50">
                    {link.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {dropdown === link.label && (
                    <div className="absolute top-full left-0 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-2 mt-1">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:text-[#1652f0] hover:bg-blue-50 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href!}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    location === link.href
                      ? "text-[#1652f0] bg-blue-50"
                      : "text-gray-700 hover:text-[#1652f0] hover:bg-gray-50"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://trade.paybito.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-gray-700 hover:text-[#1652f0] transition-colors"
            >
              Sign In
            </a>
            <a
              href="https://trade.paybito.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium px-4 py-2 bg-[#1652f0] text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Start Trading
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-50"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    {link.label}
                  </div>
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block px-6 py-2 text-sm text-gray-700 hover:text-[#1652f0]"
                      onClick={() => setOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href!}
                  className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#1652f0]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              )
            )}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="https://trade.paybito.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3 py-2 text-sm font-medium text-center border border-gray-200 rounded-lg text-gray-700"
              >
                Sign In
              </a>
              <a
                href="https://trade.paybito.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3 py-2 text-sm font-medium text-center bg-[#1652f0] text-white rounded-lg"
              >
                Start Trading
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
