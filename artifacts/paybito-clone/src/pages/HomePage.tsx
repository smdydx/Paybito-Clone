import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import {
  ArrowRight, CheckCircle2, TrendingUp, TrendingDown,
  Shield, Zap, Globe, Star, ChevronLeft, ChevronRight,
  Smartphone, BarChart2, RefreshCw, Layers, Users,
  CreditCard, Hash, Cog, Rocket, Building2, Terminal
} from "lucide-react";

const RED = "#e03b2b";
const DARK_BG = "#07091a";

// ── ANIMATED HERO BACKGROUND ──────────────────────────────────────
function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    // Bezier curve definitions (normalized 0-1)
    const curves = [
      { p0:[0,0.08], p1:[0.25,0.22], p2:[0.55,0.04], p3:[1,0.18], red:true },
      { p0:[0,0.20], p1:[0.15,0.06], p2:[0.5,0.32],  p3:[1,0.30], red:true },
      { p0:[0,0.38], p1:[0.30,0.28], p2:[0.62,0.50], p3:[1,0.44], red:true },
      { p0:[0,0.55], p1:[0.35,0.42], p2:[0.65,0.68], p3:[1,0.58], red:false },
      { p0:[0,0.70], p1:[0.20,0.80], p2:[0.55,0.60], p3:[1,0.72], red:true },
      { p0:[0,0.85], p1:[0.40,0.75], p2:[0.72,0.92], p3:[1,0.85], red:true },
      { p0:[0,0.95], p1:[0.30,0.88], p2:[0.65,1.0],  p3:[1,0.96], red:false },
    ];

    const bezierPt = (p0:number[],p1:number[],p2:number[],p3:number[],t:number):[number,number] => {
      const mt=1-t;
      return [
        mt*mt*mt*p0[0]+3*mt*mt*t*p1[0]+3*mt*t*t*p2[0]+t*t*t*p3[0],
        mt*mt*mt*p0[1]+3*mt*mt*t*p1[1]+3*mt*t*t*p2[1]+t*t*t*p3[1],
      ];
    };

    // Moving dots along curves
    const dots = curves.flatMap((c, ci) =>
      Array.from({ length: 4 }, (_, i) => ({
        ci,
        t: (i / 4 + Math.random() * 0.15) % 1,
        speed: 0.0008 + Math.random() * 0.0012,
        size: 1.5 + Math.random() * 1.5,
        red: c.red,
      }))
    );

    // Static sparkle nodes
    const nodes = Array.from({ length: 22 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.9 + 0.05,
      r: 1.5 + Math.random() * 2,
      red: Math.random() > 0.4,
      alpha: 0.35 + Math.random() * 0.55,
    }));

    let raf: number;
    const draw = () => {
      const w = W(), h = H();
      ctx.clearRect(0, 0, w, h);

      // Draw paths
      curves.forEach(c => {
        ctx.beginPath();
        ctx.moveTo(c.p0[0]*w, c.p0[1]*h);
        ctx.bezierCurveTo(c.p1[0]*w, c.p1[1]*h, c.p2[0]*w, c.p2[1]*h, c.p3[0]*w, c.p3[1]*h);
        ctx.strokeStyle = c.red ? "rgba(224,59,43,0.35)" : "rgba(40,90,220,0.25)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Draw moving dots
      dots.forEach(d => {
        d.t = (d.t + d.speed) % 1;
        const c = curves[d.ci];
        const [px, py] = bezierPt(c.p0, c.p1, c.p2, c.p3, d.t);
        const x = px * w, y = py * h;
        const col = d.red ? "224,59,43" : "60,110,240";

        // Glow halo
        const grad = ctx.createRadialGradient(x, y, 0, x, y, d.size * 6);
        grad.addColorStop(0, `rgba(${col},0.7)`);
        grad.addColorStop(1, `rgba(${col},0)`);
        ctx.beginPath();
        ctx.fillStyle = grad;
        ctx.arc(x, y, d.size * 6, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(x, y, d.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${col})`;
        ctx.fill();
      });

      // Static nodes
      nodes.forEach(n => {
        const x = n.x * w, y = n.y * h;
        const col = n.red ? "224,59,43" : "60,110,240";
        const g = ctx.createRadialGradient(x, y, 0, x, y, n.r * 4);
        g.addColorStop(0, `rgba(${col},${n.alpha})`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.beginPath();
        ctx.fillStyle = g;
        ctx.arc(x, y, n.r * 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${col},${n.alpha + 0.2})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ mixBlendMode: "screen" }}
    />
  );
}

// ── COIN DATA ─────────────────────────────────────────────────────
const COINS = [
  { pair:"ETC/USD", symbol:"ETC", volume:"$347,188.27",  change: 0.80, price:"$26.45",     icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/etc.png" },
  { pair:"ETH/USD", symbol:"ETH", volume:"$12,552,495.72",change: 2.30, price:"$3,512.80",  icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/ether.svg" },
  { pair:"HCX/USD", symbol:"HCX", volume:"$2,115,839.99", change:-0.07, price:"$13.96",     icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/hcx.png" },
  { pair:"BCH/USD", symbol:"BCH", volume:"$963,808.02",  change: 1.10, price:"$463.20",    icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/bitcoin-cash.svg" },
  { pair:"XRP/USD", symbol:"XRP", volume:"$3,121,743.44", change: 1.80, price:"$0.6234",   icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/xrp.png" },
  { pair:"LTC/USD", symbol:"LTC", volume:"$375,739.27",  change:-0.40, price:"$84.72",     icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/litecoin.svg" },
  { pair:"ADA/USD", symbol:"ADA", volume:"$8,395,230.91", change:-1.20, price:"$0.485",    icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/ada.png" },
  { pair:"SOL/USD", symbol:"SOL", volume:"$22,370,392.11",change: 3.45, price:"$182.40",   icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/sol.png" },
  { pair:"DOGE/USD",symbol:"DOGE",volume:"$4,625,264.62", change: 5.10, price:"$0.1658",   icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/doge.png" },
  { pair:"BTC/USD", symbol:"BTC", volume:"$19,360,085.14",change:-0.10, price:"$67,039.27",icon:"https://www.paybito.com/wp-content/themes/paybito-theme/images/coins/bitcoin.svg" },
];

// ── REVIEWS ───────────────────────────────────────────────────────
const REVIEWS = [
  { platform:"Trustpilot", name:"Joshua S. Smith", date:"June 05, 2025",   title:"The Support Helped Get Everything Set…", text:"The Support helped get everything set up without making things harder on me. As long-term support will indeed enable my company to create a view of inspiration for everyone moving forward 😀" },
  { platform:"G2",          name:"Brian S",         date:"April 8, 2025",   title:"Had A Pleasant Experience",              text:"I sincerely appreciate PayBitoPro for playing a crucial role in establishing my business. The platform made the entire journey effortless and hassle-free." },
  { platform:"Trustpilot", name:"J Breezy",         date:"June 04, 2025",   title:"Great Customer Service",                 text:"Great customer service. Very informative and helpful with my website deployment. I look forward to this opportunity in the future." },
  { platform:"SourceForge",name:"Chris Hasson",     date:"November 27, 2024",title:"User-Friendly Interface with Impressive Security",text:"I've been using PayBitoPro for a few months now, and the platform's user-friendly interface has made trading a breeze." },
  { platform:"Trustpilot", name:"TomCo",            date:"July 03, 2025",   title:"The PayBito People were Great Getting…",  text:"The PayBito People were great getting me set up & running. Very Helpful." },
  { platform:"G2",          name:"Ritaja M.",        date:"May 13, 2024",    title:"Unique Platform For Cryptocurrency Trading",text:"I appreciate the clean layout and straightforward design, which makes trading hassle-free." },
  { platform:"SourceForge",name:"Verified User",    date:"March 2, 2025",   title:"Powerful Infrastructure for Fintech",    text:"PayBitoPro gives us everything we need. The white-label capabilities alone are worth it — we launched our own payment brand in weeks." },
  { platform:"Trustpilot", name:"Mark T.",           date:"May 20, 2025",    title:"Best Crypto Payment Gateway",            text:"Best crypto payment gateway I've used. Easy integration, fast settlement, and exceptional support." },
  { platform:"G2",          name:"Priya K.",          date:"Feb 14, 2025",    title:"PayBito is Much Better than Its Competitors",text:"PayBitoPro is a reliable platform. I love the wide range of options it offers in terms of the types of exchanges, types of coins on offer. Eagle goes on and on." },
];

const PLATFORM_COLOR: Record<string, string> = {
  Trustpilot: "#00b67a",
  G2:         "#ff492c",
  SourceForge:"#ff6600",
};

const FLAGS = [
  { country:"United Kingdom",   flag:"🇬🇧" },
  { country:"European Union",   flag:"🇪🇺" },
  { country:"India",            flag:"🇮🇳" },
  { country:"Australia",        flag:"🇦🇺" },
  { country:"United Arab Emirates", flag:"🇦🇪" },
  { country:"Singapore",        flag:"🇸🇬" },
  { country:"United States",    flag:"🇺🇸" },
  { country:"Rest of the World",flag:"🌍" },
];

// ── SECTION LABEL ─────────────────────────────────────────────────
function SectionLabel({ text }: { text: string }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: RED }}>
      — {text}
    </p>
  );
}

// ── RED BUTTON ────────────────────────────────────────────────────
function RedBtn({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) {
  const cls = "inline-flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold text-white rounded-full transition-all hover:opacity-90";
  const style = { backgroundColor: RED };
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{children}</a>
    : <Link href={href} className={cls} style={style}>{children}</Link>;
}

// ── HOME PAGE ─────────────────────────────────────────────────────
export default function HomePage() {
  const [volume, setVolume] = useState("$1,215,971,366.24");
  const [flagIdx, setFlagIdx] = useState(0);
  const [reviewPage, setReviewPage] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => {
      const base = 1215971366;
      const rand = Math.floor(Math.random() * 2000000 - 1000000);
      setVolume(`$${(base + rand).toLocaleString("en-US", { minimumFractionDigits: 2 })}`);
    }, 5000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setFlagIdx(i => (i + 1) % FLAGS.length), 2500);
    return () => clearInterval(iv);
  }, []);

  const reviewsPerPage = 3;
  const totalPages = Math.ceil(REVIEWS.length / reviewsPerPage);
  const visibleReviews = REVIEWS.slice(reviewPage * reviewsPerPage, reviewPage * reviewsPerPage + reviewsPerPage);

  return (
    <div>

      {/* ══════════ 1. HERO ══════════════════════════════════════════ */}
      <section className="relative overflow-hidden text-white" style={{ background: DARK_BG, minHeight: 520 }}>
        <HeroCanvas />
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 lg:py-32">
          <div className="max-w-[560px]">
            <h1 className="text-4xl md:text-5xl lg:text-[56px] font-extrabold leading-[1.1] mb-5 tracking-tight">
              Not Every Payment Should Be Processed the Same Way
            </h1>
            <p className="text-[15px] md:text-[16px] text-gray-300 mb-8 leading-relaxed">
              A payment gateway that lets you route transactions across cards, wallets and crypto — to reduce chargebacks, failures and costs.
            </p>
            <div className="flex flex-wrap gap-3 mb-6">
              <a href="https://trade.paybito.com/payments/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold text-white rounded-full transition-all hover:opacity-90"
                style={{ backgroundColor: RED }}>
                Start Accepting Payments <ArrowRight className="w-4 h-4" />
              </a>
              <a href="https://myaccount.paybito.com/signin?continue=https%3A%2F%2Flaunch-platform.paybito.com%2F&app=Launch%20platform"
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-[13.5px] font-semibold text-white rounded-full border border-white/40 hover:bg-white/10 transition-all">
                Build Your Payment Platform
              </a>
            </div>
            <p className="text-[12px] text-gray-400">
              No integration required — create a checkout or payment link and start accepting payments immediately
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ 2. MARKET TABLE ══════════════════════════════════ */}
      <section className="bg-[#0d1321] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">Business owner transaction volume (last 24 hours)</p>
          <p className="text-3xl font-bold text-white mb-8">{volume}</p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  {["Pair","Coin","Price","24H Change","24H Volume"].map(h => (
                    <th key={h} className={`pb-3 text-xs font-semibold text-gray-400 uppercase tracking-wider ${h==="Pair"||h==="Coin"?"text-left":"text-right"}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COINS.map(coin => (
                  <tr key={coin.pair} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3">
                      <a href={`https://trade.paybito.com/view-exchange/#/?pair=${coin.symbol.toLowerCase()}-usd`}
                        target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-white hover:text-red-400 transition-colors">
                        <img src={coin.icon} alt={coin.symbol} className="w-5 h-5 rounded-full object-contain" onError={e=>{ (e.target as HTMLImageElement).style.display="none"; }} />
                        {coin.pair}
                      </a>
                    </td>
                    <td className="py-3 text-sm font-bold text-white">{coin.symbol}</td>
                    <td className="py-3 text-sm text-right text-white">{coin.price}</td>
                    <td className={`py-3 text-sm text-right font-medium ${coin.change>=0?"text-green-400":"text-red-400"}`}>
                      <span className="flex items-center justify-end gap-1">
                        {coin.change>=0 ? <TrendingUp className="w-3 h-3"/> : <TrendingDown className="w-3 h-3"/>}
                        {coin.change>=0?"+":""}{coin.change}%
                      </span>
                    </td>
                    <td className="py-3 text-sm text-right text-gray-300">{coin.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center justify-end pt-4 border-t border-white/10">
            <Link href="/markets" className="inline-flex items-center gap-2 text-[13px] font-medium hover:opacity-80 transition-colors" style={{ color: RED }}>
              See all market activity <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════ 3. STATS BAR ══════════════════════════════════════ */}
      <section className="bg-[#f4f5f7] border-y border-gray-200 py-4 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center gap-6 flex-wrap text-[12.5px] font-medium">
          {["Higher Success Rates","Fewer Chargebacks","Lower Processing Costs","Faster Settlements","Global Payment Coverage"].map(item => (
            <span key={item} className="flex items-center gap-2 text-gray-600 whitespace-nowrap">
              <span className="w-4 h-4 rounded-full flex items-center justify-center text-white text-[10px]" style={{ backgroundColor: "#3b82f6" }}>✓</span>
              {item}
            </span>
          ))}
          <span className="flex items-center gap-2 text-gray-600 whitespace-nowrap ml-auto">
            <span className="text-red-500 font-bold">✗</span> Lost Revenue at Checkout
          </span>
        </div>
      </section>

      {/* ══════════ 4. PAYMENTS FAIL ══════════════════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-[13px] font-semibold text-gray-500 mb-10">
            Different payments have different outcomes — route them based on what works best.
          </p>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <SectionLabel text="Lost Revenue at Checkout" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                Payments Fail in Ways You Can't See
              </h2>
              <p className="text-gray-500 text-[15px] leading-relaxed">
                Customers drop off, transactions get declined, and revenue is lost — without a clear reason or control.
              </p>
            </div>
            {/* Right */}
            <div className="space-y-4">
              {[
                { title:"Customers Drop Off at Checkout",   desc:"Failed or limited payment options cost you conversions." },
                { title:"Payments Get Declined",            desc:"Banks reject valid transactions based on risk, region, or rules." },
                { title:"Chargebacks Reverse Revenue",      desc:"Payments can be disputed long after the sale is complete." },
                { title:"You Depend on One Provider",       desc:"If it fails, slows down, or blocks you — your business is affected." },
              ].map(item => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ backgroundColor: RED }}>
                    <span className="text-white text-[10px] font-bold">✓</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-[14px] mb-0.5">{item.title}</p>
                    <p className="text-[13px] text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 5. HOW IT WORKS — ROUTING ════════════════════════ */}
      <section className="py-20 px-6 bg-[#f4f5f7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left */}
            <div>
              <SectionLabel text="How It Works" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                Decide How Each Payment Is Handled
              </h2>
              <p className="text-[15px] text-gray-500 mb-8 leading-relaxed">
                Not every payment should follow the same path. Set simple rules to route transactions across cards, wallets, and crypto — based on what works best.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Route payments based on risk",
                  "Retry failed transactions with alternative methods",
                  "Optimize for cost and success rate",
                  "Adapt by customer, region, or behavior",
                  "Use different methods based on transaction type",
                  "Improve success rates without changing checkout",
                ].map(item => (
                  <div key={item} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ backgroundColor: RED }}></div>
                    <span className="text-[13px] text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <RedBtn href="https://trade.paybito.com/payments/" external>
                See How It Works <ArrowRight className="w-4 h-4" />
              </RedBtn>
            </div>

            {/* Right — Payment Dashboard */}
            <div className="bg-[#0d1321] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <div>
                  <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-0.5">Payment Dashboard</p>
                  <p className="text-white font-bold">Real-Time Overview</p>
                </div>
                <span className="flex items-center gap-1.5 text-[11px] font-semibold text-green-400">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> LIVE
                </span>
              </div>
              <div className="grid grid-cols-3 gap-px bg-white/5 border-b border-white/10">
                {[
                  { label:"Revenue",       value:"$847K" },
                  { label:"Transactions",  value:"12,450" },
                  { label:"Success Rate",  value:"99.2%" },
                ].map(s => (
                  <div key={s.label} className="bg-[#0d1321] px-5 py-4">
                    <p className="text-[22px] font-bold text-white">{s.value}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="p-5 space-y-2">
                {[
                  { type:"BTC",  method:"Brand Wallet",    amount:"+$312.00", status:"Confirmed" },
                  { type:"USDT", method:"External Wallet", amount:"+$99.00",  status:"Confirmed" },
                  { type:"ETH",  method:"Guest Checkout",  amount:"+$540.00", status:"Confirmed" },
                  { type:"USDC", method:"MetaMask",        amount:"+$200.00", status:"Processing" },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center justify-between py-2.5 px-3 bg-white/[0.04] rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold" style={{ background:"rgba(224,59,43,0.15)", color:RED }}>
                        {tx.type[0]}
                      </div>
                      <div>
                        <p className="text-[12.5px] font-semibold text-white">{tx.type}</p>
                        <p className="text-[11px] text-gray-500">{tx.method}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[12.5px] font-bold text-green-400">{tx.amount}</p>
                      <p className="text-[11px] text-gray-500">{tx.status}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 6. 4-STEP ONBOARDING ═════════════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel text="How It Works" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
            From Deployment to Scale in Four Steps
          </h2>
          <p className="text-gray-500 mb-16 max-w-xl mx-auto text-[15px]">
            A streamlined onboarding process designed to get your infrastructure operational quickly.
          </p>

          {/* Steps row with connecting line */}
          <div className="relative flex items-start justify-between">
            {/* Horizontal connecting line — sits at vertical center of the icon boxes */}
            <div className="absolute top-12 left-[12.5%] right-[12.5%] h-px bg-red-200 z-0" />

            {[
              { n:"1", Icon: Terminal,   title:"Connect Platform",  desc:"Integrate checkout or API" },
              { n:"2", Icon: Users,      title:"Onboard Merchants", desc:"Add and manage your merchant network seamlessly" },
              { n:"3", Icon: CreditCard, title:"Process Payment",   desc:"Start processing transactions across multiple rails" },
              { n:"4", Icon: TrendingUp, title:"Settle",            desc:"Settle instantly in stablecoins or receive USD payouts the same day" },
            ].map(s => (
              <div key={s.n} className="relative z-10 flex flex-col items-center text-center flex-1 px-2">
                {/* Icon card with red number badge */}
                <div className="relative mb-5">
                  <div className="w-24 h-24 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center">
                    <s.Icon className="w-9 h-9" style={{ color: RED }} strokeWidth={1.5} />
                  </div>
                  <div className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full flex items-center justify-center text-white text-[12px] font-bold shadow-md" style={{ backgroundColor: RED }}>
                    {s.n}
                  </div>
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-[17px]">{s.title}</h3>
                <p className="text-[13px] text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 7. GO BEYOND PAYMENTS ════════════════════════════ */}
      <section className="py-20 px-6 bg-[#0d1a3a] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest mb-3 text-gray-300">— Build Your Payment Platform</p>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
            Go Beyond Payments — Run Your Own Platform
          </h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto text-[15px]">
            Start by accepting payments. Expand into a fully branded payment and financial system — under your control.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {[
              { title:"Operate Under Your Brand",       desc:"Offer payments under your own name, domain, and experience." },
              { title:"Set Your Own Pricing",           desc:"Define fees, margins, and monetization across your platform." },
              { title:"Manage Merchants",               desc:"Onboard, monitor, and support businesses within your system." },
              { title:"Control Settlement Flows",       desc:"Define how and when funds move across your network." },
              { title:"Expand into Financial Services", desc:"Add wallets, assets, and additional financial capabilities." },
              { title:"Scale as a Platform",            desc:"Grow from accepting payments to operating a full financial ecosystem." },
            ].map(f => (
              <div key={f.title} className="p-6 bg-white/[0.06] rounded-2xl border border-white/10 text-left hover:bg-white/10 transition-all">
                <CheckCircle2 className="w-5 h-5 text-gray-300 mb-3" />
                <h3 className="font-bold text-white mb-2 text-[15px]">{f.title}</h3>
                <p className="text-[13px] text-gray-400">{f.desc}</p>
              </div>
            ))}
          </div>
          <a href="https://myaccount.paybito.com/signin?continue=https%3A%2F%2Flaunch-platform.paybito.com%2F"
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-semibold text-white rounded-full transition-all hover:opacity-90"
            style={{ backgroundColor: RED }}>
            Build Your Payment Platform <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ══════════ 8. EXTEND BEYOND PAYMENTS ════════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel text="Expand Further" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Extend Beyond Payments — When You're Ready
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-[15px]">
              Once you control how payments work, you can expand into additional financial capabilities — without rebuilding your system.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
            {[
              { title:"Spot Trading",         desc:"High-performance matching engine" },
              { title:"Liquidity Integration",desc:"Deep pools across major markets" },
              { title:"Market Connectivity",  desc:"Connect to global trading venues" },
              { title:"Futures Trading",      desc:"Hedge risks and grow returns" },
              { title:"Crypto Loan",          desc:"Instant loans using crypto assets" },
              { title:"Web3 Dex Wallet",      desc:"Secure decentralized wallets" },
              { title:"Custody Support",      desc:"Secure multi-sig asset custody" },
              { title:"Options Trading",      desc:"Trade European Vanilla Options" },
              { title:"Earn Interest",        desc:"Make your cryptos work for you" },
              { title:"Launch ICO",           desc:"Launch your own ICO" },
            ].map(item => (
              <div key={item.title} className="p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-red-200 hover:shadow-sm transition-all">
                <h3 className="font-semibold text-gray-900 text-[13px] mb-1">{item.title}</h3>
                <p className="text-[12px] text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 9. LAUNCH DIGITAL ASSETS ══════════════════════════ */}
      <section className="py-20 px-6 bg-[#f4f5f7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel text="Advanced Capabilities" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Launch Digital Assets — If Your Business Needs It
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-[15px]">
              Extend your platform with tokenized assets and crypto-native capabilities — without building separate infrastructure.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              { icon:"🪙", title:"Token Creation",    desc:"Design and deploy custom tokens with configurable parameters, supply management, and governance structures." },
              { icon:"🔄", title:"Asset Lifecycle",   desc:"Manage the complete lifecycle from issuance through distribution, trading, and compliance reporting." },
              { icon:"📦", title:"Distribution Tools",desc:"Built-in tools for token distribution, airdrops, vesting schedules, and investor management." },
            ].map(item => (
              <div key={item.title} className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-[15px]">{item.title}</h3>
                <p className="text-[13px] text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
          {/* Process flow */}
          <div className="flex items-center justify-center gap-0 flex-wrap">
            {["Create","Verify","Distribute","Manage"].map((step, i, arr) => (
              <div key={step} className="flex items-center">
                <div className="flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-gray-200 shadow-sm">
                  <div className="w-6 h-6 rounded-full text-white text-[11px] font-bold flex items-center justify-center" style={{ backgroundColor:RED }}>{i+1}</div>
                  <span className="text-[13px] font-semibold text-gray-700">{step}</span>
                </div>
                {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-gray-400 mx-2" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 10. PLATFORM — RUN EVERYTHING ═════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel text="Platform" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Run Payments and Everything Around Them — In One Place
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-[15px]">
              Payments, routing, and financial capabilities — all connected, so you don't have to stitch multiple tools together.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                label:"Core Infrastructure",
                items:[
                  { name:"Payments",      sub:"Processing engine",  href:"/crypto-payment-gateway" },
                  { name:"Exchange",      sub:"Trading platform",   href:"/view-exchange" },
                  { name:"Asset Issuance",sub:"Token creation",     href:"/white-label" },
                ]
              },
              {
                label:"Growth & Distribution",
                items:[
                  { name:"Affiliate System",sub:"Referral engine",  href:"/exchange" },
                  { name:"Teamups",         sub:"Partnerships",     href:"#" },
                  { name:"BitoCircle",      sub:"Community",        href:"#" },
                ]
              },
              {
                label:"Operations",
                items:[
                  { name:"BitoDesk",  sub:"Support platform",   href:"#" },
                  { name:"SalesBito", sub:"CRM & sales",         href:"#" },
                  { name:"BitoHRIS",  sub:"HR management",       href:"#" },
                  { name:"BitoBooks", sub:"Accounting",           href:"#" },
                  { name:"BitoLink",  sub:"URL management",      href:"#" },
                ]
              },
            ].map(group => (
              <div key={group.label}>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">{group.label}</p>
                <div className="space-y-2">
                  {group.items.map(item => (
                    <Link key={item.name} href={item.href}
                      className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-100 hover:border-red-200 hover:shadow-sm transition-all group">
                      <div>
                        <p className="text-[13px] font-semibold text-gray-900 group-hover:text-red-600 transition-colors">{item.name}</p>
                        <p className="text-[11px] text-gray-500">{item.sub}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 11. APP STORE ═════════════════════════════════════ */}
      <section className="py-20 px-6 bg-[#f4f5f7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionLabel text="Extensions" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                App Store for Your Payment Platform
              </h2>
              <p className="text-[15px] text-gray-500 mb-8 leading-relaxed">
                Extend your platform with pre-built integrations and third-party applications. Browse, install, and configure apps to add new capabilities to your infrastructure.
              </p>
              <RedBtn href="https://apps.paybito.com/" external>
                Explore App Store <ArrowRight className="w-4 h-4" />
              </RedBtn>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { name:"Payments",   icon:"💳" },
                { name:"Analytics",  icon:"📊" },
                { name:"Shopify",    icon:"🛒" },
                { name:"Compliance", icon:"✅" },
                { name:"Trading",    icon:"📈" },
                { name:"Identity",   icon:"🪪" },
              ].map(app => (
                <div key={app.name} className="p-5 bg-white rounded-2xl border border-gray-100 flex flex-col items-center text-center gap-2 hover:shadow-md transition-all">
                  <span className="text-3xl">{app.icon}</span>
                  <span className="text-[13px] font-semibold text-gray-700">{app.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 12. WHO WE SERVE ══════════════════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel text="Who We Serve" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">
              Built for businesses who want control.
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-[15px]">
              PayBitoPro empowers businesses from small to enterprise. Total control over their financial operations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon:"🏪", title:"Merchants",               desc:"Accept payments globally with zero friction, while selling anywhere." },
              { icon:"🏦", title:"Payment Providers",       desc:"Infrastructure for PSPs, acquirers, and payment facilitators." },
              { icon:"📊", title:"Trading Platforms",       desc:"White-label exchange infrastructure with deep liquidity." },
              { icon:"🪙", title:"Digital Asset Businesses",desc:"Token issuers and digital asset managers — all in one platform." },
            ].map(item => (
              <div key={item.title} className="p-6 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-md transition-all">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2 text-[15px]">{item.title}</h3>
                <p className="text-[13px] text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 13. ADVANCED FINANCIAL OPS ═══════════════════════ */}
      <section className="py-20 px-6 bg-[#f4f5f7]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionLabel text="Why Different" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                Built for Advanced Financial Operations
              </h2>
              <p className="text-[15px] text-gray-500 mb-8 leading-relaxed">
                Unlike generic platforms, PayBitoPro is engineered to handle the complexity of financial operations — from a single infrastructure, total control over your financial operations.
              </p>
            </div>
            <div className="space-y-4">
              {[
                { title:"Self-Branding",          desc:"Complete white-label customization — your brand, your identity, your platform customers." },
                { title:"Infrastructure Control",  desc:"Full deployment configuration, customization, and operational parameters." },
                { title:"Scalability",             desc:"Enterprise-grade infrastructure that scales with your transaction volumes." },
                { title:"Complex Environments",    desc:"Built to handle multi-currency, multi-jurisdiction, multi-product line operations." },
              ].map(item => (
                <div key={item.title} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-gray-100">
                  <div className="w-2 h-2 rounded-full mt-2 shrink-0" style={{ backgroundColor:RED }}></div>
                  <div>
                    <p className="font-bold text-gray-900 text-[14px] mb-1">{item.title}</p>
                    <p className="text-[13px] text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 14. USE CASES NUMBERED ═══════════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <SectionLabel text="Use Cases" />
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Powering Diverse Financial Operations</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-[15px]">From payment processing to digital assets, complex fintech scenarios — use PayBitoPro to scale.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n:"01", title:"High-Risk Payment Processing", desc:"Multi-gateway routing for high-risk merchants across global markets." },
              { n:"02", title:"White-Label Exchange",          desc:"Launch fully branded crypto exchanges with deep liquidity." },
              { n:"03", title:"Crypto Payment Gateway",        desc:"Accept crypto, stablecoins, and cards in one checkout." },
              { n:"04", title:"Digital Asset Platform",        desc:"Issue, distribute, and manage tokens and digital assets." },
            ].map(item => (
              <div key={item.n} className="p-6 rounded-2xl border border-gray-100 hover:border-red-200 hover:shadow-md transition-all">
                <p className="text-4xl font-black text-gray-100 mb-3">{item.n}</p>
                <h3 className="font-bold text-gray-900 mb-2 text-[15px]">{item.title}</h3>
                <p className="text-[13px] text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 15. COMPLIANCE FLAGS ═════════════════════════════ */}
      <section className="py-16 px-6 bg-[#f4f5f7]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center mb-10">
            Built With Compliance at the Core
          </h2>
          <div className="flex items-center gap-4 justify-center">
            <button onClick={() => setFlagIdx(i => (i - 1 + FLAGS.length) % FLAGS.length)}
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:border-gray-400 transition-colors">
              <ChevronLeft className="w-4 h-4 text-gray-500" />
            </button>
            <div className="flex gap-4 overflow-hidden">
              {[...Array(3)].map((_, offset) => {
                const fi = (flagIdx + offset) % FLAGS.length;
                const flag = FLAGS[fi];
                return (
                  <div key={fi} className={`flex flex-col items-center p-6 rounded-2xl border min-w-[160px] transition-all ${offset === 1 ? "border-red-200 bg-white shadow-md scale-105" : "border-gray-100 bg-white"}`}>
                    <span className="text-4xl mb-3">{flag.flag}</span>
                    <span className="text-[13px] font-semibold text-gray-700 text-center">{flag.country}</span>
                  </div>
                );
              })}
            </div>
            <button onClick={() => setFlagIdx(i => (i + 1) % FLAGS.length)}
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:border-gray-400 transition-colors">
              <ChevronRight className="w-4 h-4 text-gray-500" />
            </button>
          </div>
        </div>
      </section>

      {/* ══════════ 16. MOBILE APP ════════════════════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — phone mockup */}
            <div className="flex justify-center">
              <div className="relative w-56">
                <div className="bg-[#0d1321] rounded-[2.5rem] p-2 shadow-2xl border-4 border-gray-800">
                  <div className="bg-[#111827] rounded-[2rem] overflow-hidden" style={{ height: 480 }}>
                    <div className="p-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-white text-[12px] font-bold">PayBitoPro</span>
                        <span className="text-green-400 text-[10px]">● Live</span>
                      </div>
                      <div className="bg-[#1a2235] rounded-xl p-3 mb-3">
                        <p className="text-gray-400 text-[9px] mb-1">Portfolio Value</p>
                        <p className="text-white text-lg font-bold">$24,839.12</p>
                        <p className="text-green-400 text-[9px]">+2.4% today</p>
                      </div>
                      {["BTC","ETH","SOL"].map((coin, i) => (
                        <div key={coin} className="flex justify-between items-center py-2 border-b border-white/5">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center text-[8px] font-bold text-white">{coin[0]}</div>
                            <span className="text-white text-[10px]">{coin}</span>
                          </div>
                          <span className={`text-[10px] font-medium ${[2.1, -0.5, 5.3][i] >= 0 ? "text-green-400" : "text-red-400"}`}>
                            {["+2.1%", "-0.5%", "+5.3%"][i]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Right */}
            <div>
              <SectionLabel text="Mobile App" />
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                Manage Payments and Financial Operations, Anywhere
              </h2>
              <p className="text-[15px] text-gray-500 mb-6">
                Monitor transactions, manage accounts, and control your financial operations — all from your mobile device.
              </p>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Real-Time Transaction Monitoring",
                  "Trading & Asset Management",
                  "Settlement Tracking",
                  "Blockchain Dashboard",
                  "Instant Payment Alerts",
                  "Business Access",
                ].map(f => (
                  <div key={f} className="flex items-center gap-2 text-[13px] text-gray-700">
                    <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor:RED }}></div>
                    {f}
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mb-8">
                <a href="https://apps.apple.com/us/app/trading-terminal-trade-crypto/id6468268578"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-[12px] font-medium rounded-xl hover:bg-gray-700 transition-colors">
                  🍎 App Store
                </a>
                <a href="https://play.google.com/store/apps/details?id=com.hashcash.tradingterminal"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white text-[12px] font-medium rounded-xl hover:bg-gray-700 transition-colors">
                  🤖 Google Play
                </a>
              </div>
              <div className="flex gap-8">
                {[{ val:"100+", label:"Countries" }, { val:"3 Min", label:"Setup Time" }, { val:"24/7", label:"Support" }].map(s => (
                  <div key={s.label}>
                    <p className="text-xl font-extrabold text-gray-900">{s.val}</p>
                    <p className="text-[12px] text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 17. REVIEWS ═══════════════════════════════════════ */}
      <section className="py-20 px-6 bg-[#0d1a3a]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white text-center mb-2">
            See How Clients Rate Us on Review Sites Such as{" "}
            <span style={{ color:"#00b67a" }}>Trustpilot</span>,{" "}
            <span style={{ color:"#ff492c" }}>G2</span>, and{" "}
            <span style={{ color:"#ff6600" }}>SourceForge</span>
          </h2>
          <p className="text-gray-300 text-center mb-10 text-[14px]">Real reviews from real customers</p>
          <div className="grid md:grid-cols-3 gap-5 mb-8">
            {visibleReviews.map((rev, i) => (
              <div key={i} className="bg-[#0f2040] rounded-2xl p-5 border border-white/10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded text-white" style={{ backgroundColor: PLATFORM_COLOR[rev.platform] }}>
                    {rev.platform}
                  </span>
                  <span className="text-yellow-400 text-[12px]">★★★★★</span>
                </div>
                <p className="text-[13px] font-semibold text-white mb-2">{rev.title}</p>
                <p className="text-[12px] text-gray-400 mb-4 leading-relaxed line-clamp-4">{rev.text}</p>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-semibold text-gray-400">{rev.name}</span>
                  <span className="text-[11px] text-gray-500">{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, p) => (
              <button key={p} onClick={() => setReviewPage(p)}
                className="w-2.5 h-2.5 rounded-full transition-all"
                style={{ backgroundColor: p === reviewPage ? RED : "rgba(255,255,255,0.2)" }} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 18. RELIABILITY ═══════════════════════════════════ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center mb-3">
            Infrastructure Designed for Reliability
          </h2>
          <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto text-[15px]">
            Enterprise-grade, foundation built to handle the demands of financial operations.
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon:"🔒", title:"Security",    desc:"Multi-layer security with encryption, multi-sig custody, and continuous monitoring." },
              { icon:"⚡", title:"Integration", desc:"Comprehensive APIs and SDKs to connect to your existing payment systems." },
              { icon:"📈", title:"Scalability",  desc:"The system grows with your business, from startups to large-scale infrastructure." },
              { icon:"🎧", title:"Support",      desc:"Dedicated support with experts available to assist your payment team." },
            ].map(item => (
              <div key={item.title} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 text-center hover:shadow-md transition-all">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-[13px] text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Quote */}
          <div className="mt-14 bg-[#f4f5f7] rounded-2xl p-8 text-center max-w-3xl mx-auto border border-gray-200">
            <p className="text-[15px] text-gray-700 italic leading-relaxed mb-4">
              "PayBito enabled us to deploy our payment infrastructure in weeks instead of months. The white-label capabilities and comprehensive API suite gave us everything we needed to launch our branded platform with full operational control."
            </p>
            <p className="text-[12px] font-semibold text-gray-500">Director of Operations</p>
          </div>
        </div>
      </section>

      {/* ══════════ 19. PRICING ═══════════════════════════════════════ */}
      <section className="py-20 px-6 bg-[#f4f5f7]">
        <div className="max-w-4xl mx-auto text-center">
          <SectionLabel text="Pricing" />
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-3">Pricing Model</h2>
          <p className="text-gray-500 mb-12 text-[15px]">Simple, transparent pricing built for flexibility.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                name:"BitoPay Processor",
                icon:"💳",
                features:["Flat 2% transaction fee","No subscription required","Start accepting payments immediately","Crypto, cards, and wallets"],
                cta:"Start Processing",
                href:"https://trade.paybito.com/payments/",
              },
              {
                name:"PayBito Operators",
                icon:"🏢",
                features:["Subscription-based model","Fully self-branded platform","Complete revenue control","White-label infrastructure"],
                cta:"Operate Under Your Brand",
                href:"https://myaccount.paybito.com/signup",
              },
            ].map(plan => (
              <div key={plan.name} className="p-8 bg-white rounded-2xl border border-gray-200 hover:border-red-200 hover:shadow-lg transition-all">
                <div className="text-4xl mb-4">{plan.icon}</div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-4">{plan.name}</h3>
                <ul className="space-y-2 mb-8 text-left">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-[13px] text-gray-700">
                      <span style={{ color:RED }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <a href={plan.href} target="_blank" rel="noopener noreferrer"
                  className="block w-full py-3 text-[13px] font-semibold text-white text-center rounded-full transition-all hover:opacity-90"
                  style={{ backgroundColor: RED }}>
                  {plan.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 20. POWER YOUR INFRASTRUCTURE CTA ════════════════ */}
      <section className="py-20 px-6 bg-[#0d1a3a] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">Power Your Financial Infrastructure</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://trade.paybito.com/payments/" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-semibold text-white rounded-full transition-all hover:opacity-90"
              style={{ backgroundColor: RED }}>
              Start Processing Payments <ArrowRight className="w-4 h-4" />
            </a>
            <a href="https://myaccount.paybito.com/signin?continue=https%3A%2F%2Flaunch-platform.paybito.com%2F"
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-semibold text-white rounded-full border border-white/40 hover:bg-white/10 transition-all">
              Operate Under Your Brand
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
