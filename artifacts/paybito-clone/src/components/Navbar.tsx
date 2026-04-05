import { useState, useRef } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, CreditCard, ArrowLeftRight, Coins, Users, Handshake, Globe, HeadphonesIcon, BarChart3, Building2, BookOpen, Link2 } from "lucide-react";

const platformItems = {
  core: [
    { label: "Payments", sub: "Processing engine", href: "/crypto-payment-gateway", icon: CreditCard },
    { label: "Exchange", sub: "Trading platform", href: "/view-exchange", icon: ArrowLeftRight },
    { label: "Asset Issuance", sub: "Token creation", href: "/white-label", icon: Coins },
  ],
  growth: [
    { label: "Affiliate System", sub: "Referral engine", href: "/exchange", icon: Users },
    { label: "Teamups", sub: "Partnerships", href: "#", icon: Handshake },
    { label: "BitoCircle", sub: "Community", href: "#", icon: Globe },
  ],
  operations: [
    { label: "BitoDesk", sub: "Support platform", href: "#", icon: HeadphonesIcon },
    { label: "SalesBito", sub: "CRM & sales", href: "#", icon: BarChart3 },
    { label: "BitoHRIS", sub: "HR management", href: "#", icon: Building2 },
    { label: "BitoBooks", sub: "Accounting", href: "#", icon: BookOpen },
    { label: "BitoLink", sub: "URL management", href: "#", icon: Link2 },
  ],
};

const whoWeServeItems = [
  { label: "Merchants", sub: "Accept payments globally", href: "#" },
  { label: "Payment Providers", sub: "PSPs, acquirers & facilitators", href: "#" },
  { label: "Trading Platforms", sub: "White-label exchange infrastructure", href: "#" },
  { label: "Digital Asset Businesses", sub: "Token issuers & asset managers", href: "#" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [location] = useLocation();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-[10px] bg-[#1652f0] flex items-center justify-center shadow-sm">
              <span className="text-white font-bold text-base tracking-tight">P</span>
            </div>
            <span className="text-[1.15rem] font-semibold text-gray-900 tracking-tight">
              PayBito<span className="text-[#1652f0]">Pro</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0.5 ml-6">

            {/* Platform Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("platform")}
              onMouseLeave={handleMouseLeave}
            >
              <button className={`flex items-center gap-1 px-3.5 py-2 text-[13.5px] font-medium rounded-lg transition-colors ${activeDropdown === "platform" ? "text-[#1652f0] bg-blue-50/70" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
                Platform
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "platform" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "platform" && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[680px] bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 grid grid-cols-3 gap-6"
                  onMouseEnter={() => handleMouseEnter("platform")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div>
                    <p className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-widest mb-3">Core Infrastructure</p>
                    <div className="space-y-1">
                      {platformItems.core.map(item => (
                        <Link key={item.label} href={item.href} onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-blue-50/60 group transition-colors">
                          <div className="mt-0.5 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                            <item.icon className="w-4 h-4 text-[#1652f0]" />
                          </div>
                          <div>
                            <p className="text-[13px] font-semibold text-gray-900 leading-tight">{item.label}</p>
                            <p className="text-[11px] text-gray-500 mt-0.5">{item.sub}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-widest mb-3">Growth & Distribution</p>
                    <div className="space-y-1">
                      {platformItems.growth.map(item => (
                        <Link key={item.label} href={item.href} onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-blue-50/60 group transition-colors">
                          <div className="mt-0.5 w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center shrink-0 group-hover:bg-green-100 transition-colors">
                            <item.icon className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <p className="text-[13px] font-semibold text-gray-900 leading-tight">{item.label}</p>
                            <p className="text-[11px] text-gray-500 mt-0.5">{item.sub}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10.5px] font-semibold text-gray-400 uppercase tracking-widest mb-3">Operations</p>
                    <div className="space-y-1">
                      {platformItems.operations.map(item => (
                        <Link key={item.label} href={item.href} onClick={() => setActiveDropdown(null)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-blue-50/60 group transition-colors">
                          <div className="mt-0.5 w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center shrink-0 group-hover:bg-purple-100 transition-colors">
                            <item.icon className="w-4 h-4 text-purple-600" />
                          </div>
                          <div>
                            <p className="text-[13px] font-semibold text-gray-900 leading-tight">{item.label}</p>
                            <p className="text-[11px] text-gray-500 mt-0.5">{item.sub}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Who We Serve */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter("serve")}
              onMouseLeave={handleMouseLeave}
            >
              <button className={`flex items-center gap-1 px-3.5 py-2 text-[13.5px] font-medium rounded-lg transition-colors ${activeDropdown === "serve" ? "text-[#1652f0] bg-blue-50/70" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
                Who We Serve
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "serve" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "serve" && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-3"
                  onMouseEnter={() => handleMouseEnter("serve")}
                  onMouseLeave={handleMouseLeave}
                >
                  {whoWeServeItems.map(item => (
                    <a key={item.label} href={item.href}
                      className="block px-4 py-3 rounded-xl hover:bg-blue-50/60 transition-colors group">
                      <p className="text-[13px] font-semibold text-gray-900 group-hover:text-[#1652f0] transition-colors">{item.label}</p>
                      <p className="text-[11.5px] text-gray-500 mt-0.5">{item.sub}</p>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Simple Links */}
            <a href="https://apps.paybito.com/" target="_blank" rel="noopener noreferrer"
              className="px-3.5 py-2 text-[13.5px] font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              App Store
            </a>

            <Link href="/markets"
              className={`px-3.5 py-2 text-[13.5px] font-medium rounded-lg transition-colors ${location === "/markets" ? "text-[#1652f0] bg-blue-50/70" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
              Markets
            </Link>

            <a href="/#pricing"
              className="px-3.5 py-2 text-[13.5px] font-medium rounded-lg transition-colors text-gray-700 hover:text-gray-900 hover:bg-gray-50">
              Pricing
            </a>

            <Link href="/contact-us"
              className={`px-3.5 py-2 text-[13.5px] font-medium rounded-lg transition-colors ${location === "/contact-us" ? "text-[#1652f0] bg-blue-50/70" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
              Contact
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2.5 ml-auto">
            <a
              href="https://myaccount.paybito.com/signin"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-[13.5px] font-medium text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Log In
            </a>
            <a
              href="https://myaccount.paybito.com/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-[13.5px] font-semibold bg-[#1652f0] text-white rounded-lg hover:bg-[#1244d6] transition-colors shadow-sm"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-50 text-gray-700 ml-auto"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white overflow-y-auto max-h-[80vh]">
          <div className="px-4 py-4 space-y-1">
            <p className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Core Infrastructure</p>
            {platformItems.core.map(item => (
              <Link key={item.label} href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-gray-700 hover:text-[#1652f0] hover:bg-blue-50"
                onClick={() => setMobileOpen(false)}>
                <item.icon className="w-4 h-4 text-[#1652f0]" /> {item.label}
              </Link>
            ))}
            <p className="px-3 py-1.5 mt-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Growth</p>
            {platformItems.growth.map(item => (
              <Link key={item.label} href={item.href}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium text-gray-700 hover:text-[#1652f0] hover:bg-blue-50"
                onClick={() => setMobileOpen(false)}>
                <item.icon className="w-4 h-4 text-green-600" /> {item.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-gray-100 mt-2">
              <Link href="/markets" className="block px-3 py-2.5 text-[13px] font-medium text-gray-700 hover:text-[#1652f0] rounded-xl hover:bg-blue-50" onClick={() => setMobileOpen(false)}>Markets</Link>
              <Link href="/contact-us" className="block px-3 py-2.5 text-[13px] font-medium text-gray-700 hover:text-[#1652f0] rounded-xl hover:bg-blue-50" onClick={() => setMobileOpen(false)}>Contact</Link>
            </div>
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a href="https://myaccount.paybito.com/signin" target="_blank" rel="noopener noreferrer"
                className="block px-4 py-2.5 text-[13px] font-medium text-center border border-gray-200 rounded-xl text-gray-700 hover:border-[#1652f0] hover:text-[#1652f0] transition-colors">
                Log In
              </a>
              <a href="https://myaccount.paybito.com/signup" target="_blank" rel="noopener noreferrer"
                className="block px-4 py-2.5 text-[13px] font-semibold text-center bg-[#1652f0] text-white rounded-xl hover:bg-[#1244d6] transition-colors">
                Get Started
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
