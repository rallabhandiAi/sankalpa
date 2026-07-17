import React, { useState } from "react";
import {
  Flame, Video, MapPin, Globe, Calendar, Clock, Check, X,
  ChevronRight, ChevronLeft, Wallet, ListChecks, Sun, Package,
  Languages, ShieldCheck, Bell, TrendingUp, CircleDot, Phone, Upload
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  SANKALPA — two-sided marketplace prototype with live theming       */
/* ------------------------------------------------------------------ */

const THEMES = {
  marigold: {
    label: "Marigold dusk",
    pri: "#312e81", priSoft: "#eef2ff", priBorder: "#c7d2fe", onPri: "#fcd34d",
    acc: "#f59e0b", accSoft: "#fffbeb", accBorder: "#fde68a", accText: "#92400e",
    flame: "#fcd34d",
    thread: "repeating-linear-gradient(90deg,#312e81 0 14px,#4f46e5 14px 22px,#f59e0b 22px 36px,#fcd34d 36px 44px)",
    swatch: ["#312e81", "#f59e0b"],
  },
  kumkum: {
    label: "Kumkum & haldi",
    pri: "#7f1d1d", priSoft: "#fef2f2", priBorder: "#fecaca", onPri: "#fef3c7",
    acc: "#f59e0b", accSoft: "#fffbeb", accBorder: "#fde68a", accText: "#92400e",
    flame: "#fcd34d",
    thread: "repeating-linear-gradient(90deg,#7f1d1d 0 14px,#b91c1c 14px 22px,#f59e0b 22px 36px,#fbbf24 36px 44px)",
    swatch: ["#7f1d1d", "#f59e0b"],
  },
  peacock: {
    label: "Peacock & sandalwood",
    pri: "#134e4a", priSoft: "#f0fdfa", priBorder: "#99f6e4", onPri: "#e7d3ae",
    acc: "#d4a95f", accSoft: "#faf6ec", accBorder: "#e7d3ae", accText: "#8a6a2f",
    flame: "#e7d3ae",
    thread: "repeating-linear-gradient(90deg,#134e4a 0 14px,#0f766e 14px 22px,#d4a95f 22px 36px,#e7d3ae 36px 44px)",
    swatch: ["#134e4a", "#d4a95f"],
  },
  agni: {
    label: "Agni night",
    pri: "#1c1917", priSoft: "#f5f5f4", priBorder: "#d6d3d1", onPri: "#fb923c",
    acc: "#ea580c", accSoft: "#fff7ed", accBorder: "#fed7aa", accText: "#9a3412",
    flame: "#fb923c",
    thread: "repeating-linear-gradient(90deg,#1c1917 0 14px,#57534e 14px 22px,#ea580c 22px 36px,#fed7aa 36px 44px)",
    swatch: ["#1c1917", "#ea580c"],
  },
};

/* subtle rangoli-lotus tile, drawn in the active theme color */
const bgPattern = (c) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56'><g fill='none' stroke='${c}' stroke-opacity='0.07' stroke-width='1'><circle cx='28' cy='28' r='5'/><path d='M28 12c4 5 4 11 0 16c-4-5-4-11 0-16z'/><path d='M28 44c-4-5-4-11 0-16c4 5 4 11 0 16z'/><path d='M12 28c5-4 11-4 16 0c-5 4-11 4-16 0z'/><path d='M44 28c-5 4-11 4-16 0c5-4 11-4 16 0z'/></g></svg>`
  )}")`;

const CEREMONIES = [
  {
    id: "satya", name: "Satyanarayana Vratam", dur: "2–2.5 hrs", virtual: true, us: 151, inr: 2500,
    blurb: "Puja & katha for prosperity — full moon days are most sought.",
    vidhanam: [
      "Achamanam & Vighneshwara Puja",
      "Sankalpam (name, gotra, intent)",
      "Kalasha Sthapana & Puja",
      "Satyanarayana Avahana — Shodashopachara Puja",
      "Satyanarayana Katha (5 adhyayas)",
      "Harathi & Mangala Ashasanam",
      "Prasada Viniyogam (sapada bhakshyam)",
    ],
  },
  {
    id: "gruha", name: "Gruhapravesham", dur: "3–4 hrs", virtual: false, us: 351, inr: 5100,
    blurb: "House-warming with Ganapathi puja, punyahavachanam & homam.",
    vidhanam: [
      "Sankalpam & Ganapathi Puja",
      "Punyahavachanam (purification of the home)",
      "Vastu Puja / Vastu Shanti",
      "Kalasha Pravesham — entering with kalasham, right foot first",
      "Ksheera Prasadam (boiling of milk in the new kitchen)",
      "Ganapathi / Navagraha Homam",
      "Ashirvachanam",
    ],
  },
  {
    id: "homam", name: "Ganapathi Homam", dur: "1.5–2 hrs", virtual: true, us: 251, inr: 4100,
    blurb: "Fire ritual to remove obstacles before any new beginning.",
    vidhanam: [
      "Sankalpam & Vighneshwara Puja",
      "Kalasha & Agni Pratishtapana",
      "Ganapathi Avahana & Shodashopachara",
      "Homam — ahutis with durva, modaka & havan dravyas",
      "Purnahuti",
      "Harathi & Prasada Viniyogam",
    ],
  },
  {
    id: "anna", name: "Annaprashana", dur: "1 hr", virtual: true, us: 101, inr: 1500,
    blurb: "Baby's first solid food ceremony.",
    vidhanam: [
      "Sankalpam & Ganapathi Puja",
      "Punyahavachanam",
      "Anna Prasana — first feeding of payasam/anna to the child",
      "Vastra & Abharana blessings",
      "Vruthi selection (child picks from symbolic objects — optional custom)",
      "Ashirvachanam",
    ],
  },
  {
    id: "upan", name: "Upanayanam", dur: "Half day", virtual: false, us: 751, inr: 15000,
    blurb: "Sacred thread ceremony — needs 2 purohits for full vidhi.",
    vidhanam: [
      "Sankalpam & Ganapathi Puja",
      "Punyahavachanam & Udaka Shanti",
      "Yajnopaveeta Dharana (sacred thread)",
      "Brahmopadesham — Gayatri upadesha",
      "Samidadhanam / Agni Karyam",
      "Bhiksha Charana",
      "Ashirvachanam",
    ],
  },
  {
    id: "wedding", name: "Vivaham (Wedding)", dur: "Full day", virtual: false, us: 1501, inr: 31000,
    blurb: "Complete wedding rites, customized to family sampradaya.",
    vidhanam: [
      "Sankalpam & Ganapathi Puja",
      "Snathakam & Kashi Yatra (per family custom)",
      "Kanyadanam",
      "Panigrahanam",
      "Mangalya Dharanam",
      "Talambralu / Akshatarohanam (regional custom)",
      "Vivaha Homam & Saptapadi (seven steps)",
      "Ashirvachanam",
    ],
  },
];

const PRIESTS = [
  {
    id: 1, name: "Sri Ramachandra Sharma", initials: "RS",
    loc: "Naperville, IL", region: "us", modes: ["In-person", "Virtual"],
    tradition: "Smarta", langs: ["Telugu", "Sanskrit", "English"],
    count: 312, dakshina: "$151–$751", travel: "Travels up to 60 mi",
    does: ["satya", "gruha", "homam", "anna", "wedding"],
    bio: "22 years of experience. Trained at Sringeri pathashala. Known for explaining each step in English for younger family members.",
  },
  {
    id: 2, name: "Pandit Venkatesh Ghanapathi", initials: "VG",
    loc: "Hyderabad, India", region: "in", modes: ["Virtual", "In-person (India)"],
    tradition: "Smarta · Ghanapati", langs: ["Telugu", "Sanskrit", "Hindi"],
    count: 540, dakshina: "$51–$251 virtual", travel: "Serves US/UK evenings IST",
    does: ["satya", "homam", "anna"],
    bio: "Veda Ghanapathi from Vijayawada. 540+ virtual poojas for NRI families. Sends recorded sankalpam clip after every ceremony.",
  },
  {
    id: 3, name: "Sri Aravind Dikshitar", initials: "AD",
    loc: "Chennai, India", region: "in", modes: ["In-person (India)", "Virtual"],
    tradition: "Shaiva Agama", langs: ["Tamil", "Sanskrit", "English"],
    count: 421, dakshina: "₹2,100–₹31,000", travel: "All of Tamil Nadu",
    does: ["satya", "gruha", "homam", "upan", "wedding"],
    bio: "Temple-trained Dikshitar; specializes in gruhapravesham & ayush homams. Brings full samagri kit including homa kundam.",
  },
  {
    id: 4, name: "Pandit Mohan Joshi", initials: "MJ",
    loc: "Schaumburg, IL", region: "us", modes: ["In-person"],
    tradition: "North Indian · Yajurveda", langs: ["Hindi", "Sanskrit", "English"],
    count: 198, dakshina: "$201–$1,100", travel: "Chicagoland + WI/IN",
    does: ["gruha", "homam", "wedding", "upan"],
    bio: "Serving the Midwest for 15 years. Weddings a specialty — coordinates with venues and provides bilingual ceremony booklets.",
  },
];

const REQUESTS_SEED = [
  {
    id: "r1", devotee: "Vamsi K.", ceremony: "Satyanarayana Vratam",
    mode: "Virtual", date: "Sat, Jul 25", ist: "6:30 PM IST", local: "8:00 AM CDT",
    samagri: "Devotee arranges (checklist sent)", dakshina: "$151",
    note: "Pournami vratam for the family. Gotra: Kaushika. Prefer Telugu with brief English explanations for our daughter.",
    status: "pending",
  },
  {
    id: "r2", devotee: "Priya R.", ceremony: "Annaprashana",
    mode: "Virtual", date: "Sun, Aug 2", ist: "7:00 PM IST", local: "9:30 AM EDT",
    samagri: "Kit shipped by Sankalpa", dakshina: "$101",
    note: "Baby's 6-month ceremony. Grandparents joining from Vijayawada on the same call.",
    status: "pending",
  },
  {
    id: "r3", devotee: "Suresh M.", ceremony: "Ganapathi Homam",
    mode: "In-person (India)", date: "Fri, Jul 17", ist: "9:00 AM IST", local: null,
    samagri: "Purohit brings kit (+₹1,600)", dakshina: "₹4,100",
    note: "New office opening in Madhapur. Need muhurtham before 10:30 AM.",
    status: "pending",
  },
];

const Chip = ({ children, active, onClick, T }) => (
  <button
    onClick={onClick}
    className="px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors whitespace-nowrap"
    style={active
      ? { background: T.pri, color: T.onPri, borderColor: T.pri }
      : { background: "#fff", color: "#44403c", borderColor: "#d6d3d1" }}
  >
    {children}
  </button>
);

const ModeBadge = ({ m, T }) => (
  <span
    className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
    style={m.startsWith("Virtual")
      ? { background: "#d1fae5", color: "#065f46" }
      : { background: T.accSoft, color: T.accText, border: `1px solid ${T.accBorder}` }}
  >
    {m.startsWith("Virtual") ? <Video size={11} /> : <MapPin size={11} />}
    {m}
  </span>
);

export default function SankalpaApp() {
  const [theme, setTheme] = useState("marigold");
  const T = THEMES[theme];

  const [side, setSide] = useState("devotee"); // devotee | purohit
  const [region, setRegion] = useState("us"); // simulated geolocation: us | in
  const [authed, setAuthed] = useState(false);
  const [authStep, setAuthStep] = useState("welcome"); // welcome | phone | otp | onboard
  const [authRole, setAuthRole] = useState("devotee");
  const [cc, setCc] = useState("+1");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  // devotee flow
  const [screen, setScreen] = useState("browse"); // browse | detail | book | done
  const [ceremonyFilter, setCeremonyFilter] = useState("all");
  const [showVidhanam, setShowVidhanam] = useState(false);
  const [modeFilter, setModeFilter] = useState("all");
  const [priest, setPriest] = useState(null);
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({
    ceremony: "satya", mode: "Virtual", date: "2026-07-25", muhurtham: "Morning (8–11 AM)",
    name: "Vamsi", gotra: "", nakshatra: "", samagri: "checklist",
  });
  // purohit side
  const [ptab, setPtab] = useState("requests");
  const [requests, setRequests] = useState(REQUESTS_SEED);

  const regionPool = PRIESTS.filter((p) =>
    region === "us"
      ? p.region === "us" || p.modes.some((m) => m.startsWith("Virtual"))
      : p.region === "in"
  );
  const filteredPriests = regionPool.filter((p) => {
    const okCeremony = ceremonyFilter === "all" || p.does.includes(ceremonyFilter);
    const okMode =
      modeFilter === "all" ||
      (modeFilter === "virtual" && p.modes.some((m) => m.startsWith("Virtual"))) ||
      (modeFilter === "local" && p.region === region);
    return okCeremony && okMode;
  });

  const cer = CEREMONIES.find((c) => c.id === booking.ceremony);
  const isVirtual = booking.mode === "Virtual";
  const inIndia = region === "in";
  const cur = inIndia ? "₹" : "$";
  const full = cer ? (inIndia ? cer.inr : cer.us) : 0;
  const base = isVirtual ? Math.round(full * 0.6) : full;
  const samagriFee =
    booking.samagri === "kit" ? (inIndia ? 499 : 45)
    : booking.samagri === "priest" ? (inIndia ? 1600 : 60)
    : 0;
  const platformFee = Math.round((base + samagriFee) * 0.1);

  const act = (id, status) =>
    setRequests((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));

  const pending = requests.filter((r) => r.status === "pending").length;

  const primaryBtn = { background: T.pri, color: T.onPri };
  const selected = { borderColor: T.pri, background: T.priSoft, color: T.pri };
  const accentBox = { background: T.accSoft, border: `1px solid ${T.accBorder}` };

  const finishLogin = () => {
    if (authRole === "purohit") setAuthStep("onboard");
    else { setAuthed(true); setSide("devotee"); }
  };

  return (
    <div className="min-h-screen bg-stone-200 flex flex-col items-center py-4 px-2" style={{ fontFamily: "Karla, ui-sans-serif, system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Rozha+One&family=Karla:wght@400;600;700;800&display=swap');`}</style>

      {/* ---- demo palette switcher (outside the app frame) ---- */}
      <div className="w-full max-w-md flex items-center gap-2 mb-3 px-1">
        <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wide">Palette</span>
        {Object.entries(THEMES).map(([k, th]) => (
          <button
            key={k}
            onClick={() => setTheme(k)}
            title={th.label}
            aria-label={th.label}
            className="w-7 h-7 rounded-full transition-transform"
            style={{
              background: `linear-gradient(135deg, ${th.swatch[0]} 50%, ${th.swatch[1]} 50%)`,
              border: theme === k ? "2px solid #292524" : "2px solid #fff",
              transform: theme === k ? "scale(1.15)" : "scale(1)",
            }}
          />
        ))}
        <span className="text-[11px] font-semibold text-stone-600 ml-1">{T.label}</span>
      </div>

      <div className="w-full max-w-md bg-stone-50 rounded-3xl shadow-xl overflow-hidden flex flex-col" style={{ minHeight: 720, backgroundImage: bgPattern(T.pri) }}>
        {/* kalava thread */}
        <div style={{ background: T.thread, height: 6 }} />

        {/* header */}
        <div className="px-5 pt-4 pb-3 bg-white border-b border-stone-200">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Flame size={20} style={{ color: T.pri }} />
                <span className="text-2xl" style={{ fontFamily: "'Rozha One', serif", color: T.pri }}>
                  Sankalpa
                </span>
              </div>
              <div className="text-[11px] text-stone-500 mt-0.5">Every ceremony begins with an intention</div>
            </div>
            {authed && (
            <div className="flex rounded-full border border-stone-300 overflow-hidden text-xs font-bold">
              <button
                onClick={() => setSide("devotee")}
                className="px-3 py-1.5"
                style={side === "devotee" ? primaryBtn : { background: "#fff", color: "#57534e" }}
              >
                Devotee
              </button>
              <button
                onClick={() => setSide("purohit")}
                className="px-3 py-1.5 relative"
                style={side === "purohit" ? primaryBtn : { background: "#fff", color: "#57534e" }}
              >
                Purohit
                {pending > 0 && side !== "purohit" && (
                  <span className="absolute -top-1 -right-1 rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold" style={{ background: T.acc, color: "#fff" }}>
                    {pending}
                  </span>
                )}
              </button>
            </div>
            )}
          </div>
        </div>

        {/* region strip (simulated geolocation) */}
        {authed && side === "devotee" && (
          <div className="px-5 py-2 flex items-center justify-between" style={{ background: T.accSoft, borderBottom: `1px solid ${T.accBorder}` }}>
            <span className="text-[11px] font-semibold text-stone-700 flex items-center gap-1">
              <MapPin size={11} style={{ color: T.pri }} />
              {region === "us" ? "Plainfield, IL · US experience ($)" : "Hyderabad · India experience (₹)"}
            </span>
            <button
              onClick={() => { setRegion(region === "us" ? "in" : "us"); setModeFilter("all"); setScreen("browse"); }}
              className="text-[11px] font-bold underline"
              style={{ color: T.pri }}
            >
              Switch to {region === "us" ? "India" : "US"}
            </button>
          </div>
        )}

        {/* ============ AUTH ============ */}
        {!authed && authStep === "welcome" && (
          <div className="flex-1 flex flex-col px-6 pt-8 pb-6">
            <div className="text-center relative pt-6">
              <svg viewBox="0 0 200 200" className="absolute left-1/2 pointer-events-none" style={{ width: 190, height: 190, top: -28, transform: "translateX(-50%)", opacity: 0.14 }}>
                <g fill="none" stroke={T.pri} strokeWidth="1.2">
                  <circle cx="100" cy="100" r="46" strokeDasharray="2 4" />
                  <circle cx="100" cy="100" r="64" strokeDasharray="1 6" />
                  {[...Array(8)].map((_, i) => (
                    <path key={i} d="M100 22c7 9 7 18 0 26c-7-8-7-17 0-26z" transform={`rotate(${i * 45} 100 100)`} />
                  ))}
                </g>
              </svg>
              <div className="w-14 h-14 mx-auto rounded-full flex items-center justify-center relative" style={{ background: T.pri }}>
                <Flame size={26} style={{ color: T.flame }} />
              </div>
              <div className="text-3xl mt-3 relative" style={{ fontFamily: "'Rozha One', serif", color: T.pri }}>Sankalpa</div>
              <div className="text-sm text-stone-500 mt-1 relative">Verified purohits for every ceremony</div>
            </div>
            <div className="mt-8 space-y-2">
              {[
                ["devotee", "I want to book a purohit", "Find verified purohits near you or online"],
                ["purohit", "I am a purohit", "Join Sankalpa after credential verification"],
              ].map(([k, title, sub]) => (
                <button
                  key={k}
                  onClick={() => setAuthRole(k)}
                  className="w-full text-left rounded-2xl border p-4 bg-white"
                  style={authRole === k ? { borderColor: T.pri, background: T.priSoft } : { borderColor: "#e7e5e4" }}
                >
                  <div className="font-extrabold text-stone-800 text-sm flex items-center justify-between">
                    {title}
                    {authRole === k && <Check size={15} style={{ color: T.pri }} />}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">{sub}</div>
                </button>
              ))}
            </div>
            <div className="mt-auto pt-8 space-y-2">
              <button onClick={() => setAuthStep("phone")} className="w-full font-extrabold py-3.5 rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity" style={primaryBtn}>
                <Phone size={15} /> Continue with phone
              </button>
              <div className="flex items-center gap-3 py-1">
                <div className="flex-1 h-px bg-stone-200" /><span className="text-[10px] text-stone-400 font-bold">OR</span><div className="flex-1 h-px bg-stone-200" />
              </div>
              <button onClick={finishLogin} className="w-full bg-white border border-stone-300 text-stone-700 font-bold py-3 rounded-2xl text-sm">
                Continue with Google
              </button>
              <button onClick={finishLogin} className="w-full bg-white border border-stone-300 text-stone-700 font-bold py-3 rounded-2xl text-sm">
                Continue with Apple
              </button>
              <div className="text-[10px] text-stone-400 text-center pt-1">Phone-first for India · Google/Apple popular in the US</div>
            </div>
          </div>
        )}

        {!authed && authStep === "phone" && (
          <div className="flex-1 flex flex-col px-6 pt-6">
            <button onClick={() => setAuthStep("welcome")} className="text-xs font-bold flex items-center gap-1 self-start" style={{ color: T.pri }}><ChevronLeft size={14} /> Back</button>
            <div className="text-xl font-extrabold text-stone-800 mt-4">Enter your phone number</div>
            <div className="text-xs text-stone-500 mt-1">We'll text you a one-time code. No passwords to remember.</div>
            <div className="flex gap-2 mt-5">
              <select value={cc} onChange={(e) => setCc(e.target.value)} className="rounded-xl border border-stone-300 bg-white p-3 text-sm font-bold">
                <option>+1</option>
                <option>+91</option>
              </select>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^\d ]/g, ""))}
                placeholder="Phone number"
                inputMode="tel"
                className="flex-1 rounded-xl border border-stone-300 bg-white p-3 text-sm"
              />
            </div>
            <button disabled={phone.replace(/\D/g, "").length < 7} onClick={() => setAuthStep("otp")} className="mt-4 w-full font-extrabold py-3.5 rounded-2xl disabled:opacity-40" style={primaryBtn}>
              Send code
            </button>
          </div>
        )}

        {!authed && authStep === "otp" && (
          <div className="flex-1 flex flex-col px-6 pt-6">
            <button onClick={() => setAuthStep("phone")} className="text-xs font-bold flex items-center gap-1 self-start" style={{ color: T.pri }}><ChevronLeft size={14} /> Back</button>
            <div className="text-xl font-extrabold text-stone-800 mt-4">Enter the 4-digit code</div>
            <div className="text-xs text-stone-500 mt-1">Sent to {cc} {phone || "your phone"} · <span className="font-bold" style={{ color: T.pri }}>Resend</span></div>
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder="••••"
              inputMode="numeric"
              className="mt-6 w-44 mx-auto text-center tracking-widest text-2xl font-extrabold rounded-xl border border-stone-300 bg-white p-3"
            />
            <button
              disabled={otp.length !== 4}
              onClick={finishLogin}
              className="mt-5 w-full font-extrabold py-3.5 rounded-2xl disabled:opacity-40"
              style={primaryBtn}
            >
              Verify & continue
            </button>
            <div className="text-[10px] text-stone-400 text-center mt-3">Demo: any 4 digits work</div>
          </div>
        )}

        {!authed && authStep === "onboard" && (
          <div className="flex-1 flex flex-col px-6 pt-6 pb-6 overflow-y-auto">
            <div className="text-xl font-extrabold text-stone-800">Purohit verification</div>
            <div className="text-xs text-stone-500 mt-1 leading-relaxed">
              Sankalpa lists only verified purohits — this is what devotees trust us for. Complete these once; our team reviews within 2–3 days.
            </div>
            <div className="mt-5 space-y-2">
              {[
                ["done", "Basic details", "Name, city, languages, sampradaya"],
                ["done", "Ceremonies & dakshina ranges", "What you perform, your typical dakshina"],
                ["upload", "Credentials", "Pathashala certificate or guru parampara reference"],
                ["todo", "Temple / community references", "2–3 contacts our team can call"],
                ["todo", "Payout account", "UPI (India) or bank account (US)"],
              ].map(([st, title, sub]) => (
                <div key={title} className="flex items-start gap-3 bg-white rounded-2xl border border-stone-200 p-3.5">
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    style={st === "done" ? { background: "#d1fae5", color: "#047857" } : st === "upload" ? { background: T.accSoft, color: T.accText } : { background: "#f5f5f4", color: "#a8a29e" }}
                  >
                    {st === "done" ? <Check size={14} /> : st === "upload" ? <Upload size={13} /> : <CircleDot size={13} />}
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-stone-800">{title}</div>
                    <div className="text-[11px] text-stone-500">{sub}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-[11px] text-stone-600 rounded-xl p-3 mt-4" style={accentBox}>
              Your profile goes live only after verification — devotees see a "Credentials verified" badge, never star ratings.
            </div>
            <button onClick={() => { setAuthed(true); setSide("purohit"); }} className="mt-4 w-full font-extrabold py-3.5 rounded-2xl" style={primaryBtn}>
              Submit for review · Preview dashboard
            </button>
          </div>
        )}

        {/* ============ DEVOTEE SIDE ============ */}
        {authed && side === "devotee" && screen === "browse" && (
          <div className="flex-1 overflow-y-auto">
            <div className="px-5 pt-4">
              <div className="text-lg font-extrabold text-stone-800">Namaste, Vamsi 🙏</div>
              <div className="text-sm text-stone-500">Which ceremony are you planning?</div>
            </div>

            <div className="flex gap-2 overflow-x-auto px-5 py-3">
              <Chip T={T} active={ceremonyFilter === "all"} onClick={() => setCeremonyFilter("all")}>All</Chip>
              {CEREMONIES.map((c) => (
                <Chip T={T} key={c.id} active={ceremonyFilter === c.id} onClick={() => setCeremonyFilter(c.id)}>
                  {c.name}
                </Chip>
              ))}
            </div>

            <div className="flex gap-2 px-5 pb-3">
              {(region === "us"
                ? [["all", "All"], ["local", "Near me · US"], ["virtual", "Virtual · priest in India"]]
                : [["all", "All"], ["local", "Near me"], ["virtual", "Virtual"]]
              ).map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setModeFilter(k)}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-md border"
                  style={modeFilter === k
                    ? { background: T.acc, borderColor: T.acc, color: "#fff" }
                    : { background: "#fff", borderColor: "#d6d3d1", color: "#57534e" }}
                >
                  {label}
                </button>
              ))}
            </div>

            {ceremonyFilter !== "all" && (() => {
              const sel = CEREMONIES.find((c) => c.id === ceremonyFilter);
              return (
                <div className="mx-5 mb-3 rounded-xl p-3 text-xs text-stone-700" style={accentBox}>
                  <span className="font-bold" style={{ color: T.pri }}>{sel?.name}</span>{" "}
                  · {sel?.dur} — {sel?.blurb}
                  <button
                    onClick={() => setShowVidhanam(!showVidhanam)}
                    className="block mt-2 font-bold underline"
                    style={{ color: T.pri }}
                  >
                    {showVidhanam ? "Hide pooja vidhanam ▴" : "View pooja vidhanam ▾"}
                  </button>
                  {showVidhanam && (
                    <div className="mt-2 bg-white rounded-lg border border-stone-200 p-3">
                      <div className="text-[10px] font-bold uppercase text-stone-400 mb-1.5">Vidhanam — general outline</div>
                      <ol className="space-y-1.5">
                        {sel?.vidhanam.map((v, i) => (
                          <li key={v} className="flex gap-2">
                            <span className="w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5" style={{ background: T.priSoft, color: T.pri }}>{i + 1}</span>
                            <span className="text-stone-700">{v}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="text-[10px] text-stone-400 mt-2 italic">
                        Vidhanam varies by sampradaya & region — your purohit will guide the exact vidhi for your family tradition.
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            <div className="px-5 pb-5 space-y-3">
              {filteredPriests.length === 0 && (
                <div className="text-center text-sm text-stone-500 py-8">
                  No purohits match yet — try "All" or a different ceremony.
                </div>
              )}
              {filteredPriests.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { setPriest(p); setScreen("detail"); }}
                  className="w-full text-left bg-white rounded-2xl border border-stone-200 p-4 hover:border-stone-400 transition-colors"
                >
                  <div className="flex gap-3">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shrink-0" style={{ background: T.pri, color: T.onPri, fontFamily: "'Rozha One', serif" }}>
                      {p.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-extrabold text-stone-800 truncate">{p.name}</div>
                        <div className="flex items-center gap-1 text-[11px] font-bold shrink-0" style={{ color: "#047857" }}>
                          <ShieldCheck size={12} /> Verified
                        </div>
                      </div>
                      <div className="text-xs text-stone-500 flex items-center gap-1">
                        <MapPin size={11} /> {p.loc} · {p.tradition}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {p.modes.map((m) => <ModeBadge T={T} key={m} m={m} />)}
                      </div>
                      <div className="flex items-center justify-between mt-2 text-[11px] text-stone-500">
                        <span className="flex items-center gap-1"><Languages size={11} />{p.langs.join(" · ")}</span>
                        <span className="font-bold" style={{ color: T.pri }}>{p.dakshina}</span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* priest detail */}
        {authed && side === "devotee" && screen === "detail" && priest && (
          <div className="flex-1 overflow-y-auto">
            <div className="px-5 pt-4">
              <button onClick={() => setScreen("browse")} className="text-xs font-bold flex items-center gap-1 mb-3" style={{ color: T.pri }}>
                <ChevronLeft size={14} /> Back to purohits
              </button>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl" style={{ background: T.pri, color: T.onPri, fontFamily: "'Rozha One', serif" }}>
                  {priest.initials}
                </div>
                <div>
                  <div className="text-lg font-extrabold text-stone-800 leading-tight">{priest.name}</div>
                  <div className="text-xs text-stone-500">{priest.tradition} · {priest.loc}</div>
                  <div className="flex items-center gap-3 mt-1 text-xs font-bold text-stone-700">
                    <span className="flex items-center gap-1"><ShieldCheck size={12} style={{ color: "#047857" }} />Credentials verified</span>
                    <span>{priest.count} ceremonies</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-stone-600 mt-4 leading-relaxed">{priest.bio}</p>

              <div className="grid grid-cols-2 gap-2 mt-4 text-xs">
                <div className="bg-white rounded-xl border border-stone-200 p-3">
                  <div className="text-stone-400 font-bold uppercase text-[10px]">Modes</div>
                  <div className="flex flex-wrap gap-1 mt-1">{priest.modes.map((m) => <ModeBadge T={T} key={m} m={m} />)}</div>
                </div>
                <div className="bg-white rounded-xl border border-stone-200 p-3">
                  <div className="text-stone-400 font-bold uppercase text-[10px]">Coverage</div>
                  <div className="mt-1 text-stone-700 font-semibold">{priest.travel}</div>
                </div>
                <div className="bg-white rounded-xl border border-stone-200 p-3">
                  <div className="text-stone-400 font-bold uppercase text-[10px]">Languages</div>
                  <div className="mt-1 text-stone-700 font-semibold">{priest.langs.join(", ")}</div>
                </div>
                <div className="bg-white rounded-xl border border-stone-200 p-3">
                  <div className="text-stone-400 font-bold uppercase text-[10px]">Dakshina range</div>
                  <div className="mt-1 font-extrabold" style={{ color: T.pri }}>{priest.dakshina}</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs font-bold text-stone-400 uppercase">Performs</div>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {priest.does.map((d) => (
                    <span key={d} className="text-[11px] bg-stone-100 border border-stone-200 rounded-full px-2 py-0.5 font-semibold text-stone-700">
                      {CEREMONIES.find((c) => c.id === d)?.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-5 mt-auto">
              <button
                onClick={() => { setStep(1); setScreen("book"); }}
                className="w-full font-extrabold py-3.5 rounded-2xl hover:opacity-90 transition-opacity"
                style={primaryBtn}
              >
                Request booking
              </button>
            </div>
          </div>
        )}

        {/* booking wizard */}
        {authed && side === "devotee" && screen === "book" && priest && (
          <div className="flex-1 overflow-y-auto flex flex-col">
            <div className="px-5 pt-4">
              <button onClick={() => (step > 1 ? setStep(step - 1) : setScreen("detail"))} className="text-xs font-bold flex items-center gap-1" style={{ color: T.pri }}>
                <ChevronLeft size={14} /> Back
              </button>
              <div className="flex items-center gap-2 mt-3">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="h-1.5 rounded-full flex-1" style={{ background: s <= step ? T.pri : "#e7e5e4" }} />
                ))}
              </div>
              <div className="text-[11px] font-bold text-stone-400 mt-1.5 uppercase">
                Step {step} of 4 · {["Ceremony & mode", "Date & muhurtham", "Sankalpa details", "Samagri & review"][step - 1]}
              </div>
            </div>

            <div className="px-5 py-4 space-y-4 flex-1">
              {step === 1 && (
                <>
                  <div>
                    <label className="text-xs font-bold text-stone-600">Ceremony</label>
                    <div className="mt-2 space-y-2">
                      {CEREMONIES.filter((c) => priest.does.includes(c.id)).map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setBooking({ ...booking, ceremony: c.id })}
                          className="w-full text-left rounded-xl border p-3 text-sm bg-white"
                          style={booking.ceremony === c.id ? { borderColor: T.pri, background: T.priSoft } : { borderColor: "#e7e5e4" }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-stone-800">{c.name}</span>
                            <span className="text-[11px] text-stone-500">{c.dur}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-600">Mode</label>
                    <div className="flex gap-2 mt-2">
                      {priest.modes.map((m) => {
                        const v = m.startsWith("Virtual") ? "Virtual" : m;
                        return (
                          <button
                            key={m}
                            onClick={() => setBooking({ ...booking, mode: v })}
                            className="flex-1 rounded-xl border p-3 text-xs font-bold bg-white"
                            style={booking.mode === v ? selected : { borderColor: "#e7e5e4", color: "#57534e" }}
                          >
                            {m.startsWith("Virtual") ? <Video size={16} className="mx-auto mb-1" /> : <MapPin size={16} className="mx-auto mb-1" />}
                            {m}
                          </button>
                        );
                      })}
                    </div>
                    {booking.mode === "Virtual" && cer && !cer.virtual && (
                      <div className="text-[11px] rounded-lg p-2 mt-2" style={{ background: T.priSoft, border: `1px solid ${T.priBorder}`, color: T.pri }}>
                        {cer.name} is usually performed in person. Consider an in-person purohit, or a hybrid setup.
                      </div>
                    )}
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <div>
                    <label className="text-xs font-bold text-stone-600">Preferred date</label>
                    <input
                      type="date"
                      value={booking.date}
                      onChange={(e) => setBooking({ ...booking, date: e.target.value })}
                      className="mt-2 w-full rounded-xl border border-stone-300 bg-white p-3 text-sm"
                    />
                    <div className="text-[11px] rounded-lg p-2 mt-2 flex items-start gap-1.5" style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", color: "#065f46" }}>
                      <Sun size={13} className="mt-0.5 shrink-0" />
                      Jul 25 is Pournami — highly auspicious for Satyanarayana Vratam. Panchangam-aware suggestions would appear here.
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-600">Muhurtham window</label>
                    <div className="mt-2 space-y-2">
                      {["Morning (8–11 AM)", "Midday (11 AM–1 PM)", "Evening (5–8 PM)", "Ask purohit for exact muhurtham"].map((m) => (
                        <button
                          key={m}
                          onClick={() => setBooking({ ...booking, muhurtham: m })}
                          className="w-full text-left rounded-xl border p-3 text-sm font-semibold bg-white"
                          style={booking.muhurtham === m ? selected : { borderColor: "#e7e5e4", color: "#44403c" }}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                    {isVirtual && !inIndia && (
                      <div className="text-[11px] text-stone-600 rounded-lg p-2 mt-2 flex items-start gap-1.5" style={accentBox}>
                        <Globe size={13} className="mt-0.5 shrink-0" />
                        Your 8:00 AM CDT = 6:30 PM IST for the purohit. Both timezones shown on every confirmation.
                      </div>
                    )}
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <div className="text-[11px] text-stone-600 bg-white border border-stone-200 rounded-lg p-2.5">
                    These details are used in your <b>sankalpam</b> — the intention recited at the start of the ceremony. Optional, but it saves 10 minutes on the day.
                  </div>
                  {[
                    ["name", "Name of the karta (person performing)", "e.g., Vamsi"],
                    ["gotra", "Gotra", "e.g., Kaushika"],
                    ["nakshatra", "Nakshatra (birth star)", "e.g., Rohini"],
                  ].map(([k, label, ph]) => (
                    <div key={k}>
                      <label className="text-xs font-bold text-stone-600">{label}</label>
                      <input
                        value={booking[k]}
                        onChange={(e) => setBooking({ ...booking, [k]: e.target.value })}
                        placeholder={ph}
                        className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white p-3 text-sm"
                      />
                    </div>
                  ))}
                </>
              )}

              {step === 4 && (
                <>
                  <div>
                    <label className="text-xs font-bold text-stone-600">Samagri (puja items)</label>
                    <div className="mt-2 space-y-2">
                      {[
                        ["checklist", "I'll arrange — send me the checklist", "Free"],
                        ["kit", inIndia ? "Same-day samagri kit delivery" : "Ship me a complete samagri kit", inIndia ? "+₹499" : "+$45"],
                        ["priest", "Purohit brings everything", isVirtual ? "N/A for virtual" : inIndia ? "+₹1,600" : "+$60"],
                      ].map(([k, label, price]) => (
                        <button
                          key={k}
                          disabled={k === "priest" && isVirtual}
                          onClick={() => setBooking({ ...booking, samagri: k })}
                          className="w-full flex items-center justify-between rounded-xl border p-3 text-sm font-semibold bg-white disabled:opacity-40"
                          style={booking.samagri === k ? selected : { borderColor: "#e7e5e4", color: "#44403c" }}
                        >
                          <span className="flex items-center gap-2"><Package size={14} />{label}</span>
                          <span className="text-[11px]">{price}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl border border-stone-200 p-4 text-sm">
                    <div className="font-extrabold text-stone-800 mb-2">Review</div>
                    <div className="space-y-1.5 text-xs text-stone-600">
                      <div className="flex justify-between"><span>Purohit</span><b>{priest.name}</b></div>
                      <div className="flex justify-between"><span>Ceremony</span><b>{cer?.name}</b></div>
                      <div className="flex justify-between"><span>Mode</span><b>{booking.mode}</b></div>
                      <div className="flex justify-between"><span>Date</span><b>{booking.date} · {booking.muhurtham}</b></div>
                      {booking.gotra && <div className="flex justify-between"><span>Sankalpa</span><b>{booking.name} · {booking.gotra} gotra</b></div>}
                    </div>
                    <div style={{ background: T.thread, height: 3 }} className="my-3 rounded-full" />
                    <div className="space-y-1 text-xs text-stone-600">
                      <div className="flex justify-between"><span>Dakshina ({isVirtual ? "virtual" : "in-person"})</span><span>{cur}{base}</span></div>
                      {samagriFee > 0 && <div className="flex justify-between"><span>Samagri</span><span>{cur}{samagriFee}</span></div>}
                      <div className="flex justify-between"><span>Sankalpa platform fee</span><span>{cur}{platformFee}</span></div>
                      <div className="flex justify-between font-extrabold text-sm pt-1" style={{ color: T.pri }}>
                        <span>Total</span><span>{cur}{base + samagriFee + platformFee}</span>
                      </div>
                    </div>
                    <div className="text-[10px] text-stone-400 mt-2">{inIndia ? "Pay by UPI or card." : "Pay securely by card."} Dakshina is released to the purohit only after the ceremony is completed.</div>
                  </div>
                </>
              )}
            </div>

            <div className="p-5">
              <button
                onClick={() => (step < 4 ? setStep(step + 1) : setScreen("done"))}
                className="w-full font-extrabold py-3.5 rounded-2xl hover:opacity-90 transition-opacity flex items-center justify-center gap-1"
                style={primaryBtn}
              >
                {step < 4 ? <>Continue <ChevronRight size={16} /></> : "Send booking request"}
              </button>
            </div>
          </div>
        )}

        {/* confirmation */}
        {authed && side === "devotee" && screen === "done" && priest && (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#d1fae5" }}>
              <Check size={28} style={{ color: "#047857" }} />
            </div>
            <div className="text-xl font-extrabold text-stone-800 mt-4" style={{ fontFamily: "'Rozha One', serif" }}>
              Request sent 🙏
            </div>
            <p className="text-sm text-stone-500 mt-2 leading-relaxed">
              <b>{priest.name}</b> has 24 hours to accept. You'll get the samagri checklist and exact muhurtham once confirmed. Nothing is charged until the purohit accepts.
            </p>
            <button
              onClick={() => { setSide("purohit"); setPtab("requests"); }}
              className="mt-6 text-xs font-bold rounded-full px-4 py-2 border"
              style={{ color: T.pri, borderColor: T.pri }}
            >
              See what the purohit sees →
            </button>
            <button onClick={() => setScreen("browse")} className="mt-3 text-xs font-bold text-stone-500">
              Back to browse
            </button>
          </div>
        )}

        {/* ============ PUROHIT SIDE ============ */}
        {authed && side === "purohit" && (
          <div className="flex-1 overflow-y-auto flex flex-col">
            <div className="px-5 pt-4 flex items-center justify-between">
              <div>
                <div className="text-lg font-extrabold text-stone-800">Pandit Venkatesh Ghanapathi</div>
                <div className="text-xs text-stone-500">Hyderabad · Virtual + In-person (India)</div>
              </div>
              <div className="relative">
                <Bell size={18} className="text-stone-500" />
                {pending > 0 && <span className="absolute -top-1.5 -right-1.5 rounded-full w-4 h-4 text-[10px] flex items-center justify-center font-bold" style={{ background: T.pri, color: T.onPri }}>{pending}</span>}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 px-5 mt-4">
              {[
                [Wallet, "This month", "₹68,400", "+ $560 intl"],
                [Calendar, "Booked", "14 poojas", "next: Jul 17"],
                [TrendingUp, "Repeat families", "38%", "540 served"],
              ].map(([Icon, label, val, sub]) => (
                <div key={label} className="bg-white rounded-xl border border-stone-200 p-3">
                  <Icon size={14} style={{ color: T.pri }} />
                  <div className="text-[10px] text-stone-400 font-bold uppercase mt-1">{label}</div>
                  <div className="text-sm font-extrabold text-stone-800">{val}</div>
                  <div className="text-[10px] text-stone-500">{sub}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 px-5 mt-4">
              {[["requests", "Requests"], ["schedule", "Schedule"], ["profile", "Profile"]].map(([k, label]) => (
                <button
                  key={k}
                  onClick={() => setPtab(k)}
                  className="text-xs font-bold px-3 py-1.5 rounded-full border"
                  style={ptab === k ? { ...primaryBtn, borderColor: T.pri } : { background: "#fff", borderColor: "#d6d3d1", color: "#57534e" }}
                >
                  {label}{k === "requests" && pending > 0 ? ` (${pending})` : ""}
                </button>
              ))}
            </div>

            {ptab === "requests" && (
              <div className="px-5 py-4 space-y-3">
                {requests.map((r) => (
                  <div key={r.id} className={`bg-white rounded-2xl border p-4 ${r.status === "declined" ? "opacity-50" : ""}`} style={{ borderColor: r.status === "accepted" ? "#6ee7b7" : "#e7e5e4" }}>
                    <div className="flex items-center justify-between">
                      <div className="font-extrabold text-stone-800 text-sm">{r.ceremony}</div>
                      <ModeBadge T={T} m={r.mode} />
                    </div>
                    <div className="text-xs text-stone-500 mt-0.5">for {r.devotee} · Dakshina {r.dakshina}</div>

                    <div className="flex items-center gap-2 mt-3 text-xs">
                      <div className="flex-1 bg-stone-50 border border-stone-200 rounded-lg p-2">
                        <div className="text-[10px] text-stone-400 font-bold uppercase flex items-center gap-1"><Clock size={10} /> Your time</div>
                        <div className="font-extrabold text-stone-800">{r.date} · {r.ist}</div>
                      </div>
                      {r.local && (
                        <div className="flex-1 rounded-lg p-2" style={accentBox}>
                          <div className="text-[10px] font-bold uppercase flex items-center gap-1" style={{ color: T.accText }}><Globe size={10} /> Devotee's time</div>
                          <div className="font-extrabold text-stone-800">{r.local}</div>
                        </div>
                      )}
                    </div>

                    <div className="text-[11px] text-stone-600 mt-2 flex items-start gap-1.5">
                      <ListChecks size={12} className="mt-0.5 shrink-0" style={{ color: "#047857" }} /> {r.samagri}
                    </div>
                    <div className="text-[11px] text-stone-500 italic mt-1.5 bg-stone-50 rounded-lg p-2">"{r.note}"</div>

                    {r.status === "pending" ? (
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => act(r.id, "accepted")} className="flex-1 text-xs font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1" style={primaryBtn}>
                          <Check size={13} /> Accept
                        </button>
                        <button onClick={() => act(r.id, "declined")} className="flex-1 bg-white border border-stone-300 text-stone-600 text-xs font-extrabold py-2.5 rounded-xl flex items-center justify-center gap-1">
                          <X size={13} /> Decline
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3 text-xs font-extrabold flex items-center gap-1" style={{ color: r.status === "accepted" ? "#047857" : "#a8a29e" }}>
                        <CircleDot size={12} /> {r.status === "accepted" ? "Accepted — samagri checklist auto-sent to devotee" : "Declined"}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {ptab === "schedule" && (
              <div className="px-5 py-4 space-y-3">
                {[
                  ["Fri, Jul 17", "Ganapathi Homam · Madhapur (in-person)", "9:00 AM IST", "inperson"],
                  ["Sat, Jul 25", "Satyanarayana Vratam · Virtual (US)", "6:30 PM IST / 8:00 AM CDT", "virtual"],
                  ["Sun, Aug 2", "Annaprashana · Virtual (US)", "7:00 PM IST / 9:30 AM EDT", "virtual"],
                ].map(([d, t, time, kind]) => (
                  <div key={d} className="bg-white rounded-2xl border border-stone-200 p-4 flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={kind === "virtual" ? { background: "#d1fae5", color: "#047857" } : { background: T.accSoft, color: T.accText }}
                    >
                      {kind === "virtual" ? <Video size={16} /> : <MapPin size={16} />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-stone-800">{d}</div>
                      <div className="text-xs text-stone-600 truncate">{t}</div>
                      <div className="text-[11px] text-stone-400 font-bold">{time}</div>
                    </div>
                  </div>
                ))}
                <div className="text-[11px] text-stone-500 rounded-xl p-3" style={accentBox}>
                  💡 US devotee mornings = your IST evenings. You've marked 5–9 PM IST weekdays as your virtual window; Sankalpa only offers those slots to overseas devotees.
                </div>
              </div>
            )}

            {ptab === "profile" && (
              <div className="px-5 py-4 space-y-3">
                <div className="bg-white rounded-2xl border border-stone-200 p-4">
                  <div className="text-xs font-bold text-stone-400 uppercase">Specializations</div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {["Satyanarayana Vratam", "Ganapathi Homam", "Annaprashana", "Namakaranam", "Sudarshana Homam"].map((s) => (
                      <span key={s} className="text-[11px] rounded-full px-2 py-0.5 font-semibold" style={{ background: T.priSoft, border: `1px solid ${T.priBorder}`, color: T.pri }}>{s}</span>
                    ))}
                    <span className="text-[11px] border border-dashed border-stone-300 text-stone-400 rounded-full px-2 py-0.5 font-semibold">+ Add</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-stone-200 p-4 space-y-3">
                  {[
                    ["Virtual poojas", true], ["In-person (Hyderabad, 40 km)", true], ["Accept overseas bookings", true], ["Weekend-only mode", false],
                  ].map(([label, on]) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-stone-700">{label}</span>
                      <div className="w-9 h-5 rounded-full relative" style={{ background: on ? T.pri : "#d6d3d1" }}>
                        <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 ${on ? "right-0.5" : "left-0.5"}`} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-white rounded-2xl border border-stone-200 p-4">
                  <div className="text-xs font-bold text-stone-400 uppercase">Verification</div>
                  <div className="mt-2 space-y-1.5 text-xs text-stone-700">
                    <div className="flex items-center gap-1.5"><ShieldCheck size={13} style={{ color: "#047857" }} /> Pathashala credential verified (Vijayawada Veda Pathashala)</div>
                    <div className="flex items-center gap-1.5"><ShieldCheck size={13} style={{ color: "#047857" }} /> ID & bank account verified</div>
                    <div className="flex items-center gap-1.5"><ShieldCheck size={13} style={{ color: "#047857" }} /> 3 temple references confirmed</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ background: T.thread, height: 6 }} />
      </div>
    </div>
  );
}
