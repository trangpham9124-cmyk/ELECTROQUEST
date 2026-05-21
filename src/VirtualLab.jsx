import { useState, useEffect, useCallback, useRef } from "react";

// ═══════════════════════════════════════════════════════════
// ELECTROQUEST — PHÒNG LAB ẢO (Virtual Lab)
// Chương III: Điện — KHTN 9
// Author: Phạm Huyền Trang
// ═══════════════════════════════════════════════════════════

// ── THEME (Navy palette matching ElectroQuest) ──
const T = {
  bg: "#0A1628",
  card: "#0F2035",
  cardHover: "#142A45",
  border: "#1E3A5F",
  accent: "#00D4FF",
  accentGlow: "rgba(0,212,255,0.15)",
  gold: "#FFB800",
  green: "#00E88F",
  red: "#FF4D6A",
  orange: "#FF8C42",
  purple: "#A855F7",
  text: "#E8F0FE",
  textDim: "#7A8BA7",
  textMuted: "#4A5B73",
  white: "#FFFFFF",
};

// ── FONT ──
const FONT = `'Be Vietnam Pro',-apple-system,'Segoe UI',sans-serif`;

// ── ELECTRICAL COMPONENTS DATA ──
const COMPONENTS = {
  battery: { name: "Pin / Nguồn điện", symbol: "🔋", desc: "Cung cấp hiệu điện thế U (V)", color: T.gold },
  resistor: { name: "Điện trở", symbol: "⚡", desc: "Cản trở dòng điện, R (Ω)", color: T.orange },
  ammeter: { name: "Ampe kế", symbol: "🅰️", desc: "Đo cường độ dòng điện I (A)", color: T.green },
  voltmeter: { name: "Vôn kế", symbol: "🅥", desc: "Đo hiệu điện thế U (V)", color: T.accent },
  wire: { name: "Dây dẫn", symbol: "〰️", desc: "Nối các thiết bị trong mạch", color: T.textDim },
  switch: { name: "Công tắc", symbol: "🔘", desc: "Đóng/ngắt mạch điện", color: T.purple },
  bulb: { name: "Bóng đèn", symbol: "💡", desc: "Thiết bị tiêu thụ điện", color: T.gold },
};

// ── TOOL IDENTIFIER CHALLENGES ──
const TOOL_CHALLENGES = [
  {
    image: "⚡",
    correctId: "resistor",
    question: "Đây là kí hiệu của linh kiện nào trong mạch điện?",
    options: ["resistor", "battery", "ammeter", "switch"],
    hint: "Linh kiện này có tác dụng cản trở dòng điện",
    knowledge: "Điện trở là linh kiện cản trở dòng điện, kí hiệu R, đơn vị Ôm (Ω). Trong sơ đồ mạch, điện trở được biểu diễn bằng hình chữ nhật hoặc đường zigzag."
  },
  {
    image: "🅰️",
    correctId: "ammeter",
    question: "Dụng cụ nào được mắc NỐI TIẾP trong mạch để đo cường độ dòng điện?",
    options: ["ammeter", "voltmeter", "battery", "resistor"],
    hint: "Dụng cụ này đo đại lượng I, đơn vị Ampe",
    knowledge: "Ampe kế đo cường độ dòng điện (I), đơn vị Ampe (A). Ampe kế phải được mắc NỐI TIẾP trong mạch. Chốt (+) nối với cực (+) của nguồn."
  },
  {
    image: "🅥",
    correctId: "voltmeter",
    question: "Dụng cụ nào được mắc SONG SONG để đo hiệu điện thế?",
    options: ["voltmeter", "ammeter", "bulb", "wire"],
    hint: "Dụng cụ này đo đại lượng U, đơn vị Vôn",
    knowledge: "Vôn kế đo hiệu điện thế (U), đơn vị Vôn (V). Vôn kế phải được mắc SONG SONG với đoạn mạch cần đo."
  },
  {
    image: "🔋",
    correctId: "battery",
    question: "Thiết bị nào cung cấp nguồn năng lượng điện cho mạch?",
    options: ["battery", "resistor", "bulb", "switch"],
    hint: "Thiết bị này có cực (+) và cực (−)",
    knowledge: "Pin (nguồn điện) cung cấp hiệu điện thế cho mạch. Cực dương (+) thường dài hơn cực âm (−) trong kí hiệu sơ đồ."
  },
  {
    image: "🔘",
    correctId: "switch",
    question: "Linh kiện nào dùng để đóng/ngắt mạch điện?",
    options: ["switch", "wire", "resistor", "ammeter"],
    hint: "Khi 'mở' thì mạch hở, khi 'đóng' thì mạch kín",
    knowledge: "Công tắc (khóa K) dùng để đóng/ngắt mạch. Khi công tắc mở → mạch hở → không có dòng điện. Khi công tắc đóng → mạch kín → dòng điện chạy."
  },
  {
    image: "💡",
    correctId: "bulb",
    question: "Thiết bị nào biến đổi điện năng thành quang năng?",
    options: ["bulb", "battery", "ammeter", "switch"],
    hint: "Thiết bị phát sáng khi có dòng điện chạy qua",
    knowledge: "Bóng đèn là thiết bị tiêu thụ điện, biến đổi điện năng thành quang năng (và nhiệt năng). Đèn sáng hơn khi cường độ dòng điện qua nó lớn hơn."
  },
  {
    image: "〰️",
    correctId: "wire",
    question: "Thành phần nào dùng để kết nối các thiết bị tạo thành mạch kín?",
    options: ["wire", "switch", "resistor", "voltmeter"],
    hint: "Thành phần này có điện trở rất nhỏ, coi như bằng 0",
    knowledge: "Dây dẫn dùng để nối các thiết bị trong mạch điện. Dây dẫn lý tưởng có điện trở bằng 0. Trong thực tế, dây đồng được dùng phổ biến nhờ điện trở suất nhỏ."
  },
  {
    image: "⚡⚡",
    correctId: "resistor",
    question: "Hai điện trở mắc NỐI TIẾP thì điện trở tương đương bằng?",
    options: ["resistor", "ammeter", "voltmeter", "battery"],
    hint: "R_tđ = R₁ + R₂",
    knowledge: "Điện trở nối tiếp: R_tđ = R₁ + R₂. Cường độ dòng điện qua mỗi điện trở bằng nhau: I = I₁ = I₂. Hiệu điện thế: U = U₁ + U₂."
  },
];

// ── CIRCUIT CHALLENGES ──
const CIRCUIT_CHALLENGES = [
  {
    id: 1,
    title: "Mạch đơn giản",
    desc: "Lắp mạch gồm: Pin → Công tắc → Bóng đèn",
    difficulty: "Dễ",
    diffColor: T.green,
    required: ["battery", "switch", "bulb", "wire"],
    slots: [
      { id: "s1", label: "Nguồn điện", expect: "battery", x: 15, y: 30 },
      { id: "s2", label: "Công tắc", expect: "switch", x: 42, y: 30 },
      { id: "s3", label: "Bóng đèn", expect: "bulb", x: 70, y: 30 },
    ],
    reward: 10,
    theory: "Mạch điện đơn giản gồm: nguồn điện, dây dẫn, công tắc và thiết bị tiêu thụ. Dòng điện chạy từ cực (+) qua mạch ngoài về cực (−)."
  },
  {
    id: 2,
    title: "Đo cường độ dòng điện",
    desc: "Lắp mạch có Ampe kế đo I qua bóng đèn",
    difficulty: "Trung bình",
    diffColor: T.gold,
    required: ["battery", "ammeter", "bulb", "wire"],
    slots: [
      { id: "s1", label: "Nguồn", expect: "battery", x: 10, y: 30 },
      { id: "s2", label: "Ampe kế", expect: "ammeter", x: 35, y: 30 },
      { id: "s3", label: "Bóng đèn", expect: "bulb", x: 60, y: 30 },
    ],
    reward: 15,
    theory: "Ampe kế mắc NỐI TIẾP với đoạn mạch cần đo. Chốt (+) của ampe kế nối với cực (+) của nguồn. Đơn vị: Ampe (A)."
  },
  {
    id: 3,
    title: "Đo hiệu điện thế",
    desc: "Lắp Vôn kế SONG SONG với điện trở để đo U",
    difficulty: "Trung bình",
    diffColor: T.gold,
    required: ["battery", "resistor", "voltmeter", "wire"],
    slots: [
      { id: "s1", label: "Nguồn", expect: "battery", x: 10, y: 30 },
      { id: "s2", label: "Điện trở", expect: "resistor", x: 40, y: 20 },
      { id: "s3", label: "Vôn kế (//)", expect: "voltmeter", x: 40, y: 50 },
    ],
    reward: 15,
    theory: "Vôn kế mắc SONG SONG với đoạn mạch cần đo hiệu điện thế. Chốt (+) nối phía cực (+) nguồn. Đơn vị: Vôn (V)."
  },
  {
    id: 4,
    title: "Mạch nối tiếp 2 điện trở",
    desc: "Lắp 2 điện trở nối tiếp + ampe kế đo dòng",
    difficulty: "Khó",
    diffColor: T.red,
    required: ["battery", "resistor", "resistor", "ammeter"],
    slots: [
      { id: "s1", label: "Nguồn", expect: "battery", x: 8, y: 30 },
      { id: "s2", label: "R₁", expect: "resistor", x: 30, y: 30 },
      { id: "s3", label: "R₂", expect: "resistor", x: 52, y: 30 },
      { id: "s4", label: "Ampe kế", expect: "ammeter", x: 75, y: 30 },
    ],
    reward: 20,
    theory: "Mạch nối tiếp: R_tđ = R₁ + R₂. Dòng điện qua mỗi phần tử bằng nhau: I = I₁ = I₂. Hiệu điện thế: U = U₁ + U₂."
  },
  {
    id: 5,
    title: "Mạch song song + đo đạc",
    desc: "Lắp 2 điện trở song song, ampe kế đo I tổng",
    difficulty: "Khó",
    diffColor: T.red,
    required: ["battery", "resistor", "resistor", "ammeter"],
    slots: [
      { id: "s1", label: "Nguồn", expect: "battery", x: 8, y: 35 },
      { id: "s2", label: "R₁ (nhánh 1)", expect: "resistor", x: 45, y: 15 },
      { id: "s3", label: "R₂ (nhánh 2)", expect: "resistor", x: 45, y: 55 },
      { id: "s4", label: "Ampe kế (I chính)", expect: "ammeter", x: 80, y: 35 },
    ],
    reward: 25,
    theory: "Mạch song song: 1/R_tđ = 1/R₁ + 1/R₂. HĐT qua mỗi nhánh bằng nhau: U = U₁ = U₂. Dòng điện: I = I₁ + I₂."
  },
];

// ── RESISTOR CALCULATION CHALLENGES ──
const RESISTOR_CHALLENGES = [
  { id: 1, question: "Cho R = 10Ω, U = 20V. Tính I?", answer: 2, unit: "A", formula: "I = U/R = 20/10 = 2A", difficulty: "Dễ" },
  { id: 2, question: "Cho I = 0.5A, R = 100Ω. Tính U?", answer: 50, unit: "V", formula: "U = I×R = 0.5×100 = 50V", difficulty: "Dễ" },
  { id: 3, question: "Cho U = 12V, I = 3A. Tính R?", answer: 4, unit: "Ω", formula: "R = U/I = 12/3 = 4Ω", difficulty: "Dễ" },
  { id: 4, question: "R₁ = 6Ω nối tiếp R₂ = 4Ω. Tính R_tđ?", answer: 10, unit: "Ω", formula: "R_tđ = R₁ + R₂ = 6 + 4 = 10Ω", difficulty: "TB" },
  { id: 5, question: "R₁ = 6Ω song song R₂ = 3Ω. Tính R_tđ?", answer: 2, unit: "Ω", formula: "1/R_tđ = 1/6 + 1/3 = 1/2 → R_tđ = 2Ω", difficulty: "TB" },
  { id: 6, question: "R₁ = 20Ω nt R₂ = 30Ω, U = 10V. Tính I?", answer: 0.2, unit: "A", formula: "R_tđ = 50Ω → I = 10/50 = 0.2A", difficulty: "TB" },
  { id: 7, question: "R₁ = 12Ω // R₂ = 12Ω, U = 6V. Tính I tổng?", answer: 1, unit: "A", formula: "R_tđ = 6Ω → I = 6/6 = 1A", difficulty: "Khó" },
  { id: 8, question: "3 điện trở 9Ω mắc song song. Tính R_tđ?", answer: 3, unit: "Ω", formula: "1/R_tđ = 3×(1/9) = 1/3 → R_tđ = 3Ω", difficulty: "Khó" },
  { id: 9, question: "R₁=10Ω nt R₂=20Ω, U₁=4V. Tính U toàn mạch?", answer: 12, unit: "V", formula: "I = U₁/R₁ = 0.4A → U = I×R_tđ = 0.4×30 = 12V", difficulty: "Khó" },
  { id: 10, question: "R₁=15Ω // R₂=30Ω, I tổng=0.6A. Tính U?", answer: 6, unit: "V", formula: "R_tđ = 10Ω → U = I×R_tđ = 0.6×10 = 6V", difficulty: "Khó" },
];

// ═══════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════
const S = {
  app: {
    fontFamily: FONT, background: `linear-gradient(145deg, ${T.bg} 0%, #0D1F35 50%, ${T.bg} 100%)`,
    minHeight: "100vh", color: T.text, position: "relative", overflow: "hidden",
  },
  stars: {
    position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", zIndex: 0,
  },
  container: {
    maxWidth: 960, margin: "0 auto", padding: "20px 16px", position: "relative", zIndex: 1,
  },
  header: {
    textAlign: "center", marginBottom: 28, padding: "24px 0",
  },
  title: {
    fontSize: 28, fontWeight: 800, color: T.white, margin: 0,
    background: `linear-gradient(135deg, ${T.accent}, ${T.purple})`,
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    letterSpacing: "-0.5px",
  },
  subtitle: {
    fontSize: 13, color: T.textDim, marginTop: 6, letterSpacing: "2px", textTransform: "uppercase",
  },
  statsBar: {
    display: "flex", justifyContent: "center", gap: 20, marginTop: 16, flexWrap: "wrap",
  },
  statBadge: (color) => ({
    background: `${color}15`, border: `1px solid ${color}40`, borderRadius: 20,
    padding: "6px 16px", fontSize: 13, color, fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
  }),
  nav: {
    display: "flex", gap: 8, justifyContent: "center", marginBottom: 24, flexWrap: "wrap",
  },
  navBtn: (active) => ({
    padding: "10px 22px", borderRadius: 12, border: `1.5px solid ${active ? T.accent : T.border}`,
    background: active ? `${T.accent}18` : T.card, color: active ? T.accent : T.textDim,
    fontSize: 14, fontWeight: 600, cursor: "pointer", transition: "all 0.25s",
    fontFamily: FONT, display: "flex", alignItems: "center", gap: 6,
  }),
  card: {
    background: T.card, borderRadius: 16, border: `1px solid ${T.border}`,
    padding: 24, marginBottom: 16, transition: "all 0.3s",
  },
  cardTitle: {
    fontSize: 18, fontWeight: 700, color: T.white, marginBottom: 8,
  },
  cardDesc: {
    fontSize: 13, color: T.textDim, lineHeight: 1.6,
  },
  btn: (color, filled) => ({
    padding: "10px 24px", borderRadius: 10,
    border: filled ? "none" : `1.5px solid ${color}`,
    background: filled ? color : "transparent",
    color: filled ? T.bg : color,
    fontSize: 14, fontWeight: 700, cursor: "pointer", transition: "all 0.2s",
    fontFamily: FONT,
  }),
  btnSmall: (color) => ({
    padding: "6px 14px", borderRadius: 8, border: `1px solid ${color}50`,
    background: `${color}12`, color, fontSize: 12, fontWeight: 600,
    cursor: "pointer", fontFamily: FONT, transition: "all 0.2s",
  }),
  grid: {
    display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12,
  },
  circuitBoard: {
    background: `linear-gradient(180deg, #081420 0%, #0A1A2E 100%)`,
    borderRadius: 16, border: `1px solid ${T.border}`, padding: 20,
    minHeight: 300, position: "relative", marginBottom: 16,
  },
  slot: (filled, correct) => ({
    border: `2px dashed ${correct === true ? T.green : correct === false ? T.red : filled ? T.accent : T.textMuted}`,
    borderRadius: 14, padding: "16px 12px", textAlign: "center",
    background: correct === true ? `${T.green}10` : correct === false ? `${T.red}10` : filled ? `${T.accent}08` : "transparent",
    cursor: filled ? "default" : "pointer", transition: "all 0.3s", minWidth: 110,
    position: "relative",
  }),
  componentPill: (color) => ({
    display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 18px",
    borderRadius: 12, background: `${color}15`, border: `1.5px solid ${color}40`,
    cursor: "grab", transition: "all 0.2s", userSelect: "none", fontSize: 14,
    fontWeight: 600, color, fontFamily: FONT,
  }),
  modal: {
    position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
    background: "rgba(5,10,20,0.85)", backdropFilter: "blur(10px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 999, padding: 16,
  },
  modalBox: {
    background: T.card, borderRadius: 20, border: `1px solid ${T.border}`,
    padding: 32, maxWidth: 480, width: "100%", textAlign: "center",
  },
  progress: (pct, color) => ({
    height: 6, borderRadius: 3, background: `${color}20`, overflow: "hidden", marginTop: 8,
    position: "relative",
  }),
  progressFill: (pct, color) => ({
    height: "100%", width: `${pct}%`, background: color, borderRadius: 3,
    transition: "width 0.5s ease",
  }),
  input: {
    padding: "10px 16px", borderRadius: 10, border: `1.5px solid ${T.border}`,
    background: T.bg, color: T.white, fontSize: 18, fontWeight: 700,
    width: 120, textAlign: "center", fontFamily: FONT, outline: "none",
  },
  tag: (color) => ({
    display: "inline-block", padding: "3px 10px", borderRadius: 6,
    background: `${color}20`, color, fontSize: 11, fontWeight: 700,
  }),
  knowledge: {
    background: `${T.accent}08`, border: `1px solid ${T.accent}25`, borderRadius: 12,
    padding: 16, marginTop: 12, fontSize: 13, lineHeight: 1.7, color: T.textDim,
  },
};

// ═══════════════════════════════════════════════════════════
// PARTICLE BACKGROUND
// ═══════════════════════════════════════════════════════════
function ParticlesBG() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    let w = cvs.width = window.innerWidth;
    let h = cvs.height = window.innerHeight;
    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5, dx: (Math.random() - 0.5) * 0.3,
      dy: (Math.random() - 0.5) * 0.3, o: Math.random() * 0.5 + 0.1,
    }));
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { w = cvs.width = window.innerWidth; h = cvs.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={S.stars} />;
}

// ═══════════════════════════════════════════════════════════
// CONFETTI
// ═══════════════════════════════════════════════════════════
function Confetti({ show }) {
  if (!show) return null;
  const pieces = Array.from({ length: 40 }, (_, i) => {
    const colors = [T.accent, T.gold, T.green, T.purple, T.orange];
    return (
      <div key={i} style={{
        position: "fixed", top: -20, left: `${Math.random() * 100}%`,
        width: 8, height: 8, borderRadius: Math.random() > 0.5 ? "50%" : "2px",
        background: colors[i % colors.length], zIndex: 1000,
        animation: `confettiFall ${1.5 + Math.random() * 2}s ease-in forwards`,
        animationDelay: `${Math.random() * 0.5}s`,
      }} />
    );
  });
  return <>{pieces}</>;
}

// ═══════════════════════════════════════════════════════════
// MODE 1: CIRCUIT BUILDER (Lắp mạch)
// ═══════════════════════════════════════════════════════════
function CircuitBuilder({ onScore }) {
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [slots, setSlots] = useState({});
  const [dragging, setDragging] = useState(null);
  const [results, setResults] = useState(null);
  const [showTheory, setShowTheory] = useState(false);
  const [completed, setCompleted] = useState([]);
  const [totalScore, setTotalScore] = useState(0);

  const challenge = CIRCUIT_CHALLENGES[challengeIdx];

  const handleDragStart = (compId) => { setDragging(compId); };
  const handleDrop = (slotId) => {
    if (!dragging || results) return;
    setSlots(p => ({ ...p, [slotId]: dragging }));
    setDragging(null);
  };
  const handleRemove = (slotId) => {
    if (results) return;
    setSlots(p => { const n = { ...p }; delete n[slotId]; return n; });
  };

  const checkCircuit = () => {
    const r = {};
    let allCorrect = true;
    challenge.slots.forEach(s => {
      const placed = slots[s.id];
      const correct = placed === s.expect;
      r[s.id] = correct;
      if (!correct) allCorrect = false;
    });
    setResults(r);
    if (allCorrect) {
      const newScore = totalScore + challenge.reward;
      setTotalScore(newScore);
      setCompleted(p => [...p, challenge.id]);
      onScore(challenge.reward);
    }
  };

  const nextChallenge = () => {
    if (challengeIdx < CIRCUIT_CHALLENGES.length - 1) {
      setChallengeIdx(i => i + 1);
      setSlots({});
      setResults(null);
      setShowTheory(false);
    }
  };

  const resetChallenge = () => {
    setSlots({});
    setResults(null);
    setShowTheory(false);
  };

  const allFilled = challenge.slots.every(s => slots[s.id]);
  const allCorrect = results && challenge.slots.every(s => results[s.id]);

  // Available components for dragging
  const usedComponents = Object.values(slots);
  const availablePool = [...challenge.required];
  usedComponents.forEach(used => {
    const idx = availablePool.indexOf(used);
    if (idx > -1) availablePool.splice(idx, 1);
  });

  return (
    <div>
      {/* Challenge Header */}
      <div style={{ ...S.card, border: `1px solid ${challenge.diffColor}30` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
              <span style={S.tag(challenge.diffColor)}>{challenge.difficulty}</span>
              <span style={{ fontSize: 13, color: T.textMuted }}>Bài {challenge.id}/{CIRCUIT_CHALLENGES.length}</span>
            </div>
            <div style={S.cardTitle}>{challenge.title}</div>
            <div style={S.cardDesc}>{challenge.desc}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, color: T.textDim }}>Thưởng</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: T.gold }}>+{challenge.reward}⭐</div>
          </div>
        </div>
      </div>

      {/* Circuit Board */}
      <div style={S.circuitBoard}>
        <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 14, textTransform: "uppercase", letterSpacing: 1.5 }}>
          🔬 Bảng mạch — Kéo linh kiện vào đúng vị trí
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
          {challenge.slots.map(slot => {
            const placed = slots[slot.id];
            const comp = placed ? COMPONENTS[placed] : null;
            const isCorrect = results ? results[slot.id] : null;
            return (
              <div
                key={slot.id}
                style={S.slot(!!placed, isCorrect)}
                onClick={() => placed ? handleRemove(slot.id) : null}
                onDragOver={e => e.preventDefault()}
                onDrop={() => handleDrop(slot.id)}
              >
                {placed ? (
                  <div>
                    <div style={{ fontSize: 28, marginBottom: 4 }}>{comp.symbol}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: comp.color }}>{comp.name}</div>
                    {isCorrect === true && <div style={{ color: T.green, fontSize: 11, marginTop: 4 }}>✓ Chính xác</div>}
                    {isCorrect === false && <div style={{ color: T.red, fontSize: 11, marginTop: 4 }}>✗ Sai vị trí</div>}
                    {!results && <div style={{ fontSize: 10, color: T.textMuted, marginTop: 4 }}>Nhấn để gỡ</div>}
                  </div>
                ) : (
                  <div>
                    <div style={{ fontSize: 28, marginBottom: 4, opacity: 0.3 }}>?</div>
                    <div style={{ fontSize: 12, color: T.textMuted }}>{slot.label}</div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Wire connections visual */}
        {allFilled && !results && (
          <div style={{ textAlign: "center", marginTop: 16 }}>
            <div style={{ fontSize: 12, color: T.accent, opacity: 0.8 }}>
              〰️ ─── 〰️ ─── 〰️ ─── 〰️
            </div>
            <div style={{ fontSize: 11, color: T.textMuted, marginTop: 4 }}>Dây dẫn kết nối tự động</div>
          </div>
        )}
      </div>

      {/* Component Tray */}
      {!results && (
        <div style={{ ...S.card, background: `${T.bg}` }}>
          <div style={{ fontSize: 12, color: T.textMuted, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
            🧰 Khay linh kiện — Kéo hoặc nhấn để đặt
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {availablePool.map((compId, i) => {
              const comp = COMPONENTS[compId];
              return (
                <div
                  key={`${compId}-${i}`}
                  style={S.componentPill(comp.color)}
                  draggable
                  onDragStart={() => handleDragStart(compId)}
                  onClick={() => {
                    const emptySlot = challenge.slots.find(s => !slots[s.id]);
                    if (emptySlot) {
                      setSlots(p => ({ ...p, [emptySlot.id]: compId }));
                    }
                  }}
                >
                  <span>{comp.symbol}</span>
                  <span>{comp.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Actions */}
      <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap", marginTop: 8 }}>
        {!results && (
          <>
            <button style={S.btn(T.accent, allFilled)} onClick={checkCircuit} disabled={!allFilled}>
              ⚡ Kiểm tra mạch
            </button>
            <button style={S.btn(T.textDim, false)} onClick={resetChallenge}>
              🔄 Làm lại
            </button>
          </>
        )}
        {results && (
          <>
            <button style={S.btn(T.accent, false)} onClick={() => setShowTheory(!showTheory)}>
              📖 {showTheory ? "Ẩn lý thuyết" : "Xem lý thuyết"}
            </button>
            {!allCorrect && (
              <button style={S.btn(T.gold, true)} onClick={resetChallenge}>
                🔄 Thử lại
              </button>
            )}
            {allCorrect && challengeIdx < CIRCUIT_CHALLENGES.length - 1 && (
              <button style={S.btn(T.green, true)} onClick={nextChallenge}>
                Bài tiếp theo →
              </button>
            )}
          </>
        )}
      </div>

      {/* Result Banner */}
      {results && (
        <div style={{
          ...S.card, marginTop: 16, textAlign: "center",
          border: `1px solid ${allCorrect ? T.green : T.red}40`,
          background: allCorrect ? `${T.green}08` : `${T.red}08`,
        }}>
          {allCorrect ? (
            <>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🎉</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: T.green }}>Mạch hoạt động!</div>
              <div style={{ fontSize: 13, color: T.textDim, marginTop: 4 }}>Tuyệt vời! Bạn đã lắp đúng mạch. +{challenge.reward}⭐</div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 36, marginBottom: 8 }}>🔧</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: T.red }}>Mạch chưa đúng</div>
              <div style={{ fontSize: 13, color: T.textDim, marginTop: 4 }}>Kiểm tra lại vị trí các linh kiện nhé!</div>
            </>
          )}
        </div>
      )}

      {/* Theory Popup */}
      {showTheory && (
        <div style={S.knowledge}>
          <div style={{ fontWeight: 700, color: T.accent, marginBottom: 6 }}>📘 Kiến thức liên quan</div>
          {challenge.theory}
        </div>
      )}

      {/* Progress */}
      <div style={{ marginTop: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: T.textDim }}>
          <span>Tiến độ: {completed.length}/{CIRCUIT_CHALLENGES.length} bài</span>
          <span>Tổng: {totalScore}⭐</span>
        </div>
        <div style={S.progress(0, T.accent)}>
          <div style={S.progressFill((completed.length / CIRCUIT_CHALLENGES.length) * 100, T.accent)} />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// MODE 2: TOOL IDENTIFIER (Nhận diện dụng cụ)
// ═══════════════════════════════════════════════════════════
function ToolIdentifier({ onScore }) {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answered, setAnswered] = useState([]);
  const [showKnowledge, setShowKnowledge] = useState(false);

  const challenge = TOOL_CHALLENGES[idx];
  const isAnswered = selected !== null;
  const isCorrect = selected === challenge.correctId;

  const handleSelect = (optId) => {
    if (isAnswered) return;
    setSelected(optId);
    const correct = optId === challenge.correctId;
    const pts = correct ? (streak >= 2 ? 15 : 10) : 0;
    if (correct) {
      setScore(s => s + pts);
      setStreak(s => s + 1);
      onScore(pts);
    } else {
      setStreak(0);
    }
    setAnswered(p => [...p, { idx, correct }]);
  };

  const next = () => {
    if (idx < TOOL_CHALLENGES.length - 1) {
      setIdx(i => i + 1);
      setSelected(null);
      setShowHint(false);
      setShowKnowledge(false);
    }
  };

  return (
    <div>
      {/* Score Bar */}
      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 16 }}>
        <span style={S.statBadge(T.gold)}>⭐ {score}</span>
        {streak >= 2 && <span style={S.statBadge(T.orange)}>🔥 Streak x{streak}</span>}
        <span style={S.statBadge(T.accent)}>📋 {idx + 1}/{TOOL_CHALLENGES.length}</span>
      </div>

      {/* Question Card */}
      <div style={{ ...S.card, textAlign: "center" }}>
        <div style={{
          width: 100, height: 100, borderRadius: "50%", margin: "0 auto 16px",
          background: `linear-gradient(135deg, ${T.accent}15, ${T.purple}15)`,
          border: `2px solid ${T.accent}30`, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 48,
        }}>
          {challenge.image}
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, color: T.white, marginBottom: 20, lineHeight: 1.5 }}>
          {challenge.question}
        </div>

        {/* Options */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, maxWidth: 420, margin: "0 auto" }}>
          {challenge.options.map(optId => {
            const comp = COMPONENTS[optId];
            const isThis = selected === optId;
            const isRight = optId === challenge.correctId;
            let borderColor = T.border;
            let bg = T.card;
            if (isAnswered) {
              if (isRight) { borderColor = T.green; bg = `${T.green}12`; }
              else if (isThis && !isRight) { borderColor = T.red; bg = `${T.red}12`; }
            } else if (isThis) {
              borderColor = T.accent;
            }
            return (
              <div
                key={optId}
                onClick={() => handleSelect(optId)}
                style={{
                  padding: "14px 10px", borderRadius: 12, border: `1.5px solid ${borderColor}`,
                  background: bg, cursor: isAnswered ? "default" : "pointer",
                  transition: "all 0.2s", textAlign: "center",
                }}
              >
                <div style={{ fontSize: 24, marginBottom: 4 }}>{comp.symbol}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{comp.name}</div>
              </div>
            );
          })}
        </div>

        {/* Hint */}
        {!isAnswered && (
          <button style={{ ...S.btnSmall(T.gold), marginTop: 16 }} onClick={() => setShowHint(true)}>
            💡 Gợi ý
          </button>
        )}
        {showHint && !isAnswered && (
          <div style={{ marginTop: 10, fontSize: 13, color: T.gold, fontStyle: "italic" }}>
            💡 {challenge.hint}
          </div>
        )}

        {/* Result */}
        {isAnswered && (
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: isCorrect ? T.green : T.red }}>
              {isCorrect ? "✓ Chính xác!" : `✗ Sai rồi! Đáp án đúng: ${COMPONENTS[challenge.correctId].name}`}
              {isCorrect && streak >= 2 && <span style={{ color: T.orange }}> 🔥 +15⭐</span>}
              {isCorrect && streak < 2 && <span style={{ color: T.gold }}> +10⭐</span>}
            </div>
            <button style={{ ...S.btnSmall(T.accent), marginTop: 10 }} onClick={() => setShowKnowledge(!showKnowledge)}>
              📘 {showKnowledge ? "Ẩn" : "Xem"} kiến thức
            </button>
            {showKnowledge && (
              <div style={S.knowledge}>{challenge.knowledge}</div>
            )}
          </div>
        )}
      </div>

      {/* Next Button */}
      {isAnswered && idx < TOOL_CHALLENGES.length - 1 && (
        <div style={{ textAlign: "center", marginTop: 12 }}>
          <button style={S.btn(T.accent, true)} onClick={next}>
            Câu tiếp theo →
          </button>
        </div>
      )}

      {/* Final Result */}
      {isAnswered && idx === TOOL_CHALLENGES.length - 1 && (
        <div style={{ ...S.card, textAlign: "center", marginTop: 12, border: `1px solid ${T.gold}30` }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🏆</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: T.gold }}>Hoàn thành!</div>
          <div style={{ fontSize: 14, color: T.textDim, marginTop: 6 }}>
            Bạn đạt {score}⭐ — Đúng {answered.filter(a => a.correct).length}/{TOOL_CHALLENGES.length} câu
          </div>
        </div>
      )}

      {/* Progress */}
      <div style={{ marginTop: 20 }}>
        <div style={S.progress(0, T.purple)}>
          <div style={S.progressFill(((idx + (isAnswered ? 1 : 0)) / TOOL_CHALLENGES.length) * 100, T.purple)} />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// MODE 3: RESISTOR LAB (Tính điện trở)
// ═══════════════════════════════════════════════════════════
function ResistorLab({ onScore }) {
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [showFormula, setShowFormula] = useState(false);
  const [history, setHistory] = useState([]);

  const ch = RESISTOR_CHALLENGES[idx];

  const check = () => {
    const val = parseFloat(input);
    const correct = Math.abs(val - ch.answer) < 0.01;
    setResult(correct);
    const pts = correct ? (ch.difficulty === "Khó" ? 20 : ch.difficulty === "TB" ? 15 : 10) : 0;
    if (correct) {
      setScore(s => s + pts);
      onScore(pts);
    }
    setHistory(p => [...p, { idx, correct }]);
  };

  const next = () => {
    if (idx < RESISTOR_CHALLENGES.length - 1) {
      setIdx(i => i + 1);
      setInput("");
      setResult(null);
      setShowFormula(false);
    }
  };

  const diffColor = ch.difficulty === "Khó" ? T.red : ch.difficulty === "TB" ? T.gold : T.green;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center", gap: 16, marginBottom: 16 }}>
        <span style={S.statBadge(T.gold)}>⭐ {score}</span>
        <span style={S.statBadge(T.accent)}>📋 {idx + 1}/{RESISTOR_CHALLENGES.length}</span>
      </div>

      <div style={{ ...S.card, textAlign: "center" }}>
        <span style={S.tag(diffColor)}>{ch.difficulty}</span>
        <div style={{ fontSize: 18, fontWeight: 700, color: T.white, margin: "16px 0", lineHeight: 1.5 }}>
          {ch.question}
        </div>

        {/* Circuit Visualization */}
        <div style={{
          background: `${T.bg}`, borderRadius: 12, padding: 16, margin: "0 auto 20px",
          maxWidth: 340, border: `1px solid ${T.border}`,
        }}>
          <div style={{ fontSize: 11, color: T.textMuted, marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>
            Sơ đồ mạch điện
          </div>
          <div style={{ fontSize: 20, letterSpacing: 4, color: T.accent }}>
            🔋 ─── ⚡ ─── 🅰️
          </div>
          <div style={{ fontSize: 11, color: T.textDim, marginTop: 6 }}>
            Pin ─── Điện trở ─── Ampe kế
          </div>
        </div>

        {/* Input */}
        {result === null && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <span style={{ fontSize: 14, color: T.textDim }}>Đáp án:</span>
            <input
              type="number"
              step="any"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && input && check()}
              style={S.input}
              placeholder="?"
              autoFocus
            />
            <span style={{ fontSize: 16, fontWeight: 700, color: T.accent }}>{ch.unit}</span>
            <button style={S.btn(T.accent, !!input)} onClick={check} disabled={!input}>
              Kiểm tra
            </button>
          </div>
        )}

        {/* Result */}
        {result !== null && (
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: result ? T.green : T.red, marginBottom: 8 }}>
              {result ? `✓ Chính xác! Đáp án = ${ch.answer} ${ch.unit}` : `✗ Sai! Đáp án đúng: ${ch.answer} ${ch.unit}`}
            </div>
            <button style={S.btnSmall(T.accent)} onClick={() => setShowFormula(!showFormula)}>
              📐 {showFormula ? "Ẩn" : "Xem"} lời giải
            </button>
            {showFormula && (
              <div style={S.knowledge}>
                <div style={{ fontWeight: 700, color: T.accent, marginBottom: 6 }}>📐 Lời giải</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: T.white }}>{ch.formula}</div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Next */}
      {result !== null && idx < RESISTOR_CHALLENGES.length - 1 && (
        <div style={{ textAlign: "center", marginTop: 12 }}>
          <button style={S.btn(T.accent, true)} onClick={next}>Bài tiếp theo →</button>
        </div>
      )}

      {result !== null && idx === RESISTOR_CHALLENGES.length - 1 && (
        <div style={{ ...S.card, textAlign: "center", marginTop: 12, border: `1px solid ${T.gold}30` }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🧮</div>
          <div style={{ fontSize: 20, fontWeight: 800, color: T.gold }}>Hoàn thành Lab Điện trở!</div>
          <div style={{ fontSize: 14, color: T.textDim, marginTop: 6 }}>
            {score}⭐ — Đúng {history.filter(h => h.correct).length}/{RESISTOR_CHALLENGES.length} bài
          </div>
        </div>
      )}

      <div style={{ marginTop: 20 }}>
        <div style={S.progress(0, T.orange)}>
          <div style={S.progressFill(((idx + (result !== null ? 1 : 0)) / RESISTOR_CHALLENGES.length) * 100, T.orange)} />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// COMPLETION MODAL
// ═══════════════════════════════════════════════════════════
function CompletionModal({ score, onClose }) {
  const grade = score >= 150 ? "S" : score >= 100 ? "A" : score >= 60 ? "B" : "C";
  const gradeColor = { S: T.gold, A: T.green, B: T.accent, C: T.textDim }[grade];
  const message = {
    S: "Xuất sắc! Bạn là Kỹ sư điện tương lai! 🏆",
    A: "Giỏi lắm! Kiến thức vững vàng! 🌟",
    B: "Khá tốt! Tiếp tục luyện tập nhé! 💪",
    C: "Cần ôn thêm, đừng nản! Hãy xem lại lý thuyết 📖",
  }[grade];

  return (
    <div style={S.modal} onClick={onClose}>
      <div style={S.modalBox} onClick={e => e.stopPropagation()}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%", margin: "0 auto 16px",
          background: `linear-gradient(135deg, ${gradeColor}, ${gradeColor}80)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36, fontWeight: 900, color: T.bg,
        }}>
          {grade}
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: T.white, marginBottom: 8 }}>
          Kết quả Lab
        </div>
        <div style={{ fontSize: 32, fontWeight: 900, color: T.gold, marginBottom: 8 }}>
          {score} ⭐
        </div>
        <div style={{ fontSize: 14, color: T.textDim, marginBottom: 20, lineHeight: 1.6 }}>
          {message}
        </div>
        <button style={S.btn(T.accent, true)} onClick={onClose}>
          Quay lại Lab
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════
export default function VirtualLab() {
  const [mode, setMode] = useState(null); // null = menu, 'circuit', 'identifier', 'resistor'
  const [totalScore, setTotalScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showComplete, setShowComplete] = useState(false);

  const addScore = useCallback((pts) => {
    setTotalScore(s => s + pts);
    if (pts >= 15) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, []);

  const modes = [
    {
      id: "circuit", icon: "🔌", title: "Lắp Mạch Điện",
      desc: "Kéo thả linh kiện để lắp ráp các mạch điện đúng cách. Từ mạch đơn giản đến mạch nối tiếp, song song.",
      color: T.accent, count: `${CIRCUIT_CHALLENGES.length} bài`,
    },
    {
      id: "identifier", icon: "🔍", title: "Nhận Diện Dụng Cụ",
      desc: "Xác định tên, công dụng và cách mắc các dụng cụ đo lường trong mạch điện.",
      color: T.purple, count: `${TOOL_CHALLENGES.length} câu`,
    },
    {
      id: "resistor", icon: "🧮", title: "Tính Điện Trở",
      desc: "Thực hành tính toán I, U, R với Định luật Ohm. Bao gồm mạch nối tiếp và song song.",
      color: T.orange, count: `${RESISTOR_CHALLENGES.length} bài`,
    },
  ];

  return (
    <div style={S.app}>
      <ParticlesBG />
      <Confetti show={showConfetti} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap');
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        @keyframes pulse { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        input:focus { border-color: ${T.accent} !important; box-shadow: 0 0 0 3px ${T.accent}25; }
        button:hover { opacity: 0.88; transform: translateY(-1px); }
        button:active { transform: scale(0.97); }
        button:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }
      `}</style>

      <div style={S.container}>
        {/* Header */}
        <div style={S.header}>
          <div style={{ fontSize: 13, color: T.textMuted, letterSpacing: 3, marginBottom: 6 }}>ELECTROQUEST</div>
          <h1 style={S.title}>⚡ Phòng Lab Ảo</h1>
          <div style={S.subtitle}>Chương III: Điện — KHTN 9</div>
          <div style={S.statsBar}>
            <span style={S.statBadge(T.gold)}>⭐ {totalScore} điểm</span>
            {mode && <span style={S.statBadge(T.accent)}>🔬 {modes.find(m => m.id === mode)?.title}</span>}
          </div>
        </div>

        {/* Navigation */}
        {mode && (
          <div style={S.nav}>
            <button style={S.navBtn(false)} onClick={() => setMode(null)}>
              ← Menu chính
            </button>
            {modes.map(m => (
              <button key={m.id} style={S.navBtn(mode === m.id)} onClick={() => setMode(m.id)}>
                {m.icon} {m.title}
              </button>
            ))}
          </div>
        )}

        {/* Menu */}
        {!mode && (
          <div style={{ animation: "slideUp 0.5s ease" }}>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 14, color: T.textDim, lineHeight: 1.7, maxWidth: 520, margin: "0 auto" }}>
                Chào mừng đến Phòng Lab Ảo! Hãy chọn một hoạt động thực hành bên dưới để bắt đầu khám phá thế giới mạch điện.
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
              {modes.map(m => (
                <div
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  style={{
                    ...S.card, cursor: "pointer", textAlign: "center",
                    border: `1px solid ${m.color}25`, position: "relative", overflow: "hidden",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${m.color}60`; e.currentTarget.style.background = T.cardHover; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = `${m.color}25`; e.currentTarget.style.background = T.card; }}
                >
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: 3,
                    background: `linear-gradient(90deg, ${m.color}, ${m.color}40)`,
                  }} />
                  <div style={{ fontSize: 42, marginBottom: 12, marginTop: 8 }}>{m.icon}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: T.white, marginBottom: 6 }}>{m.title}</div>
                  <div style={{ fontSize: 13, color: T.textDim, lineHeight: 1.6, marginBottom: 12, minHeight: 52 }}>
                    {m.desc}
                  </div>
                  <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
                    <span style={S.tag(m.color)}>{m.count}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Info */}
            <div style={{ ...S.card, marginTop: 24, display: "flex", flexWrap: "wrap", gap: 20, justifyContent: "center" }}>
              {[
                { icon: "🎯", label: "Mục tiêu", value: "Thực hành lắp mạch, nhận diện dụng cụ, tính toán điện trở" },
                { icon: "📚", label: "Kiến thức", value: "Bài 11, 12, 13 — Chương III: Điện" },
                { icon: "⭐", label: "Gamification", value: "Điểm, streak, badge cho mỗi bài hoàn thành" },
              ].map(info => (
                <div key={info.label} style={{ flex: "1 1 200px", textAlign: "center" }}>
                  <div style={{ fontSize: 24, marginBottom: 4 }}>{info.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: T.accent, marginBottom: 4 }}>{info.label}</div>
                  <div style={{ fontSize: 12, color: T.textDim, lineHeight: 1.5 }}>{info.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modes */}
        {mode === "circuit" && <CircuitBuilder onScore={addScore} />}
        {mode === "identifier" && <ToolIdentifier onScore={addScore} />}
        {mode === "resistor" && <ResistorLab onScore={addScore} />}
      </div>
    </div>
  );
}
