import { useState, useRef, useEffect } from "react";

const SUGGESTIONS = [
  "Định luật Ôm là gì?",
  "Điện trở là gì?",
  "So sánh mạch nối tiếp và song song",
  "Công suất điện là gì?",
  "Điện năng tiêu thụ là gì?",
  "Cách tính tiền điện?",
  "Làm sao để tiết kiệm điện?",
  "An toàn điện cần chú ý điều gì?"
];

const C = {
  bg: "#070E1A",
  card: "#0E1A2E",
  border: "rgba(77,168,255,0.1)",
  primary: "#4DA8FF",
  accent: "#5EEBC2",
  error: "#FF6B6B",
  text: "#E2E8F0",
  dim: "#5A7A9B",
  userBubble: "#1a3a5c",
  aiBubble: "#122240"
};

const KNOWLEDGE = [
  {
    keywords: ["ohm", "ôm", "định luật ôm", "i = u/r", "u/r"],
    answer: `Định luật Ôm cho biết: **cường độ dòng điện chạy qua dây dẫn tỉ lệ thuận với hiệu điện thế đặt vào hai đầu dây và tỉ lệ nghịch với điện trở của dây**.

Công thức chính:

**I = U / R**

Trong đó:
- **I** là cường độ dòng điện, đơn vị ampe (A)
- **U** là hiệu điện thế, đơn vị vôn (V)
- **R** là điện trở, đơn vị ôm (Ω)

Ví dụ: Nếu U = 12V, R = 6Ω thì I = 12 / 6 = **2A**.`
  },
  {
    keywords: ["điện trở", "dien tro", "r là gì", "đơn vị điện trở"],
    answer: `**Điện trở** là đại lượng cho biết mức độ cản trở dòng điện của vật dẫn.

Điện trở càng lớn thì dòng điện chạy qua càng nhỏ nếu hiệu điện thế không đổi.

Kí hiệu: **R**

Đơn vị: **ôm (Ω)**

Một số đổi đơn vị:
- 1 kΩ = 1000 Ω
- 1 MΩ = 1 000 000 Ω`
  },
  {
    keywords: ["nối tiếp", "noi tiep", "mạch nối tiếp"],
    answer: `**Mạch nối tiếp** là mạch trong đó các thiết bị được mắc liên tiếp trên cùng một đường đi của dòng điện.

Đặc điểm:
- **I = I₁ = I₂**
- **U = U₁ + U₂**
- **Rtd = R₁ + R₂**

Nếu một thiết bị bị hỏng, cả mạch có thể bị ngắt.`
  },
  {
    keywords: ["song song", "mạch song song"],
    answer: `**Mạch song song** là mạch có nhiều nhánh, dòng điện có thể đi qua nhiều đường khác nhau.

Đặc điểm:
- **U = U₁ = U₂**
- **I = I₁ + I₂**
- Với hai điện trở song song: **Rtd = R₁R₂ / (R₁ + R₂)**

Thiết bị điện trong gia đình thường mắc song song để hoạt động độc lập.`
  },
  {
    keywords: ["công suất", "cong suat", "p =", "p là gì"],
    answer: `**Công suất điện** cho biết thiết bị tiêu thụ điện năng nhanh hay chậm.

Công thức:

**P = U × I**

Trong đó:
- **P** là công suất, đơn vị oát (W)
- **U** là hiệu điện thế, đơn vị vôn (V)
- **I** là cường độ dòng điện, đơn vị ampe (A)

Công thức mở rộng:
- **P = I²R**
- **P = U²/R**`
  },
  {
    keywords: ["điện năng", "dien nang", "kwh", "tiền điện", "tính tiền điện"],
    answer: `**Điện năng tiêu thụ** là lượng điện mà thiết bị sử dụng trong một khoảng thời gian.

Công thức:

**A = P × t**

Nếu P tính bằng kW và t tính bằng giờ thì A có đơn vị là **kWh**.

Ví dụ: Bóng đèn 100W = 0,1kW dùng trong 5 giờ:

A = 0,1 × 5 = **0,5 kWh**.`
  },
  {
    keywords: ["tiết kiệm điện", "tiet kiem dien", "tiết kiệm"],
    answer: `Một số cách tiết kiệm điện:

- Tắt thiết bị khi không sử dụng.
- Dùng đèn LED thay cho đèn sợi đốt.
- Không mở tủ lạnh quá lâu.
- Dùng điều hòa ở mức hợp lí.
- Chọn thiết bị có nhãn tiết kiệm năng lượng.

Ghi nhớ: Muốn giảm điện năng tiêu thụ thì cần giảm **công suất P** hoặc giảm **thời gian sử dụng t**.`
  },
  {
    keywords: ["an toàn điện", "an toan dien", "cầu chì", "aptomat", "điện giật"],
    answer: `Một số nguyên tắc an toàn điện:

- Không chạm vào dây điện trần hoặc ổ điện khi tay ướt.
- Ngắt nguồn điện trước khi sửa thiết bị.
- Không tự ý sửa điện nếu không có người lớn hoặc người có chuyên môn hỗ trợ.
- Dùng cầu chì hoặc aptomat để bảo vệ mạch khi dòng điện quá lớn.

Cầu chì hoạt động dựa trên tác dụng nhiệt của dòng điện.`
  }
];

export default function AIMentor() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Xin chào! Mình là **AI Mentor** của Chương III: Điện ⚡\n\nMình có thể giúp em:\n- Giải thích kiến thức\n- Hướng dẫn giải bài tập từng bước\n- Gợi ý khi em làm sai trong game\n\nEm muốn hỏi gì nào?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const getMentorAnswer = (question) => {
    const q = question.toLowerCase();

    const found = KNOWLEDGE.find((item) =>
      item.keywords.some((keyword) => q.includes(keyword))
    );

    if (found) return found.answer;

    return `Mình có thể hỗ trợ em các nội dung chính của Chương III: Điện, gồm:

- Định luật Ôm
- Điện trở
- Mạch nối tiếp
- Mạch song song
- Công suất điện
- Điện năng tiêu thụ
- An toàn điện

Em có thể hỏi ví dụ: **Định luật Ôm là gì?**, **So sánh mạch nối tiếp và song song**, hoặc **Tính công suất khi U = 220V, I = 2A**.`;
  };

  const sendMessage = (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const aiText = getMentorAnswer(userMsg);
      setMessages((prev) => [...prev, { role: "assistant", content: aiText }]);
      setLoading(false);
      inputRef.current?.focus();
    }, 400);
  };

  const renderMarkdown = (text) => {
    return text.split("\n").map((line, i) => {
      let html = line.replace(/\*\*(.*?)\*\*/g, '<strong style="color:#5EEBC2">$1</strong>');

      if (html.startsWith("- ")) {
        html = `<span style="color:#4DA8FF;margin-right:6px">•</span>${html.slice(2)}`;
        return <div key={i} style={{ paddingLeft: 8, marginBottom: 3 }} dangerouslySetInnerHTML={{ __html: html }} />;
      }

      if (html.trim() === "") return <div key={i} style={{ height: 8 }} />;

      return <div key={i} style={{ marginBottom: 3 }} dangerouslySetInnerHTML={{ __html: html }} />;
    });
  };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: C.bg, color: C.text, fontFamily: "'Be Vietnam Pro',-apple-system,'Segoe UI',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800;900&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: rgba(77,168,255,0.2); border-radius: 3px; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:0.4; } 50% { opacity:1; } }
        input:focus { outline: none; }
      `}</style>

      <div style={{
        padding: "14px 20px",
        background: "rgba(14,26,46,0.95)",
        borderBottom: `1px solid ${C.border}`,
        display: "flex",
        alignItems: "center",
        gap: 12
      }}>
        <div style={{
          width: 40,
          height: 40,
          borderRadius: 12,
          background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20
        }}>
          ⚡
        </div>

        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 16, fontWeight: 800 }}>AI Mentor</h1>
          <p style={{ fontSize: 11, color: C.dim }}>Chương III: Điện · KHTN 9</p>
        </div>

        <div style={{
          padding: "4px 10px",
          borderRadius: 8,
          fontSize: 10,
          fontWeight: 700,
          background: "rgba(94,235,194,0.1)",
          color: C.accent,
          border: "1px solid rgba(94,235,194,0.2)"
        }}>
          Trực tuyến
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", justifyContent: msg.role === "user" ? "flex-end" : "flex-start", animation: "fadeIn 0.3s ease" }}>
            {msg.role === "assistant" && (
              <div style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                marginRight: 8,
                marginTop: 2,
                background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14
              }}>
                ⚡
              </div>
            )}

            <div style={{
              maxWidth: "80%",
              padding: "12px 16px",
              borderRadius: msg.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
              background: msg.role === "user" ? C.userBubble : C.aiBubble,
              border: `1px solid ${msg.role === "user" ? "rgba(77,168,255,0.2)" : C.border}`,
              fontSize: 13,
              lineHeight: 1.6
            }}>
              {msg.role === "assistant" ? renderMarkdown(msg.content) : msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{
              width: 30,
              height: 30,
              borderRadius: 10,
              background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              ⚡
            </div>
            <div style={{
              padding: "12px 18px",
              borderRadius: "16px 16px 16px 4px",
              background: C.aiBubble,
              border: `1px solid ${C.border}`,
              display: "flex",
              gap: 5
            }}>
              {[0, 1, 2].map((j) => (
                <div key={j} style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: C.primary,
                  animation: `pulse 1s ${j * 0.2}s ease-in-out infinite`
                }} />
              ))}
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {messages.length <= 2 && (
        <div style={{ padding: "0 16px 8px", display: "flex", gap: 6, flexWrap: "wrap" }}>
          {SUGGESTIONS.slice(0, 4).map((s, i) => (
            <button
              key={i}
              onClick={() => sendMessage(s)}
              style={{
                padding: "6px 12px",
                borderRadius: 16,
                fontSize: 11,
                fontWeight: 600,
                background: "rgba(77,168,255,0.08)",
                border: "1px solid rgba(77,168,255,0.2)",
                color: C.primary,
                cursor: "pointer"
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div style={{ padding: "12px 16px", borderTop: `1px solid ${C.border}`, background: "rgba(14,26,46,0.95)" }}>
        <div style={{
          display: "flex",
          gap: 8,
          alignItems: "center",
          background: C.card,
          borderRadius: 14,
          padding: "4px 4px 4px 16px",
          border: `1px solid ${C.border}`
        }}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Hỏi về kiến thức điện..."
            disabled={loading}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              color: C.text,
              fontSize: 13
            }}
          />

          <button
            onClick={() => sendMessage()}
            disabled={loading || !input.trim()}
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              border: "none",
              background: input.trim() ? "linear-gradient(135deg, #4DA8FF, #5EEBC2)" : "rgba(255,255,255,0.05)",
              color: input.trim() ? "#000" : C.dim,
              fontSize: 16,
              fontWeight: 800,
              cursor: input.trim() ? "pointer" : "default"
            }}
          >
            ↑
          </button>
        </div>

        <p style={{ textAlign: "center", fontSize: 10, color: C.dim, marginTop: 8 }}>
          AI Mentor · ElectroQuest · THCS Đặng Thai Mai
        </p>
      </div>
    </div>
  );
}