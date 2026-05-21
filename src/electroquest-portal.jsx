import { useState, useEffect, useRef } from "react";
import GameApp from "./gamification-khtn9";
import AdminDashboard from "./admin-dashboard";
import AIMentor from "./ai-mentor-chatbot.jsx";
import VirtualLab from "./VirtualLab.jsx";
// ═══════════════════════════════════════════════════════════════
// ⚡ ELECTROQUEST PORTAL
// Login system + Role-based access
// Student: Game + AI Mentor | Teacher: Admin + Question Library
// ═══════════════════════════════════════════════════════════════

const C = {
  bg: "#070E1A", card: "#0E1A2E", cardHover: "#122a4a",
  border: "rgba(77,168,255,0.1)", primary: "#4DA8FF", accent: "#5EEBC2",
  gold: "#FFD43B", pink: "#FF7EB3", error: "#FF6B6B",
  text: "#E2E8F0", dim: "#5A7A9B", purple: "#9B5DE5",
};
const F = "'Be Vietnam Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";

// ── Demo accounts ──
const ACCOUNTS = {
  students: [
    { id: "hs001", name: "Nguyen Bao An", cls: "9H", pass: "123456" },
    { id: "hs002", name: "Bui Ha Anh", cls: "9H", pass: "123456" },
    { id: "hs003", name: "Nguyen Minh Chau", cls: "9K", pass: "123456" },
    { id: "hs004", name: "Duong Thu Giang", cls: "9K", pass: "123456" },
    { id: "student", name: "Demo Student", cls: "9H", pass: "student" },
  ],
  teachers: [
    { id: "gv001", name: "Nguyen Kieu Trang", subject: "KHTN", pass: "teacher123" },
    { id: "gv002", name: "Dau Thi Quynh Anh", subject: "KHTN", pass: "teacher123" },
    { id: "teacher", name: "Demo Teacher", subject: "KHTN", pass: "teacher" },
  ],
};

// ══════════════════════════════════════════
// LANDING PAGE — Trang giới thiệu chính thức
// ══════════════════════════════════════════
function LandingPage({ onEnter }) {
  const [scrollY, setScrollY] = useState(0);
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) setVisible(v => ({ ...v, [e.target.id]: true }));
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const isVis = (id) => visible[id];

  const products = [
    { icon: "🎮", title: "Gamification Learning", desc: "4 challenge rounds with 6 question types: MCQ, true/false, drag-drop, circuit, AI video. Points, streaks & confetti.", color: "#FF6B35", tag: "200+ questions" },
    { icon: "👩‍🏫", title: "AI Teacher Lesson", desc: "Interactive lessons before each round by Ms. Lily — an AI character. Formulas, examples, and natural speech.", color: "#9B5DE5", tag: "4 lessons" },
    { icon: "🤖", title: "AI Mentor Chatbot", desc: "Smart learning assistant answering any question about Chapter III: Electricity. Step-by-step solutions & hints.", color: "#4DA8FF", tag: "Powered by Claude" },
    { icon: "🔬", title: "Phòng Lab Ảo", desc: "Drag-and-drop circuit assembly, tool identification, and Ohm's Law practice — right in the browser.", color: "#06B6D4", tag: "3 modes" },
    { icon: "📊", title: "Admin Dashboard", desc: "Teachers track 91 students in real-time: score charts, pass rates, question-type analytics.", color: "#F15BB5", tag: "Learning Analytics" },
    { icon: "📚", title: "Question Library", desc: "Bloom's Taxonomy-classified question bank. Teachers can view, add, and edit questions per class.", color: "#FFD43B", tag: "Easy to manage" },
  ];

  const stats = [
    { num: "91", label: "Students tested", icon: "👩‍🎓" },
    { num: "200+", label: "Quiz questions", icon: "❓" },
    { num: "7", label: "Integrated products", icon: "🧩" },
    { num: "4", label: "Challenge rounds", icon: "🎯" },
  ];

  const techStack = [
    { name: "React.js", role: "Frontend" },
    { name: "Vite", role: "Build tool" },
    { name: "Claude API", role: "AI Mentor" },
    { name: "Recharts", role: "Charts" },
    { name: "Vercel", role: "Hosting" },
    { name: "Web Audio", role: "Audio" },
  ];

  useEffect(() => {
    if (!document.getElementById('gfont-bvp')) {
      const link = document.createElement('link');
      link.id = 'gfont-bvp';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'Be Vietnam Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif", overflowX: "hidden" }}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes pulse{0%,100%{opacity:0.4}50%{opacity:0.8}}
        @keyframes slideRight{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:translateX(0)}}
        @keyframes glow{0%,100%{box-shadow:0 0 30px rgba(77,168,255,0.15)}50%{box-shadow:0 0 60px rgba(77,168,255,0.3)}}
        @keyframes orbit{from{transform:rotate(0deg) translateX(140px) rotate(0deg)}to{transform:rotate(360deg) translateX(140px) rotate(-360deg)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes gradient{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
        .reveal{opacity:0;transform:translateY(30px);transition:all 0.7s cubic-bezier(0.16,1,0.3,1)}
        .reveal.show{opacity:1;transform:translateY(0)}
        .landing-btn:hover{transform:translateY(-3px)!important;box-shadow:0 12px 40px rgba(77,168,255,0.35)!important}
        .landing-btn:active{transform:scale(0.97)!important}
        .product-card:hover{border-color:rgba(77,168,255,0.35)!important;transform:translateY(-6px)!important;box-shadow:0 20px 60px rgba(0,0,0,0.4)!important}
        .tech-pill:hover{background:rgba(77,168,255,0.12)!important;border-color:rgba(77,168,255,0.3)!important}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-thumb{background:rgba(77,168,255,0.2);border-radius:3px}
      `}</style>

      {/* ═══ NAVBAR ═══ */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 32px", height: 64,
        background: scrollY > 50 ? "rgba(7,14,26,0.95)" : "transparent",
        backdropFilter: scrollY > 50 ? "blur(16px)" : "none",
        borderBottom: scrollY > 50 ? "1px solid rgba(77,168,255,0.08)" : "none",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all 0.3s",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>⚡</span>
          <span style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.5 }}>ElectroQuest</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <a href="#features" style={{ color: C.dim, fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = C.text} onMouseLeave={e => e.target.style.color = C.dim}>
            Features
          </a>
          <a href="#products" style={{ color: C.dim, fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = C.text} onMouseLeave={e => e.target.style.color = C.dim}>
            Products
          </a>
          <a href="#tech" style={{ color: C.dim, fontSize: 13, fontWeight: 600, textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={e => e.target.style.color = C.text} onMouseLeave={e => e.target.style.color = C.dim}>
            Tech
          </a>
          <button className="landing-btn" onClick={onEnter} style={{
            padding: "8px 22px", borderRadius: 10, border: "none",
            background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
            color: "#070E1A", fontSize: 13, fontWeight: 800, cursor: "pointer",
            fontFamily: F, transition: "all 0.25s",
          }}>
            Login
          </button>
        </div>
      </nav>

      {/* ═══ HERO SECTION ═══ */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        position: "relative", padding: "100px 24px 60px", overflow: "hidden",
      }}>
        {/* Animated background elements */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {/* Gradient orbs */}
          <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(77,168,255,0.08) 0%, transparent 70%)", top: "-10%", right: "-10%", animation: "pulse 6s ease-in-out infinite" }} />
          <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(94,235,194,0.06) 0%, transparent 70%)", bottom: "5%", left: "-5%", animation: "pulse 8s 2s ease-in-out infinite" }} />
          <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(155,93,229,0.05) 0%, transparent 70%)", top: "40%", left: "50%", animation: "pulse 7s 1s ease-in-out infinite" }} />

          {/* Grid pattern */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.03,
            backgroundImage: `linear-gradient(rgba(77,168,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(77,168,255,0.5) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }} />

          {/* Floating particles */}
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} style={{
              position: "absolute", width: 2 + Math.random() * 3, height: 2 + Math.random() * 3,
              background: i % 3 === 0 ? C.accent : i % 3 === 1 ? C.primary : C.purple,
              borderRadius: "50%", opacity: 0.12 + Math.random() * 0.15,
              left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 6}s ${Math.random() * 4}s ease-in-out infinite`,
            }} />
          ))}

          {/* Orbiting circuit symbols */}
          <div style={{ position: "absolute", top: "50%", left: "50%", width: 0, height: 0 }}>
            {["⚡", "🔌", "💡", "🔋"].map((emoji, i) => (
              <div key={i} style={{
                position: "absolute", fontSize: 20, opacity: 0.12,
                animation: `orbit ${20 + i * 5}s ${i * 3}s linear infinite`,
              }}>{emoji}</div>
            ))}
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 1, textAlign: "center", maxWidth: 760 }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px", borderRadius: 20,
            background: "rgba(77,168,255,0.08)", border: "1px solid rgba(77,168,255,0.15)",
            marginBottom: 28, animation: "fadeUp 0.6s ease",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.accent, animation: "pulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: C.primary, letterSpacing: 0.5 }}>
              Chapter III: Electricity · Science Grade 9
            </span>
          </div>

          {/* Main heading */}
          <h1 style={{
            fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 900, lineHeight: 1.1,
            letterSpacing: -2, marginBottom: 20,
            fontFamily: "'Be Vietnam Pro',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
            animation: "fadeUp 0.8s 0.15s ease both",
          }}>
            <span style={{ color: C.text }}>ElectroQuest</span>
            <br />
            <span style={{
              background: "linear-gradient(135deg, #4DA8FF 0%, #5EEBC2 40%, #FFD43B 80%, #FF7EB3 100%)",
              backgroundSize: "200% 200%", animation: "gradient 6s ease infinite",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 700,
            }}>
              Interactive Learning Platform
            </span>
          </h1>

          {/* Sub heading */}
          <p style={{
            fontSize: "clamp(15px, 2vw, 18px)", color: C.dim, lineHeight: 1.7,
            maxWidth: 560, margin: "0 auto 36px",
            animation: "fadeUp 0.8s 0.3s ease both",
          }}>
            Gamification · AI Mentor · Virtual Lab · Learning Analytics
            <br />for <strong style={{ color: C.text }}>Chapter III: Electricity</strong> — Science Grade 9
          </p>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 0.8s 0.45s ease both" }}>
            <button className="landing-btn" onClick={onEnter} style={{
              padding: "16px 36px", borderRadius: 14, border: "none",
              background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
              color: "#070E1A", fontSize: 16, fontWeight: 800, cursor: "pointer",
              fontFamily: F, transition: "all 0.25s", animation: "glow 3s ease-in-out infinite",
            }}>
              🚀 Get Started
            </button>
            <a href="#products" style={{ textDecoration: "none" }}>
              <button className="landing-btn" style={{
                padding: "16px 36px", borderRadius: 14,
                border: "1.5px solid rgba(77,168,255,0.25)",
                background: "rgba(77,168,255,0.06)", color: C.text,
                fontSize: 16, fontWeight: 700, cursor: "pointer",
                fontFamily: F, transition: "all 0.25s",
              }}>
                Explore Features ↓
              </button>
            </a>
          </div>

          {/* Author */}
          <div style={{ marginTop: 48, animation: "fadeUp 0.8s 0.6s ease both" }}>
            <p style={{ fontSize: 12, color: C.dim }}>
              Designed & built by <strong style={{ color: C.accent }}>Pham Huyen Trang</strong>
            </p>
            <p style={{ fontSize: 11, color: "rgba(90,122,155,0.6)", marginTop: 4 }}>
              Dang Thai Mai Secondary School · Vinh, Nghe An
            </p>
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <section id="features" style={{ padding: "0 24px 60px" }}>
        <div id="sec-stats" data-reveal className={`reveal ${isVis("sec-stats") ? "show" : ""}`}
          style={{ maxWidth: 800, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2, borderRadius: 20, overflow: "hidden" }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              padding: "28px 16px", textAlign: "center",
              background: "rgba(14,26,46,0.8)", backdropFilter: "blur(8px)",
              transition: "all 0.5s", transitionDelay: `${i * 0.1}s`,
            }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{s.icon}</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.primary, marginBottom: 4 }}>{s.num}</div>
              <div style={{ fontSize: 11, color: C.dim, fontWeight: 600, lineHeight: 1.4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PRODUCTS GRID ═══ */}
      <section id="products" style={{ padding: "60px 24px 80px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div id="sec-products" data-reveal className={`reveal ${isVis("sec-products") ? "show" : ""}`}
            style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.accent, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
              Product ecosystem
            </div>
            <h2 style={{ fontSize: "clamp(24px, 4vw, 38px)", fontWeight: 900, letterSpacing: -1, marginBottom: 12 }}>
              7 products, 1 platform
            </h2>
            <p style={{ fontSize: 15, color: C.dim, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              Each product is a piece of the ElectroQuest ecosystem — from learning to assessment and data analytics.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
            {products.map((p, i) => (
              <div key={i} id={`prod-${i}`} data-reveal
                className={`reveal product-card ${isVis(`prod-${i}`) ? "show" : ""}`}
                style={{
                  background: C.card, borderRadius: 20, padding: 28,
                  border: "1px solid rgba(77,168,255,0.08)",
                  cursor: "default", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                  transitionDelay: `${i * 0.08}s`, position: "relative", overflow: "hidden",
                }}>
                {/* Accent line */}
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${p.color}, ${p.color}40)` }} />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14,
                    background: `${p.color}15`, border: `1px solid ${p.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
                  }}>{p.icon}</div>
                  <span style={{
                    padding: "4px 10px", borderRadius: 8, fontSize: 10, fontWeight: 700,
                    background: `${p.color}12`, color: p.color, border: `1px solid ${p.color}25`,
                  }}>{p.tag}</span>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 8, color: C.text }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: C.dim, lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TECH STACK ═══ */}
      <section id="tech" style={{ padding: "60px 24px 80px", background: "rgba(14,26,46,0.4)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div id="sec-tech" data-reveal className={`reveal ${isVis("sec-tech") ? "show" : ""}`}
            style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.primary, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
              Technology
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.5, marginBottom: 12 }}>
              Technology Stack
            </h2>
            <p style={{ fontSize: 14, color: C.dim, lineHeight: 1.7 }}>
              Built on modern React.js, integrated with AI, and deployed to the cloud.
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {techStack.map((t, i) => (
              <div key={i} className="tech-pill" style={{
                padding: "12px 20px", borderRadius: 12,
                background: "rgba(77,168,255,0.05)", border: "1px solid rgba(77,168,255,0.12)",
                display: "flex", alignItems: "center", gap: 10, cursor: "default",
                transition: "all 0.25s",
              }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: C.text }}>{t.name}</span>
                <span style={{ fontSize: 11, color: C.dim }}>{t.role}</span>
              </div>
            ))}
          </div>

          {/* Architecture hint */}
          <div id="sec-arch" data-reveal className={`reveal ${isVis("sec-arch") ? "show" : ""}`}
            style={{ marginTop: 36, textAlign: "center" }}>
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "10px 20px", borderRadius: 12,
              background: "rgba(94,235,194,0.06)", border: "1px solid rgba(94,235,194,0.12)",
              fontSize: 12, color: C.accent, fontWeight: 600,
            }}>
              <span>🏗️</span>
              4-layer architecture: User → Application → Service → Infrastructure
            </div>
          </div>
        </div>
      </section>

      {/* ═══ METHODOLOGY ═══ */}
      <section style={{ padding: "60px 24px 80px" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div id="sec-method" data-reveal className={`reveal ${isVis("sec-method") ? "show" : ""}`}
            style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.gold, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
              Methodology
            </div>
            <h2 style={{ fontSize: 28, fontWeight: 900, letterSpacing: -0.5, marginBottom: 12 }}>
              Pedagogical foundation
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 14 }}>
            {[
              { icon: "🎯", title: "Bloom's Taxonomy", desc: "4 cognitive levels: Remember, Understand, Apply, Analyze" },
              { icon: "🔄", title: "Kolb's Cycle", desc: "Concrete experience → Observation → Conceptualization → Experimentation" },
              { icon: "📐", title: "ADDIE Model", desc: "Analyze → Design → Develop → Implement → Evaluate" },
              { icon: "🧠", title: "ZPD Scaffolding", desc: "AI Mentor provides just-in-time scaffolding in the zone of proximal development" },
            ].map((m, i) => (
              <div key={i} id={`method-${i}`} data-reveal className={`reveal ${isVis(`method-${i}`) ? "show" : ""}`}
                style={{
                  padding: 22, borderRadius: 16,
                  background: C.card, border: "1px solid rgba(77,168,255,0.08)",
                  textAlign: "center", transition: "all 0.4s", transitionDelay: `${i * 0.1}s`,
                }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>{m.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 6 }}>{m.title}</div>
                <div style={{ fontSize: 12, color: C.dim, lineHeight: 1.6 }}>{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FINAL CTA ═══ */}
      <section style={{ padding: "60px 24px 80px", textAlign: "center" }}>
        <div id="sec-cta" data-reveal className={`reveal ${isVis("sec-cta") ? "show" : ""}`}
          style={{ maxWidth: 560, margin: "0 auto" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚡</div>
          <h2 style={{ fontSize: 30, fontWeight: 900, letterSpacing: -0.5, marginBottom: 12 }}>
            Ready to explore?
          </h2>
          <p style={{ fontSize: 14, color: C.dim, lineHeight: 1.7, marginBottom: 28 }}>
            Log in to experience ElectroQuest — where electricity becomes fun.
          </p>
          <button className="landing-btn" onClick={onEnter} style={{
            padding: "16px 44px", borderRadius: 14, border: "none",
            background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
            color: "#070E1A", fontSize: 17, fontWeight: 800, cursor: "pointer",
            fontFamily: F, transition: "all 0.25s", animation: "glow 3s ease-in-out infinite",
          }}>
            Login now →
          </button>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer style={{
        padding: "28px 24px", borderTop: "1px solid rgba(77,168,255,0.06)",
        textAlign: "center", background: "rgba(7,14,26,0.8)",
      }}>
        <div style={{ fontSize: 12, color: C.dim, lineHeight: 1.8 }}>
          <strong style={{ color: C.text }}>ElectroQuest</strong> · Interactive Learning Platform · Chapter III: Electricity
          <br />
          Pham Huyen Trang · 2025
          <br />
          Dang Thai Mai Secondary School · Vinh, Nghe An
        </div>
      </footer>
    </div>
  );
}

// ══════════════════════════════════════════
// LOGIN SCREEN
// ══════════════════════════════════════════
function LoginScreen({ onLogin }) {
  const [role, setRole] = useState("student");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showAccounts, setShowAccounts] = useState(false);

  const handleLogin = () => {
    setError("");
    const pool = role === "student" ? ACCOUNTS.students : ACCOUNTS.teachers;
    const found = pool.find(a => (a.id === userId || a.name.toLowerCase() === userId.toLowerCase()) && a.pass === password);
    if (found) {
      onLogin({ ...found, role });
    } else {
      setError("Invalid ID or password. Try again!");
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: F, color: C.text, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes pulse{0%,100%{box-shadow:0 0 20px rgba(77,168,255,0.15)}50%{box-shadow:0 0 50px rgba(77,168,255,0.3)}}
        *{box-sizing:border-box;margin:0;padding:0}
        input:focus{outline:2px solid ${C.primary};outline-offset:-2px}
      `}</style>

      {/* Background particles */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        {Array.from({ length: 15 }, (_, i) => (
          <div key={i} style={{
            position: "absolute", width: 2 + Math.random() * 3, height: 2 + Math.random() * 3,
            background: C.primary, borderRadius: "50%", opacity: 0.08 + Math.random() * 0.1,
            left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`,
            animation: `float ${4 + Math.random() * 4}s ${Math.random() * 3}s ease-in-out infinite`,
          }} />
        ))}
      </div>

      <div style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1, animation: "fadeUp 0.6s ease" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 52, animation: "float 3s ease-in-out infinite", marginBottom: 12 }}>⚡</div>
          <h1 style={{
            fontSize: 36, fontWeight: 900, letterSpacing: -1,
            background: "linear-gradient(135deg, #4DA8FF, #5EEBC2, #FFD43B)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>ElectroQuest</h1>
          <p style={{ fontSize: 13, color: C.dim, marginTop: 6 }}>Smart Digital Learning Platform</p>
        </div>

        {/* Login Card */}
        <div style={{
          background: C.card, borderRadius: 20, padding: 32,
          border: `1px solid ${C.border}`, animation: "pulse 4s ease-in-out infinite",
        }}>
          {/* Role Toggle */}
          <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "rgba(255,255,255,0.03)", borderRadius: 12, padding: 4 }}>
            {[
              { id: "student", label: "🎓 Student", color: C.accent },
              { id: "teacher", label: "👨‍🏫 Teacher", color: C.purple },
            ].map(r => (
              <button key={r.id} onClick={() => { setRole(r.id); setError(""); }}
                style={{
                  flex: 1, padding: "10px 0", borderRadius: 10, border: "none", cursor: "pointer",
                  fontFamily: F, fontSize: 13, fontWeight: 700, transition: "all 0.2s",
                  background: role === r.id ? (r.id === "student" ? "rgba(94,235,194,0.12)" : "rgba(155,93,229,0.12)") : "transparent",
                  color: role === r.id ? r.color : C.dim,
                  borderBottom: role === r.id ? `2px solid ${r.color}` : "2px solid transparent",
                }}>
                {r.label}
              </button>
            ))}
          </div>

          {/* Input Fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={{ fontSize: 11, color: C.dim, fontWeight: 700, marginBottom: 6, display: "block", textTransform: "uppercase", letterSpacing: 0.5 }}>
                {role === "student" ? "Student ID or Name" : "Teacher ID or Name"}
              </label>
              <input
                type="text" value={userId} onChange={e => setUserId(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                placeholder={role === "student" ? "e.g. student or hs001" : "e.g. teacher or gv001"}
                style={{
                  width: "100%", padding: "12px 16px", borderRadius: 10,
                  background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`,
                  color: C.text, fontSize: 14, fontFamily: F,
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: 11, color: C.dim, fontWeight: 700, marginBottom: 6, display: "block", textTransform: "uppercase", letterSpacing: 0.5 }}>
                Password
              </label>
              <input
                type="password" value={password} onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === "Enter" && handleLogin()}
                placeholder="Enter password"
                style={{
                  width: "100%", padding: "12px 16px", borderRadius: 10,
                  background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`,
                  color: C.text, fontSize: 14, fontFamily: F,
                }}
              />
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{ marginTop: 12, padding: "8px 12px", borderRadius: 8, background: "rgba(255,107,107,0.1)", border: "1px solid rgba(255,107,107,0.2)", color: C.error, fontSize: 12, fontWeight: 600 }}>
              {error}
            </div>
          )}

          {/* Login Button */}
          <button onClick={handleLogin}
            style={{
              width: "100%", marginTop: 20, padding: "14px 0", borderRadius: 12, border: "none",
              background: role === "student" ? "linear-gradient(135deg, #4DA8FF, #5EEBC2)" : "linear-gradient(135deg, #9B5DE5, #F15BB5)",
              color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer", fontFamily: F,
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 25px rgba(0,0,0,0.3)"; }}
            onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "none"; }}
          >
            {role === "student" ? "Login as Student" : "Login as Teacher"}
          </button>

          {/* Demo accounts hint */}
          <div style={{ marginTop: 16, textAlign: "center" }}>
            <button onClick={() => setShowAccounts(!showAccounts)}
              style={{ background: "none", border: "none", color: C.dim, fontSize: 11, cursor: "pointer", fontFamily: F, textDecoration: "underline" }}>
              {showAccounts ? "Hide demo accounts" : "Show demo accounts"}
            </button>
            {showAccounts && (
              <div style={{ marginTop: 10, padding: 14, background: "rgba(255,255,255,0.02)", borderRadius: 10, textAlign: "left", fontSize: 11, color: C.dim, lineHeight: 1.8 }}>
                <p style={{ fontWeight: 700, color: C.accent, marginBottom: 4 }}>Student accounts:</p>
                <p>ID: <span style={{ color: C.text }}>student</span> / Pass: <span style={{ color: C.text }}>student</span></p>
                <p>ID: <span style={{ color: C.text }}>hs001</span> / Pass: <span style={{ color: C.text }}>123456</span></p>
                <p style={{ fontWeight: 700, color: C.purple, marginBottom: 4, marginTop: 8 }}>Teacher accounts:</p>
                <p>ID: <span style={{ color: C.text }}>teacher</span> / Pass: <span style={{ color: C.text }}>teacher</span></p>
                <p>ID: <span style={{ color: C.text }}>gv001</span> / Pass: <span style={{ color: C.text }}>teacher123</span></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// STUDENT DASHBOARD (after login)
// ══════════════════════════════════════════
function StudentDashboard({ user, onLogout, onNavigate }) {
  const [hovered, setHovered] = useState(null);
  const cards = [
    { id: "game", icon: "🎮", title: "ElectroQuest Game", desc: "4 Rounds with 6 question types, AI lessons, music & effects", gradient: "linear-gradient(135deg, #FF6B35, #FF006E)", features: ["4 Rounds + Final Challenge", "MCQ, True/False, Matching, Sorting, Video", "AI Teacher before each round", "Score tracking & streak rewards"] },
    { id: "mentor", icon: "🤖", title: "AI Mentor", desc: "Ask questions, solve problems, get hints when stuck", gradient: "linear-gradient(135deg, #4DA8FF, #5EEBC2)", features: ["Ask anything about Chapter III", "Step-by-step solutions", "Hints for game questions", "Powered by Claude AI"] },
    { id: "lab", icon: "🔬", title: "Virtual Lab", desc: "Thực hành lắp mạch, nhận diện dụng cụ, tính toán điện trở", gradient: "linear-gradient(135deg, #A855F7, #06B6D4)", features: ["Kéo thả lắp mạch điện", "Nhận diện 7 dụng cụ", "Tính toán Định luật Ohm"] },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: F, color: C.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
        *{box-sizing:border-box;margin:0;padding:0}
      `}</style>

      {/* Header */}
      <header style={{ padding: "14px 20px", borderBottom: `1px solid ${C.border}`, background: "rgba(14,26,46,0.95)", backdropFilter: "blur(12px)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>⚡</span>
          <h1 style={{ fontSize: 16, fontWeight: 800 }}>ElectroQuest</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: 13, fontWeight: 700 }}>{user.name}</p>
            <p style={{ fontSize: 10, color: C.dim }}>Class {user.cls} · Student</p>
          </div>
          <button onClick={onLogout} style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${C.border}`, background: "transparent", color: C.dim, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: F }}>Logout</button>
        </div>
      </header>

      <div style={{ maxWidth: 700, margin: "0 auto", padding: "32px 20px" }}>
        {/* Welcome */}
        <div style={{ textAlign: "center", marginBottom: 36, animation: "fadeUp 0.5s ease" }}>
          <div style={{ fontSize: 44, animation: "float 3s ease-in-out infinite", marginBottom: 8 }}>⚡</div>
          <h2 style={{ fontSize: 24, fontWeight: 900 }}>Welcome back, {user.name.split(" ").pop()}!</h2>
          <p style={{ color: C.dim, fontSize: 13, marginTop: 6 }}>Choose a learning tool to get started</p>
        </div>

        {/* Product Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {cards.map((card, idx) => (
            <div key={card.id}
              onClick={() => onNavigate(card.id)}
              onMouseEnter={() => setHovered(card.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: C.card, borderRadius: 20, padding: 28,
                border: hovered === card.id ? "2px solid rgba(77,168,255,0.3)" : `2px solid ${C.border}`,
                cursor: "pointer", transition: "all 0.3s",
                transform: hovered === card.id ? "translateY(-3px)" : "none",
                boxShadow: hovered === card.id ? "0 12px 40px rgba(0,0,0,0.3)" : "none",
                animation: `fadeUp 0.5s ${idx * 0.1}s ease both`,
                display: "flex", alignItems: "center", gap: 20, position: "relative", overflow: "hidden",
              }}>
              {hovered === card.id && <div style={{ position: "absolute", inset: 0, opacity: 0.04, background: card.gradient, pointerEvents: "none" }} />}
              <div style={{
                width: 64, height: 64, borderRadius: 16, flexShrink: 0,
                background: card.gradient, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 30, boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
                transition: "transform 0.3s", transform: hovered === card.id ? "scale(1.08)" : "none",
              }}>{card.icon}</div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{card.title}</h3>
                <p style={{ fontSize: 12, color: C.dim, lineHeight: 1.5 }}>{card.desc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
                  {card.features.slice(0, 3).map((f, i) => (
                    <span key={i} style={{ padding: "3px 8px", borderRadius: 6, fontSize: 10, background: "rgba(77,168,255,0.08)", color: C.primary, border: `1px solid rgba(77,168,255,0.15)` }}>{f}</span>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 20, color: hovered === card.id ? C.primary : C.dim, transition: "color 0.2s" }}>→</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// TEACHER DASHBOARD (after login)
// ══════════════════════════════════════════
function TeacherDashboard({ user, onLogout, onNavigate }) {
  const [hovered, setHovered] = useState(null);
  const cards = [
    { id: "admin", icon: "📊", title: "Student Analytics", desc: "Track 91 students' progress, scores, pass rates, and performance by round & question type", gradient: "linear-gradient(135deg, #9B5DE5, #F15BB5)", features: ["91 real student records", "Score distribution charts", "Per-student detail view"] },
    { id: "library", icon: "📚", title: "Question Library", desc: "View, add, and manage quiz questions across all 4 rounds and 6 question types", gradient: "linear-gradient(135deg, #FF6B35, #FFD43B)", features: ["200+ questions in database", "6 question types", "Add/edit questions"] },
    { id: "game-preview", icon: "👁️", title: "Preview Game", desc: "Preview the student game experience to test questions and flow", gradient: "linear-gradient(135deg, #4DA8FF, #5EEBC2)", features: ["Full game preview", "Test all 4 rounds", "Same as student view"] },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: F, color: C.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;margin:0;padding:0}
      `}</style>

      <header style={{ padding: "14px 20px", borderBottom: `1px solid ${C.border}`, background: "rgba(14,26,46,0.95)", backdropFilter: "blur(12px)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 20 }}>⚡</span>
          <h1 style={{ fontSize: 16, fontWeight: 800 }}>ElectroQuest <span style={{ color: C.purple, fontSize: 12 }}>TEACHER</span></h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: 13, fontWeight: 700 }}>{user.name}</p>
            <p style={{ fontSize: 10, color: C.dim }}>{user.subject} · Teacher</p>
          </div>
          <button onClick={onLogout} style={{ padding: "6px 14px", borderRadius: 8, border: `1px solid ${C.border}`, background: "transparent", color: C.dim, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: F }}>Logout</button>
        </div>
      </header>

      <div style={{ maxWidth: 700, margin: "0 auto", padding: "32px 20px" }}>
        <div style={{ marginBottom: 32, animation: "fadeUp 0.5s ease" }}>
          <h2 style={{ fontSize: 24, fontWeight: 900, marginBottom: 4 }}>Teacher Control Panel</h2>
          <p style={{ color: C.dim, fontSize: 13 }}>Manage students, questions, and monitor learning progress</p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {cards.map((card, idx) => (
            <div key={card.id}
              onClick={() => onNavigate(card.id)}
              onMouseEnter={() => setHovered(card.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background: C.card, borderRadius: 20, padding: 28,
                border: hovered === card.id ? "2px solid rgba(155,93,229,0.3)" : `2px solid ${C.border}`,
                cursor: "pointer", transition: "all 0.3s",
                transform: hovered === card.id ? "translateY(-3px)" : "none",
                boxShadow: hovered === card.id ? "0 12px 40px rgba(0,0,0,0.3)" : "none",
                animation: `fadeUp 0.5s ${idx * 0.1}s ease both`,
                display: "flex", alignItems: "center", gap: 20, position: "relative", overflow: "hidden",
              }}>
              {hovered === card.id && <div style={{ position: "absolute", inset: 0, opacity: 0.04, background: card.gradient, pointerEvents: "none" }} />}
              <div style={{
                width: 64, height: 64, borderRadius: 16, flexShrink: 0,
                background: card.gradient, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 30, boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
                transition: "transform 0.3s", transform: hovered === card.id ? "scale(1.08)" : "none",
              }}>{card.icon}</div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{card.title}</h3>
                <p style={{ fontSize: 12, color: C.dim, lineHeight: 1.5 }}>{card.desc}</p>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10 }}>
                  {card.features.map((f, i) => (
                    <span key={i} style={{ padding: "3px 8px", borderRadius: 6, fontSize: 10, background: "rgba(155,93,229,0.08)", color: C.purple, border: `1px solid rgba(155,93,229,0.15)` }}>{f}</span>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 20, color: hovered === card.id ? C.purple : C.dim, transition: "color 0.2s" }}>→</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// QUESTION LIBRARY (Teacher only)
// ══════════════════════════════════════════
function QuestionLibrary({ onBack }) {
  const [activeRound, setActiveRound] = useState(1);
  const [showAdd, setShowAdd] = useState(false);
  const [newQ, setNewQ] = useState({ type: "mcq", question: "", optA: "", optB: "", optC: "", optD: "", answer: "0", difficulty: "1" });

  const rounds = [
    { id: 1, name: "R1: Ohm's Law", count: 50, icon: "⚡" },
    { id: 2, name: "R2: Circuits", count: 50, icon: "🔌" },
    { id: 3, name: "R3: Power & Energy", count: 50, icon: "💡" },
    { id: 4, name: "Final Round", count: 20, icon: "🏆" },
  ];

  const types = [
    { id: "mcq", label: "Multiple Choice", count: 18, color: C.primary },
    { id: "tf", label: "True / False", count: 12, color: C.accent },
    { id: "match", label: "Matching", count: 8, color: C.gold },
    { id: "circuit", label: "Sorting", count: 6, color: C.pink },
    { id: "video", label: "Video + MCQ", count: 6, color: C.purple },
  ];

  const sampleQs = [
    { q: "What is the formula for Ohm's Law?", type: "MCQ", diff: "Easy", ans: "I = U/R" },
    { q: "Resistance is measured in Volts.", type: "T/F", diff: "Easy", ans: "False" },
    { q: "Match: R=U/I, P=UI, W=Pt, I=U/R", type: "Match", diff: "Medium", ans: "Matched" },
    { q: "R1=4 ohm, R2=6 ohm series. R_eq = ?", type: "MCQ", diff: "Medium", ans: "10 ohm" },
    { q: "In parallel, voltage is the same across all branches.", type: "T/F", diff: "Easy", ans: "True" },
    { q: "Sort components by power: LED, Fan, AC, Iron", type: "Sort", diff: "Medium", ans: "LED < Fan < Iron < AC" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: F, color: C.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        *{box-sizing:border-box;margin:0;padding:0}
        input:focus,select:focus,textarea:focus{outline:2px solid ${C.primary};outline-offset:-2px}
      `}</style>

      <header style={{ padding: "14px 20px", borderBottom: `1px solid ${C.border}`, background: "rgba(14,26,46,0.95)", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.primary, fontSize: 13, cursor: "pointer", fontFamily: F, fontWeight: 700 }}>← Back</button>
        <span style={{ color: C.dim }}>/</span>
        <span style={{ fontSize: 14, fontWeight: 700 }}>📚 Question Library</span>
      </header>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "20px 20px 40px", animation: "fadeIn 0.3s ease" }}>
        {/* Round tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {rounds.map(r => (
            <button key={r.id} onClick={() => setActiveRound(r.id)}
              style={{
                padding: "8px 16px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: F,
                fontSize: 12, fontWeight: 700, transition: "all 0.2s",
                background: activeRound === r.id ? C.purple : "rgba(255,255,255,0.04)",
                color: activeRound === r.id ? "#fff" : C.dim,
              }}>
              {r.icon} {r.name} ({r.count})
            </button>
          ))}
        </div>

        {/* Type breakdown */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10, marginBottom: 20 }}>
          {types.map(t => (
            <div key={t.id} style={{ background: C.card, borderRadius: 12, padding: "12px 14px", border: `1px solid ${C.border}` }}>
              <p style={{ fontSize: 20, fontWeight: 800, color: t.color }}>{t.count}</p>
              <p style={{ fontSize: 11, color: C.dim, marginTop: 2 }}>{t.label}</p>
            </div>
          ))}
        </div>

        {/* Add Question Button */}
        <button onClick={() => setShowAdd(!showAdd)}
          style={{
            padding: "10px 20px", borderRadius: 10, border: "none", cursor: "pointer", fontFamily: F,
            fontSize: 13, fontWeight: 700, marginBottom: 16,
            background: showAdd ? "rgba(255,107,107,0.1)" : "linear-gradient(135deg, #9B5DE5, #F15BB5)",
            color: showAdd ? C.error : "#fff",
          }}>
          {showAdd ? "Cancel" : "+ Add New Question"}
        </button>

        {/* Add Question Form */}
        {showAdd && (
          <div style={{ background: C.card, borderRadius: 16, padding: 24, border: `1px solid ${C.border}`, marginBottom: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: C.purple }}>New Question</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
              <div>
                <label style={{ fontSize: 11, color: C.dim, fontWeight: 700, display: "block", marginBottom: 4 }}>Type</label>
                <select value={newQ.type} onChange={e => setNewQ({ ...newQ, type: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 8, background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, color: C.text, fontSize: 13, fontFamily: F }}>
                  <option value="mcq">Multiple Choice</option>
                  <option value="tf">True / False</option>
                  <option value="match">Matching</option>
                  <option value="circuit">Sorting</option>
                  <option value="video">Video + MCQ</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 11, color: C.dim, fontWeight: 700, display: "block", marginBottom: 4 }}>Difficulty</label>
                <select value={newQ.difficulty} onChange={e => setNewQ({ ...newQ, difficulty: e.target.value })}
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 8, background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, color: C.text, fontSize: 13, fontFamily: F }}>
                  <option value="1">Easy</option>
                  <option value="2">Medium</option>
                  <option value="3">Hard</option>
                </select>
              </div>
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ fontSize: 11, color: C.dim, fontWeight: 700, display: "block", marginBottom: 4 }}>Question Text</label>
              <textarea value={newQ.question} onChange={e => setNewQ({ ...newQ, question: e.target.value })}
                rows={3} placeholder="Enter question..."
                style={{ width: "100%", padding: "10px 12px", borderRadius: 8, background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, color: C.text, fontSize: 13, fontFamily: F, resize: "vertical" }} />
            </div>
            {newQ.type === "mcq" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 12 }}>
                {["A", "B", "C", "D"].map((l, i) => (
                  <input key={l} placeholder={`Option ${l}`} value={newQ[`opt${l}`]} onChange={e => setNewQ({ ...newQ, [`opt${l}`]: e.target.value })}
                    style={{ padding: "10px 12px", borderRadius: 8, background: "rgba(255,255,255,0.04)", border: `1px solid ${C.border}`, color: C.text, fontSize: 13, fontFamily: F }} />
                ))}
              </div>
            )}
            <button onClick={() => { setShowAdd(false); setNewQ({ type: "mcq", question: "", optA: "", optB: "", optC: "", optD: "", answer: "0", difficulty: "1" }); }}
              style={{ padding: "10px 24px", borderRadius: 10, border: "none", background: C.purple, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: F }}>
              Save Question
            </button>
          </div>
        )}

        {/* Question List */}
        <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}` }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 14, color: C.dim }}>Sample Questions — Round {activeRound}</h3>
          {sampleQs.map((q, i) => (
            <div key={i} style={{ padding: "12px 0", borderBottom: i < sampleQs.length - 1 ? `1px solid rgba(255,255,255,0.04)` : "none", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 28, height: 28, borderRadius: 7, background: "rgba(77,168,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: C.primary, flexShrink: 0 }}>{i + 1}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{q.q}</p>
                <p style={{ fontSize: 11, color: C.dim, marginTop: 2 }}>Answer: {q.ans}</p>
              </div>
              <span style={{ padding: "2px 8px", borderRadius: 6, fontSize: 9, fontWeight: 700, background: "rgba(77,168,255,0.08)", color: C.primary }}>{q.type}</span>
              <span style={{ padding: "2px 8px", borderRadius: 6, fontSize: 9, fontWeight: 700, background: q.diff === "Easy" ? "rgba(94,235,194,0.1)" : "rgba(255,179,71,0.1)", color: q.diff === "Easy" ? C.accent : C.gold }}>{q.diff}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// PRODUCT DETAIL / LAUNCH PAGE
// ══════════════════════════════════════════
function ProductPage({ product, onBack }) {
  const meta = {
    game: { icon: "🎮", title: "ElectroQuest Game", desc: "Interactive gamification learning with 4 rounds", file: "gamification-khtn9.jsx", gradient: "linear-gradient(135deg, #FF6B35, #FF006E)" },
    mentor: { icon: "🤖", title: "AI Mentor", desc: "Smart chatbot for Q&A and problem solving", file: "ai-mentor-chatbot.jsx", gradient: "linear-gradient(135deg, #4DA8FF, #5EEBC2)" },
    admin: { icon: "📊", title: "Student Analytics", desc: "Dashboard with 91 student records and charts", file: "admin-dashboard.jsx", gradient: "linear-gradient(135deg, #9B5DE5, #F15BB5)" },
    "game-preview": { icon: "👁️", title: "Game Preview", desc: "Preview the student game experience", file: "gamification-khtn9.jsx", gradient: "linear-gradient(135deg, #4DA8FF, #5EEBC2)" },
  }[product];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: F, color: C.text, display: "flex", flexDirection: "column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap');
        @keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        *{box-sizing:border-box;margin:0;padding:0}
      `}</style>

      <header style={{ padding: "12px 20px", borderBottom: `1px solid ${C.border}`, background: "rgba(14,26,46,0.95)", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: C.primary, fontSize: 13, cursor: "pointer", fontFamily: F, fontWeight: 700 }}>← Back</button>
        <span style={{ color: C.dim }}>/</span>
        <span style={{ fontSize: 13, fontWeight: 700 }}>{meta.icon} {meta.title}</span>
      </header>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, animation: "fadeIn 0.4s ease", textAlign: "center" }}>
        <div style={{ width: 80, height: 80, borderRadius: 20, background: meta.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, marginBottom: 20, boxShadow: "0 8px 30px rgba(0,0,0,0.4)" }}>{meta.icon}</div>
        <h1 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8 }}>{meta.title}</h1>
        <p style={{ color: C.dim, fontSize: 14, marginBottom: 32, maxWidth: 400 }}>{meta.desc}</p>

        <div style={{ background: C.card, borderRadius: 16, padding: 24, maxWidth: 420, width: "100%", border: `1px solid ${C.border}`, textAlign: "left" }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.primary, marginBottom: 12 }}>Open this product:</h3>
          <p style={{ fontSize: 13, color: C.dim, lineHeight: 1.7 }}>
            Open the artifact file: <span style={{ color: C.accent, fontWeight: 700 }}>{meta.file}</span>
          </p>
          <p style={{ fontSize: 12, color: C.dim, marginTop: 8 }}>
            When deployed on Vercel, this will be a direct page accessible via URL routing.
          </p>
        </div>

        <button onClick={onBack}
          style={{ marginTop: 24, padding: "12px 32px", borderRadius: 12, border: "none", background: "rgba(255,255,255,0.06)", color: C.text, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: F }}>
          ← Back to Dashboard
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// MAIN APP — Router
// ══════════════════════════════════════════
function StudentMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const gainRef = useRef(null);

  const startMusic = () => {
    if (isPlaying) return;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const master = ctx.createGain();
    master.gain.value = 0.09;
    master.connect(ctx.destination);
    ctxRef.current = ctx;
    gainRef.current = master;
    setIsPlaying(true);

    // ── Upbeat chiptune melody in C major ──
    const bpm = 140;
    const beat = 60 / bpm;
    const bar = beat * 4;

    // Melody: catchy 8-bit game loop
    const melodyBars = [
      // Bar 1: C E G E
      [{ f: 523, t: 0 }, { f: 659, t: beat }, { f: 784, t: beat * 2 }, { f: 659, t: beat * 3 }],
      // Bar 2: A G F E
      [{ f: 880, t: 0 }, { f: 784, t: beat }, { f: 698, t: beat * 2 }, { f: 659, t: beat * 3 }],
      // Bar 3: F A C5 A
      [{ f: 698, t: 0 }, { f: 880, t: beat }, { f: 1047, t: beat * 2 }, { f: 880, t: beat * 3 }],
      // Bar 4: G E D C (resolve)
      [{ f: 784, t: 0 }, { f: 659, t: beat }, { f: 587, t: beat * 2 }, { f: 523, t: beat * 3 }],
      // Bar 5-8: variation with higher energy
      [{ f: 1047, t: 0 }, { f: 988, t: beat }, { f: 880, t: beat * 2 }, { f: 784, t: beat * 3 }],
      [{ f: 880, t: 0 }, { f: 784, t: beat }, { f: 698, t: beat * 2 }, { f: 784, t: beat * 3 }],
      [{ f: 659, t: 0 }, { f: 698, t: beat * 0.5 }, { f: 784, t: beat }, { f: 880, t: beat * 1.5 }, { f: 1047, t: beat * 2 }, { f: 880, t: beat * 3 }],
      [{ f: 784, t: 0 }, { f: 698, t: beat * 1.5 }, { f: 659, t: beat * 2 }, { f: 523, t: beat * 3 }],
    ];

    // Chord progression: C - Am - F - G
    const chords = [
      [261.63, 329.63, 392],   // C
      [220, 261.63, 329.63],   // Am
      [174.61, 220, 261.63],   // F
      [196, 246.94, 293.66],   // G
      [261.63, 329.63, 392],   // C
      [220, 261.63, 329.63],   // Am
      [174.61, 220, 261.63],   // F
      [196, 246.94, 392],      // G (with 5th)
    ];

    // Bass line: root notes, bouncy octave pattern
    const bassNotes = [130.81, 110, 87.31, 98, 130.81, 110, 87.31, 98];

    let loopTimeout = null;

    const scheduleLoop = (startTime) => {
      const loopDur = bar * 8;

      melodyBars.forEach((barNotes, bi) => {
        const barStart = startTime + bi * bar;

        // ── MELODY (square wave = chiptune feel) ──
        barNotes.forEach(n => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const flt = ctx.createBiquadFilter();
          flt.type = "lowpass";
          flt.frequency.value = 2800;
          osc.type = "square";
          osc.frequency.value = n.f;
          osc.connect(flt);
          flt.connect(g);
          g.connect(master);
          const nt = barStart + n.t;
          const dur = beat * 0.85;
          g.gain.setValueAtTime(0, nt);
          g.gain.linearRampToValueAtTime(0.12, nt + 0.02);
          g.gain.setValueAtTime(0.1, nt + dur * 0.6);
          g.gain.linearRampToValueAtTime(0, nt + dur);
          osc.start(nt);
          osc.stop(nt + dur + 0.05);
        });

        // ── CHORDS (triangle = warm pad) ──
        const chord = chords[bi];
        chord.forEach(freq => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = freq;
          osc.connect(g);
          g.connect(master);
          g.gain.setValueAtTime(0, barStart);
          g.gain.linearRampToValueAtTime(0.04, barStart + 0.1);
          g.gain.setValueAtTime(0.035, barStart + bar * 0.7);
          g.gain.linearRampToValueAtTime(0, barStart + bar);
          osc.start(barStart);
          osc.stop(barStart + bar + 0.1);
        });

        // ── BASS (bouncy octave) ──
        const bassF = bassNotes[bi];
        for (let b = 0; b < 4; b++) {
          const bt = barStart + b * beat;
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          const flt = ctx.createBiquadFilter();
          flt.type = "lowpass";
          flt.frequency.value = 350;
          osc.type = "square";
          osc.frequency.value = b % 2 === 0 ? bassF : bassF * 2;
          osc.connect(flt);
          flt.connect(g);
          g.connect(master);
          g.gain.setValueAtTime(0, bt);
          g.gain.linearRampToValueAtTime(b % 2 === 0 ? 0.1 : 0.06, bt + 0.02);
          g.gain.exponentialRampToValueAtTime(0.001, bt + beat * 0.7);
          osc.start(bt);
          osc.stop(bt + beat * 0.8);
        }

        // ── DRUMS (kick + snare + hi-hat) ──
        for (let b = 0; b < 8; b++) {
          const ht = barStart + b * (beat / 2);

          // Hi-hat on every 8th note
          const hbuf = ctx.createBuffer(1, ctx.sampleRate * 0.035, ctx.sampleRate);
          const hd = hbuf.getChannelData(0);
          for (let i = 0; i < hd.length; i++) hd[i] = (Math.random() * 2 - 1) * 0.3;
          const hs = ctx.createBufferSource();
          hs.buffer = hbuf;
          const hg = ctx.createGain();
          const hf = ctx.createBiquadFilter();
          hf.type = "highpass";
          hf.frequency.value = 8000;
          hs.connect(hf);
          hf.connect(hg);
          hg.connect(master);
          hg.gain.setValueAtTime(b % 2 === 0 ? 0.06 : 0.03, ht);
          hg.gain.exponentialRampToValueAtTime(0.001, ht + 0.03);
          hs.start(ht);
          hs.stop(ht + 0.04);

          // Kick on beats 1, 3
          if (b === 0 || b === 4) {
            const ko = ctx.createOscillator();
            const kg = ctx.createGain();
            ko.type = "sine";
            ko.frequency.setValueAtTime(150, ht);
            ko.frequency.exponentialRampToValueAtTime(40, ht + 0.12);
            ko.connect(kg);
            kg.connect(master);
            kg.gain.setValueAtTime(0.18, ht);
            kg.gain.exponentialRampToValueAtTime(0.001, ht + 0.15);
            ko.start(ht);
            ko.stop(ht + 0.2);
          }

          // Snare on beats 2, 4
          if (b === 2 || b === 6) {
            const sbuf = ctx.createBuffer(1, ctx.sampleRate * 0.08, ctx.sampleRate);
            const sd = sbuf.getChannelData(0);
            for (let i = 0; i < sd.length; i++) sd[i] = (Math.random() * 2 - 1) * 0.4;
            const ss = ctx.createBufferSource();
            ss.buffer = sbuf;
            const sg = ctx.createGain();
            const sf = ctx.createBiquadFilter();
            sf.type = "bandpass";
            sf.frequency.value = 3000;
            sf.Q.value = 1.2;
            ss.connect(sf);
            sf.connect(sg);
            sg.connect(master);
            sg.gain.setValueAtTime(0.1, ht);
            sg.gain.exponentialRampToValueAtTime(0.001, ht + 0.07);
            ss.start(ht);
            ss.stop(ht + 0.09);
          }
        }
      });

      loopTimeout = setTimeout(() => {
        scheduleLoop(startTime + loopDur);
      }, (loopDur - 0.3) * 1000);
    };

    scheduleLoop(ctx.currentTime + 0.1);
    timerRef.current = { loopTimeout };
  };

  const stopMusic = () => {
    if (timerRef.current?.loopTimeout) clearTimeout(timerRef.current.loopTimeout);
    if (ctxRef.current) { try { ctxRef.current.close(); } catch (e) {} }
    ctxRef.current = null;
    timerRef.current = null;
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => stopMusic();
  }, []);

  return (
    <button
      onClick={isPlaying ? stopMusic : startMusic}
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        zIndex: 99999,
        padding: "10px 16px",
        borderRadius: 999,
        border: "1px solid rgba(77,168,255,0.35)",
        background: isPlaying ? "rgba(94,235,194,0.14)" : "rgba(77,168,255,0.14)",
        color: C.text,
        fontSize: 13,
        fontWeight: 800,
        cursor: "pointer",
        fontFamily: F,
        boxShadow: "0 8px 24px rgba(0,0,0,0.25)",
        display: "flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {isPlaying ? "🔇 Tắt nhạc" : "🎵 Bật nhạc"}
    </button>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [showLanding, setShowLanding] = useState(true);

  const PageShell = ({ title, subtitle, children }) => (
    <div style={{ minHeight: "100vh", background: C.bg }}>
      <header
        style={{
          height: 72,
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          gap: 18,
          background: "rgba(14,26,46,0.96)",
          borderBottom: "1px solid rgba(77,168,255,0.12)",
          color: C.text,
          fontFamily: F
        }}
      >
        <button
          onClick={() => setView("dashboard")}
          style={{
            padding: "9px 14px",
            borderRadius: 12,
            border: "1px solid rgba(77,168,255,0.35)",
            background: "rgba(77,168,255,0.08)",
            color: C.text,
            fontSize: 13,
            fontWeight: 800,
            cursor: "pointer",
            fontFamily: F
          }}
        >
          ← Quay lại
        </button>

        <div>
          <div style={{ fontSize: 15, fontWeight: 900 }}>{title}</div>
          {subtitle && (
            <div style={{ fontSize: 11, color: C.dim, marginTop: 3 }}>
              {subtitle}
            </div>
          )}
        </div>
      </header>

      <main>{children}</main>
    </div>
  );

  const handleLogin = (userData) => {
    setUser(userData);
    setView("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setView("dashboard");
    setShowLanding(true);
  };

  const handleNavigate = (target) => {
    setView(target);
  };

  // ── Landing Page (first screen) ──
  if (showLanding && !user) {
    return <LandingPage onEnter={() => setShowLanding(false)} />;
  }

  // ── Login Screen ──
  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (view === "library") {
    return <QuestionLibrary onBack={() => setView("dashboard")} />;
  }

  if (view === "game" || view === "game-preview") {
    return (
      <PageShell title="ElectroQuest Game" subtitle="Học qua trò chơi">
        <GameApp />
      </PageShell>
    );
  }

  if (view === "admin") {
    return (
      <PageShell title="ElectroQuest Admin" subtitle="Bảng theo dõi lớp học">
        <AdminDashboard />
      </PageShell>
    );
  }

  if (view === "mentor") {
    return (
      <PageShell title="AI Mentor" subtitle="Trợ lý học tập Chương III: Điện">
        <AIMentor />
      </PageShell>
    );
  }

  if (view === "lab") {
    return (
      <PageShell title="Virtual Lab" subtitle="Thực hành mạch điện · Chương III: Điện">
        <VirtualLab />
      </PageShell>
    );
  }

  if (user.role === "student") {
    return (
      <>
        <StudentMusicPlayer />
        <StudentDashboard
          user={user}
          onLogout={handleLogout}
          onNavigate={handleNavigate}
        />
      </>
    );
  }

  return (
    <TeacherDashboard
      user={user}
      onLogout={handleLogout}
      onNavigate={handleNavigate}
    />
  );
}