import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  Menu, X, ChevronDown, ChevronRight,
  ArrowRight, Globe, CreditCard, Wallet, RefreshCw, Shield,
  Building2, Zap, BarChart3, Users, Cog, Code2, Layers,
  TrendingUp, Cpu, Database, Network, Rocket, HeadphonesIcon,
  BookOpen, DollarSign, Briefcase, Wrench, Bot, Target,
  ShoppingBag, Hash, Link2, Star
} from "lucide-react";

const paymentsMenu = {
  getStarted: {
    label: "Get Started",
    icon: ArrowRight,
    acceptPayments: [
      { label: "Accept Payments Online", href: "/crypto-payment-gateway" },
      { label: "Accept Payments Globally", href: "/crypto-payment-gateway" },
      { label: "Accept Payments High Risk", href: "/crypto-payment-gateway" },
    ],
    channels: [
      { label: "Hosted Checkout", href: "/crypto-payment-gateway" },
      { label: "Payment Links", href: "/crypto-payment-gateway" },
      { label: "API Payments", href: "/crypto-payment-gateway" },
    ],
    plugins: [
      { label: "WooCommerce", href: "#" },
      { label: "Magento", href: "#" },
      { label: "OpenCart", href: "#" },
    ],
  },
  paymentMethods: {
    label: "Payment Methods",
    icon: CreditCard,
    cards: [
      { label: "High Risk Credit Card Processing", href: "#" },
      { label: "Crypto Credit Card Processing", href: "#" },
    ],
    wallets: [
      { label: "Wallet Payment Processing", href: "#" },
    ],
    stablecoins: [
      { label: "Accept Crypto Payments", href: "/crypto-payment-gateway" },
      { label: "Stablecoin Payments", href: "#" },
    ],
    alternative: [
      { label: "Alternative Payment Methods", href: "#" },
    ],
  },
  settlement: {
    label: "Settlement & Billing",
    icon: RefreshCw,
    payouts: [
      { label: "Settlement & Payouts", href: "#" },
      { label: "Cross Border Processing", href: "#" },
      { label: "Payouts To Bank Accounts", href: "#" },
    ],
    recurring: [
      { label: "Subscription Processing", href: "#" },
    ],
    global: [
      { label: "International Business", href: "#" },
      { label: "Global Merchants", href: "#" },
      { label: "Payment Gateway USA", href: "#" },
      { label: "Payment Gateway Europe", href: "#" },
    ],
    pricing: [
      { label: "High Risk Fees", href: "#" },
      { label: "Crypto Processing Fees", href: "#" },
    ],
  },
  industries: {
    label: "Industries We Support",
    icon: Building2,
    industries: [
      { label: "CBD", href: "#" },
      { label: "Forex", href: "#" },
      { label: "Adult", href: "#" },
      { label: "Tobacco & Vape", href: "#" },
      { label: "View All Industries", href: "#" },
    ],
    businessTypes: [
      { label: "SaaS", href: "#" },
      { label: "Marketplaces", href: "#" },
      { label: "Digital Products", href: "#" },
      { label: "Ecommerce", href: "#" },
    ],
  },
  highRisk: {
    label: "High-Risk & Recovery",
    icon: Shield,
    highRisk: [
      { label: "High Risk Processing", href: "#" },
      { label: "High Risk Gateway", href: "#" },
      { label: "High Risk Merchant Account", href: "#" },
      { label: "High Risk Credit Card", href: "#" },
    ],
    declines: [
      { label: "Decline Solutions", href: "#" },
      { label: "Reduce Declines", href: "#" },
      { label: "Improve Approval Rates", href: "#" },
      { label: "Why Payments Fail", href: "#" },
    ],
    alternatives: [
      { label: "PayPal Alternative", href: "#" },
      { label: "Stripe Alternative", href: "#" },
      { label: "PayBal Banned", href: "#" },
      { label: "Stripe Shutdown", href: "#" },
    ],
  },
};

const platformMenu = {
  payments: {
    label: "Payments",
    icon: CreditCard,
    launch: [{ label: "Start Payment Business", href: "/crypto-payment-gateway" }],
    core: [
      { label: "White-Label Payment Gateway", href: "/white-label" },
      { label: "Multiple Payment Gateways", href: "#" },
      { label: "Payment Routing", href: "#" },
      { label: "Checkout Builder", href: "#" },
      { label: "Subscription Billing Platform", href: "#" },
    ],
    merchant: [
      { label: "Merchant Onboarding & KYC/KYB", href: "#" },
      { label: "Risk and Compliance", href: "#" },
    ],
    revenue: [
      { label: "Payment Fee Management", href: "#" },
      { label: "Commission Engine", href: "#" },
      { label: "Settlement Control", href: "#" },
    ],
  },
  exchanges: {
    label: "Exchanges",
    icon: TrendingUp,
    items: [
      { label: "Exchange Infrastructure", href: "/white-label-cryptocurrency-exchange" },
      { label: "Spot Trading Engine", href: "/view-exchange" },
      { label: "Derivatives Trading Engine", href: "#" },
      { label: "Copy Trading Module", href: "#" },
      { label: "Mining Pool Integration", href: "#" },
      { label: "Mining Rewards Engine", href: "#" },
      { label: "Custody & Secure Storage", href: "#" },
    ],
  },
  digitalAssets: {
    label: "Digital Assets",
    icon: Hash,
    items: [
      { label: "Digital Asset Issuance", href: "/white-label" },
      { label: "RWA Infrastructure", href: "#" },
      { label: "Token Fundraising Module", href: "#" },
      { label: "NFT Marketplace Infrastructure", href: "#" },
      { label: "NFT Revenue Module", href: "#" },
      { label: "Token Launchpad Infrastructure", href: "#" },
    ],
  },
  growth: {
    label: "Growth",
    icon: Rocket,
    items: [
      { label: "Website Builder", href: "#" },
      { label: "Domain Management", href: "#" },
      { label: "Affiliate Management System", href: "/exchange" },
      { label: "Marketplace Distribution Network", href: "#" },
      { label: "Marketing Automation", href: "#" },
      { label: "Social Promotion Tools", href: "#" },
      { label: "Campaign Management", href: "#" },
      { label: "Referral Program Management", href: "#" },
    ],
  },
  operations: {
    label: "Operations",
    icon: Cog,
    items: [
      { label: "Mobile Application Suite", href: "#" },
      { label: "Performance Analytics", href: "#" },
      { label: "CRM System", href: "#" },
      { label: "HR Management System", href: "#" },
      { label: "Support Desk", href: "#" },
      { label: "Financial Management", href: "#" },
      { label: "Knowledge Base System", href: "#" },
      { label: "Business Funding Access", href: "#" },
      { label: "Workflow Automation", href: "#" },
      { label: "Customer Engagement Tools", href: "#" },
    ],
    developer: [
      { label: "Payment API Platform", href: "#" },
    ],
  },
};

const customSolutionsItems = [
  { label: "Custom Payment Processor", icon: CreditCard, href: "#" },
  { label: "Custom Crypto Exchange", icon: TrendingUp, href: "/white-label-cryptocurrency-exchange" },
  { label: "Custom DEX Solution", icon: Network, href: "#" },
  { label: "Custom P2P Exchange", icon: Users, href: "#" },
  { label: "Portfolio Management System", icon: BarChart3, href: "#" },
  { label: "Crypto Banking Solution", icon: Building2, href: "#" },
  { label: "NFT Marketplace Solution", icon: Hash, href: "#" },
  { label: "Custom Blockchain Network", icon: Link2, href: "#" },
];

function NavSection({ label, items }: { label: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{label}</p>
      <ul className="space-y-0.5">
        {items.map((item) => (
          <li key={item.label}>
            <a href={item.href} className="block text-[12.5px] text-gray-700 hover:text-[#e03b2b] py-0.5 transition-colors leading-relaxed">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [location] = useLocation();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMobileExpanded(null);
  }, [location]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest("nav")) {
        setMobileOpen(false);
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleMouseEnter = (key: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveDropdown(key);
  };
  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 180);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200/80 shadow-[0_1px_4px_rgba(0,0,0,0.07)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-[64px] gap-1">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 mr-4">
            <div className="w-8 h-8 rounded-lg bg-[#e03b2b] flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-[1rem] font-bold text-gray-900 tracking-tight">
              PayBito<span className="text-[#e03b2b]">Pro</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-0">

            {/* Payments Mega Menu */}
            <div className="relative" onMouseEnter={() => handleMouseEnter("payments")} onMouseLeave={handleMouseLeave}>
              <button className={`flex items-center gap-1 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${activeDropdown === "payments" ? "text-[#e03b2b] bg-red-50/40/60" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
                Payments
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "payments" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "payments" && (
                <div
                  className="absolute top-full left-0 mt-1 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden"
                  style={{ width: "880px" }}
                  onMouseEnter={() => handleMouseEnter("payments")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="grid grid-cols-5 divide-x divide-gray-100">
                    {/* Get Started */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <ArrowRight className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Get Started</span>
                      </div>
                      <NavSection label="Accept Payments" items={paymentsMenu.getStarted.acceptPayments} />
                      <div className="mt-3">
                        <NavSection label="Channels" items={paymentsMenu.getStarted.channels} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Plugins" items={paymentsMenu.getStarted.plugins} />
                      </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <CreditCard className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Payment Methods</span>
                      </div>
                      <NavSection label="Cards" items={paymentsMenu.paymentMethods.cards} />
                      <div className="mt-3">
                        <NavSection label="Wallets" items={paymentsMenu.paymentMethods.wallets} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Stablecoins & Crypto" items={paymentsMenu.paymentMethods.stablecoins} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Alternative Methods" items={paymentsMenu.paymentMethods.alternative} />
                      </div>
                    </div>

                    {/* Settlement & Billing */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <RefreshCw className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Settlement & Billing</span>
                      </div>
                      <NavSection label="Payouts" items={paymentsMenu.settlement.payouts} />
                      <div className="mt-3">
                        <NavSection label="Recurring" items={paymentsMenu.settlement.recurring} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Global" items={paymentsMenu.settlement.global} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Pricing & Fees" items={paymentsMenu.settlement.pricing} />
                      </div>
                    </div>

                    {/* Industries We Support */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <Building2 className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Industries We Support</span>
                      </div>
                      <ul className="space-y-0.5 mb-3">
                        {paymentsMenu.industries.industries.map((item) => (
                          <li key={item.label}>
                            <a href={item.href} className="block text-[12.5px] text-gray-700 hover:text-[#e03b2b] py-0.5 transition-colors">
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <NavSection label="Business Types" items={paymentsMenu.industries.businessTypes} />
                    </div>

                    {/* High-Risk & Recovery */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <Shield className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">High-Risk & Recovery</span>
                      </div>
                      <NavSection label="High-Risk" items={paymentsMenu.highRisk.highRisk} />
                      <div className="mt-3">
                        <NavSection label="Declines" items={paymentsMenu.highRisk.declines} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Alternatives & Recovery" items={paymentsMenu.highRisk.alternatives} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Platform Mega Menu */}
            <div className="relative" onMouseEnter={() => handleMouseEnter("platform")} onMouseLeave={handleMouseLeave}>
              <button className={`flex items-center gap-1 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${activeDropdown === "platform" ? "text-[#e03b2b] bg-red-50/40/60" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
                Platform
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "platform" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "platform" && (
                <div
                  className="absolute top-full left-0 mt-1 bg-white border border-gray-100 shadow-2xl rounded-2xl overflow-hidden"
                  style={{ width: "880px" }}
                  onMouseEnter={() => handleMouseEnter("platform")}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className="grid grid-cols-5 divide-x divide-gray-100">
                    {/* Payments */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <CreditCard className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Payments</span>
                      </div>
                      <NavSection label="Launch Your Payment Business" items={platformMenu.payments.launch} />
                      <div className="mt-3">
                        <NavSection label="Core Infrastructure" items={platformMenu.payments.core} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Merchant Management" items={platformMenu.payments.merchant} />
                      </div>
                      <div className="mt-3">
                        <NavSection label="Revenue & Monetization" items={platformMenu.payments.revenue} />
                      </div>
                    </div>

                    {/* Exchanges */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <TrendingUp className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Exchanges</span>
                      </div>
                      <ul className="space-y-0.5">
                        {platformMenu.exchanges.items.map((item) => (
                          <li key={item.label}>
                            <a href={item.href} className="block text-[12.5px] text-gray-700 hover:text-[#e03b2b] py-0.5 transition-colors">
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Digital Assets */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <Hash className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Digital Assets</span>
                      </div>
                      <ul className="space-y-0.5">
                        {platformMenu.digitalAssets.items.map((item) => (
                          <li key={item.label}>
                            <a href={item.href} className="block text-[12.5px] text-gray-700 hover:text-[#e03b2b] py-0.5 transition-colors">
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Growth */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <Rocket className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Growth</span>
                      </div>
                      <ul className="space-y-0.5">
                        {platformMenu.growth.items.map((item) => (
                          <li key={item.label}>
                            <a href={item.href} className="block text-[12.5px] text-gray-700 hover:text-[#e03b2b] py-0.5 transition-colors">
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Operations */}
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-7 h-7 rounded-lg bg-red-50/40 flex items-center justify-center">
                          <Cog className="w-3.5 h-3.5 text-[#e03b2b]" />
                        </div>
                        <span className="text-[13px] font-bold text-gray-900">Operations</span>
                      </div>
                      <ul className="space-y-0.5 mb-3">
                        {platformMenu.operations.items.map((item) => (
                          <li key={item.label}>
                            <a href={item.href} className="block text-[12.5px] text-gray-700 hover:text-[#e03b2b] py-0.5 transition-colors">
                              {item.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <NavSection label="Developer & Customization" items={platformMenu.operations.developer} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Custom Solutions */}
            <div className="relative" onMouseEnter={() => handleMouseEnter("custom")} onMouseLeave={handleMouseLeave}>
              <button className={`flex items-center gap-1 px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${activeDropdown === "custom" ? "text-[#e03b2b] bg-red-50/40/60" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
                Custom Solutions
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === "custom" ? "rotate-180" : ""}`} />
              </button>

              {activeDropdown === "custom" && (
                <div
                  className="absolute top-full left-0 mt-1 bg-white border border-gray-100 shadow-2xl rounded-2xl p-3 min-w-[260px]"
                  onMouseEnter={() => handleMouseEnter("custom")}
                  onMouseLeave={handleMouseLeave}
                >
                  {customSolutionsItems.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-red-50/40 transition-colors group"
                    >
                      <div className="w-7 h-7 rounded-lg bg-gray-100 group-hover:bg-[#e03b2b]/10 flex items-center justify-center shrink-0 transition-colors">
                        <item.icon className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#e03b2b] transition-colors" />
                      </div>
                      <span className="text-[13px] text-gray-700 group-hover:text-[#e03b2b] transition-colors font-medium">{item.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a href="https://apps.paybito.com/" target="_blank" rel="noopener noreferrer"
              className="px-3 py-2 text-[13px] font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-colors">
              App Store
            </a>
            <Link href="/markets"
              className={`px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${location === "/markets" ? "text-[#e03b2b] bg-red-50/40/60" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
              Markets
            </Link>
            <Link href="/about"
              className={`px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${location === "/about" ? "text-[#e03b2b] bg-red-50/40/60" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
              About
            </Link>
            <Link href="/contact-us"
              className={`px-3 py-2 text-[13px] font-medium rounded-lg transition-colors ${location === "/contact-us" ? "text-[#e03b2b] bg-red-50/40/60" : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"}`}>
              Contact
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-2 ml-auto">
            <a href="https://myaccount.paybito.com/signin" target="_blank" rel="noopener noreferrer"
              className="px-3.5 py-2 text-[13px] font-medium text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-colors">
              Log In
            </a>
            <a href="https://myaccount.paybito.com/signup" target="_blank" rel="noopener noreferrer"
              className="px-4 py-2 text-[13px] font-semibold bg-[#e03b2b] text-white rounded-lg hover:bg-[#c73325] transition-colors shadow-sm">
              Get Started
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-2 ml-auto">
            <a href="https://myaccount.paybito.com/signup" target="_blank" rel="noopener noreferrer"
              className="px-3 py-1.5 text-[12px] font-semibold bg-[#e03b2b] text-white rounded-lg">
              Get Started
            </a>
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg hover:bg-gray-50 text-gray-700">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white overflow-y-auto max-h-[85vh] shadow-xl">
          <div className="px-4 py-4 space-y-1">

            {[
              {
                key: "payments", label: "Payments",
                items: [
                  { label: "Crypto Payment Gateway", href: "/crypto-payment-gateway" },
                  { label: "Accept Payments Online", href: "/crypto-payment-gateway" },
                  { label: "High Risk Processing", href: "#" },
                  { label: "Stablecoin Payments", href: "#" },
                  { label: "Wallet Payment Processing", href: "#" },
                ]
              },
              {
                key: "platform", label: "Platform",
                items: [
                  { label: "White-Label Payment Gateway", href: "/white-label" },
                  { label: "Exchange Infrastructure", href: "/white-label-cryptocurrency-exchange" },
                  { label: "Digital Asset Issuance", href: "/white-label" },
                  { label: "Spot Trading Engine", href: "/view-exchange" },
                  { label: "Payment API Platform", href: "#" },
                ]
              },
              {
                key: "custom", label: "Custom Solutions",
                items: customSolutionsItems.map(i => ({ label: i.label, href: i.href }))
              },
            ].map((section) => (
              <div key={section.key}>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === section.key ? null : section.key)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-[13px] font-semibold text-gray-800 rounded-xl hover:bg-gray-50"
                >
                  {section.label}
                  <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${mobileExpanded === section.key ? "rotate-90" : ""}`} />
                </button>
                {mobileExpanded === section.key && (
                  <div className="ml-3 pl-3 border-l-2 border-red-100 space-y-0.5 pb-2">
                    {section.items.map((item) => (
                      <a key={item.label} href={item.href}
                        className="block px-2 py-1.5 text-[12.5px] text-gray-600 hover:text-[#e03b2b] rounded-lg transition-colors"
                        onClick={() => setMobileOpen(false)}>
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {[
              { label: "App Store", href: "https://apps.paybito.com/", external: true },
              { label: "Markets", href: "/markets" },
              { label: "About", href: "/about" },
              { label: "Contact", href: "/contact-us" },
            ].map((link) => (
              link.external ? (
                <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                  className="block px-3 py-2.5 text-[13px] font-semibold text-gray-800 rounded-xl hover:bg-gray-50">
                  {link.label}
                </a>
              ) : (
                <Link key={link.label} href={link.href}
                  className="block px-3 py-2.5 text-[13px] font-semibold text-gray-800 rounded-xl hover:bg-gray-50"
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </Link>
              )
            ))}

            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a href="https://myaccount.paybito.com/signin" target="_blank" rel="noopener noreferrer"
                className="block px-4 py-2.5 text-[13px] font-medium text-center border border-gray-200 rounded-xl text-gray-700">
                Log In
              </a>
              <a href="https://myaccount.paybito.com/signup" target="_blank" rel="noopener noreferrer"
                className="block px-4 py-2.5 text-[13px] font-semibold text-center bg-[#e03b2b] text-white rounded-xl">
                Get Started — Free
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
