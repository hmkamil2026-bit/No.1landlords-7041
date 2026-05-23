import { useState, useEffect, useRef, type ReactNode } from "react";
import Shield from "lucide-react/dist/esm/icons/shield";
import Clock from "lucide-react/dist/esm/icons/clock";
import PoundSterling from "lucide-react/dist/esm/icons/pound-sterling";
import Users from "lucide-react/dist/esm/icons/users";
import FileText from "lucide-react/dist/esm/icons/file-text";
import Calculator from "lucide-react/dist/esm/icons/calculator";
import CheckCircle2 from "lucide-react/dist/esm/icons/check-circle-2";
import ChevronDown from "lucide-react/dist/esm/icons/chevron-down";
import ChevronRight from "lucide-react/dist/esm/icons/chevron-right";
import Phone from "lucide-react/dist/esm/icons/phone";
import Mail from "lucide-react/dist/esm/icons/mail";
import MapPin from "lucide-react/dist/esm/icons/map-pin";
import Star from "lucide-react/dist/esm/icons/star";
import Award from "lucide-react/dist/esm/icons/award";
import Building2 from "lucide-react/dist/esm/icons/building-2";
import TrendingUp from "lucide-react/dist/esm/icons/trending-up";
import ArrowRight from "lucide-react/dist/esm/icons/arrow-right";
import Menu from "lucide-react/dist/esm/icons/menu";
import X from "lucide-react/dist/esm/icons/x";
import Landmark from "lucide-react/dist/esm/icons/landmark";
import BarChart3 from "lucide-react/dist/esm/icons/bar-chart-3";
import BookOpen from "lucide-react/dist/esm/icons/book-open";
import UserCheck from "lucide-react/dist/esm/icons/user-check";
import Zap from "lucide-react/dist/esm/icons/zap";
import Lock from "lucide-react/dist/esm/icons/lock";
import CalendarClock from "lucide-react/dist/esm/icons/calendar-clock";
import BadgeCheck from "lucide-react/dist/esm/icons/badge-check";
import CircleDollarSign from "lucide-react/dist/esm/icons/circle-dollar-sign";
import HeartHandshake from "lucide-react/dist/esm/icons/heart-handshake";
import AlertTriangle from "lucide-react/dist/esm/icons/alert-triangle";
import Check from "lucide-react/dist/esm/icons/check";
import ChevronUp from "lucide-react/dist/esm/icons/chevron-up";

/* ───────────── scroll-reveal hook ───────────── */
function useReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} className={`${className} transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ───────────── countdown timer ───────────── */
function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, mins: 0, secs: 0, passed: true };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      mins: Math.floor((diff % 3600000) / 60000),
      secs: Math.floor((diff % 60000) / 1000),
      passed: false,
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const i = setInterval(() => setT(calc), 1000); return () => clearInterval(i); }, []);
  return t;
}

/* ───────────── animated counter ───────────── */
function AnimatedNumber({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const { ref, visible } = useReveal();
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(value / 40);
    const interval = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(interval); }
      else setDisplay(start);
    }, 30);
    return () => clearInterval(interval);
  }, [visible, value]);
  return <span ref={ref}>{prefix}{display.toLocaleString()}{suffix}</span>;
}

/* ───────────── FAQ item ───────────── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#E2E8F0] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#1E56A0]/30">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-5 md:p-6 text-left bg-white hover:bg-[#F8FAFC] transition-colors">
        <span className="font-semibold text-[#1A1A2E] pr-4 text-[15px] md:text-base">{q}</span>
        {open ? <ChevronUp className="w-5 h-5 text-[#1E56A0] shrink-0" /> : <ChevronDown className="w-5 h-5 text-[#64748B] shrink-0" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <p className="px-5 md:px-6 pb-5 md:pb-6 text-[#4A5568] leading-relaxed text-[15px]">{a}</p>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════════════════ */
export default function LandlordPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [propertyCount, setPropertyCount] = useState(1);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");

  // MTD deadline: April 6 2026
  const mtdDeadline = new Date("2026-04-06T00:00:00Z");
  const countdown = useCountdown(mtdDeadline);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Dynamic pricing — base covers up to 3 properties, +£10/mo each beyond 3
  // Annual billing = 20% off (pay 10 months for 12)
  const extraProperties = Math.max(0, propertyCount - 3);
  const baseWithoutMTD = 30 + extraProperties * 10;
  const baseWithMTD = 50 + extraProperties * 10;
  const annualDiscount = 0.2;
  const priceWithoutMTD = billingCycle === "annual" ? Math.round(baseWithoutMTD * (1 - annualDiscount)) : baseWithoutMTD;
  const priceWithMTD = billingCycle === "annual" ? Math.round(baseWithMTD * (1 - annualDiscount)) : baseWithMTD;

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      {/* ── STICKY HEADER ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${sticky ? "bg-white/95 backdrop-blur-md shadow-lg shadow-black/5" : "bg-transparent"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="https://numberoneaccounting.com" className="flex items-center gap-2 shrink-0">
              <img src="/logo.png" alt="Number One Accounting" className={`h-8 md:h-10 w-auto transition-all duration-300 ${sticky ? "block" : "hidden"}`} />
              <img src="/logo-white.png" alt="Number One Accounting" className={`h-8 md:h-10 w-auto transition-all duration-300 ${sticky ? "hidden" : "block"}`} />
            </a>
            <nav className="hidden lg:flex items-center gap-8">
              {[
                ["Services", "#services"],
                ["MTD", "#mtd"],
                ["Pricing", "#pricing"],
                ["Reviews", "#reviews"],
                ["FAQ", "#faq"],
              ].map(([label, href]) => (
                <a key={href} href={href} className={`text-sm font-medium transition-colors hover:text-[#1E56A0] ${sticky ? "text-[#1A1A2E]" : "text-white"}`}>{label}</a>
              ))}
              <a href="tel:02012345678" className={`text-sm font-medium flex items-center gap-1.5 ${sticky ? "text-[#1A1A2E]" : "text-white"}`}>
                <Phone className="w-4 h-4" /> 020 1234 5678
              </a>
              <a href="#quote" className="bg-[#E63946] hover:bg-[#d32f3c] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all hover:shadow-lg hover:shadow-red-500/20">
                Get Free Quote
              </a>
            </nav>
            <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden p-2">
              {mobileMenu ? <X className={`w-6 h-6 ${sticky ? "text-[#1A1A2E]" : "text-white"}`} /> : <Menu className={`w-6 h-6 ${sticky ? "text-[#1A1A2E]" : "text-white"}`} />}
            </button>
          </div>
        </div>
        {/* mobile dropdown */}
        {mobileMenu && (
          <div className="lg:hidden bg-white border-t border-[#E2E8F0] shadow-xl">
            <div className="px-4 py-4 space-y-3">
              {[["Services", "#services"], ["MTD", "#mtd"], ["Pricing", "#pricing"], ["Reviews", "#reviews"], ["FAQ", "#faq"]].map(([label, href]) => (
                <a key={href} href={href} onClick={() => setMobileMenu(false)} className="block text-[#1A1A2E] font-medium py-2">{label}</a>
              ))}
              <a href="tel:02012345678" className="flex items-center gap-2 text-[#1A1A2E] font-medium py-2"><Phone className="w-4 h-4" /> 020 1234 5678</a>
              <a href="#quote" onClick={() => setMobileMenu(false)} className="block bg-[#E63946] text-white text-center px-5 py-3 rounded-lg font-semibold mt-2">Get Free Quote</a>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-[#0a1e3d] via-[#0F2B5B] to-[#162d55] overflow-hidden">
        {/* bg pattern */}
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#1E56A0]/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#E63946]/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              {/* urgency banner */}
              <div className="inline-flex items-center gap-2 bg-[#E63946]/15 backdrop-blur-sm border border-[#E63946]/30 rounded-full px-4 py-1.5 mb-6 animate-fade-in-up">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E63946] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E63946]" />
                </span>
                <span className="text-[#E63946] text-sm font-semibold">MTD for Landlords — April 2026</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl text-white leading-[1.1] mb-6 animate-fade-in-up stagger-1">
                UK Landlord<br />
                <span className="text-[#60A5FA]">Tax Specialists</span>
                <span className="text-[#E63946]">.</span>
              </h1>
              <p className="text-[#94A3B8] text-lg md:text-xl leading-relaxed max-w-xl mb-8 animate-fade-in-up stagger-2">
                Fixed-fee landlord accounting from <span className="text-white font-semibold">just £24/month</span> on annual plans. Self Assessment, MTD compliance, Section 24 relief, and a dedicated accountant who actually understands property tax.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-10 animate-fade-in-up stagger-3">
                <a href="#quote" className="group bg-[#E63946] hover:bg-[#d32f3c] text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-2xl hover:shadow-red-500/25 flex items-center justify-center gap-2">
                  Get Your Free Quote <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#pricing" className="border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all flex items-center justify-center gap-2 hover:bg-white/5">
                  View Pricing
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#94A3B8] animate-fade-in-up stagger-4">
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#10B981]" /> HMRC Recognised</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#10B981]" /> ICO Registered</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-[#10B981]" /> No Long Contracts</span>
              </div>
            </div>

            {/* right: MTD countdown + social proof card */}
            <div className="space-y-6 animate-fade-in-up stagger-3">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-[#F59E0B]" />
                  <h3 className="text-white font-semibold text-lg">MTD Deadline — 6 April 2026</h3>
                </div>
                {countdown.passed ? (
                  <div>
                    <p className="text-[#E63946] font-bold text-xl mb-2">The deadline has passed.</p>
                    <p className="text-[#94A3B8] text-sm">If you haven't filed your Q1 submission, you're already at risk of HMRC penalties. We can get you compliant fast.</p>
                    <a href="#quote" className="mt-4 inline-flex items-center gap-1.5 text-[#60A5FA] font-semibold text-sm hover:underline">Get emergency help <ArrowRight className="w-4 h-4" /></a>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-4 gap-3 mb-4">
                      {[
                        { val: countdown.days, label: "Days" },
                        { val: countdown.hours, label: "Hours" },
                        { val: countdown.mins, label: "Mins" },
                        { val: countdown.secs, label: "Secs" },
                      ].map((item) => (
                        <div key={item.label} className="bg-white/10 rounded-xl p-3 text-center">
                          <div className="text-white text-2xl md:text-3xl font-bold font-mono tabular-nums">{String(item.val).padStart(2, "0")}</div>
                          <div className="text-[#94A3B8] text-xs mt-1">{item.label}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-[#94A3B8] text-sm">Landlords with £50k+ income must file quarterly. Don't wait until it's too late.</p>
                  </>
                )}
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {["S", "D", "P", "J"].map((letter, i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1E56A0] to-[#0F2B5B] border-2 border-white/20 flex items-center justify-center text-white text-sm font-semibold">{letter}</div>
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-1 mb-0.5">
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />)}
                      <span className="text-white font-semibold ml-1.5 text-sm">4.9</span>
                    </div>
                    <p className="text-[#94A3B8] text-sm">Trusted by <span className="text-white font-semibold">127+ UK landlords</span></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="relative z-10 -mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl shadow-black/8 border border-[#E2E8F0] grid grid-cols-2 md:grid-cols-4 divide-x divide-[#E2E8F0]">
            {[
              { value: 127, suffix: "+", label: "Landlords Served", icon: Users },
              { value: 500, prefix: "£", suffix: "+", label: "Avg Yearly Savings", icon: PoundSterling },
              { value: 100, suffix: "%", label: "MTD Compliant", icon: Shield },
              { value: 24, suffix: "hr", label: "Response Time", icon: Clock },
            ].map((stat, i) => (
              <div key={i} className="p-5 md:p-7 text-center">
                <stat.icon className="w-6 h-6 text-[#1E56A0] mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-[#0F2B5B]">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} prefix={stat.prefix || ""} />
                </div>
                <div className="text-xs md:text-sm text-[#64748B] mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM / WHY MTD MATTERS ── */}
      <section id="mtd" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#E63946] font-semibold text-sm uppercase tracking-wider">Important Changes</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#0F2B5B] mt-3 mb-5">Making Tax Digital Is Here.<br />Are You Ready?</h2>
              <p className="text-[#4A5568] text-lg leading-relaxed">From April 2026, HMRC requires landlords earning over £50,000 to submit quarterly digital returns. Miss a deadline and you'll face automatic penalty points. We handle everything.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: CalendarClock, title: "5 Submissions/Year", desc: "4 quarterly updates plus a final declaration — replacing your old annual Self Assessment.", color: "#1E56A0" },
              { icon: AlertTriangle, title: "Automatic Penalties", desc: "HMRC issues penalty points for each late submission. Accumulate enough and you'll get a £200 fine.", color: "#E63946" },
              { icon: Lock, title: "Digital Records Required", desc: "Manual spreadsheets are no longer accepted. You must keep HMRC-compliant digital records.", color: "#F59E0B" },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 120}>
                <div className="bg-[#F8FAFC] rounded-2xl p-7 md:p-8 border border-[#E2E8F0] hover:border-[#1E56A0]/20 transition-all hover:shadow-lg group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${item.color}15` }}>
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-semibold text-[#1A1A2E] text-lg mb-2">{item.title}</h3>
                  <p className="text-[#4A5568] leading-relaxed text-[15px]">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* MTD timeline */}
          <Reveal>
            <div className="bg-gradient-to-r from-[#0F2B5B] to-[#1E3A6E] rounded-2xl p-8 md:p-10">
              <h3 className="text-white font-semibold text-xl mb-6">MTD Rollout Timeline</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { date: "April 2026", threshold: "£50,000+ income", status: "LIVE NOW", urgent: true },
                  { date: "April 2027", threshold: "£30,000+ income", status: "UPCOMING", urgent: false },
                  { date: "April 2028", threshold: "£20,000+ income", status: "FUTURE", urgent: false },
                ].map((phase, i) => (
                  <div key={i} className={`rounded-xl p-5 ${phase.urgent ? "bg-[#E63946]/15 border border-[#E63946]/30" : "bg-white/5 border border-white/10"}`}>
                    <span className={`text-xs font-bold uppercase tracking-wider ${phase.urgent ? "text-[#E63946]" : "text-[#60A5FA]"}`}>{phase.status}</span>
                    <div className="text-white font-bold text-xl mt-2">{phase.date}</div>
                    <div className="text-[#94A3B8] text-sm mt-1">{phase.threshold}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#1E56A0] font-semibold text-sm uppercase tracking-wider">Landlord Services</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#0F2B5B] mt-3 mb-5">Everything a UK Landlord Needs, In One Place</h2>
              <p className="text-[#4A5568] text-lg leading-relaxed">Whether you own one buy-to-let or a growing portfolio, sole trader or limited company — our landlord package covers every HMRC obligation.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: FileText, title: "Landlord Self Assessment", desc: "Complete SA100/SA105 property annex, rental income calculation, and allowable expenses optimisation. We maximise your legitimate deductions.", tags: ["SA105 completion", "Expense optimisation", "CGT advice", "Deadline management"], price: "From £30/month" },
              { icon: BarChart3, title: "MTD Quarterly Submissions", desc: "All 4 quarterly updates filed direct to HMRC from compliant digital records. Plus your year-end final declaration.", tags: ["Quarterly filings", "Software included", "Digital records", "Automatic filing"], price: "Included in MTD package" },
              { icon: BookOpen, title: "Property Bookkeeping", desc: "Track rental income, expenses, and generate property-by-property reports. Clean records for stress-free tax time.", tags: ["Bank feeds", "Expense tracking", "Property reports", "Receipt management"], price: "From £30/month" },
              { icon: Calculator, title: "Tax Planning & Structuring", desc: "Strategic advice on property ownership structures, Section 24 mortgage interest relief, and tax-efficient portfolio growth.", tags: ["SPV analysis", "Incorporation advice", "Section 24 relief", "Capital gains planning"], price: "Included" },
              { icon: TrendingUp, title: "Portfolio Growth Support", desc: "Expert guidance on scaling your property portfolio while minimising tax liability. Plan for long-term success.", tags: ["Portfolio reviews", "Growth strategy", "Tax efficiency", "Investment advice"], price: "Included" },
              { icon: UserCheck, title: "Dedicated Relationship Manager", desc: "Your personal landlord accountant who understands your portfolio. Unlimited support, no call centres, no runaround.", tags: ["Named accountant", "Unlimited calls", "Email support", "Proactive advice"], price: "Included" },
            ].map((service, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] hover:border-[#1E56A0]/25 transition-all hover:shadow-xl group h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-[#EBF4FF] flex items-center justify-center mb-5 group-hover:bg-[#1E56A0] transition-colors">
                    <service.icon className="w-6 h-6 text-[#1E56A0] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-semibold text-[#1A1A2E] text-lg mb-2">{service.title}</h3>
                  <p className="text-[#4A5568] text-[15px] leading-relaxed mb-4 flex-1">{service.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {service.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-[#EBF4FF] text-[#1E56A0] px-2.5 py-1 rounded-full font-medium">{tag}</span>
                    ))}
                  </div>
                  <div className="text-[#0F2B5B] font-semibold text-sm">{service.price}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US (vs competitors) ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#E63946] font-semibold text-sm uppercase tracking-wider">Why Switch</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#0F2B5B] mt-3 mb-5">Why Landlords Choose Us Over Everyone Else</h2>
              <p className="text-[#4A5568] text-lg">We're not generic accountants who "also do" property. We're landlord specialists. Every client, every day.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
            {[
              { icon: Landmark, title: "100% Landlord Focus", desc: "We only work with landlords. Deeper expertise in property tax rules, Section 24, MTD, and CGT. No distractions.", highlight: true },
              { icon: CircleDollarSign, title: "Unbeatable Value", desc: "From £30/month with up to 3 properties included — beating A-Wise, Landlord Connect, and every traditional accountant. Fixed fee, always.", highlight: false },
              { icon: HeartHandshake, title: "Named Account Manager", desc: "A real, qualified human who knows your portfolio inside out. Not a call centre, not a chatbot. Your accountant.", highlight: false },
              { icon: Zap, title: "24-Hour Response Time", desc: "Need help urgently? HMRC letter arrived? We guarantee a response within 24 hours. Every single time.", highlight: false },
              { icon: BadgeCheck, title: "Penalty Protection", desc: "We track every quarterly deadline so you never accumulate MTD penalty points. Miss nothing, risk nothing.", highlight: false },
              { icon: Award, title: "Average £500+ Saved/Year", desc: "We proactively find every allowable expense — repairs, insurance, agent fees, mortgage interest relief. More profit for you.", highlight: true },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className={`rounded-2xl p-7 border transition-all hover:shadow-xl h-full ${item.highlight ? "bg-gradient-to-br from-[#0F2B5B] to-[#1E3A6E] border-transparent" : "bg-white border-[#E2E8F0] hover:border-[#1E56A0]/25"}`}>
                  <item.icon className={`w-7 h-7 mb-4 ${item.highlight ? "text-[#60A5FA]" : "text-[#1E56A0]"}`} />
                  <h3 className={`font-semibold text-lg mb-2 ${item.highlight ? "text-white" : "text-[#1A1A2E]"}`}>{item.title}</h3>
                  <p className={`text-[15px] leading-relaxed ${item.highlight ? "text-[#94A3B8]" : "text-[#4A5568]"}`}>{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* comparison table */}
          <Reveal>
            <div className="bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] overflow-hidden">
              <div className="p-6 md:p-8 border-b border-[#E2E8F0]">
                <h3 className="font-serif text-2xl text-[#0F2B5B]">How We Compare</h3>
                <p className="text-[#64748B] mt-1">Traditional accountants charge £150–£300 per tax return alone.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="border-b border-[#E2E8F0]">
                      <th className="text-left p-4 md:p-5 text-[#64748B] text-sm font-medium">Feature</th>
                      <th className="p-4 md:p-5 text-center">
                        <div className="text-[#0F2B5B] font-bold text-sm">Number One</div>
                        <div className="text-[#10B981] text-xs font-semibold">From £30/mo</div>
                      </th>
                      <th className="p-4 md:p-5 text-center">
                        <div className="text-[#64748B] font-medium text-sm">Traditional</div>
                        <div className="text-[#64748B] text-xs">£150–300+</div>
                      </th>
                      <th className="p-4 md:p-5 text-center">
                        <div className="text-[#64748B] font-medium text-sm">Other Online</div>
                        <div className="text-[#64748B] text-xs">£35–60/mo</div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Fixed monthly fee", true, false, true],
                      ["Landlord specialists only", true, false, false],
                      ["MTD quarterly filings included", true, false, true],
                      ["Dedicated named accountant", true, true, false],
                      ["Section 24 relief expertise", true, false, true],
                      ["24-hour response guarantee", true, false, false],
                      ["No long-term contract", true, false, true],
                      ["Unlimited support included", true, false, false],
                      ["Free MTD-compliant software", true, false, false],
                    ].map(([feature, us, trad, other], i) => (
                      <tr key={i} className="border-b border-[#E2E8F0] last:border-0">
                        <td className="p-4 md:p-5 text-[#1A1A2E] text-sm font-medium">{feature as string}</td>
                        <td className="p-4 md:p-5 text-center">{us ? <Check className="w-5 h-5 text-[#10B981] mx-auto" /> : <X className="w-5 h-5 text-[#E2E8F0] mx-auto" />}</td>
                        <td className="p-4 md:p-5 text-center">{trad ? <Check className="w-5 h-5 text-[#10B981] mx-auto" /> : <X className="w-5 h-5 text-[#E2E8F0] mx-auto" />}</td>
                        <td className="p-4 md:p-5 text-center">{other ? <Check className="w-5 h-5 text-[#10B981] mx-auto" /> : <X className="w-5 h-5 text-[#E2E8F0] mx-auto" />}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-8">
              <span className="text-[#1E56A0] font-semibold text-sm uppercase tracking-wider">Transparent Pricing</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#0F2B5B] mt-3 mb-5">Fixed-Fee Landlord Accounting</h2>
              <p className="text-[#4A5568] text-lg">No hidden fees. No surprise bills. One simple package — with or without MTD.</p>
            </div>
          </Reveal>

          {/* billing toggle */}
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-8">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${billingCycle === "monthly" ? "bg-[#0F2B5B] text-white shadow-md" : "bg-[#EBF4FF] text-[#0F2B5B] hover:bg-[#DCE8F5]"}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all relative ${billingCycle === "annual" ? "bg-[#0F2B5B] text-white shadow-md" : "bg-[#EBF4FF] text-[#0F2B5B] hover:bg-[#DCE8F5]"}`}
              >
                Annual
                <span className="absolute -top-2.5 -right-3 bg-[#10B981] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">-20%</span>
              </button>
            </div>
          </Reveal>

          {/* property counter */}
          <Reveal>
            <div className="max-w-md mx-auto mb-12">
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-sm">
                <label className="text-sm font-semibold text-[#1A1A2E] block mb-3">How many rental properties?</label>
                <div className="flex items-center gap-4 mb-4">
                  <button onClick={() => setPropertyCount(Math.max(1, propertyCount - 1))} className="w-10 h-10 rounded-lg bg-[#EBF4FF] text-[#1E56A0] font-bold text-xl flex items-center justify-center hover:bg-[#1E56A0] hover:text-white transition-colors">−</button>
                  <span className="text-3xl font-bold text-[#0F2B5B] w-12 text-center tabular-nums">{propertyCount}</span>
                  <button onClick={() => setPropertyCount(propertyCount + 1)} className="w-10 h-10 rounded-lg bg-[#EBF4FF] text-[#1E56A0] font-bold text-xl flex items-center justify-center hover:bg-[#1E56A0] hover:text-white transition-colors">+</button>
                </div>
                {propertyCount > 3 && (
                  <p className="text-xs text-[#64748B] bg-[#F8FAFC] rounded-lg px-3 py-2">
                    First 3 properties included. <span className="font-semibold text-[#0F2B5B]">+£10/month</span> per additional property ({extraProperties} extra = +£{extraProperties * 10}/mo).
                  </p>
                )}
              </div>
            </div>
          </Reveal>

          {/* pricing cards — 2 packages */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {[
              {
                id: "standard",
                name: "Landlord Package",
                tagline: "Self Assessment & annual compliance — no MTD",
                monthlyPrice: priceWithoutMTD,
                badge: null,
                features: [
                  { text: "Self-Assessment Tax Return", included: true },
                  { text: "Rental income & expense review", included: true },
                  { text: "Basic bookkeeping support", included: true },
                  { text: "Annual property accounts", included: true },
                  { text: "Review of allowable property expenses", included: true },
                  { text: "Review all allowances", included: true },
                  { text: "HMRC submission support", included: true },
                  { text: `Up to 3 properties included`, included: true },
                  { text: "MTD quarterly submissions", included: false },
                ],
                popular: false,
              },
              {
                id: "mtd",
                name: "Landlord Package + MTD",
                tagline: "Everything included — plus full MTD compliance",
                monthlyPrice: priceWithMTD,
                badge: "Recommended",
                features: [
                  { text: "Self-Assessment Tax Return", included: true },
                  { text: "Rental income & expense review", included: true },
                  { text: "Basic bookkeeping support", included: true },
                  { text: "Annual property accounts", included: true },
                  { text: "Review of allowable property expenses", included: true },
                  { text: "Review all allowances", included: true },
                  { text: "HMRC submission support", included: true },
                  { text: `Up to 3 properties included`, included: true },
                  { text: "MTD quarterly submissions", included: true },
                  { text: "MTD-compliant software included", included: true },
                  { text: "Digital records maintained", included: true },
                  { text: "Year-end final declaration", included: true },
                ],
                popular: true,
              },
            ].map((plan) => (
              <Reveal key={plan.id} delay={plan.popular ? 0 : 100}>
                <div className={`rounded-2xl p-[2px] h-full ${plan.popular ? "bg-gradient-to-b from-[#1E56A0] to-[#0F2B5B]" : "bg-[#E2E8F0]"}`}>
                  <div className="bg-white rounded-[14px] p-7 h-full flex flex-col relative">
                    {plan.popular && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#1E56A0] text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">Recommended</div>
                    )}
                    <h3 className="font-bold text-[#0F2B5B] text-xl mt-2">{plan.name}</h3>
                    <p className="text-[#64748B] text-sm mt-1 mb-5">{plan.tagline}</p>
                    <div className="mb-6">
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-bold text-[#0F2B5B]">£{plan.monthlyPrice}</span>
                        <span className="text-[#64748B] text-sm">/month</span>
                      </div>
                      {billingCycle === "annual" && (
                        <div className="flex items-center gap-2 mt-1.5">
                          <span className="text-[#64748B] text-xs line-through">£{plan.popular ? baseWithMTD : baseWithoutMTD}/mo</span>
                          <span className="bg-[#ECFDF5] text-[#10B981] text-xs font-semibold px-2 py-0.5 rounded-full">Save 20%</span>
                        </div>
                      )}
                      <span className="block text-[#64748B] text-xs mt-1">
                        {billingCycle === "annual"
                          ? `Billed £${plan.monthlyPrice * 12}/year`
                          : "Billed monthly — cancel anytime"}
                      </span>
                      {propertyCount > 3 && (
                        <span className="block text-[#64748B] text-xs mt-1">
                          Base £{plan.popular ? 50 : 30} + £{extraProperties * 10} for {extraProperties} extra {extraProperties === 1 ? "property" : "properties"}
                        </span>
                      )}
                    </div>
                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.features.map((feat) => (
                        <li key={feat.text} className="flex items-start gap-2.5">
                          {feat.included ? (
                            <Check className="w-4.5 h-4.5 text-[#10B981] mt-0.5 shrink-0" />
                          ) : (
                            <X className="w-4.5 h-4.5 text-[#CBD5E1] mt-0.5 shrink-0" />
                          )}
                          <span className={`text-sm ${feat.included ? "text-[#1A1A2E]" : "text-[#CBD5E1]"}`}>{feat.text}</span>
                        </li>
                      ))}
                    </ul>
                    <a href="#quote" className={`block text-center py-3.5 rounded-xl font-semibold transition-all ${plan.popular ? "bg-[#0F2B5B] text-white hover:bg-[#1E3A6E] hover:shadow-lg" : "bg-[#EBF4FF] text-[#0F2B5B] hover:bg-[#1E56A0] hover:text-white"}`}>
                      Get Started
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* example pricing table */}
          <Reveal>
            <div className="max-w-2xl mx-auto mt-12 bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
              <div className="p-5 border-b border-[#E2E8F0]">
                <h3 className="font-semibold text-[#0F2B5B] text-lg">Example Monthly Pricing</h3>
                <p className="text-[#64748B] text-sm">First 3 properties included. +£10/month per additional property.</p>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                    <th className="text-left p-4 text-[#64748B] text-sm font-medium">Properties</th>
                    <th className="p-4 text-center text-[#64748B] text-sm font-medium">Without MTD</th>
                    <th className="p-4 text-center text-[#64748B] text-sm font-medium">With MTD</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["1–3 properties", 30, 50],
                    ["4 properties", 40, 60],
                    ["5 properties", 50, 70],
                    ["6 properties", 60, 80],
                    ["10 properties", 100, 120],
                  ].map(([props, noMtdBase, mtdBase], i) => {
                    const noMtdPrice = billingCycle === "annual" ? Math.round((noMtdBase as number) * 0.8) : noMtdBase;
                    const mtdPrice = billingCycle === "annual" ? Math.round((mtdBase as number) * 0.8) : mtdBase;
                    return (
                      <tr key={i} className="border-b border-[#E2E8F0] last:border-0">
                        <td className="p-4 text-sm text-[#1A1A2E] font-medium">{props}</td>
                        <td className="p-4 text-sm text-center text-[#4A5568]">£{noMtdPrice}/month</td>
                        <td className="p-4 text-sm text-center font-semibold text-[#0F2B5B]">£{mtdPrice}/month</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal>
            <p className="text-center text-[#64748B] text-sm mt-8 max-w-2xl mx-auto">
              All prices include VAT. Pay monthly for flexibility or annually for 20% off. No long-term contracts — cancel anytime. Compared to traditional accountants charging £150–£300 per return, you save hundreds per year.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#1E56A0] font-semibold text-sm uppercase tracking-wider">How It Works</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#0F2B5B] mt-3 mb-5">Three Steps to MTD-Ready</h2>
              <p className="text-[#4A5568] text-lg">Switching is simple. We handle the hard part so you don't have to.</p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Free Consultation", desc: "Tell us about your properties and current setup. We confirm if MTD applies and send your fixed-price quote within one working day.", icon: Phone },
              { step: "02", title: "Onboard in Minutes", desc: "Sign up online, authorise us with HMRC, and we set up your digital records. We even handle the switch from your old accountant.", icon: Zap },
              { step: "03", title: "We File, You Relax", desc: "Send receipts via app or email. We submit every quarterly update and year-end return. You get proactive tax advice along the way.", icon: CheckCircle2 },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 150}>
                <div className="text-center relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0F2B5B] to-[#1E56A0] flex items-center justify-center mx-auto mb-6 shadow-lg shadow-[#0F2B5B]/20">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-[#E63946] font-bold text-sm">{item.step}</span>
                  <h3 className="font-semibold text-[#1A1A2E] text-xl mt-1 mb-3">{item.title}</h3>
                  <p className="text-[#4A5568] leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="py-20 md:py-28 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[#F59E0B] font-semibold text-sm uppercase tracking-wider">Landlord Reviews</span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-[#0F2B5B] mt-3 mb-5">Trusted by Landlords Across the UK</h2>
              <div className="flex items-center justify-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} className="w-6 h-6 fill-[#F59E0B] text-[#F59E0B]" />)}
                <span className="text-[#0F2B5B] font-bold text-lg ml-2">4.9/5</span>
                <span className="text-[#64748B] text-sm ml-1">from 127+ landlords</span>
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[
              { name: "Sarah M.", location: "3 properties — London", title: "Saved £350+ per year", text: "Switched after my previous accountant charged £400 just for my landlord tax return. They handle everything for just £50/month — including MTD compliance. Saved me over £350 this year alone.", rating: 5 },
              { name: "David T.", location: "5 properties — Manchester", title: "MTD handled effortlessly", text: "The MTD transition was seamless. They handled everything — software setup, quarterly submissions, everything. I barely had to do anything. Peace of mind worth every penny.", rating: 5 },
              { name: "Priya K.", location: "2 properties — Birmingham", title: "£800 tax savings", text: "I was worried about Section 24 mortgage interest relief changes. They explained everything clearly and helped me restructure my finances. My tax bill dropped by over £800.", rating: 5 },
              { name: "James R.", location: "8 properties — Leeds", title: "Proactive tax advice", text: "As a portfolio landlord, I needed accountants who understand property investments. They proactively advise on structuring and tax efficiency. Genuinely expert landlord support.", rating: 5 },
              { name: "Emma W.", location: "4 properties — Bristol", title: "Dedicated manager is brilliant", text: "Having a dedicated account manager who actually knows about landlord tax has been brilliant. No more explaining my situation every time. Consistent, expert advice.", rating: 5 },
              { name: "Michael C.", location: "6 properties — Edinburgh", title: "Stress-free compliance", text: "My previous accountant made landlord returns complicated and stressful. Number One Accounting made it simple. Clear advice, no jargon, and they always meet deadlines.", rating: 4 },
            ].map((review, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="bg-white rounded-2xl p-7 border border-[#E2E8F0] hover:shadow-lg transition-all h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className={`w-4 h-4 ${s < review.rating ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-[#E2E8F0] text-[#E2E8F0]"}`} />
                    ))}
                  </div>
                  <h4 className="font-semibold text-[#0F2B5B] mb-2">{review.title}</h4>
                  <p className="text-[#4A5568] text-[15px] leading-relaxed mb-5 flex-1">"{review.text}"</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-[#E2E8F0]">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1E56A0] to-[#0F2B5B] flex items-center justify-center text-white font-semibold text-sm">{review.name[0]}</div>
                    <div>
                      <div className="text-[#1A1A2E] font-medium text-sm">{review.name}</div>
                      <div className="text-[#64748B] text-xs">{review.location}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* trust badges */}
          <Reveal>
            <div className="flex flex-wrap items-center justify-center gap-8 mt-14 pt-10 border-t border-[#E2E8F0]">
              {[
                { icon: Star, label: "Google 4.9/5" },
                { icon: Shield, label: "HMRC Recognised" },
                { icon: Lock, label: "ICO Registered" },
                { icon: Award, label: "Chartered Accountants" },
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 text-[#64748B]">
                  <badge.icon className="w-5 h-5 text-[#1E56A0]" />
                  <span className="text-sm font-medium">{badge.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-20 md:py-28 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-14">
              <span className="text-[#1E56A0] font-semibold text-sm uppercase tracking-wider">FAQ</span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#0F2B5B] mt-3 mb-5">Landlord Tax Questions, Answered</h2>
              <p className="text-[#4A5568] text-lg">Everything landlords ask us before they sign up.</p>
            </div>
          </Reveal>

          <div className="space-y-4">
            {[
              { q: "When does Making Tax Digital for landlords start?", a: "MTD for Income Tax is mandatory from 6 April 2026 for landlords with qualifying property income over £50,000. From April 2027, the threshold drops to £30,000, and from April 2028, to £20,000. We handle all MTD compliance as standard — quarterly digital submissions, year-end declaration, and HMRC-compliant record keeping." },
              { q: "How much does landlord accounting cost?", a: "Our Landlord Package starts at £30/month (without MTD) or £50/month (with MTD) for up to 3 properties. Pay annually and save 20% — just £24/month or £40/month respectively. Each additional property beyond 3 is +£10/month. Monthly billing is also available for flexibility. All prices include VAT. No hidden fees, no surprise bills." },
              { q: "Do you only work with landlords?", a: "Yes. We are 100% focused on UK landlord accounting. This means deeper expertise in property tax rules, Section 24 mortgage interest relief, MTD requirements, capital gains tax on property disposals, and portfolio structuring. Every client is a landlord." },
              { q: "What's included in the landlord tax return?", a: "Your annual Self Assessment with SA100 and SA105 property annex, full rental income calculation, all allowable expenses claimed (repairs, insurance, agent fees, travel, mortgage interest under Section 24), CGT advice if applicable, and HMRC submission. We maximise every legitimate deduction." },
              { q: "Are there any hidden fees?", a: "None. Zero. Your fixed monthly fee covers everything listed in your package. No hourly billing, no surprise invoices, no 'admin charges'. The price you see is the price you pay. You can cancel anytime — no long-term contracts." },
              { q: "Can you help with MTD compliance?", a: "Absolutely. We provide free MTD-compliant software, handle all 4 quarterly digital submissions to HMRC, maintain your digital records, prepare your end-of-period statement, and file your final declaration. MTD compliance is included in our With MTD package at just £50/month." },
              { q: "What if my rental income is under £50,000?", a: "You won't need MTD until the threshold reaches your income level (£30k from April 2027, £20k from April 2028). However, you still need to file an annual Self Assessment. Our Without MTD package at just £30/month covers this perfectly — and we'll automatically transition you to MTD when required." },
              { q: "How do I switch from my current accountant?", a: "Simple. Tell us your current accountant's details and we handle the professional handover. We'll write to them, obtain your records, set up your digital accounts, and register our authorisation with HMRC. Most landlords are fully onboarded within 48 hours." },
              { q: "Can you help with property portfolio structuring?", a: "Yes. We advise on sole trader vs limited company (SPV) ownership, joint ownership arrangements, Section 24 mortgage interest relief planning, incorporation relief, and capital gains strategies. Tax planning is included in all packages." },
              { q: "What about non-resident landlords?", a: "We support non-resident landlords with NRLS (Non-Resident Landlord Scheme) compliance, UK tax return filing, double-taxation treaty advice, and ensuring HMRC obligations are met. Contact us for a bespoke quote." },
              { q: "Do you handle limited company (SPV) landlords?", a: "Yes. We prepare statutory accounts, CT600 corporation tax returns, confirmation statements, and handle all Companies House filings for property SPVs. We also advise on whether incorporating makes sense for your portfolio." },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 40}>
                <FaqItem q={item.q} a={item.a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE FORM + CTA ── */}
      <section id="quote" className="py-20 md:py-28 bg-gradient-to-br from-[#0a1e3d] via-[#0F2B5B] to-[#162d55] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <Reveal>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.75rem] text-white leading-tight mb-6">Get Your Free<br />Landlord Quote</h2>
                <p className="text-[#94A3B8] text-lg leading-relaxed mb-8">Tell us about your properties and we'll send a fixed-price quote within one working day. No obligation, no jargon, no sales pressure.</p>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#60A5FA]" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Call us</div>
                      <a href="tel:02012345678" className="text-[#60A5FA] hover:underline">020 1234 5678</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-[#60A5FA]" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Email us</div>
                      <a href="mailto:landlords@numberoneaccounting.com" className="text-[#60A5FA] hover:underline">landlords@numberoneaccounting.com</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#60A5FA]" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Office</div>
                      <div className="text-[#94A3B8] text-sm">215a Cuffley Place, Sopers Road,<br />Cuffley, Potters Bar, EN6 4RY</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10">
                  {[
                    { val: "127+", label: "Landlords" },
                    { val: "100%", label: "MTD Compliant" },
                    { val: "£500+", label: "Avg Savings" },
                    { val: "24hr", label: "Response" },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="text-white font-bold text-xl">{s.val}</div>
                      <div className="text-[#64748B] text-xs">{s.label}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* form */}
            <Reveal delay={100}>
              <form onSubmit={(e) => { e.preventDefault(); alert("Thank you! We'll send your quote within one working day."); }} className="bg-white rounded-2xl p-7 md:p-9 shadow-2xl">
                <h3 className="font-semibold text-[#0F2B5B] text-xl mb-6">Request your free quote</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">Full Name *</label>
                    <input type="text" required placeholder="John Smith" className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#1A1A2E] placeholder:text-[#94A3B8] focus:border-[#1E56A0] focus:ring-2 focus:ring-[#1E56A0]/20 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">Email *</label>
                    <input type="email" required placeholder="john@example.com" className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#1A1A2E] placeholder:text-[#94A3B8] focus:border-[#1E56A0] focus:ring-2 focus:ring-[#1E56A0]/20 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">Phone</label>
                    <input type="tel" placeholder="07700 900000" className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#1A1A2E] placeholder:text-[#94A3B8] focus:border-[#1E56A0] focus:ring-2 focus:ring-[#1E56A0]/20 outline-none transition-all" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">Number of Properties *</label>
                    <select required className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#1A1A2E] focus:border-[#1E56A0] focus:ring-2 focus:ring-[#1E56A0]/20 outline-none transition-all bg-white">
                      <option value="">Select...</option>
                      <option>1 property</option>
                      <option>2 properties</option>
                      <option>3–5 properties</option>
                      <option>6–10 properties</option>
                      <option>10+ properties</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">Property held as</label>
                    <select className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#1A1A2E] focus:border-[#1E56A0] focus:ring-2 focus:ring-[#1E56A0]/20 outline-none transition-all bg-white">
                      <option value="">Select...</option>
                      <option>Sole trader / individual</option>
                      <option>Limited company (SPV)</option>
                      <option>Joint with spouse / partner</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#1A1A2E] block mb-1.5">Anything we should know?</label>
                    <textarea rows={3} placeholder="E.g. switching from another accountant, need MTD urgently, etc." className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[#1A1A2E] placeholder:text-[#94A3B8] focus:border-[#1E56A0] focus:ring-2 focus:ring-[#1E56A0]/20 outline-none transition-all resize-none" />
                  </div>
                  <button type="submit" className="w-full bg-[#E63946] hover:bg-[#d32f3c] text-white py-4 rounded-xl font-semibold text-lg transition-all hover:shadow-xl hover:shadow-red-500/20">
                    Send Me My Free Quote
                  </button>
                  <p className="text-[#94A3B8] text-xs text-center">We respect your privacy. We never share your details. Response within 24 hours.</p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#070e1a] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <img src="/logo-white.png" alt="Number One Accounting" className="h-9 mb-4" />
              <p className="text-[#64748B] text-sm leading-relaxed">Expert landlord accounting services. Fixed-price, MTD compliant, dedicated support for UK landlords.</p>
              <p className="text-[#64748B] text-xs mt-4">Mon–Fri: 9am–5pm</p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
              <ul className="space-y-2.5">
                {["Home", "Pricing", "About", "Resources", "Contact"].map((link) => (
                  <li key={link}><a href={`https://numberoneaccounting.com/${link.toLowerCase()}`} className="text-[#64748B] text-sm hover:text-[#60A5FA] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Landlord Services</h4>
              <ul className="space-y-2.5">
                {["Landlord Tax Returns", "MTD Compliance", "Property Bookkeeping", "Capital Gains Tax", "Portfolio Management", "Tax Planning"].map((link) => (
                  <li key={link}><a href="#services" className="text-[#64748B] text-sm hover:text-[#60A5FA] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
              <div className="space-y-3 text-sm text-[#64748B]">
                <p>215a Cuffley Place<br />Sopers Road, Cuffley<br />Potters Bar, Hertfordshire<br />EN6 4RY</p>
                <a href="tel:02012345678" className="block hover:text-[#60A5FA] transition-colors">020 1234 5678</a>
                <a href="mailto:info@numberoneaccounting.com" className="block hover:text-[#60A5FA] transition-colors">info@numberoneaccounting.com</a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[#64748B] text-xs">&copy; {new Date().getFullYear()} Number One Accounting Ltd. All rights reserved.</p>
            <div className="flex items-center gap-6">
              {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
                <a key={link} href="#" className="text-[#64748B] text-xs hover:text-[#60A5FA] transition-colors">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
