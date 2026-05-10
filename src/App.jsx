import { useState, useEffect, useRef } from "react";

// ── DATA ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Reviews", "Features", "Top Lists", "Manga", "Culture", "About"];

const FEATURED_POSTS = [
  {
    id: 1,
    category: "Feature",
    title: "The Architecture of Silence in Modern Anime",
    excerpt:
      "How the industry's finest directors weaponize negative space, stillness, and restraint to devastating emotional effect.",
    author: "Yuki Tanaka",
    date: "May 7, 2026",
    readTime: "11 min",
    tag: "Editor's Pick",
    img: "/images/featured-1.svg",
    large: true,
  },
  {
    id: 2,
    category: "Interview",
    title: "Studio MAPPA's Vision for the Next Decade",
    excerpt:
      "A rare conversation with the studio behind the era's most ambitious productions.",
    author: "Haruto Abe",
    date: "May 5, 2026",
    readTime: "7 min",
    img: "/images/featured-2.svg",
  },
  {
    id: 3,
    category: "Analysis",
    title: "Shonen's Invisible Rulebook — And Who's Breaking It",
    excerpt:
      "The genre's unwritten laws are being dismantled from within. We trace the fault lines.",
    author: "Ren Miyamoto",
    date: "May 3, 2026",
    readTime: "8 min",
    img: "/images/featured-3.svg",
  },
];

const REVIEWS = [
  {
    id: 1,
    title: "Dungeon Meshi S2",
    studio: "Trigger · 2026",
    score: "9.4",
    verdict: "Masterpiece",
    stars: 5,
    text: "An impossibly tender meditation on hunger, connection, and what we consume to survive. Trigger has outdone itself — every frame earns its place.",
    img: "/images/review-1.svg",
    color: "#e8a045",
  },
  {
    id: 2,
    title: "Frieren: Beyond",
    studio: "Madhouse · 2025",
    score: "9.1",
    verdict: "Exceptional",
    stars: 5,
    text: "Time moves differently here — and that's entirely the point. Madhouse's most assured work in years. A show that earns every single tear.",
    img: "/images/review-2.svg",
    color: "#7eb8d4",
  },
  {
    id: 3,
    title: "Blue Lock: Ego Arc",
    studio: "Eight Bit · 2026",
    score: "8.6",
    verdict: "Excellent",
    stars: 4,
    text: "Sports anime disguised as existentialist philosophy. The ego arc is relentless — and never lets you look away from the mirror it holds up.",
    img: "/images/review-3.svg",
    color: "#e05a5a",
  },
];

const TOP_LIST = [
  { rank: "01", title: "Unravel", show: "Tokyo Ghoul", desc: "TK from Ling Tosite Sigure's fractured cry that became a generation's anthem.", score: "9.9", img: "/images/top-1.svg" },
  { rank: "02", title: "Again", show: "Fullmetal Alchemist Brotherhood", desc: "YUI's euphoric guitar crash over alchemical imagery, still electric after sixteen years.", score: "9.7", img: "/images/top-2.svg" },
  { rank: "03", title: "A Cruel Angel's Thesis", show: "Neon Genesis Evangelion", desc: "A banger that completely misrepresents the show's existential collapse — and we love it for exactly that.", score: "9.6", img: "/images/top-3.svg" },
  { rank: "04", title: "Tank!", show: "Cowboy Bebop", desc: "Jazz-punk in space. Two minutes of pure swagger that told you exactly what kind of show you were in for.", score: "9.5", img: "/images/top-4.svg" },
  { rank: "05", title: "Silhouette", show: "Naruto Shippuden", desc: "KANA-BOON's frenetic energy distilled a decade of run cycles into one irresistible sprint.", score: "9.3", img: "/images/top-5.svg" },
];

const TICKER_ITEMS = [
  "SPRING 2026 SEASON WRAP-UP",
  "JUJUTSU KAISEN FINAL ARC BEGINS",
  "STUDIO GHIBLI ANNOUNCES NEW PROJECT",
  "VINLAND SAGA S3 CONFIRMED",
  "BEST OPENINGS OF THE DECADE RANKED",
  "CHAINSAW MAN PART 3 IN PRODUCTION",
];

// ── HOOK ──────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ── STYLES ────────────────────────────────────────────────────────────────────
const s = {
  // typography
  serif: "'Playfair Display', Georgia, serif",
  sans: "'DM Sans', system-ui, sans-serif",
  body: "'Lora', Georgia, serif",
  // colors
  accent: "#d4561e",
  accentDark: "#bf4a16",
  bg: "#08080c",
  bg2: "#0a0a10",
  bg3: "#0f0f18",
  border: "rgba(255,255,255,0.06)",
  muted: "rgba(255,255,255,0.45)",
  faint: "rgba(255,255,255,0.2)",
};

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: scrolled ? "rgba(8,8,12,0.97)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? `1px solid ${s.border}` : "none",
        transition: "all 0.4s ease",
        padding: "0 64px", height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}
    >
      <div style={{ fontFamily: s.serif, fontSize: "1.35rem", fontWeight: 700, letterSpacing: "0.08em", color: "#fff" }}>
        SAKURA<span style={{ color: s.accent }}>静</span>STATIC
      </div>

      <nav style={{ display: "flex", gap: 32 }}>
        {NAV_LINKS.map((l) => (
          <a key={l} href="#"
            style={{ fontFamily: s.sans, fontSize: "0.7rem", letterSpacing: "0.12em", textTransform: "uppercase", color: s.muted, transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.target.style.color = "#fff")}
            onMouseLeave={(e) => (e.target.style.color = s.muted)}
          >{l}</a>
        ))}
      </nav>

      <div style={{ display: "flex", gap: 12 }}>
        <button
          style={{ fontFamily: s.sans, fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", background: "transparent", border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.65)", padding: "8px 18px", cursor: "pointer", transition: "all 0.2s" }}
          onMouseEnter={(e) => { e.target.style.background = "rgba(255,255,255,0.07)"; e.target.style.borderColor = "rgba(255,255,255,0.35)"; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(255,255,255,0.18)"; }}
        >Sign In</button>
        <button
          style={{ fontFamily: s.sans, fontSize: "0.68rem", letterSpacing: "0.12em", textTransform: "uppercase", background: s.accent, border: "none", color: "#fff", padding: "9px 20px", cursor: "pointer", transition: "background 0.2s" }}
          onMouseEnter={(e) => (e.target.style.background = s.accentDark)}
          onMouseLeave={(e) => (e.target.style.background = s.accent)}
        >Subscribe</button>
      </div>
    </header>
  );
}

function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section style={{ position: "relative", height: "100vh", minHeight: 640, overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
      <style>{`
        @keyframes heroPan { from { transform: scale(1.05) translateX(0); } to { transform: scale(1.12) translateX(-1.5%); } }
        @keyframes scrollPulse { 0%,100% { transform: scaleY(1); opacity: 0.4; } 50% { transform: scaleY(0.6); opacity: 0.8; } }
      `}</style>

      {/* Background image */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "url('/images/hero.svg')",
        backgroundSize: "cover", backgroundPosition: "center",
        filter: "brightness(0.45) saturate(0.7)",
        animation: "heroPan 24s ease-in-out infinite alternate",
      }} />

      {/* Gradient overlays */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(8,8,12,0.75) 0%, transparent 55%), linear-gradient(to top, #08080c 0%, transparent 55%)" }} />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, padding: "0 80px 88px", maxWidth: 920 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28, opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(20px)", transition: "all 0.8s ease 0.1s" }}>
          <div style={{ width: 32, height: 1, background: s.accent }} />
          <span style={{ fontFamily: s.sans, fontSize: "0.62rem", letterSpacing: "0.3em", textTransform: "uppercase", color: s.accent }}>Editor's Pick — Feature</span>
        </div>

        <h1 style={{ fontFamily: s.serif, fontSize: "clamp(2.8rem, 6.5vw, 6.2rem)", fontWeight: 700, lineHeight: 1.02, color: "#fff", marginBottom: 28, opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(30px)", transition: "all 0.9s ease 0.2s" }}>
          The Architecture<br />of <em style={{ color: s.accent, fontStyle: "italic" }}>Silence</em><br />in Modern Anime
        </h1>

        <p style={{ fontFamily: s.body, fontSize: "1.05rem", lineHeight: 1.75, color: s.muted, maxWidth: 520, marginBottom: 40, opacity: loaded ? 1 : 0, transform: loaded ? "none" : "translateY(20px)", transition: "all 0.9s ease 0.35s" }}>
          How the industry's finest directors weaponize negative space, stillness, and restraint to devastating emotional effect.
        </p>

        <div style={{ display: "flex", gap: 20, alignItems: "center", opacity: loaded ? 1 : 0, transition: "opacity 0.9s ease 0.5s" }}>
          <button
            style={{ fontFamily: s.sans, fontSize: "0.72rem", letterSpacing: "0.15em", textTransform: "uppercase", background: s.accent, border: "none", color: "#fff", padding: "14px 34px", cursor: "pointer", transition: "background 0.2s" }}
            onMouseEnter={(e) => (e.target.style.background = s.accentDark)}
            onMouseLeave={(e) => (e.target.style.background = s.accent)}
          >Read Feature</button>
          <span style={{ fontFamily: s.sans, fontSize: "0.65rem", color: s.faint, letterSpacing: "0.1em" }}>Yuki Tanaka · 11 min read</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: "absolute", bottom: 44, right: 80, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: 0.35 }}>
        <div style={{ width: 1, height: 56, background: "rgba(255,255,255,0.4)", animation: "scrollPulse 2s ease-in-out infinite" }} />
        <span style={{ fontFamily: s.sans, fontSize: "0.55rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "#fff", writingMode: "vertical-lr" }}>Scroll</span>
      </div>
    </section>
  );
}

function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div style={{ background: s.accent, padding: "11px 0", overflow: "hidden", whiteSpace: "nowrap" }}>
      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      <div style={{ display: "inline-flex", animation: "ticker 32s linear infinite" }}>
        {doubled.map((t, i) => (
          <span key={i} style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,0.92)", marginRight: 60 }}>
            <span style={{ marginRight: 60, opacity: 0.5 }}>✦</span>{t}
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 52 }}>
      <div style={{ width: 28, height: 1, background: s.accent }} />
      <span style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.32em", textTransform: "uppercase", color: s.accent }}>{children}</span>
      <div style={{ flex: 1, height: 1, background: s.border }} />
    </div>
  );
}

function FeaturedSection() {
  const [ref, vis] = useInView();
  const big = FEATURED_POSTS[0];
  const small = FEATURED_POSTS.slice(1);

  const cardHover = (el, enter) => {
    const img = el.querySelector("img");
    if (img) {
      img.style.transform = enter ? "scale(1.06)" : "scale(1)";
      img.style.filter = enter ? "brightness(0.5) saturate(0.85)" : "brightness(0.38) saturate(0.6)";
    }
  };

  return (
    <section ref={ref} style={{ padding: "96px 80px", maxWidth: 1440, margin: "0 auto", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(40px)", transition: "all 0.8s ease" }}>
      <SectionLabel>Latest Stories</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1.7fr 1fr", gap: 3 }}>

        {/* Big card */}
        <div
          style={{ position: "relative", overflow: "hidden", cursor: "pointer", background: s.bg3, gridRow: "span 2" }}
          onMouseEnter={(e) => cardHover(e.currentTarget, true)}
          onMouseLeave={(e) => cardHover(e.currentTarget, false)}
        >
          <img src={big.img} alt={big.title} style={{ width: "100%", height: 582, objectFit: "cover", filter: "brightness(0.38) saturate(0.6)", transition: "transform 0.7s ease, filter 0.7s ease" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,12,0.98) 0%, transparent 55%)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 36 }}>
            <div style={{ display: "inline-block", background: s.accent, fontFamily: s.sans, fontSize: "0.56rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#fff", padding: "4px 10px", marginBottom: 16 }}>{big.tag}</div>
            <h2 style={{ fontFamily: s.serif, fontSize: "2.1rem", fontWeight: 700, lineHeight: 1.15, color: "#fff", marginBottom: 14 }}>{big.title}</h2>
            <p style={{ fontFamily: s.body, fontSize: "0.86rem", lineHeight: 1.7, color: s.muted, marginBottom: 18 }}>{big.excerpt}</p>
            <span style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.1em", color: s.faint }}>{big.author} · {big.date} · {big.readTime}</span>
          </div>
        </div>

        {/* Small cards */}
        {small.map((p) => (
          <div key={p.id}
            style={{ position: "relative", overflow: "hidden", cursor: "pointer", background: s.bg3 }}
            onMouseEnter={(e) => cardHover(e.currentTarget, true)}
            onMouseLeave={(e) => cardHover(e.currentTarget, false)}
          >
            <img src={p.img} alt={p.title} style={{ width: "100%", height: 290, objectFit: "cover", filter: "brightness(0.38) saturate(0.6)", transition: "transform 0.6s, filter 0.6s" }} />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(8,8,12,0.97) 0%, transparent 50%)" }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: 24 }}>
              <span style={{ fontFamily: s.sans, fontSize: "0.56rem", letterSpacing: "0.2em", textTransform: "uppercase", color: s.accent, display: "block", marginBottom: 8 }}>{p.category}</span>
              <h3 style={{ fontFamily: s.serif, fontSize: "1.25rem", fontWeight: 700, lineHeight: 1.2, color: "#fff", marginBottom: 8 }}>{p.title}</h3>
              <span style={{ fontFamily: s.sans, fontSize: "0.58rem", letterSpacing: "0.08em", color: s.faint }}>{p.author} · {p.readTime}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReviewsSection() {
  const [ref, vis] = useInView();
  return (
    <section ref={ref} style={{ padding: "80px 80px", background: s.bg2 }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(40px)", transition: "all 0.8s ease" }}>
        <SectionLabel>Fresh Reviews</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {REVIEWS.map((r, i) => (
            <div key={r.id}
              style={{ background: s.bg3, cursor: "pointer", transition: "transform 0.3s", opacity: vis ? 1 : 0, transitionDelay: `${i * 0.12}s` }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
            >
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img src={r.img} alt={r.title} style={{ width: "100%", height: 220, objectFit: "cover", filter: "saturate(0.5) brightness(0.7)", transition: "filter 0.5s, transform 0.5s" }}
                  onMouseEnter={(e) => { e.target.style.filter = "saturate(0.9) brightness(0.85)"; e.target.style.transform = "scale(1.04)"; }}
                  onMouseLeave={(e) => { e.target.style.filter = "saturate(0.5) brightness(0.7)"; e.target.style.transform = "scale(1)"; }}
                />
                <div style={{ position: "absolute", top: 14, right: 14, background: r.color, fontFamily: s.sans, fontSize: "0.56rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#fff", padding: "4px 10px" }}>{r.verdict}</div>
              </div>
              <div style={{ padding: 28 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div>
                    <h3 style={{ fontFamily: s.serif, fontSize: "1.2rem", fontWeight: 700, color: "#fff", marginBottom: 5 }}>{r.title}</h3>
                    <span style={{ fontFamily: s.sans, fontSize: "0.58rem", letterSpacing: "0.12em", textTransform: "uppercase", color: s.faint }}>{r.studio}</span>
                  </div>
                  <div style={{ fontFamily: s.serif, fontSize: "2.6rem", fontWeight: 700, color: r.color, lineHeight: 1 }}>{r.score}</div>
                </div>
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <div key={j} style={{ width: 26, height: 3, background: j < r.stars ? r.color : "rgba(255,255,255,0.08)" }} />
                  ))}
                </div>
                <p style={{ fontFamily: s.body, fontSize: "0.82rem", lineHeight: 1.72, color: s.muted }}>{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SpotlightSection() {
  const [ref, vis] = useInView();
  return (
    <section ref={ref} style={{ padding: "96px 80px", maxWidth: 1440, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "center", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(40px)", transition: "all 0.9s ease" }}>
      <div style={{ position: "relative" }}>
        <img src="/images/spotlight.svg" alt="Director Spotlight" style={{ width: "100%", height: 560, objectFit: "cover", display: "block", filter: "saturate(0.6)" }} />
        <div style={{ position: "absolute", inset: "18px -18px -18px 18px", border: `1px solid ${s.accent}`, zIndex: -1 }} />
        <div style={{ position: "absolute", top: 24, left: 24, background: "rgba(8,8,12,0.92)", padding: "10px 18px" }}>
          <span style={{ fontFamily: s.sans, fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: s.accent }}>Director Spotlight</span>
        </div>
      </div>

      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 24 }}>
          <div style={{ width: 28, height: 1, background: s.accent }} />
          <span style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.3em", textTransform: "uppercase", color: s.accent }}>Deep Dive</span>
        </div>
        <h2 style={{ fontFamily: s.serif, fontSize: "3.2rem", fontWeight: 700, lineHeight: 1.05, color: "#fff", marginBottom: 28 }}>
          Naoko Yamada's<br /><em style={{ color: s.accent }}>Geometry</em><br />of Grief
        </h2>
        <p style={{ fontFamily: s.body, fontSize: "0.95rem", lineHeight: 1.85, color: s.muted, marginBottom: 20 }}>
          Every frame is a wound held open just long enough. Yamada's work — from K-On! to A Silent Voice — doesn't tell you how to feel. It constructs the exact architecture of an emotion and walks you through it, barefoot and unhurried.
        </p>
        <p style={{ fontFamily: s.body, fontSize: "0.95rem", lineHeight: 1.85, color: s.muted, marginBottom: 36 }}>
          We trace her recurring obsessions: feet, hands, the gaze that misses its object entirely.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 40 }}>
          {["Kyoto Animation", "Direction", "Emotional Craft", "Animation Theory"].map((t) => (
            <span key={t}
              style={{ fontFamily: s.sans, fontSize: "0.58rem", letterSpacing: "0.15em", textTransform: "uppercase", border: "1px solid rgba(255,255,255,0.1)", color: s.muted, padding: "6px 12px", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={(e) => { e.target.style.borderColor = s.accent; e.target.style.color = s.accent; }}
              onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; e.target.style.color = s.muted; }}
            >{t}</span>
          ))}
        </div>
        <button
          style={{ fontFamily: s.sans, fontSize: "0.7rem", letterSpacing: "0.15em", textTransform: "uppercase", background: "transparent", border: `1px solid ${s.accent}`, color: s.accent, padding: "14px 32px", cursor: "pointer", transition: "all 0.25s" }}
          onMouseEnter={(e) => { e.target.style.background = s.accent; e.target.style.color = "#fff"; }}
          onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.color = s.accent; }}
        >Read Spotlight →</button>
      </div>
    </section>
  );
}

function TopListSection() {
  const [ref, vis] = useInView();
  const [hovered, setHovered] = useState(null);
  return (
    <section ref={ref} style={{ background: s.bg, padding: "96px 80px" }}>
      <div style={{ maxWidth: 1440, margin: "0 auto", opacity: vis ? 1 : 0, transition: "all 0.8s ease" }}>
        <SectionLabel>Top 5 · All-Time Openings</SectionLabel>
        {TOP_LIST.map((item, i) => (
          <div key={item.rank}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            style={{ display: "grid", gridTemplateColumns: "72px 108px 1fr 80px", gap: 32, alignItems: "center", padding: `28px ${hovered === i ? "28px 28px 28px" : "28px 28px 28px 0"}`, borderBottom: "1px solid rgba(255,255,255,0.05)", cursor: "pointer", transition: "all 0.3s", background: hovered === i ? "rgba(255,255,255,0.02)" : "transparent", opacity: vis ? 1 : 0, transitionDelay: `${i * 0.08}s` }}
          >
            <div style={{ fontFamily: s.serif, fontSize: "3rem", fontWeight: 700, color: "rgba(255,255,255,0.05)", lineHeight: 1, textAlign: "right" }}>{item.rank}</div>
            <img src={item.img} alt={item.title} style={{ width: "100%", height: 66, objectFit: "cover", filter: hovered === i ? "saturate(0.9)" : "saturate(0.25)", transition: "filter 0.4s" }} />
            <div>
              <h3 style={{ fontFamily: s.serif, fontSize: "1.15rem", fontWeight: 700, color: hovered === i ? "#fff" : "rgba(255,255,255,0.65)", marginBottom: 4, transition: "color 0.3s" }}>{item.title}</h3>
              <p style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", color: s.accent, marginBottom: 6 }}>{item.show}</p>
              <p style={{ fontFamily: s.body, fontSize: "0.78rem", lineHeight: 1.6, color: "rgba(255,255,255,0.28)" }}>{item.desc}</p>
            </div>
            <div style={{ fontFamily: s.serif, fontSize: "1.8rem", fontWeight: 700, color: hovered === i ? s.accent : "rgba(255,255,255,0.12)", textAlign: "right", transition: "color 0.3s" }}>{item.score}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  const [ref, vis] = useInView();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <section ref={ref} style={{ padding: "120px 80px", textAlign: "center", position: "relative", overflow: "hidden", background: "#0c0c14" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(212,86,30,0.07) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", fontFamily: "serif", fontSize: "38vw", color: "rgba(255,255,255,0.015)", pointerEvents: "none", lineHeight: 1, userSelect: "none" }}>桜</div>
      <div style={{ position: "relative", zIndex: 1, opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(30px)", transition: "all 0.8s ease" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, marginBottom: 28 }}>
          <div style={{ width: 28, height: 1, background: s.accent }} />
          <span style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.32em", textTransform: "uppercase", color: s.accent }}>Newsletter</span>
          <div style={{ width: 28, height: 1, background: s.accent }} />
        </div>
        <h2 style={{ fontFamily: s.serif, fontSize: "clamp(2.2rem, 5vw, 4.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: 18 }}>
          Never Miss<br />an Episode
        </h2>
        <p style={{ fontFamily: s.body, fontSize: "0.95rem", lineHeight: 1.7, color: s.muted, marginBottom: 48 }}>
          Weekly dispatches from the cutting edge of anime criticism. No filler arcs, no fluff.
        </p>
        {!submitted ? (
          <div style={{ display: "flex", justifyContent: "center", maxWidth: 480, margin: "0 auto" }}>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="your@email.com"
              style={{ flex: 1, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRight: "none", padding: "14px 20px", fontFamily: s.sans, fontSize: "0.8rem", color: "#fff", outline: "none" }}
            />
            <button
              onClick={() => email && setSubmitted(true)}
              style={{ fontFamily: s.sans, fontSize: "0.68rem", letterSpacing: "0.15em", textTransform: "uppercase", background: s.accent, border: "none", color: "#fff", padding: "14px 28px", cursor: "pointer", whiteSpace: "nowrap", transition: "background 0.2s" }}
              onMouseEnter={(e) => (e.target.style.background = s.accentDark)}
              onMouseLeave={(e) => (e.target.style.background = s.accent)}
            >Subscribe →</button>
          </div>
        ) : (
          <div style={{ fontFamily: s.serif, fontSize: "1.15rem", fontStyle: "italic", color: s.accent }}>✦ You're in. Welcome to the fold.</div>
        )}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${s.border}`, padding: "40px 80px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "#06060a" }}>
      <div style={{ fontFamily: s.serif, fontSize: "1.2rem", fontWeight: 700, letterSpacing: "0.08em", color: "#fff" }}>
        SAKURA<span style={{ color: s.accent }}>静</span>STATIC
      </div>
      <p style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.1em", color: "rgba(255,255,255,0.18)" }}>
        © 2026 Sakura Static · All rights reserved
      </p>
      <div style={{ display: "flex", gap: 24 }}>
        {["Twitter / X", "MyAnimeList", "RSS Feed", "Contact"].map((l) => (
          <a key={l} href="#"
            style={{ fontFamily: s.sans, fontSize: "0.6rem", letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.target.style.color = s.accent)}
            onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.22)")}
          >{l}</a>
        ))}
      </div>
    </footer>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Ticker />
      <FeaturedSection />
      <ReviewsSection />
      <SpotlightSection />
      <TopListSection />
      <Newsletter />
      <Footer />
    </>
  );
}
