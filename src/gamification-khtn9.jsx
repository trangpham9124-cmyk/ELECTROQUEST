import { useState, useEffect, useCallback, useRef, useMemo } from "react";

// ═══════════════════════════════════════════════════════════════
// ⚡ ELECTROQUEST - Interactive Learning: Chapter III Electricity
// KHTN 9 - THCS Dang Thai Mai
// ═══════════════════════════════════════════════════════════════

// ── QUESTION TYPES ──
const QT = {
  MCQ: "mcq",           // Trắc nghiệm 4 đáp án
  TF: "tf",             // Đúng / Sai
  MATCH: "match",       // Sắp xếp / Nhận biết (drag-drop match)
  CIRCUIT: "circuit",   // Lắp mạch điện (drag components)
  DRAW: "draw",         // Vẽ/hoàn thành mạch điện
  VIDEO: "video",       // Trắc nghiệm kèm video AI
};

// ── ROUND CONFIG ──
const ROUNDS = [
  { id: 1, title: "Điện trở · Định luật Ohm", subtitle: "Bài 11", icon: "⚡", gradient: "linear-gradient(135deg, #FF6B35, #F7931E)", count: 15, pass: 10 },
  { id: 2, title: "Mạch nối tiếp & Song song", subtitle: "Bài 12", icon: "🔌", gradient: "linear-gradient(135deg, #2EC4B6, #20A4F3)", count: 15, pass: 10 },
  { id: 3, title: "Năng lượng & Công suất điện", subtitle: "Bài 13", icon: "💡", gradient: "linear-gradient(135deg, #9B5DE5, #F15BB5)", count: 15, pass: 10 },
  { id: 4, title: "Tổng hợp Chương III: Điện", subtitle: "Final Round", icon: "🏆", gradient: "linear-gradient(135deg, #FF006E, #FFD60A)", count: 20, pass: 14 },
];

// ═══════════════════════════════════════════════════════════════
// QUESTION BANKS (50 per round)
// ═══════════════════════════════════════════════════════════════

const QUESTIONS = {
  // ─── ROUND 1: Bài 11 - Điện trở, Định luật Ohm ───
  1: [
    // MCQ (18 câu)
    { type: QT.MCQ, q: "Đơn vị đo điện trở là gì?", opts: ["Ôm (Ω)", "Vôn (V)", "Ampe (A)", "Oát (W)"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Công thức định luật Ohm là?", opts: ["I = U/R", "U = I/R", "R = I/U", "I = R×U"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Điện trở có tác dụng gì trong mạch điện?", opts: ["Cản trở dòng điện", "Tăng cường dòng điện", "Tạo ra dòng điện", "Lưu trữ điện năng"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "1 kΩ bằng bao nhiêu Ω?", opts: ["1000 Ω", "100 Ω", "10 Ω", "10000 Ω"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Cường độ dòng điện tỉ lệ thuận với đại lượng nào?", opts: ["Hiệu điện thế", "Điện trở", "Công suất", "Điện năng"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Dụng cụ nào dùng để đo cường độ dòng điện?", opts: ["Ampe kế", "Vôn kế", "Ôm kế", "Oát kế"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Đặt U = 12V vào R = 6Ω. Cường độ dòng điện là?", opts: ["2A", "72A", "0.5A", "18A"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "I = 0.5A qua R = 10Ω. Hiệu điện thế hai đầu là?", opts: ["5V", "20V", "0.05V", "50V"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "U = 6V, I = 0.3A. Giá trị điện trở là?", opts: ["20Ω", "1.8Ω", "2Ω", "18Ω"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Tăng R lên 3 lần (U không đổi), I sẽ?", opts: ["Giảm 3 lần", "Tăng 3 lần", "Không đổi", "Giảm 9 lần"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Công thức tính R theo chiều dài và tiết diện?", opts: ["R = ρ·l/S", "R = ρ·S/l", "R = l·S/ρ", "R = ρ/(l·S)"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Đồ thị I theo U của dây dẫn có dạng?", opts: ["Đường thẳng qua gốc O", "Đường cong", "Song song trục hoành", "Parabol"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Đèn xe máy R = 12Ω, I = 0.5A. Hiệu điện thế?", opts: ["6V", "24V", "12V", "0.5V"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Dây dẫn R = 20Ω kéo dài gấp đôi (thể tích không đổi). R mới?", opts: ["80Ω", "40Ω", "10Ω", "20Ω"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Dây nichrome 2m, S = 0.5mm², ρ = 1.1×10⁻⁶ Ωm. R = ?", opts: ["4.4Ω", "44Ω", "0.44Ω", "440Ω"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "R₁ = 10Ω. U tăng từ 3V lên 9V. I tăng thêm?", opts: ["0.6A", "0.3A", "0.9A", "1.2A"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Dây đồng 100m, R = 1.7Ω, ρ = 1.7×10⁻⁸ Ωm. Tiết diện?", opts: ["1mm²", "0.1mm²", "10mm²", "0.01mm²"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Vòng màu: Nâu-Đen-Đỏ-Vàng kim. Giá trị R?", opts: ["1000Ω ± 5%", "100Ω ± 5%", "10000Ω ± 5%", "10Ω ± 5%"], ans: 0, diff: 3 },
    // TRUE/FALSE (12 câu)
    { type: QT.TF, q: "Điện trở càng lớn thì dòng điện đi qua càng nhỏ (cùng U).", ans: true, diff: 1 },
    { type: QT.TF, q: "Đơn vị đo cường độ dòng điện là Vôn (V).", ans: false, diff: 1 },
    { type: QT.TF, q: "Khi U tăng 2 lần (R không đổi), I cũng tăng 2 lần.", ans: true, diff: 1 },
    { type: QT.TF, q: "Cường độ dòng điện tỉ lệ thuận với điện trở.", ans: false, diff: 1 },
    { type: QT.TF, q: "Điện trở suất phụ thuộc vào bản chất chất làm dây dẫn.", ans: true, diff: 2 },
    { type: QT.TF, q: "Dây dẫn càng dài thì điện trở càng nhỏ.", ans: false, diff: 2 },
    { type: QT.TF, q: "Dây dẫn tiết diện càng lớn thì điện trở càng nhỏ.", ans: true, diff: 2 },
    { type: QT.TF, q: "Tỉ số U/I của một dây dẫn luôn thay đổi.", ans: false, diff: 2 },
    { type: QT.TF, q: "Nhiệt độ tăng thì điện trở kim loại giảm.", ans: false, diff: 2 },
    { type: QT.TF, q: "Biến trở dùng để thay đổi cường độ dòng điện trong mạch.", ans: true, diff: 2 },
    { type: QT.TF, q: "Cắt đôi dây dẫn, mỗi nửa có điện trở bằng nửa ban đầu.", ans: true, diff: 3 },
    { type: QT.TF, q: "Bạc có điện trở suất lớn hơn đồng.", ans: false, diff: 3 },
    // MATCH (8 câu) - Nối đúng
    { type: QT.MATCH, q: "Nối đại lượng vật lý với đơn vị đo tương ứng:", left: ["Điện trở", "Hiệu điện thế", "Cường độ dòng điện", "Điện trở suất"], right: ["Ω", "V", "A", "Ωm"], ans: [0, 1, 2, 3], diff: 1 },
    { type: QT.MATCH, q: "Nối kí hiệu với đại lượng:", left: ["R", "U", "I", "ρ"], right: ["Điện trở", "Hiệu điện thế", "Cường độ dòng điện", "Điện trở suất"], ans: [0, 1, 2, 3], diff: 1 },
    { type: QT.MATCH, q: "Nối dụng cụ đo với chức năng:", left: ["Ampe kế", "Vôn kế", "Ôm kế", "Biến trở"], right: ["Đo I", "Đo U", "Đo R", "Thay đổi R"], ans: [0, 1, 2, 3], diff: 1 },
    { type: QT.MATCH, q: "Nối vật liệu với tính chất dẫn điện (tốt → kém):", left: ["Bạc", "Đồng", "Nhôm", "Sắt"], right: ["Tốt nhất", "Rất tốt", "Tốt", "Trung bình"], ans: [0, 1, 2, 3], diff: 2 },
    { type: QT.MATCH, q: "Nối công thức với ý nghĩa:", left: ["I = U/R", "R = U/I", "U = I×R", "R = ρl/S"], right: ["Tính I", "Tính R từ U,I", "Tính U", "Tính R từ dây dẫn"], ans: [0, 1, 2, 3], diff: 2 },
    { type: QT.MATCH, q: "Nối yếu tố với ảnh hưởng đến R:", left: ["Chiều dài tăng", "Tiết diện tăng", "ρ tăng", "Nhiệt độ tăng"], right: ["R tăng", "R giảm", "R tăng", "R tăng (kim loại)"], ans: [0, 1, 2, 3], diff: 2 },
    { type: QT.MATCH, q: "Ghép đúng giá trị:", left: ["U=12V, R=6Ω → I=?", "I=2A, R=5Ω → U=?", "U=9V, I=3A → R=?", "U=24V, R=8Ω → I=?"], right: ["2A", "10V", "3Ω", "3A"], ans: [0, 1, 2, 3], diff: 3 },
    { type: QT.MATCH, q: "Nối đúng hệ số nhân:", left: ["1 kΩ", "1 MΩ", "1 mA", "1 mV"], right: ["10³ Ω", "10⁶ Ω", "10⁻³ A", "10⁻³ V"], ans: [0, 1, 2, 3], diff: 2 },
    // CIRCUIT (6 câu) - Kéo thả linh kiện vào mạch
    { type: QT.CIRCUIT, q: "Hoàn thành mạch đo cường độ dòng điện qua điện trở R:", components: ["Nguồn điện", "Ampe kế", "Điện trở R", "Công tắc"], slots: ["slot1", "slot2", "slot3", "slot4"], correctOrder: [0, 3, 2, 1], hint: "Ampe kế mắc nối tiếp với R", diff: 1 },
    { type: QT.CIRCUIT, q: "Sắp xếp mạch đo hiệu điện thế hai đầu R:", components: ["Nguồn điện", "Vôn kế", "Điện trở R", "Công tắc"], slots: ["slot1", "slot2", "slot3", "slot4"], correctOrder: [0, 3, 2, 1], hint: "Vôn kế mắc song song với R", diff: 2 },
    { type: QT.CIRCUIT, q: "Xây dựng mạch điện đơn giản gồm nguồn, công tắc, đèn:", components: ["Pin 🔋", "Công tắc 🔘", "Bóng đèn 💡", "Dây nối 〰️"], slots: ["Nguồn", "Điều khiển", "Tải", "Kết nối"], correctOrder: [0, 1, 2, 3], hint: "Sắp xếp theo thứ tự trong mạch kín", diff: 1 },
    { type: QT.CIRCUIT, q: "Sắp xếp bước thí nghiệm đo điện trở bằng V-A:", components: ["Mắc mạch theo sơ đồ", "Đọc số Ampe kế & Vôn kế", "Tính R = U/I", "Lặp lại 3 lần, tính trung bình"], slots: ["Bước 1", "Bước 2", "Bước 3", "Bước 4"], correctOrder: [0, 1, 2, 3], hint: "Thứ tự thực hiện thí nghiệm", diff: 2 },
    { type: QT.CIRCUIT, q: "Sắp xếp từ điện trở suất nhỏ nhất đến lớn nhất:", components: ["Bạc (Ag)", "Đồng (Cu)", "Nhôm (Al)", "Sắt (Fe)"], slots: ["Nhỏ nhất", "Thứ 2", "Thứ 3", "Lớn nhất"], correctOrder: [0, 1, 2, 3], hint: "Bạc dẫn điện tốt nhất", diff: 2 },
    { type: QT.CIRCUIT, q: "Sắp xếp các bước xác định điện trở bằng vòng màu:", components: ["Đọc vòng 1 (hàng chục)", "Đọc vòng 2 (hàng đơn vị)", "Đọc vòng 3 (hệ số nhân)", "Đọc vòng 4 (sai số)"], slots: ["Bước 1", "Bước 2", "Bước 3", "Bước 4"], correctOrder: [0, 1, 2, 3], hint: "Đọc từ trái sang phải", diff: 3 },
    // VIDEO (6 câu) - MCQ với video placeholder
    { type: QT.VIDEO, q: "Xem video thí nghiệm: Khi tăng điện trở trong mạch, độ sáng đèn thay đổi thế nào?", videoPlaceholder: "🎬 Video: Thí nghiệm thay đổi điện trở", opts: ["Đèn sáng yếu hơn", "Đèn sáng mạnh hơn", "Đèn không thay đổi", "Đèn nhấp nháy"], ans: 0, diff: 1 },
    { type: QT.VIDEO, q: "Xem video: Biến trở được sử dụng như thế nào trong thực tế?",  videoPlaceholder: "🎬 Video: Ứng dụng biến trở", opts: ["Điều chỉnh âm lượng/độ sáng", "Tạo ra dòng điện", "Đo nhiệt độ", "Lưu trữ năng lượng"], ans: 0, diff: 2 },
    { type: QT.VIDEO, q: "Xem video thí nghiệm: Đồ thị I-U của dây dẫn có dạng gì?", videoPlaceholder: "🎬 Video: Đồ thị I-U", opts: ["Đường thẳng qua gốc O", "Đường cong", "Đường nằm ngang", "Đường gấp khúc"], ans: 0, diff: 2 },
    { type: QT.VIDEO, q: "Xem video: Tại sao dây tóc bóng đèn làm bằng vonfram?", videoPlaceholder: "🎬 Video: Vật liệu dây tóc đèn", opts: ["Vonfram có nhiệt độ nóng chảy rất cao", "Vonfram rẻ nhất", "Vonfram dẫn điện tốt nhất", "Vonfram nhẹ nhất"], ans: 0, diff: 2 },
    { type: QT.VIDEO, q: "Xem video: Dây điện cao áp thường dùng vật liệu gì và tại sao?", videoPlaceholder: "🎬 Video: Dây điện cao áp", opts: ["Nhôm — nhẹ, giá rẻ", "Đồng — dẫn tốt nhất", "Vàng — không gỉ", "Sắt — bền nhất"], ans: 0, diff: 3 },
    { type: QT.VIDEO, q: "Xem video: Cầu chì hoạt động dựa trên nguyên tắc nào?", videoPlaceholder: "🎬 Video: Nguyên lý cầu chì", opts: ["Dây chì nóng chảy khi I quá lớn", "Dây chì dãn ra khi nóng", "Dây chì phát sáng khi có điện", "Dây chì tạo từ trường"], ans: 0, diff: 3 },
  ],

  // ─── ROUND 2: Bài 12 - Mạch nối tiếp & Song song ───
  2: [
    // MCQ
    { type: QT.MCQ, q: "Trong mạch nối tiếp, I có đặc điểm gì?", opts: ["Bằng nhau tại mọi điểm", "Khác nhau tại mọi điểm", "Tăng dần", "Giảm dần"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Trong mạch song song, U có đặc điểm gì?", opts: ["Bằng nhau giữa các nhánh", "Khác nhau", "Bằng tổng", "Bằng 0"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Công thức R tương đương mạch nối tiếp?", opts: ["Rtđ = R₁ + R₂", "1/Rtđ = 1/R₁ + 1/R₂", "Rtđ = R₁×R₂", "Rtđ = R₁-R₂"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Công thức R tương đương 2 R song song?", opts: ["R₁R₂/(R₁+R₂)", "R₁+R₂", "R₁×R₂", "R₁/R₂"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "1 đèn trong mạch nối tiếp cháy, đèn khác?", opts: ["Tắt hết", "Vẫn sáng", "Sáng hơn", "Sáng yếu"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "1 đèn trong mạch song song cháy, đèn khác?", opts: ["Vẫn sáng", "Tắt hết", "Sáng hơn", "Sáng yếu"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "R₁=4Ω nt R₂=6Ω. Rtđ = ?", opts: ["10Ω", "2.4Ω", "24Ω", "1Ω"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "R₁=4Ω // R₂=12Ω. Rtđ = ?", opts: ["3Ω", "16Ω", "48Ω", "8Ω"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "R₁=3Ω nt R₂=6Ω, U=18V. I = ?", opts: ["2A", "3A", "6A", "9A"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "2 điện trở 6Ω mắc song song. Rtđ = ?", opts: ["3Ω", "12Ω", "6Ω", "36Ω"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "R₁=5Ω nt R₂=15Ω, U=40V. U qua R₁?", opts: ["10V", "30V", "20V", "8V"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "3 điện trở 6Ω mắc song song. Rtđ = ?", opts: ["2Ω", "18Ω", "6Ω", "3Ω"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "R₁=4Ω // R₂=12Ω, I chính=4A. I qua R₁?", opts: ["3A", "1A", "2A", "4A"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "R₁ nt (R₂//R₃), R₁=R₂=R₃=6Ω. Rtđ?", opts: ["9Ω", "2Ω", "18Ω", "6Ω"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "R₁//R₂, R₁=12Ω, Rtđ=4Ω. R₂=?", opts: ["6Ω", "8Ω", "3Ω", "16Ω"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Mạch nt: R₁=10Ω, R₂=20Ω, I=0.5A. U qua R₂?", opts: ["10V", "5V", "15V", "20V"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Trong mạch nối tiếp, U₁/U₂ = ?", opts: ["R₁/R₂", "R₂/R₁", "I₁/I₂", "I₂/I₁"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Trong mạch song song, I₁/I₂ = ?", opts: ["R₂/R₁", "R₁/R₂", "U₁/U₂", "U₂/U₁"], ans: 0, diff: 2 },
    // TF
    { type: QT.TF, q: "Trong mạch song song, R tương đương luôn nhỏ hơn mỗi R thành phần.", ans: true, diff: 1 },
    { type: QT.TF, q: "Trong mạch nối tiếp, R tương đương nhỏ hơn R thành phần nhỏ nhất.", ans: false, diff: 1 },
    { type: QT.TF, q: "Đèn trong nhà thường mắc song song.", ans: true, diff: 1 },
    { type: QT.TF, q: "Mạch nối tiếp: khi 1 thiết bị hỏng, cả mạch ngắt.", ans: true, diff: 1 },
    { type: QT.TF, q: "Ampe kế được mắc song song với đoạn mạch cần đo.", ans: false, diff: 2 },
    { type: QT.TF, q: "Vôn kế được mắc song song với đoạn mạch cần đo.", ans: true, diff: 2 },
    { type: QT.TF, q: "Mắc thêm R song song sẽ làm tăng R tương đương.", ans: false, diff: 2 },
    { type: QT.TF, q: "Trong mạch nối tiếp, U toàn mạch = tổng U thành phần.", ans: true, diff: 2 },
    { type: QT.TF, q: "Trong mạch song song, I mạch chính = tổng I các nhánh.", ans: true, diff: 2 },
    { type: QT.TF, q: "2 điện trở 10Ω mắc song song có Rtđ = 20Ω.", ans: false, diff: 2 },
    // MATCH
    { type: QT.MATCH, q: "Nối đặc điểm với loại mạch:", left: ["I như nhau", "U như nhau", "Rtđ = R₁+R₂", "Rtđ < R nhỏ nhất"], right: ["Nối tiếp", "Song song", "Nối tiếp", "Song song"], ans: [0, 1, 2, 3], diff: 1 },
    { type: QT.MATCH, q: "Nối công thức đúng:", left: ["Mạch nt: Rtđ", "Mạch //: Rtđ(2R)", "Mạch nt: U", "Mạch //: I"], right: ["R₁+R₂+...", "R₁R₂/(R₁+R₂)", "U₁+U₂+...", "I₁+I₂+..."], ans: [0, 1, 2, 3], diff: 2 },
    { type: QT.MATCH, q: "Nối ví dụ thực tế với loại mạch:", left: ["Đèn trang trí Noel", "Ổ cắm trong nhà", "Pin nối tiếp (remote)", "Bóng đèn các phòng"], right: ["Nối tiếp", "Song song", "Nối tiếp", "Song song"], ans: [0, 1, 2, 3], diff: 2 },
    { type: QT.MATCH, q: "Ghép giá trị tính toán:", left: ["4Ω nt 6Ω = ?", "4Ω // 12Ω = ?", "6Ω // 6Ω = ?", "3×6Ω // = ?"], right: ["10Ω", "3Ω", "3Ω", "2Ω"], ans: [0, 1, 2, 3], diff: 3 },
    // CIRCUIT
    { type: QT.CIRCUIT, q: "Sắp xếp thành mạch 2 đèn NỐI TIẾP:", components: ["Pin 🔋", "Đèn 1 💡", "Đèn 2 💡", "Công tắc 🔘"], slots: ["Nguồn", "Tải 1", "Tải 2", "Điều khiển"], correctOrder: [0, 1, 2, 3], hint: "Các phần tử nối liền nhau thành 1 vòng", diff: 1 },
    { type: QT.CIRCUIT, q: "Sắp xếp bước tính Rtđ mạch hỗn hợp:", components: ["Xác định R nt / //", "Tính Rtđ nhóm // trước", "Cộng Rtđ các phần nt", "Tính I, U toàn mạch"], slots: ["Bước 1", "Bước 2", "Bước 3", "Bước 4"], correctOrder: [0, 1, 2, 3], hint: "Giải từ trong ra ngoài", diff: 3 },
    { type: QT.CIRCUIT, q: "Sắp xếp ưu điểm mạch song song theo mức quan trọng:", components: ["Thiết bị hoạt động độc lập", "HĐT không đổi trên mỗi TB", "Dễ thêm/bớt thiết bị", "An toàn hơn khi 1 TB hỏng"], slots: ["Ưu điểm 1", "Ưu điểm 2", "Ưu điểm 3", "Ưu điểm 4"], correctOrder: [0, 1, 2, 3], hint: "Tính độc lập là ưu điểm chính", diff: 2 },
    // VIDEO
    { type: QT.VIDEO, q: "Xem video: Đèn trang trí Noel mắc nối tiếp. Nếu 1 bóng cháy thì sao?", videoPlaceholder: "🎬 Video: Đèn Noel nối tiếp", opts: ["Cả dây đèn tắt", "Chỉ bóng đó tắt", "Các bóng khác sáng hơn", "Không ảnh hưởng"], ans: 0, diff: 1 },
    { type: QT.VIDEO, q: "Xem video: So sánh độ sáng 2 đèn mắc nối tiếp và song song cùng nguồn.", videoPlaceholder: "🎬 Video: So sánh nt vs //", opts: ["Song song sáng hơn", "Nối tiếp sáng hơn", "Như nhau", "Không so sánh được"], ans: 0, diff: 2 },
    { type: QT.VIDEO, q: "Xem video: Ổ cắm điện trong nhà mắc kiểu gì? Tại sao?", videoPlaceholder: "🎬 Video: Mạch điện trong nhà", opts: ["Song song — để U đều 220V", "Nối tiếp — để I đều nhau", "Hỗn hợp", "Không xác định"], ans: 0, diff: 2 },
  ],

  // ─── ROUND 3: Bài 13 - Năng lượng & Công suất điện ───
  3: [
    // MCQ
    { type: QT.MCQ, q: "Công thức tính công suất điện là?", opts: ["P = U×I", "P = U/I", "P = I/U", "P = U+I"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Đơn vị đo công suất điện là?", opts: ["Oát (W)", "Jun (J)", "Vôn (V)", "Ampe (A)"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Đơn vị đo điện năng tiêu thụ trong sinh hoạt?", opts: ["kWh", "kW", "Wh", "J"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Công thức tính điện năng tiêu thụ?", opts: ["A = P×t", "A = P/t", "A = P+t", "A = P-t"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "Bóng đèn ghi 220V-100W. Số 100W có nghĩa gì?", opts: ["Công suất định mức", "Điện năng tiêu thụ", "Điện trở", "Cường độ dòng điện"], ans: 0, diff: 1 },
    { type: QT.MCQ, q: "1 kWh bằng bao nhiêu Jun?", opts: ["3 600 000 J", "1000 J", "3600 J", "360 000 J"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Đèn 220V-100W dùng 5 giờ. Điện năng tiêu thụ?", opts: ["0.5 kWh", "500 kWh", "5 kWh", "50 kWh"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "P = U×I = I²×R = U²/R. Công thức nào dùng khi biết U và R?", opts: ["P = U²/R", "P = I²×R", "P = U×I", "P = R/U²"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Bàn là 220V-1100W. Cường độ dòng điện qua là?", opts: ["5A", "0.2A", "1100A", "242A"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Bàn là 220V-1100W. Điện trở khi hoạt động?", opts: ["44Ω", "220Ω", "1100Ω", "5Ω"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Gia đình dùng 150 kWh/tháng, giá 2000đ/kWh. Tiền điện?", opts: ["300 000đ", "30 000đ", "3 000 000đ", "75 000đ"], ans: 0, diff: 2 },
    { type: QT.MCQ, q: "Điều hòa 1200W dùng 8h/ngày × 30 ngày. Điện năng?", opts: ["288 kWh", "28.8 kWh", "2880 kWh", "9.6 kWh"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Bóng đèn LED 9W thay thế đèn sợi đốt 60W. Tiết kiệm?", opts: ["85%", "15%", "51%", "6.7 lần"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Ấm điện 2000W đun 2 lít nước. Thời gian (bỏ qua tỏa nhiệt)?", opts: ["~7 phút", "~2 phút", "~20 phút", "~1 phút"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Hiệu suất bóng đèn sợi đốt khoảng bao nhiêu?", opts: ["5-10%", "50-60%", "80-90%", "30-40%"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Công suất hao phí trên đường dây tải: Php = I²×R. Để giảm Php nên?", opts: ["Tăng U, giảm I", "Tăng I", "Tăng R", "Giảm U"], ans: 0, diff: 3 },
    { type: QT.MCQ, q: "Đèn 12V-6W mắc vào nguồn 12V. R đèn?", opts: ["24Ω", "2Ω", "72Ω", "6Ω"], ans: 0, diff: 2 },
    // TF
    { type: QT.TF, q: "1 kWh = 1000W.", ans: false, diff: 1 },
    { type: QT.TF, q: "Công suất điện cho biết tốc độ tiêu thụ điện năng.", ans: true, diff: 1 },
    { type: QT.TF, q: "Bóng đèn có công suất càng lớn thì càng sáng (cùng loại).", ans: true, diff: 1 },
    { type: QT.TF, q: "Đèn LED tiết kiệm điện hơn đèn sợi đốt.", ans: true, diff: 1 },
    { type: QT.TF, q: "Điện năng tiêu thụ chỉ phụ thuộc công suất, không phụ thuộc thời gian.", ans: false, diff: 2 },
    { type: QT.TF, q: "P = U²/R nên khi U tăng 2 lần thì P tăng 4 lần (R không đổi).", ans: true, diff: 2 },
    { type: QT.TF, q: "Số đếm trên công tơ điện cho biết công suất tiêu thụ.", ans: false, diff: 2 },
    { type: QT.TF, q: "Thiết bị ghi 220V-1000W tiêu thụ 1 kWh sau 1 giờ.", ans: true, diff: 2 },
    { type: QT.TF, q: "Tăng hiệu điện thế truyền tải 10 lần giảm hao phí 100 lần.", ans: true, diff: 3 },
    { type: QT.TF, q: "Hiệu suất của thiết bị điện luôn bằng 100%.", ans: false, diff: 1 },
    // MATCH
    { type: QT.MATCH, q: "Nối thiết bị với công suất tiêu biểu:", left: ["Bóng đèn LED", "Tủ lạnh", "Điều hòa", "Bàn là"], right: ["9-15W", "100-200W", "1000-1500W", "1000-1200W"], ans: [0, 1, 2, 3], diff: 1 },
    { type: QT.MATCH, q: "Nối công thức tính P:", left: ["P = ?×I", "P = I²×?", "P = U²/?", "P = A/?"], right: ["U", "R", "R", "t"], ans: [0, 1, 2, 3], diff: 2 },
    { type: QT.MATCH, q: "Nối đại lượng — đơn vị:", left: ["Công suất", "Điện năng", "Thời gian", "Hiệu điện thế"], right: ["W (oát)", "J hoặc kWh", "s (giây)", "V (vôn)"], ans: [0, 1, 2, 3], diff: 1 },
    { type: QT.MATCH, q: "Nối tình huống — biện pháp tiết kiệm điện:", left: ["Dùng đèn sợi đốt", "Quên tắt điều hòa", "Tủ lạnh mở liên tục", "Nhiều thiết bị cùng lúc"], right: ["Đổi sang LED", "Hẹn giờ tắt", "Hạn chế mở cửa", "Dùng luân phiên"], ans: [0, 1, 2, 3], diff: 2 },
    // CIRCUIT
    { type: QT.CIRCUIT, q: "Sắp xếp bước tính tiền điện hàng tháng:", components: ["Ghi số công tơ đầu/cuối tháng", "Trừ để ra số kWh tiêu thụ", "Nhân với đơn giá điện", "Cộng thuế VAT 8%"], slots: ["Bước 1", "Bước 2", "Bước 3", "Bước 4"], correctOrder: [0, 1, 2, 3], hint: "Bắt đầu từ đọc công tơ", diff: 1 },
    { type: QT.CIRCUIT, q: "Xếp thiết bị theo công suất từ thấp → cao:", components: ["Đèn LED 9W", "Quạt 50W", "Tủ lạnh 150W", "Điều hòa 1200W"], slots: ["Thấp nhất", "Thứ 2", "Thứ 3", "Cao nhất"], correctOrder: [0, 1, 2, 3], hint: "LED tiêu thụ ít nhất", diff: 1 },
    { type: QT.CIRCUIT, q: "Sắp xếp biện pháp tiết kiệm điện hiệu quả nhất → ít nhất:", components: ["Thay thiết bị tiết kiệm năng lượng", "Tắt thiết bị khi không dùng", "Dùng điện ngoài giờ cao điểm", "Giảm thời gian sử dụng"], slots: ["Hiệu quả nhất", "Thứ 2", "Thứ 3", "Thứ 4"], correctOrder: [0, 1, 2, 3], hint: "Thay thiết bị mới tiết kiệm lâu dài nhất", diff: 2 },
    // VIDEO
    { type: QT.VIDEO, q: "Xem video: Công tơ điện (đồng hồ điện) dùng để đo gì?", videoPlaceholder: "🎬 Video: Công tơ điện", opts: ["Điện năng tiêu thụ (kWh)", "Công suất (W)", "Cường độ dòng điện (A)", "Hiệu điện thế (V)"], ans: 0, diff: 1 },
    { type: QT.VIDEO, q: "Xem video: So sánh đèn LED và đèn sợi đốt cùng độ sáng.", videoPlaceholder: "🎬 Video: LED vs Sợi đốt", opts: ["LED tiêu thụ ít hơn nhiều", "Sợi đốt tiết kiệm hơn", "Tiêu thụ như nhau", "LED tốn hơn"], ans: 0, diff: 2 },
    { type: QT.VIDEO, q: "Xem video: Tại sao truyền tải điện phải dùng hiệu điện thế cao?", videoPlaceholder: "🎬 Video: Truyền tải điện", opts: ["Giảm hao phí trên dây", "Tăng công suất nguồn", "Giảm điện trở dây", "Cho dây nhỏ hơn"], ans: 0, diff: 3 },
  ],

  // ─── ROUND 4: FINAL - Tổng hợp 3 bài ───
  4: (() => {
    // Final round sẽ được tạo bằng cách chọn random từ 3 bài + thêm câu tổng hợp
    return [
      // Câu tổng hợp liên bài
      { type: QT.MCQ, q: "Mạch gồm R₁=10Ω nt R₂=20Ω, U=30V. Công suất tiêu thụ trên R₂?", opts: ["20W", "10W", "30W", "40W"], ans: 0, diff: 3 },
      { type: QT.MCQ, q: "Đèn 6V-3W mắc vào đúng HĐT. Điện trở và I qua đèn?", opts: ["R=12Ω, I=0.5A", "R=2Ω, I=3A", "R=18Ω, I=0.3A", "R=6Ω, I=1A"], ans: 0, diff: 2 },
      { type: QT.MCQ, q: "2 đèn giống nhau 12V-6W mắc nối tiếp vào nguồn 24V. P mỗi đèn?", opts: ["6W", "3W", "12W", "24W"], ans: 0, diff: 3 },
      { type: QT.MCQ, q: "2 đèn giống nhau 12V-6W mắc song song vào nguồn 12V. P tổng?", opts: ["12W", "6W", "3W", "24W"], ans: 0, diff: 3 },
      { type: QT.MCQ, q: "R₁=6Ω // R₂=3Ω, U=6V. Tổng công suất tiêu thụ?", opts: ["18W", "6W", "12W", "9W"], ans: 0, diff: 3 },
      { type: QT.MCQ, q: "Dây dẫn R=2Ω, I=5A chạy trong 1 phút. Điện năng tỏa nhiệt?", opts: ["3000J", "50J", "600J", "500J"], ans: 0, diff: 3 },
      { type: QT.MCQ, q: "Để bóng đèn 110V sáng bình thường ở nguồn 220V, cần mắc thêm R bằng?", opts: ["Bằng R đèn, nối tiếp", "Bằng R đèn, song song", "Gấp đôi R đèn", "Nửa R đèn"], ans: 0, diff: 3 },
      { type: QT.MCQ, q: "Biểu thức nào SAI?", opts: ["I = R/U", "I = U/R", "P = UI", "A = Pt"], ans: 0, diff: 1 },
      { type: QT.TF, q: "Trong mạch nối tiếp, điện trở nào lớn hơn sẽ tiêu thụ công suất lớn hơn.", ans: true, diff: 2 },
      { type: QT.TF, q: "Trong mạch song song, điện trở nào lớn hơn sẽ có dòng điện lớn hơn.", ans: false, diff: 2 },
      { type: QT.TF, q: "Công suất hao phí trên đường dây tải tỉ lệ thuận với I².", ans: true, diff: 2 },
      { type: QT.TF, q: "1 kWh = 3,6 × 10⁶ J.", ans: true, diff: 2 },
      { type: QT.TF, q: "Mắc thêm R song song vào mạch sẽ làm giảm I tổng.", ans: false, diff: 3 },
      { type: QT.TF, q: "Hiệu suất sử dụng điện của đèn LED cao hơn đèn sợi đốt.", ans: true, diff: 1 },
      { type: QT.MATCH, q: "Nối công thức — đại lượng tính được:", left: ["I = U/R", "P = UI", "A = Pt", "R = ρl/S"], right: ["Cường độ dòng điện", "Công suất", "Điện năng", "Điện trở dây dẫn"], ans: [0, 1, 2, 3], diff: 1 },
      { type: QT.MATCH, q: "Nối tình huống — kiến thức áp dụng:", left: ["Tính tiền điện", "Chọn dây dẫn", "Đo I qua đèn", "So sánh độ sáng đèn"], right: ["A = P×t", "R = ρl/S", "Ampe kế nối tiếp", "P = U²/R"], ans: [0, 1, 2, 3], diff: 2 },
      { type: QT.CIRCUIT, q: "Sắp xếp bước giải bài toán mạch điện:", components: ["Phân tích mạch (nt///)", "Tính Rtđ", "Tính I mạch chính (Ohm)", "Tính U, I, P từng phần tử"], slots: ["Bước 1", "Bước 2", "Bước 3", "Bước 4"], correctOrder: [0, 1, 2, 3], hint: "Từ tổng thể → chi tiết", diff: 2 },
      { type: QT.CIRCUIT, q: "Xếp đúng thứ tự từ nhỏ đến lớn: đơn vị điện trở", components: ["mΩ", "Ω", "kΩ", "MΩ"], slots: ["Nhỏ nhất", "Thứ 2", "Thứ 3", "Lớn nhất"], correctOrder: [0, 1, 2, 3], diff: 1 },
      { type: QT.VIDEO, q: "Xem video tổng hợp: Mạch điện trong nhà gồm những gì?", videoPlaceholder: "🎬 Video: Mạch điện gia đình", opts: ["Công tơ, cầu dao, dây dẫn, ổ cắm (//)", "Chỉ gồm dây dẫn và ổ cắm", "Công tơ và đèn nối tiếp", "Pin và bóng đèn"], ans: 0, diff: 2 },
      { type: QT.VIDEO, q: "Xem video: An toàn điện — nguyên tắc quan trọng nhất?", videoPlaceholder: "🎬 Video: An toàn điện", opts: ["Ngắt nguồn trước khi sửa chữa", "Dùng tay trần kiểm tra", "Chỉ cần đi dép", "Không cần biết sơ cứu"], ans: 0, diff: 1 },
    ];
  })(),
};

// ═══════════════════════════════════════════════════════════════
// HELPER: Shuffle & Select questions
// ═══════════════════════════════════════════════════════════════

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function selectQuestions(roundId) {
  const round = ROUNDS.find(r => r.id === roundId);
  const pool = QUESTIONS[roundId];
  const count = round.count;
  
  // Phân bổ theo dạng
  const byType = {};
  Object.values(QT).forEach(t => byType[t] = pool.filter(q => q.type === t));
  
  // Target distribution cho 15 câu
  const dist15 = { [QT.MCQ]: 5, [QT.TF]: 3, [QT.MATCH]: 2, [QT.CIRCUIT]: 2, [QT.VIDEO]: 1, [QT.DRAW]: 0 };
  // Target distribution cho 20 câu (Final)
  const dist20 = { [QT.MCQ]: 7, [QT.TF]: 4, [QT.MATCH]: 3, [QT.CIRCUIT]: 3, [QT.VIDEO]: 2, [QT.DRAW]: 1 };
  
  const dist = count === 20 ? dist20 : dist15;
  let selected = [];
  
  Object.entries(dist).forEach(([type, num]) => {
    const available = shuffleArray(byType[type] || []);
    selected.push(...available.slice(0, num));
  });
  
  // Fill remaining with random from pool
  while (selected.length < count) {
    const remaining = pool.filter(q => !selected.includes(q));
    if (remaining.length === 0) break;
    selected.push(shuffleArray(remaining)[0]);
  }
  
  return shuffleArray(selected).slice(0, count);
}

// ═══════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════

const S = {
  // Fonts
  fontMain: "'Nunito', 'Segoe UI', sans-serif",
  fontDisplay: "'Fredoka One', 'Nunito', cursive, sans-serif",
  
  // Navy Blue Theme - Student Friendly
  bg: "#0B1929",
  bgCard: "#122240",
  bgCardLight: "#1A3055",
  primary: "#4DA8FF",
  secondary: "#FF7EB3",
  accent: "#5EEBC2",
  gold: "#FFD43B",
  text: "#E6EDF5",
  textDim: "#7A9BBF",
  success: "#2ECC71",
  error: "#FF6B6B",
  warning: "#FFB347",
};

// ═══════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════

// ── Progress Bar ──
function ProgressBar({ current, total, color }) {
  const pct = (current / total) * 100;
  return (
    <div style={{ width: "100%", height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
      <div style={{ width: `${pct}%`, height: "100%", background: color || S.primary, borderRadius: 4, transition: "width 0.5s ease" }} />
    </div>
  );
}

// ── Timer ──
function Timer({ seconds, onTimeout, running }) {
  const [time, setTime] = useState(seconds);
  useEffect(() => { setTime(seconds); }, [seconds]);
  useEffect(() => {
    if (!running || time <= 0) return;
    const t = setInterval(() => setTime(p => {
      if (p <= 1) { onTimeout?.(); return 0; }
      return p - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [running, time]);
  
  const pct = (time / seconds) * 100;
  const color = pct > 50 ? S.accent : pct > 20 ? S.warning : S.error;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ fontSize: 18, fontWeight: 700, color, fontFamily: S.fontMain, minWidth: 36, textAlign: "center" }}>
        {time}s
      </div>
      <div style={{ flex: 1, height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3 }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3, transition: "all 0.3s" }} />
      </div>
    </div>
  );
}

// ── MCQ Component ──
function MCQQuestion({ question, onAnswer, answered }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {question.opts.map((opt, i) => {
        let bg = S.bgCardLight;
        let border = "2px solid rgba(255,255,255,0.1)";
        if (answered !== null) {
          if (i === question.ans) { bg = "rgba(0,200,83,0.2)"; border = `2px solid ${S.success}`; }
          else if (i === answered && i !== question.ans) { bg = "rgba(255,82,82,0.2)"; border = `2px solid ${S.error}`; }
        }
        return (
          <button key={i} onClick={() => answered === null && onAnswer(i)}
            style={{ padding: "14px 18px", background: bg, border, borderRadius: 12, color: S.text, fontSize: 15, fontFamily: S.fontMain, cursor: answered === null ? "pointer" : "default", textAlign: "left", transition: "all 0.2s", transform: answered === null ? "scale(1)" : "scale(1)", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 28, height: 28, borderRadius: "50%", background: answered !== null && i === question.ans ? S.success : "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
              {String.fromCharCode(65 + i)}
            </span>
            <span>{opt}</span>
          </button>
        );
      })}
    </div>
  );
}

// ── True/False Component ──
function TFQuestion({ question, onAnswer, answered }) {
  const opts = [
    { label: "ĐÚNG ✓", val: true, color: S.success },
    { label: "SAI ✗", val: false, color: S.error }
  ];
  return (
    <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 20 }}>
      {opts.map(({ label, val, color }) => {
        let bg = S.bgCardLight;
        let border = "2px solid rgba(255,255,255,0.15)";
        if (answered !== null) {
          if (val === question.ans) { bg = "rgba(0,200,83,0.2)"; border = `2px solid ${S.success}`; }
          else if (val === answered && val !== question.ans) { bg = "rgba(255,82,82,0.2)"; border = `2px solid ${S.error}`; }
        }
        return (
          <button key={String(val)} onClick={() => answered === null && onAnswer(val)}
            style={{ flex: 1, maxWidth: 200, padding: "20px 16px", background: bg, border, borderRadius: 16, color: S.text, fontSize: 18, fontWeight: 700, fontFamily: S.fontDisplay, cursor: answered === null ? "pointer" : "default", transition: "all 0.2s" }}>
            {label}
          </button>
        );
      })}
    </div>
  );
}

// ── Match Component (Nối cặp) ──
function MatchQuestion({ question, onAnswer, answered }) {
  const [selected, setSelected] = useState([]); // user's mapping: index of right for each left
  const [activeLeft, setActiveLeft] = useState(null);
  const [shuffledRight, setShuffledRight] = useState([]);
  
  useEffect(() => {
    const indices = question.right.map((_, i) => i);
    setShuffledRight(shuffleArray(indices));
    setSelected(new Array(question.left.length).fill(null));
    setActiveLeft(null);
  }, [question]);
  
  const handleLeftClick = (i) => {
    if (answered !== null) return;
    setActiveLeft(i);
  };
  
  const handleRightClick = (shuffledIdx) => {
    if (answered !== null || activeLeft === null) return;
    const newSel = [...selected];
    // Remove this right from any previous assignment
    newSel.forEach((v, idx) => { if (v === shuffledIdx) newSel[idx] = null; });
    newSel[activeLeft] = shuffledIdx;
    setSelected(newSel);
    setActiveLeft(null);
    
    // Check if all matched
    if (newSel.every(v => v !== null)) {
      const isCorrect = newSel.every((rightIdx, leftIdx) => shuffledRight[rightIdx] === question.ans[leftIdx]);
      onAnswer(isCorrect);
    }
  };
  
  return (
    <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 16, flexWrap: "wrap" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {question.left.map((item, i) => (
          <button key={i} onClick={() => handleLeftClick(i)}
            style={{ padding: "10px 16px", background: activeLeft === i ? "rgba(108,99,255,0.3)" : selected[i] !== null ? "rgba(78,205,196,0.15)" : S.bgCardLight, border: activeLeft === i ? `2px solid ${S.primary}` : selected[i] !== null ? `2px solid ${S.accent}` : "2px solid rgba(255,255,255,0.1)", borderRadius: 10, color: S.text, fontSize: 14, fontFamily: S.fontMain, cursor: answered === null ? "pointer" : "default", minWidth: 140, textAlign: "left" }}>
            {selected[i] !== null && <span style={{ marginRight: 6, color: S.accent }}>●</span>}
            {item}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {shuffledRight.map((origIdx, si) => {
          const isUsed = selected.includes(si);
          return (
            <button key={si} onClick={() => handleRightClick(si)}
              style={{ padding: "10px 16px", background: isUsed ? "rgba(78,205,196,0.15)" : S.bgCardLight, border: isUsed ? `2px solid ${S.accent}` : "2px solid rgba(255,255,255,0.1)", borderRadius: 10, color: S.text, fontSize: 14, fontFamily: S.fontMain, cursor: answered === null ? "pointer" : "default", minWidth: 140, textAlign: "left", opacity: isUsed && activeLeft === null ? 0.6 : 1 }}>
              {question.right[origIdx]}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ── Circuit / Drag-Sort Component ──
function CircuitQuestion({ question, onAnswer, answered }) {
  const [order, setOrder] = useState([]);
  const [dragIdx, setDragIdx] = useState(null);
  
  useEffect(() => {
    setOrder(shuffleArray(question.components.map((_, i) => i)));
    setDragIdx(null);
  }, [question]);
  
  const handleSlotClick = (slotIdx) => {
    if (answered !== null || dragIdx === null) return;
    const newOrder = [...order];
    const fromIdx = order.indexOf(dragIdx);
    [newOrder[fromIdx], newOrder[slotIdx]] = [newOrder[slotIdx], newOrder[fromIdx]];
    setOrder(newOrder);
    setDragIdx(null);
  };
  
  const handleCompClick = (compOrigIdx) => {
    if (answered !== null) return;
    if (dragIdx === compOrigIdx) { setDragIdx(null); return; }
    setDragIdx(compOrigIdx);
  };
  
  const handleSubmit = () => {
    const isCorrect = order.every((origIdx, slotIdx) => origIdx === question.correctOrder[slotIdx]);
    onAnswer(isCorrect);
  };
  
  return (
    <div style={{ marginTop: 16 }}>
      {question.hint && (
        <div style={{ padding: "8px 14px", background: "rgba(108,99,255,0.15)", borderRadius: 8, color: S.primary, fontSize: 13, marginBottom: 16, fontFamily: S.fontMain }}>
          💡 Gợi ý: {question.hint}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {question.slots.map((slot, si) => {
          const compIdx = order[si];
          const isActive = compIdx === dragIdx;
          let bg = S.bgCardLight;
          let border = "2px solid rgba(255,255,255,0.1)";
          if (answered !== null) {
            if (compIdx === question.correctOrder[si]) { bg = "rgba(0,200,83,0.15)"; border = `2px solid ${S.success}`; }
            else { bg = "rgba(255,82,82,0.15)"; border = `2px solid ${S.error}`; }
          } else if (isActive) {
            bg = "rgba(108,99,255,0.2)"; border = `2px solid ${S.primary}`;
          }
          return (
            <div key={si} onClick={() => answered === null && (dragIdx !== null ? handleSlotClick(si) : handleCompClick(compIdx))}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: bg, border, borderRadius: 12, cursor: answered === null ? "pointer" : "default", transition: "all 0.2s" }}>
              <span style={{ fontSize: 12, color: S.textDim, fontFamily: S.fontMain, minWidth: 60 }}>{slot}</span>
              <span style={{ fontSize: 15, color: S.text, fontFamily: S.fontMain, fontWeight: 600 }}>
                {question.components[compIdx]}
              </span>
              {answered !== null && compIdx === question.correctOrder[si] && <span style={{ marginLeft: "auto" }}>✅</span>}
              {answered !== null && compIdx !== question.correctOrder[si] && <span style={{ marginLeft: "auto" }}>❌</span>}
            </div>
          );
        })}
      </div>
      {answered === null && (
        <div style={{ display: "flex", gap: 10, marginTop: 14, justifyContent: "center" }}>
          <button onClick={handleSubmit}
            style={{ padding: "10px 28px", background: S.primary, border: "none", borderRadius: 10, color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: S.fontMain, cursor: "pointer" }}>
            Xác nhận ✓
          </button>
          <button onClick={() => { setOrder(shuffleArray(question.components.map((_, i) => i))); setDragIdx(null); }}
            style={{ padding: "10px 20px", background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 10, color: S.text, fontSize: 14, fontFamily: S.fontMain, cursor: "pointer" }}>
            Trộn lại 🔀
          </button>
        </div>
      )}
    </div>
  );
}

// ── Video Question Component ──
function VideoQuestion({ question, onAnswer, answered }) {
  return (
    <div>
      {/* Video Placeholder */}
      <div style={{ width: "100%", aspectRatio: "16/9", background: "linear-gradient(135deg, #1a1a3e, #2a2a5e)", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: 20, border: "2px dashed rgba(108,99,255,0.4)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at center, rgba(108,99,255,0.1), transparent)", pointerEvents: "none" }} />
        <div style={{ fontSize: 48, marginBottom: 8 }}>▶️</div>
        <div style={{ color: S.textDim, fontSize: 14, fontFamily: S.fontMain, textAlign: "center", padding: "0 20px" }}>
          {question.videoPlaceholder}
        </div>
        <div style={{ color: S.primary, fontSize: 12, marginTop: 8, fontFamily: S.fontMain }}>
          (Video sẽ được cập nhật sau)
        </div>
      </div>
      {/* MCQ Options */}
      <MCQQuestion question={question} onAnswer={onAnswer} answered={answered} />
    </div>
  );
}

// ── Confetti Effect ──
function Confetti({ active }) {
  if (!active) return null;
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    color: ["#FFD43B", "#FF7EB3", "#5EEBC2", "#4DA8FF", "#FF6B6B"][i % 5],
    size: 6 + Math.random() * 6,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 100, overflow: "hidden" }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: "absolute",
          left: `${p.left}%`,
          top: -20,
          width: p.size,
          height: p.size,
          background: p.color,
          borderRadius: p.size > 8 ? "50%" : "2px",
          animation: `confetti-fall 2s ${p.delay}s ease-in forwards`,
        }} />
      ))}
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

// ── Star Rating ──
function Stars({ count, max = 3 }) {
  return (
    <div style={{ display: "flex", gap: 8 }}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} style={{ fontSize: 36, filter: i < count ? "none" : "grayscale(1) opacity(0.3)", transition: "all 0.3s", transitionDelay: `${i * 0.2}s` }}>⭐</span>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// SCREENS
// ═══════════════════════════════════════════════════════════════

// ── Landing Screen ──
function LandingScreen({ onStart, completedRounds }) {
  const totalCompleted = completedRounds.length;
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(180deg, ${S.bg} 0%, #0D2137 50%, #102A43 100%)`, display: "flex", flexDirection: "column", alignItems: "center", padding: "30px 16px", fontFamily: S.fontMain, color: S.text }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 20px rgba(77,168,255,0.2); } 50% { box-shadow: 0 0 40px rgba(77,168,255,0.5); } }
        @keyframes slide-up { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
        @keyframes glow-border { 0%,100% { border-color: rgba(77,168,255,0.3); } 50% { border-color: rgba(77,168,255,0.7); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: rgba(77,168,255,0.3); border-radius: 3px; }
      `}</style>
      
      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: 32, animation: "slide-up 0.6s ease" }}>
        <div style={{ fontSize: 52, animation: "float 3s ease-in-out infinite", marginBottom: 12 }}>⚡</div>
        <h1 style={{ fontFamily: S.fontDisplay, fontSize: "clamp(28px, 6vw, 42px)", color: "#fff", lineHeight: 1.2, marginBottom: 4, letterSpacing: 1 }}>
          ElectroQuest
        </h1>
        <p style={{ fontSize: 15, color: S.primary, fontWeight: 700, marginBottom: 6 }}>
          Chapter III: Electricity
        </p>
        <p style={{ color: S.textDim, fontSize: 13 }}>KHTN 9 · THCS Dang Thai Mai</p>
      </div>
      
      {/* Progress Overview */}
      {totalCompleted > 0 && (
        <div style={{ width: "100%", maxWidth: 420, marginBottom: 20, animation: "slide-up 0.5s 0.1s ease both" }}>
          <div style={{ background: S.bgCard, borderRadius: 14, padding: "14px 18px", display: "flex", alignItems: "center", gap: 14, border: "1px solid rgba(77,168,255,0.15)" }}>
            <div style={{ fontSize: 28 }}>🏅</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, color: S.textDim, marginBottom: 4 }}>Progress</div>
              <ProgressBar current={totalCompleted} total={4} color="linear-gradient(90deg, #4DA8FF, #5EEBC2)" />
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: S.accent }}>{totalCompleted}/4</div>
          </div>
        </div>
      )}
      
      {/* Round Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 420 }}>
        {ROUNDS.map((round, idx) => {
          const isCompleted = completedRounds.includes(round.id);
          const isLocked = idx > 0 && !completedRounds.includes(ROUNDS[idx - 1].id);
          const canPlay = !isLocked;
          
          return (
            <div key={round.id}
              onClick={() => canPlay && onStart(round.id)}
              style={{
                padding: "18px 20px",
                background: isLocked ? "rgba(255,255,255,0.02)" : isCompleted ? "rgba(46,204,113,0.08)" : S.bgCard,
                borderRadius: 16,
                border: isCompleted ? `2px solid rgba(46,204,113,0.4)` : isLocked ? "2px solid rgba(255,255,255,0.04)" : `2px solid rgba(77,168,255,0.15)`,
                cursor: canPlay ? "pointer" : "not-allowed",
                opacity: isLocked ? 0.35 : 1,
                transition: "all 0.3s",
                animation: `slide-up 0.5s ${idx * 0.1}s ease both`,
                display: "flex", alignItems: "center", gap: 16,
              }}>
              <div style={{ fontSize: 32, width: 54, height: 54, borderRadius: 14, background: isLocked ? "rgba(255,255,255,0.04)" : round.gradient, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: !isLocked && !isCompleted ? "0 4px 15px rgba(0,0,0,0.3)" : "none" }}>
                {isLocked ? "🔒" : round.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, color: isCompleted ? S.success : S.textDim, fontWeight: 700, marginBottom: 3, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {isCompleted ? "Completed ✓" : round.subtitle}
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: isLocked ? S.textDim : "#fff" }}>{round.title}</div>
                <div style={{ fontSize: 12, color: S.textDim, marginTop: 4 }}>
                  {round.count} questions · Pass: {round.pass}/{round.count}
                </div>
              </div>
              {canPlay && !isCompleted && (
                <div style={{ background: round.gradient, padding: "8px 16px", borderRadius: 10, fontSize: 13, fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>
                  Play
                </div>
              )}
              {isCompleted && <span style={{ fontSize: 26 }}>⭐</span>}
            </div>
          );
        })}
      </div>
      
      {/* Info footer */}
      <div style={{ marginTop: 30, textAlign: "center", color: S.textDim, fontSize: 12, maxWidth: 360, lineHeight: 1.8 }}>
        <p>Complete each round to unlock the next one</p>
        <p>Your results will be recorded automatically</p>
      </div>
    </div>
  );
}

// ── Game Screen ──
function GameScreen({ roundId, onFinish, onBack }) {
  const round = ROUNDS.find(r => r.id === roundId);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [showNext, setShowNext] = useState(false);
  const [timerRunning, setTimerRunning] = useState(true);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [results, setResults] = useState([]);
  const [startTime] = useState(Date.now());
  const [showConfetti, setShowConfetti] = useState(false);
  const [feedback, setFeedback] = useState(null); // {correct: bool, points: number, streak: number}
  const [miniConfetti, setMiniConfetti] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const bgMusicRef = useRef(null);
  
  // ── Background Music (upbeat chiptune game loop via Web Audio) ──
  useEffect(() => {
    let ctx, masterGain, isPlaying = false, loopTimer = null;
    
    const startMusic = () => {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        masterGain = ctx.createGain();
        masterGain.gain.value = 0.06;
        masterGain.connect(ctx.destination);
        
        const bpm = 132;
        const beat = 60 / bpm;
        const bar = beat * 4;
        const loopDur = bar * 4;
        
        // Melody patterns per bar (frequencies)
        const melodies = [
          [{ f: 523, t: 0 }, { f: 587, t: beat * 0.5 }, { f: 659, t: beat }, { f: 784, t: beat * 2 }, { f: 659, t: beat * 3 }],
          [{ f: 880, t: 0 }, { f: 784, t: beat }, { f: 659, t: beat * 2 }, { f: 784, t: beat * 3 }],
          [{ f: 698, t: 0 }, { f: 784, t: beat * 0.5 }, { f: 880, t: beat }, { f: 1047, t: beat * 2 }, { f: 880, t: beat * 3 }],
          [{ f: 784, t: 0 }, { f: 659, t: beat * 1.5 }, { f: 587, t: beat * 2 }, { f: 523, t: beat * 3 }],
        ];
        const chords = [
          [261.63, 329.63, 392],
          [220, 261.63, 329.63],
          [174.61, 220, 261.63],
          [196, 246.94, 293.66],
        ];
        const bassNotes = [130.81, 110, 87.31, 98];
        
        const scheduleLoop = (startTime) => {
          if (!isPlaying) return;
          
          melodies.forEach((barNotes, bi) => {
            const bs = startTime + bi * bar;
            
            // Melody (square wave chiptune)
            barNotes.forEach(n => {
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              const f = ctx.createBiquadFilter();
              f.type = "lowpass"; f.frequency.value = 2500;
              o.type = "square"; o.frequency.value = n.f;
              o.connect(f); f.connect(g); g.connect(masterGain);
              const nt = bs + n.t;
              const dur = beat * 0.8;
              g.gain.setValueAtTime(0, nt);
              g.gain.linearRampToValueAtTime(0.1, nt + 0.015);
              g.gain.setValueAtTime(0.08, nt + dur * 0.6);
              g.gain.linearRampToValueAtTime(0, nt + dur);
              o.start(nt); o.stop(nt + dur + 0.02);
            });
            
            // Chord pad (triangle)
            chords[bi].forEach(freq => {
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.type = "triangle"; o.frequency.value = freq;
              o.connect(g); g.connect(masterGain);
              g.gain.setValueAtTime(0, bs);
              g.gain.linearRampToValueAtTime(0.035, bs + 0.08);
              g.gain.linearRampToValueAtTime(0, bs + bar);
              o.start(bs); o.stop(bs + bar + 0.05);
            });
            
            // Bass (bouncy octave)
            const bf = bassNotes[bi];
            for (let b = 0; b < 4; b++) {
              const bt = bs + b * beat;
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              const fl = ctx.createBiquadFilter();
              fl.type = "lowpass"; fl.frequency.value = 320;
              o.type = "square"; o.frequency.value = b % 2 === 0 ? bf : bf * 2;
              o.connect(fl); fl.connect(g); g.connect(masterGain);
              g.gain.setValueAtTime(0, bt);
              g.gain.linearRampToValueAtTime(b % 2 === 0 ? 0.09 : 0.05, bt + 0.015);
              g.gain.exponentialRampToValueAtTime(0.001, bt + beat * 0.65);
              o.start(bt); o.stop(bt + beat * 0.7);
            }
            
            // Drums
            for (let b = 0; b < 8; b++) {
              const ht = bs + b * (beat / 2);
              // Hi-hat
              const hbuf = ctx.createBuffer(1, ctx.sampleRate * 0.03, ctx.sampleRate);
              const hd = hbuf.getChannelData(0);
              for (let i = 0; i < hd.length; i++) hd[i] = (Math.random() * 2 - 1) * 0.25;
              const hs = ctx.createBufferSource(); hs.buffer = hbuf;
              const hg = ctx.createGain();
              const hfl = ctx.createBiquadFilter(); hfl.type = "highpass"; hfl.frequency.value = 8000;
              hs.connect(hfl); hfl.connect(hg); hg.connect(masterGain);
              hg.gain.setValueAtTime(b % 2 === 0 ? 0.05 : 0.025, ht);
              hg.gain.exponentialRampToValueAtTime(0.001, ht + 0.025);
              hs.start(ht); hs.stop(ht + 0.035);
              // Kick
              if (b === 0 || b === 4) {
                const ko = ctx.createOscillator(); const kg = ctx.createGain();
                ko.type = "sine"; ko.frequency.setValueAtTime(140, ht); ko.frequency.exponentialRampToValueAtTime(35, ht + 0.1);
                ko.connect(kg); kg.connect(masterGain);
                kg.gain.setValueAtTime(0.15, ht); kg.gain.exponentialRampToValueAtTime(0.001, ht + 0.12);
                ko.start(ht); ko.stop(ht + 0.15);
              }
              // Snare
              if (b === 2 || b === 6) {
                const sb = ctx.createBuffer(1, ctx.sampleRate * 0.06, ctx.sampleRate);
                const sd = sb.getChannelData(0);
                for (let i = 0; i < sd.length; i++) sd[i] = (Math.random() * 2 - 1) * 0.35;
                const ss = ctx.createBufferSource(); ss.buffer = sb;
                const sg = ctx.createGain();
                ss.connect(sg); sg.connect(masterGain);
                sg.gain.setValueAtTime(0.08, ht); sg.gain.exponentialRampToValueAtTime(0.001, ht + 0.05);
                ss.start(ht); ss.stop(ht + 0.07);
              }
            }
          });
          
          loopTimer = setTimeout(() => scheduleLoop(startTime + loopDur), (loopDur - 0.4) * 1000);
        };
        
        isPlaying = true;
        scheduleLoop(ctx.currentTime + 0.15);
        
        bgMusicRef.current = {
          ctx, masterGain,
          stop: () => { isPlaying = false; clearTimeout(loopTimer); try { ctx.close(); } catch(e) {} },
          setVolume: (v) => { try { masterGain.gain.linearRampToValueAtTime(v, ctx.currentTime + 0.3); } catch(e) {} },
        };
      } catch(e) {}
    };
    
    if (musicOn) startMusic();
    return () => { if (bgMusicRef.current) bgMusicRef.current.stop(); };
  }, [musicOn, roundId]);
  
  // Sound effects (Web Audio)
  const playSound = useCallback((type) => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.value = 0.15;
      
      if (type === "correct") {
        osc.frequency.value = 523.25; // C5
        osc.type = "sine";
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
        // Second note (E5) for happy jingle
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2); gain2.connect(ctx.destination);
        osc2.frequency.value = 659.25; osc2.type = "sine";
        gain2.gain.setValueAtTime(0.12, ctx.currentTime + 0.1);
        gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc2.start(ctx.currentTime + 0.1); osc2.stop(ctx.currentTime + 0.4);
        // Third note (G5)
        const osc3 = ctx.createOscillator();
        const gain3 = ctx.createGain();
        osc3.connect(gain3); gain3.connect(ctx.destination);
        osc3.frequency.value = 783.99; osc3.type = "sine";
        gain3.gain.setValueAtTime(0.1, ctx.currentTime + 0.2);
        gain3.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        osc3.start(ctx.currentTime + 0.2); osc3.stop(ctx.currentTime + 0.5);
      } else if (type === "wrong") {
        osc.frequency.value = 220;
        osc.type = "sawtooth";
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === "streak") {
        // Fanfare for streak >= 3
        [523, 659, 783, 1046].forEach((freq, i) => {
          const o = ctx.createOscillator(); const g = ctx.createGain();
          o.connect(g); g.connect(ctx.destination);
          o.frequency.value = freq; o.type = "sine";
          g.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.08);
          g.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.08 + 0.3);
          o.start(ctx.currentTime + i * 0.08); o.stop(ctx.currentTime + i * 0.08 + 0.3);
        });
      }
    } catch(e) {}
  }, []);
  
  useEffect(() => {
    setQuestions(selectQuestions(roundId));
  }, [roundId]);
  
  if (questions.length === 0) return null;
  
  const q = questions[currentQ];
  const totalQ = questions.length;
  const timePerQ = q?.diff === 1 ? 30 : q?.diff === 2 ? 45 : 60;
  
  const handleAnswer = (userAns) => {
    if (answered !== null) return;
    setTimerRunning(false);
    
    let isCorrect = false;
    if (q.type === QT.MCQ || q.type === QT.VIDEO) {
      isCorrect = userAns === q.ans;
      setAnswered(userAns);
    } else if (q.type === QT.TF) {
      isCorrect = userAns === q.ans;
      setAnswered(userAns);
    } else if (q.type === QT.MATCH || q.type === QT.CIRCUIT) {
      isCorrect = userAns === true;
      setAnswered(isCorrect ? "correct" : "wrong");
    }
    
    let newStreak = streak;
    let bonusPoints = 0;
    
    if (isCorrect) {
      newStreak = streak + 1;
      bonusPoints = q.diff === 3 ? 3 : q.diff === 2 ? 2 : 1;
      if (newStreak >= 5) bonusPoints += 2;
      else if (newStreak >= 3) bonusPoints += 1;
      
      setScore(s => s + 1);
      setStreak(newStreak);
      setMaxStreak(m => Math.max(m, newStreak));
      setMiniConfetti(true);
      setTimeout(() => setMiniConfetti(false), 1500);
      
      if (newStreak >= 3) playSound("streak");
      else playSound("correct");
      
      if ((score + 1) >= round.pass && score < round.pass) setShowConfetti(true);
    } else {
      newStreak = 0;
      setStreak(0);
      playSound("wrong");
    }
    
    // Show feedback overlay
    setFeedback({ correct: isCorrect, points: bonusPoints, streak: newStreak });
    setTimeout(() => setFeedback(null), 1800);
    
    setResults(r => [...r, { q: currentQ, correct: isCorrect, type: q.type, question: q.q || "" }]);
    setShowNext(true);
  };
  
  const handleTimeout = () => {
    if (answered !== null) return;
    setTimerRunning(false);
    setAnswered("timeout");
    setStreak(0);
    setResults(r => [...r, { q: currentQ, correct: false, type: q.type, question: q.q || "" }]);
    setShowNext(true);
  };
  
  const handleNext = () => {
    if (currentQ + 1 >= totalQ) {
      if (bgMusicRef.current) bgMusicRef.current.stop();
      const elapsed = Math.round((Date.now() - startTime) / 1000);
      onFinish({ score, total: totalQ, maxStreak, time: elapsed, results, pass: round.pass });
      return;
    }
    setCurrentQ(c => c + 1);
    setAnswered(null);
    setShowNext(false);
    setTimerRunning(true);
    setShowConfetti(false);
    setFeedback(null);
    setMiniConfetti(false);
  };
  
  const typeLabels = {
    [QT.MCQ]: "📝 Trắc nghiệm",
    [QT.TF]: "✅ Đúng / Sai",
    [QT.MATCH]: "🔗 Nối cặp",
    [QT.CIRCUIT]: "🔧 Sắp xếp",
    [QT.VIDEO]: "🎬 Video + Trắc nghiệm",
    [QT.DRAW]: "✏️ Vẽ mạch",
  };
  
  const diffLabels = { 1: "Dễ", 2: "Trung bình", 3: "Khó" };
  const diffColors = { 1: S.success, 2: S.warning, 3: S.error };
  
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(180deg, ${S.bg} 0%, #0D2137 100%)`, fontFamily: S.fontMain, color: S.text, position: "relative", overflow: "hidden" }}>
      <Confetti active={showConfetti} />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');
        @keyframes shake { 0%,100%{transform:translateX(0)} 10%{transform:translateX(-8px)} 30%{transform:translateX(8px)} 50%{transform:translateX(-6px)} 70%{transform:translateX(6px)} 90%{transform:translateX(-3px)} }
        @keyframes pop-in { from{transform:scale(0.8);opacity:0} to{transform:scale(1);opacity:1} }
        @keyframes correct-pulse { 0%{box-shadow:0 0 0 0 rgba(0,200,83,0.5)} 70%{box-shadow:0 0 0 20px rgba(0,200,83,0)} 100%{box-shadow:0 0 0 0 rgba(0,200,83,0)} }
        @keyframes wrong-shake { 0%,100%{transform:translateX(0)} 15%{transform:translateX(-12px) rotate(-1deg)} 30%{transform:translateX(10px) rotate(1deg)} 45%{transform:translateX(-8px)} 60%{transform:translateX(6px)} 75%{transform:translateX(-3px)} }
        @keyframes feedback-enter { 0%{transform:scale(0) rotate(-10deg);opacity:0} 50%{transform:scale(1.3) rotate(5deg);opacity:1} 100%{transform:scale(1) rotate(0deg);opacity:1} }
        @keyframes feedback-exit { from{transform:scale(1);opacity:1} to{transform:scale(0.3) translateY(-60px);opacity:0} }
        @keyframes points-fly { 0%{transform:translateY(0) scale(1);opacity:1} 100%{transform:translateY(-80px) scale(1.5);opacity:0} }
        @keyframes streak-fire { 0%{transform:scale(0.5);opacity:0} 30%{transform:scale(1.4);opacity:1} 60%{transform:scale(0.9)} 100%{transform:scale(1);opacity:1} }
        @keyframes screen-flash-green { 0%{opacity:0.3} 100%{opacity:0} }
        @keyframes screen-flash-red { 0%{opacity:0.2} 100%{opacity:0} }
        @keyframes sparkle { 0%,100%{opacity:0;transform:scale(0) rotate(0deg)} 50%{opacity:1;transform:scale(1) rotate(180deg)} }
        @keyframes mini-confetti { 0%{transform:translateY(0) rotate(0deg);opacity:1} 100%{transform:translateY(120px) rotate(360deg);opacity:0} }
        @keyframes bounce-score { 0%{transform:scale(1)} 30%{transform:scale(1.4)} 60%{transform:scale(0.9)} 100%{transform:scale(1)} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>
      
      {/* === SCREEN FLASH === */}
      {feedback && (
        <div style={{
          position: "fixed", inset: 0, pointerEvents: "none", zIndex: 50,
          background: feedback.correct ? "radial-gradient(circle, rgba(46,204,113,0.2), transparent 70%)" : "radial-gradient(circle, rgba(255,107,107,0.18), transparent 70%)",
          animation: feedback.correct ? "screen-flash-green 0.8s ease forwards" : "screen-flash-red 0.6s ease forwards",
        }} />
      )}
      
      {/* === MINI CONFETTI (per correct answer) === */}
      {miniConfetti && (
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 60, overflow: "hidden" }}>
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} style={{
              position: "absolute",
              left: `${30 + Math.random() * 40}%`,
              top: `${30 + Math.random() * 20}%`,
              width: 4 + Math.random() * 6,
              height: 4 + Math.random() * 6,
              background: ["#FFD43B", "#FF7EB3", "#5EEBC2", "#4DA8FF", "#FF6B6B", "#2ECC71"][i % 6],
              borderRadius: Math.random() > 0.5 ? "50%" : "1px",
              animation: `mini-confetti ${0.8 + Math.random() * 0.6}s ${Math.random() * 0.3}s ease-out forwards`,
            }} />
          ))}
        </div>
      )}
      
      {/* === FEEDBACK OVERLAY (emoji + points + streak) === */}
      {feedback && (
        <div style={{
          position: "fixed", top: "30%", left: "50%", transform: "translateX(-50%)",
          zIndex: 70, pointerEvents: "none", textAlign: "center",
          animation: "feedback-enter 0.4s ease, feedback-exit 0.4s 1.2s ease forwards",
        }}>
          {/* Big Emoji */}
          <div style={{ fontSize: 80, lineHeight: 1, marginBottom: 8 }}>
            {feedback.correct 
              ? feedback.streak >= 5 ? "🔥" : feedback.streak >= 3 ? "🎯" : ["✨", "🎉", "💪", "👏", "⚡"][Math.floor(Math.random() * 5)]
              : ["😢", "💔", "😅"][Math.floor(Math.random() * 3)]
            }
          </div>
          
          {/* Points Flying Up */}
          {feedback.correct && (
            <div style={{
              fontSize: 32, fontWeight: 900, fontFamily: S.fontDisplay,
              color: S.gold, textShadow: "0 2px 10px rgba(255,217,61,0.5)",
              animation: "points-fly 1.2s 0.3s ease forwards",
            }}>
              +{feedback.points} điểm
            </div>
          )}
          
          {/* Streak Banner */}
          {feedback.correct && feedback.streak >= 3 && (
            <div style={{
              marginTop: 8, padding: "6px 20px",
              background: "linear-gradient(135deg, #FF006E, #FFD60A)",
              borderRadius: 20, display: "inline-block",
              animation: "streak-fire 0.5s 0.2s ease both",
            }}>
              <span style={{ fontSize: 18, fontWeight: 900, fontFamily: S.fontDisplay, color: "#fff" }}>
                🔥 STREAK x{feedback.streak}!
              </span>
            </div>
          )}
          
          {/* Wrong answer text */}
          {!feedback.correct && (
            <div style={{
              fontSize: 20, fontWeight: 800, fontFamily: S.fontDisplay,
              color: S.error, textShadow: "0 2px 8px rgba(255,82,82,0.4)",
            }}>
              Sai rồi!
            </div>
          )}
        </div>
      )}
      
      {/* === SPARKLES around score when correct === */}
      {feedback?.correct && (
        <div style={{ position: "fixed", top: 8, right: 16, pointerEvents: "none", zIndex: 55 }}>
          {[0, 1, 2, 3, 4, 5].map(i => (
            <div key={i} style={{
              position: "absolute",
              top: -10 + Math.sin(i * 60 * Math.PI / 180) * 25,
              left: -10 + Math.cos(i * 60 * Math.PI / 180) * 25,
              width: 6, height: 6,
              background: S.gold,
              borderRadius: "50%",
              animation: `sparkle 0.6s ${i * 0.08}s ease both`,
            }} />
          ))}
        </div>
      )}
      
      {/* Header */}
      <div style={{ padding: "14px 16px", background: S.bgCard, borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: 600, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button onClick={onBack} style={{ background: "none", border: "none", color: S.textDim, fontSize: 14, cursor: "pointer", fontFamily: S.fontMain }}>
              ← Exit
            </button>
            <button onClick={() => setMusicOn(m => !m)} 
              style={{ background: musicOn ? "rgba(77,168,255,0.15)" : "rgba(255,255,255,0.05)", border: "1px solid " + (musicOn ? "rgba(77,168,255,0.3)" : "rgba(255,255,255,0.1)"), borderRadius: 8, padding: "4px 10px", cursor: "pointer", fontSize: 16, color: musicOn ? S.primary : S.textDim, display: "flex", alignItems: "center", gap: 4, transition: "all 0.2s" }}
              title={musicOn ? "Mute music" : "Play music"}>
              {musicOn ? "🎵" : "🔇"}
            </button>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 12, color: S.textDim }}>{round.subtitle}</div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{round.title}</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: S.gold, animation: feedback?.correct ? "bounce-score 0.4s ease" : "none" }}>{score}/{totalQ}</div>
            {streak >= 3 && <div style={{ fontSize: 11, color: S.secondary }}>🔥 x{streak}</div>}
          </div>
        </div>
        <div style={{ maxWidth: 600, margin: "10px auto 0" }}>
          <ProgressBar current={currentQ + 1} total={totalQ} color={S.primary} />
        </div>
      </div>
      
      {/* Question Area */}
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "20px 16px" }}>
        {/* Timer + Meta */}
        <div style={{ marginBottom: 16 }}>
          <Timer seconds={timePerQ} onTimeout={handleTimeout} running={timerRunning} key={currentQ} />
          <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
            <span style={{ padding: "3px 10px", background: "rgba(77,168,255,0.12)", borderRadius: 6, fontSize: 12, color: S.primary }}>
              {typeLabels[q.type]}
            </span>
            <span style={{ padding: "3px 10px", background: `${diffColors[q.diff]}22`, borderRadius: 6, fontSize: 12, color: diffColors[q.diff] }}>
              {diffLabels[q.diff]}
            </span>
            <span style={{ padding: "3px 10px", background: "rgba(255,255,255,0.05)", borderRadius: 6, fontSize: 12, color: S.textDim }}>
              Q{currentQ + 1}/{totalQ}
            </span>
          </div>
        </div>
        
        {/* Question Text */}
        <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.6, marginBottom: 20, animation: "pop-in 0.3s ease" }}>
          {q.q}
        </div>
        
        {/* Question Component */}
        <div style={{ animation: "pop-in 0.3s ease" }}>
          {q.type === QT.MCQ && <MCQQuestion question={q} onAnswer={handleAnswer} answered={answered} />}
          {q.type === QT.TF && <TFQuestion question={q} onAnswer={handleAnswer} answered={answered} />}
          {q.type === QT.MATCH && <MatchQuestion question={q} onAnswer={handleAnswer} answered={answered} />}
          {q.type === QT.CIRCUIT && <CircuitQuestion question={q} onAnswer={handleAnswer} answered={answered} />}
          {q.type === QT.VIDEO && <VideoQuestion question={q} onAnswer={handleAnswer} answered={answered} />}
        </div>
        
        {/* Timeout message */}
        {answered === "timeout" && (
          <div style={{ marginTop: 16, padding: 14, background: "rgba(255,82,82,0.15)", borderRadius: 12, textAlign: "center", color: S.error, fontWeight: 600, animation: "shake 0.4s ease" }}>
            ⏰ Hết giờ!
          </div>
        )}
        
        {/* Feedback + Next */}
        {showNext && (
          <div style={{ marginTop: 20, display: "flex", justifyContent: "center", animation: "pop-in 0.3s ease" }}>
            <button onClick={handleNext}
              style={{ padding: "14px 40px", background: "linear-gradient(135deg, #6C63FF, #5A52E0)", border: "none", borderRadius: 14, color: "#fff", fontSize: 16, fontWeight: 700, fontFamily: S.fontMain, cursor: "pointer", boxShadow: "0 4px 20px rgba(108,99,255,0.4)" }}>
              {currentQ + 1 >= totalQ ? "Xem kết quả 🏆" : "Câu tiếp theo →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// AI POP-UP MENTOR — Phân tích câu sai + đề xuất bài tập
// Hiển thị sau mỗi lượt thi
// ═══════════════════════════════════════════════════════════════

const AI_ADVICE_DB = {
  "ohm": {
    topic: "Định luật Ohm",
    advice: "Em cần nắm vững công thức I = U/R. Hãy nhớ: I tỉ lệ thuận với U, tỉ lệ nghịch với R.",
    exercises: [
      { q: "Cho U = 24V, R = 8Ω. Tính I?", a: "I = U/R = 24/8 = 3A" },
      { q: "Cho I = 0.5A, U = 6V. Tính R?", a: "R = U/I = 6/0.5 = 12Ω" },
    ]
  },
  "resistance": {
    topic: "Điện trở",
    advice: "Điện trở phụ thuộc vào chất liệu, chiều dài và tiết diện dây dẫn. Hãy nhớ R = ρl/S.",
    exercises: [
      { q: "Dây đồng dài 100m, tiết diện 0.5mm², ρ = 1.7×10⁻⁸ Ωm. Tính R?", a: "R = 1.7×10⁻⁸ × 100 / (0.5×10⁻⁶) = 3.4Ω" },
      { q: "Khi tăng chiều dài dây dẫn gấp đôi, điện trở thay đổi thế nào?", a: "Điện trở tăng gấp đôi vì R tỉ lệ thuận với l" },
    ]
  },
  "series": {
    topic: "Mạch nối tiếp",
    advice: "Trong mạch nối tiếp: I không đổi qua mỗi phần tử, U tổng = U₁ + U₂, R_tđ = R₁ + R₂.",
    exercises: [
      { q: "R₁ = 5Ω nt R₂ = 15Ω, U = 40V. Tính I và U qua R₁?", a: "R_tđ = 20Ω → I = 2A → U₁ = I×R₁ = 10V" },
      { q: "Hai bóng đèn mắc nối tiếp, đèn 1 tắt. Đèn 2 có sáng không?", a: "Không, vì mạch hở, dòng điện không chạy qua đèn 2." },
    ]
  },
  "parallel": {
    topic: "Mạch song song",
    advice: "Trong mạch song song: U không đổi, I tổng = I₁ + I₂, 1/R_tđ = 1/R₁ + 1/R₂.",
    exercises: [
      { q: "R₁ = 10Ω // R₂ = 15Ω, U = 30V. Tính I tổng?", a: "I₁ = 3A, I₂ = 2A → I = 5A" },
      { q: "R₁ = 6Ω // R₂ = 6Ω. Tính R_tđ?", a: "R_tđ = 6×6/(6+6) = 3Ω" },
    ]
  },
  "power": {
    topic: "Công suất điện",
    advice: "Công suất P = U×I = I²R = U²/R. Đơn vị: Oát (W). 1kW = 1000W.",
    exercises: [
      { q: "Bóng đèn 220V-100W. Tính I qua đèn?", a: "I = P/U = 100/220 ≈ 0.45A" },
      { q: "Bàn là 1000W dùng 2 giờ. Tính điện năng tiêu thụ?", a: "A = P×t = 1×2 = 2kWh" },
    ]
  },
  "energy": {
    topic: "Điện năng tiêu thụ",
    advice: "A = P × t (kWh). Tiền điện = số kWh × giá mỗi kWh. Hãy nhớ đổi đơn vị đúng.",
    exercises: [
      { q: "Máy giặt 500W chạy 1.5 giờ/ngày, 30 ngày. Giá 2000đ/kWh. Tính tiền?", a: "A = 0.5×1.5×30 = 22.5kWh → Tiền = 22.5×2000 = 45,000đ" },
      { q: "Gia đình dùng 150kWh/tháng. Giá 2500đ/kWh. Tính tiền điện?", a: "Tiền = 150 × 2500 = 375,000đ" },
    ]
  },
  "general": {
    topic: "Kiến thức tổng hợp",
    advice: "Hãy ôn lại các công thức cơ bản: I=U/R, P=UI, A=Pt và phân biệt mạch nối tiếp / song song.",
    exercises: [
      { q: "So sánh đặc điểm mạch nối tiếp và song song?", a: "NT: I bằng nhau, U cộng dồn. SS: U bằng nhau, I cộng dồn." },
      { q: "Tại sao thiết bị gia đình mắc song song?", a: "Để mỗi thiết bị nhận cùng HĐT 220V và hoạt động độc lập." },
    ]
  }
};

function analyzeWrongAnswers(results, roundId) {
  const wrong = results.filter(r => !r.correct);
  if (wrong.length === 0) return null;

  // Detect weak topics based on wrong answer questions
  const topicHits = {};
  wrong.forEach(w => {
    const qText = (w.question || "").toLowerCase();
    if (qText.includes("ohm") || qText.includes("ôm") || qText.includes("i = u") || qText.includes("i=u")) topicHits["ohm"] = (topicHits["ohm"] || 0) + 1;
    if (qText.includes("điện trở") || qText.includes("resistance") || qText.includes("ρ")) topicHits["resistance"] = (topicHits["resistance"] || 0) + 1;
    if (qText.includes("nối tiếp") || qText.includes("series")) topicHits["series"] = (topicHits["series"] || 0) + 1;
    if (qText.includes("song song") || qText.includes("parallel")) topicHits["parallel"] = (topicHits["parallel"] || 0) + 1;
    if (qText.includes("công suất") || qText.includes("power") || qText.includes("p =")) topicHits["power"] = (topicHits["power"] || 0) + 1;
    if (qText.includes("điện năng") || qText.includes("kwh") || qText.includes("tiền điện")) topicHits["energy"] = (topicHits["energy"] || 0) + 1;
  });

  // Pick top 2 topics or fallback to general
  let topics = Object.entries(topicHits).sort((a, b) => b[1] - a[1]).map(e => e[0]).slice(0, 2);
  if (topics.length === 0) {
    if (roundId === 1) topics = ["ohm", "resistance"];
    else if (roundId === 2) topics = ["series", "parallel"];
    else if (roundId === 3) topics = ["power", "energy"];
    else topics = ["general"];
  }

  return topics.map(t => AI_ADVICE_DB[t] || AI_ADVICE_DB["general"]);
}

function AIPopupMentor({ results, roundId, onClose }) {
  const [expanded, setExpanded] = useState(null);
  const [showExercises, setShowExercises] = useState(false);

  const wrong = results.filter(r => !r.correct);
  const advice = analyzeWrongAnswers(results, roundId);

  if (!advice || wrong.length === 0) {
    return (
      <div style={{
        position: "fixed", inset: 0, background: "rgba(5,10,20,0.88)", backdropFilter: "blur(8px)",
        display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: 16,
        fontFamily: "'Be Vietnam Pro',-apple-system,'Segoe UI',sans-serif",
      }}>
        <div style={{
          background: "#0E1A2E", borderRadius: 24, border: "1px solid rgba(77,168,255,0.15)",
          padding: 32, maxWidth: 440, width: "100%", textAlign: "center", color: "#E2E8F0",
        }}>
          <div style={{ fontSize: 56, marginBottom: 12 }}>🏆</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: "#5EEBC2", marginBottom: 8 }}>Xuất sắc!</div>
          <div style={{ fontSize: 14, color: "#5A7A9B", lineHeight: 1.7, marginBottom: 20 }}>
            Em trả lời đúng tất cả! Không có lỗ hổng kiến thức nào cần bổ sung.
          </div>
          <button onClick={onClose} style={{
            padding: "12px 28px", borderRadius: 12, border: "none", cursor: "pointer",
            background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)", color: "#fff",
            fontSize: 14, fontWeight: 700, fontFamily: "'Be Vietnam Pro',system-ui,sans-serif",
          }}>Đóng</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(5,10,20,0.88)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: 16,
      fontFamily: "'Be Vietnam Pro',-apple-system,'Segoe UI',sans-serif",
    }}>
      <div style={{
        background: "#0E1A2E", borderRadius: 24, border: "1px solid rgba(77,168,255,0.15)",
        padding: 28, maxWidth: 520, width: "100%", maxHeight: "85vh", overflowY: "auto",
        color: "#E2E8F0",
      }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
          }}>🤖</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 800 }}>AI Mentor phân tích</div>
            <div style={{ fontSize: 12, color: "#5A7A9B" }}>Dựa trên {wrong.length} câu trả lời sai</div>
          </div>
          <button onClick={onClose} style={{
            marginLeft: "auto", width: 32, height: 32, borderRadius: 8,
            border: "1px solid rgba(77,168,255,0.15)", background: "transparent",
            color: "#5A7A9B", fontSize: 16, cursor: "pointer", display: "flex",
            alignItems: "center", justifyContent: "center",
          }}>✕</button>
        </div>

        {/* Summary */}
        <div style={{
          background: "rgba(255,107,107,0.08)", border: "1px solid rgba(255,107,107,0.2)",
          borderRadius: 14, padding: "14px 16px", marginBottom: 16,
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#FF6B6B", marginBottom: 6 }}>
            📊 Em sai {wrong.length}/{results.length} câu
          </div>
          <div style={{ fontSize: 12, color: "#5A7A9B", lineHeight: 1.6 }}>
            AI Mentor đã phân tích và phát hiện lỗ hổng kiến thức ở {advice.length} chủ đề. Hãy xem lời khuyên bên dưới!
          </div>
        </div>

        {/* Advice per topic */}
        {advice.map((item, idx) => (
          <div key={idx} style={{
            background: "rgba(77,168,255,0.06)", border: "1px solid rgba(77,168,255,0.12)",
            borderRadius: 14, padding: 16, marginBottom: 12,
          }}>
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              cursor: "pointer",
            }} onClick={() => setExpanded(expanded === idx ? null : idx)}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  width: 28, height: 28, borderRadius: 8,
                  background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)",
                  fontSize: 13, fontWeight: 800, color: "#070E1A",
                }}>{idx + 1}</span>
                <span style={{ fontSize: 15, fontWeight: 700 }}>{item.topic}</span>
              </div>
              <span style={{ fontSize: 16, color: "#5A7A9B", transition: "transform 0.2s", transform: expanded === idx ? "rotate(180deg)" : "none" }}>▼</span>
            </div>

            {/* Advice text - always visible */}
            <div style={{
              marginTop: 10, padding: "10px 14px", borderRadius: 10,
              background: "rgba(94,235,194,0.06)", border: "1px solid rgba(94,235,194,0.15)",
              fontSize: 13, lineHeight: 1.7, color: "#5EEBC2",
            }}>
              💡 {item.advice}
            </div>

            {/* Expandable exercises */}
            {expanded === idx && (
              <div style={{ marginTop: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#FFD43B", marginBottom: 8 }}>📝 Bài tập bổ sung:</div>
                {item.exercises.map((ex, ei) => (
                  <div key={ei} style={{
                    background: "rgba(255,255,255,0.03)", borderRadius: 10,
                    padding: 12, marginBottom: 8, border: "1px solid rgba(255,255,255,0.05)",
                  }}>
                    <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Câu {ei + 1}: {ex.q}</div>
                    <details>
                      <summary style={{ fontSize: 12, color: "#4DA8FF", cursor: "pointer", fontWeight: 600 }}>Xem đáp án</summary>
                      <div style={{ marginTop: 6, fontSize: 12, color: "#5EEBC2", lineHeight: 1.6, paddingLeft: 8, borderLeft: "2px solid rgba(94,235,194,0.3)" }}>
                        {ex.a}
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* CTA */}
        <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
          <button onClick={onClose} style={{
            flex: 1, padding: "12px 0", borderRadius: 12, border: "none",
            background: "linear-gradient(135deg, #4DA8FF, #5EEBC2)", color: "#fff",
            fontSize: 14, fontWeight: 700, cursor: "pointer",
            fontFamily: "'Be Vietnam Pro',system-ui,sans-serif",
          }}>Đã hiểu, tiếp tục</button>
        </div>
      </div>
    </div>
  );
}

// ── Result Screen ──
function ResultScreen({ roundId, result, onRetry, onHome }) {
  const [showAIPopup, setShowAIPopup] = useState(true);
  const round = ROUNDS.find(r => r.id === roundId);
  const passed = result.score >= result.pass;
  const pct = Math.round((result.score / result.total) * 100);
  const stars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
  
  const minutes = Math.floor(result.time / 60);
  const seconds = result.time % 60;
  
  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(180deg, ${S.bg} 0%, #0D2137 100%)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "30px 16px", fontFamily: S.fontMain, color: S.text }}>
      <Confetti active={passed} />
      {showAIPopup && (
        <AIPopupMentor
          results={result.results}
          roundId={roundId}
          onClose={() => setShowAIPopup(false)}
        />
      )}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&display=swap');
        @keyframes bounce-in { 0%{transform:scale(0)} 50%{transform:scale(1.1)} 100%{transform:scale(1)} }
        @keyframes slide-up { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
      
      <div style={{ textAlign: "center", maxWidth: 400, width: "100%" }}>
        {/* Icon */}
        <div style={{ fontSize: 72, marginBottom: 10, animation: "bounce-in 0.6s ease" }}>
          {passed ? "🎉" : "😅"}
        </div>
        
        {/* Title */}
        <h2 style={{ fontFamily: S.fontDisplay, fontSize: 28, marginBottom: 6, color: passed ? S.gold : S.error }}>
          {passed ? "Excellent!" : "Not yet!"}
        </h2>
        <p style={{ color: S.textDim, fontSize: 14, marginBottom: 20 }}>
          {round.subtitle} · {round.title}
        </p>
        
        {/* Stars */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
          <Stars count={stars} />
        </div>
        
        {/* Stats Card */}
        <div style={{ background: S.bgCard, borderRadius: 20, padding: "24px 20px", marginBottom: 20, animation: "slide-up 0.5s 0.3s ease both" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, color: passed ? S.success : S.error }}>{result.score}</div>
              <div style={{ fontSize: 12, color: S.textDim }}>/ {result.total} correct</div>
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 900, color: S.accent }}>{pct}%</div>
              <div style={{ fontSize: 12, color: S.textDim }}>Accuracy</div>
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: S.gold }}>🔥 {result.maxStreak}</div>
              <div style={{ fontSize: 12, color: S.textDim }}>Best Streak</div>
            </div>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: S.primary }}>⏱️ {minutes}:{String(seconds).padStart(2, "0")}</div>
              <div style={{ fontSize: 12, color: S.textDim }}>Time</div>
            </div>
          </div>
          
          {/* By type breakdown */}
          <div style={{ marginTop: 20, borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Results by type:</div>
            {Object.values(QT).map(type => {
              const ofType = result.results.filter(r => r.type === type);
              if (ofType.length === 0) return null;
              const correct = ofType.filter(r => r.correct).length;
              const labels = { [QT.MCQ]: "Multiple Choice", [QT.TF]: "True/False", [QT.MATCH]: "Matching", [QT.CIRCUIT]: "Sorting", [QT.VIDEO]: "Video", [QT.DRAW]: "Drawing" };
              return (
                <div key={type} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 13, color: S.textDim }}>{labels[type]}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: correct === ofType.length ? S.success : S.text }}>{correct}/{ofType.length}</span>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Pass/Fail message */}
        <div style={{ padding: "12px 16px", background: passed ? "rgba(46,204,113,0.1)" : "rgba(255,107,107,0.1)", borderRadius: 12, marginBottom: 20, border: `1px solid ${passed ? S.success : S.error}33` }}>
          <p style={{ fontSize: 14, color: passed ? S.success : S.error, fontWeight: 600 }}>
            {passed 
              ? roundId === 4 
                ? "🏆 You completed all of Chapter III: Electricity!" 
                : `✅ Passed! Round ${roundId + 1 <= 4 ? roundId + 1 : ""} is now unlocked.`
              : `❌ Need ${result.pass}/${result.total} to pass. Try again!`
            }
          </p>
        </div>
        
        {/* Buttons */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
          <button onClick={onRetry}
            style={{ padding: "12px 24px", background: passed ? "rgba(255,255,255,0.08)" : "linear-gradient(135deg, #4DA8FF, #3B8DE0)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: S.fontMain, cursor: "pointer" }}>
            {passed ? "Replay" : "Try Again 🔄"}
          </button>
          <button onClick={onHome}
            style={{ padding: "12px 24px", background: passed ? "linear-gradient(135deg, #4DA8FF, #3B8DE0)" : "rgba(255,255,255,0.08)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 700, fontFamily: S.fontMain, cursor: "pointer" }}>
            Home 🏠
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// DỮ LIỆU BÀI GIẢNG AI TEACHER
// Hướng dẫn chèn video: Thêm trường "videoUrl" vào mỗi step
// Ví dụ: videoUrl: "/videos/bai11-dientro.mp4"
// ═══════════════════════════════════════════════════════════════

const LESSONS = {
  1: {
    title: "Điện trở và Định luật Ohm",
    teacherName: "CÔ LILY",
    teacherImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    steps: [
      {
        header: "1. Điện trở (R)",
        notes: [
          "Trị số R = U / I không đổi với mỗi dây dẫn",
          "Đơn vị: Ôm (kí hiệu Ω)",
          "Ý nghĩa: Đặc trưng cho mức độ cản trở dòng điện"
        ],
        formula: "R = U / I",
        speech: "Chào các em! Đầu tiên chúng ta học về Điện trở. Hãy nhớ R bằng U chia I. Trị số này đặc trưng cho việc vật dẫn cản trở dòng điện nhiều hay ít.",
        // videoUrl: "/videos/bai11-dientro.mp4"
      },
      {
        header: "2. Định luật Ohm",
        notes: [
          "Cường độ dòng điện I tỉ lệ thuận với hiệu điện thế U",
          "Cường độ dòng điện I tỉ lệ nghịch với điện trở R",
          "Biểu thức: I = U / R"
        ],
        formula: "I = U / R",
        speech: "Định luật Ohm là kiến thức quan trọng nhất. Cường độ dòng điện I tỉ lệ thuận với hiệu điện thế U và tỉ lệ nghịch với điện trở R."
      },
      {
        header: "3. Điện trở của dây dẫn",
        notes: [
          "Tỉ lệ thuận với chiều dài (l)",
          "Tỉ lệ nghịch với tiết diện (S)",
          "Phụ thuộc vào vật liệu làm dây (ρ)"
        ],
        formula: "R = ρ × l / S",
        speech: "Điện trở của một sợi dây phụ thuộc vào ba yếu tố: chiều dài, tiết diện và chất liệu làm dây. Công thức là R bằng rô nhân l chia S."
      }
    ]
  },
  2: {
    title: "Đoạn mạch nối tiếp và Song song",
    teacherName: "CÔ LILY",
    teacherImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    steps: [
      {
        header: "1. Đoạn mạch nối tiếp",
        notes: [
          "Dòng điện như nhau: I = I₁ = I₂",
          "Tổng hiệu điện thế: U = U₁ + U₂",
          "Điện trở tương đương: Rtđ = R₁ + R₂",
          "Tỉ số: U₁/U₂ = R₁/R₂"
        ],
        formula: "Rtđ = R₁ + R₂",
        speech: "Trong mạch nối tiếp, dòng điện là duy nhất, chạy qua mọi phần tử bằng nhau. Hiệu điện thế sẽ chia ra tỉ lệ thuận với các điện trở thành phần."
      },
      {
        header: "2. Đoạn mạch song song",
        notes: [
          "Tổng dòng điện: I = I₁ + I₂",
          "Hiệu điện thế bằng nhau: U = U₁ = U₂",
          "Nghịch đảo điện trở: 1/Rtđ = 1/R₁ + 1/R₂",
          "Tỉ số: I₁/I₂ = R₂/R₁"
        ],
        formula: "1/Rtđ = 1/R₁ + 1/R₂",
        speech: "Ngược lại, mạch song song có hiệu điện thế bằng nhau ở mỗi nhánh. Cường độ dòng điện ở mỗi nhánh sẽ tỉ lệ nghịch với điện trở nhánh đó."
      }
    ]
  },
  3: {
    title: "Năng lượng điện và Công suất điện",
    teacherName: "CÔ LILY",
    teacherImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    steps: [
      {
        header: "1. Điện năng (W)",
        notes: [
          "Là năng lượng của dòng điện sinh ra",
          "Đơn vị: Jun (J)",
          "Trong sinh hoạt dùng kWh (1 kWh = 3.600.000 J)"
        ],
        formula: "W = U × I × t = P × t",
        speech: "Điện năng là công mà dòng điện sinh ra. Các em lưu ý đơn vị chuẩn là Jun, nhưng số điện ở nhà mình tính bằng kilôoát giờ nhé."
      },
      {
        header: "2. Công suất điện (P)",
        notes: [
          "Là tốc độ tiêu thụ điện năng",
          "Đơn vị: Oát (W)",
          "Công suất định mức: giá trị ghi trên thiết bị"
        ],
        formula: "P = U × I = I² × R",
        speech: "Công suất P đặc trưng cho tốc độ tiêu thụ điện. Một thiết bị có công suất càng lớn thì hoạt động càng mạnh và tốn nhiều điện năng hơn."
      }
    ]
  },
  4: {
    title: "Ôn tập Chương III: Điện",
    teacherName: "CÔ LILY",
    teacherImg: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    steps: [
      {
        header: "Tổng hợp công thức trọng tâm",
        notes: [
          "Định luật Ohm: I = U/R",
          "Nối tiếp: Rtđ = R₁ + R₂ · Song song: 1/Rtđ = 1/R₁ + 1/R₂",
          "Công suất: P = UI = I²R = U²/R",
          "Điện năng: W = P × t"
        ],
        formula: "I = U/R  |  P = UI  |  W = Pt",
        speech: "Bây giờ chúng ta ôn lại toàn bộ kiến thức Chương III. Hãy nhớ ba công thức cốt lõi: Định luật Ohm, Công suất điện, và Điện năng tiêu thụ."
      }
    ]
  }
};

// ── Màn hình bài giảng AI Teacher ──
function LessonScreen({ roundId, onStartQuiz, onBack }) {
  const lesson = LESSONS[roundId];
  const round = ROUNDS.find(r => r.id === roundId);
  const [step, setStep] = useState(0);
  const totalSteps = lesson.steps.length;
  const current = lesson.steps[step];
  
  const nextStep = () => { if (step < totalSteps - 1) setStep(s => s + 1); };
  const prevStep = () => { if (step > 0) setStep(s => s - 1); };
  const isLastStep = step === totalSteps - 1;
  
  const videoSources = lesson.steps.map((s) => s.videoUrl || null);
  const hasVideo = !!videoSources[step];
  
  return (
    <div style={{ minHeight: "100vh", background: "radial-gradient(ellipse at center, #0D2137 0%, #0B1929 100%)", fontFamily: S.fontMain, color: S.text, display: "flex", flexDirection: "column" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Fredoka+One&family=JetBrains+Mono:wght@400;700&display=swap');
        @keyframes fade-slide { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse-border { 0%,100%{border-color:rgba(77,168,255,0.3)} 50%{border-color:rgba(77,168,255,0.7)} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>
      
      {/* Thanh tiêu đề */}
      <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={onBack}
          style={{ background: "none", border: "none", color: S.textDim, fontSize: 14, cursor: "pointer", fontFamily: S.fontMain }}>
          ← Quay lại
        </button>
        <div style={{ fontSize: 12, color: S.textDim }}>
          Phần {step + 1} / {totalSteps}
        </div>
      </div>
      
      {/* Nội dung chính */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", maxWidth: 700, width: "100%", margin: "0 auto", padding: "0 16px 20px", gap: 16 }}>
        
        {/* VÙNG VIDEO */}
        <div style={{
          width: "100%", aspectRatio: "16/9", borderRadius: 16, overflow: "hidden",
          background: "linear-gradient(145deg, #122240, #1A3055)",
          border: "2px solid rgba(77,168,255,0.2)",
          position: "relative",
          animation: hasVideo ? "none" : "pulse-border 3s ease-in-out infinite",
        }}>
          {hasVideo ? (
            <video 
              src={videoSources[step]} 
              controls 
              autoPlay
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, position: "relative" }}>
              <div style={{
                position: "absolute", inset: 0, opacity: 0.05,
                background: "linear-gradient(90deg, transparent, rgba(77,168,255,0.3), transparent)",
                backgroundSize: "200% 100%",
                animation: "shimmer 3s ease-in-out infinite",
              }} />
              
              <img src={lesson.teacherImg} alt="AI Teacher"
                style={{ width: 72, height: 72, borderRadius: "50%", objectFit: "cover", border: "3px solid rgba(77,168,255,0.4)", boxShadow: "0 0 20px rgba(77,168,255,0.2)" }} />
              
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(77,168,255,0.15)", padding: "5px 14px", borderRadius: 16 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: S.primary }}>GIÁO VIÊN AI: {lesson.teacherName}</span>
              </div>
              
              <div style={{ textAlign: "center", padding: "0 24px" }}>
                <p style={{ color: S.textDim, fontSize: 12 }}>Video bài giảng sẽ được cập nhật</p>
                <p style={{ color: "rgba(77,168,255,0.5)", fontSize: 11, marginTop: 4 }}>HeyGen / D-ID AI Video</p>
              </div>
            </div>
          )}
        </div>
        
        {/* Lời thoại giáo viên */}
        <div style={{ textAlign: "center", color: S.textDim, fontSize: 13, fontStyle: "italic", padding: "0 12px", lineHeight: 1.6, minHeight: 40 }}>
          "{current.speech}"
        </div>
        
        {/* Bảng kiến thức */}
        <div style={{
          flex: 1,
          background: "linear-gradient(145deg, #162e2e, #1a3a3a)",
          border: "8px solid #4a3728",
          borderRadius: 16,
          padding: 24,
          boxShadow: "inset 0 0 40px rgba(0,0,0,0.6), 0 8px 32px rgba(0,0,0,0.4)",
          display: "flex", flexDirection: "column",
          animation: "fade-slide 0.5s ease",
          minHeight: 220,
        }} key={step}>
          <div style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: 12, marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <h2 style={{ color: "#FBBF24", fontSize: "clamp(16px, 3.5vw, 22px)", fontWeight: 800, fontFamily: S.fontDisplay }}>{round.title.toUpperCase()}</h2>
              <p style={{ color: "#93C5FD", fontSize: 10, letterSpacing: 2, marginTop: 2, textTransform: "uppercase" }}>Kiến thức trọng tâm — KHTN 9</p>
            </div>
          </div>
          
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14, textDecoration: "underline", textUnderlineOffset: 6, textDecorationColor: "rgba(77,168,255,0.4)" }}>
            {current.header}
          </h3>
          
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 20, flex: 1 }}>
            {current.notes.map((note, i) => (
              <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                <span style={{ color: S.accent, fontSize: 16, lineHeight: 1 }}>✦</span>
                <span style={{ fontSize: 14, lineHeight: 1.6, color: "rgba(255,255,255,0.9)" }}>{note}</span>
              </li>
            ))}
          </ul>
          
          <div style={{
            textAlign: "center", padding: 14,
            background: "rgba(0,0,0,0.3)", borderRadius: 10,
            border: "1px dashed rgba(74,222,128,0.4)",
          }}>
            <div style={{ fontSize: 10, color: S.textDim, marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>Công thức</div>
            <code style={{ fontSize: "clamp(20px, 4vw, 30px)", color: "#4ADE80", fontFamily: "'JetBrains Mono', monospace", fontWeight: 700 }}>
              {current.formula}
            </code>
          </div>
        </div>
        
        {/* Điều hướng */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
          <button onClick={prevStep} disabled={step === 0}
            style={{ padding: "10px 18px", background: "rgba(255,255,255,0.06)", border: "none", borderRadius: 10, color: step === 0 ? S.textDim : S.text, fontSize: 14, fontFamily: S.fontMain, cursor: step === 0 ? "not-allowed" : "pointer", opacity: step === 0 ? 0.4 : 1 }}>
            ← Quay lại
          </button>
          
          <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
            {lesson.steps.map((_, i) => (
              <div key={i} style={{
                width: i === step ? 20 : 8, height: 8, borderRadius: 4,
                background: i === step ? S.primary : i < step ? S.accent : "rgba(255,255,255,0.15)",
                transition: "all 0.3s",
              }} />
            ))}
          </div>
          
          {isLastStep ? (
            <button onClick={onStartQuiz}
              style={{ padding: "10px 24px", background: "linear-gradient(135deg, #F59E0B, #EF4444)", border: "none", borderRadius: 10, color: "#fff", fontSize: 15, fontWeight: 800, fontFamily: S.fontMain, cursor: "pointer", boxShadow: "0 4px 15px rgba(245,158,11,0.3)" }}>
              Vào làm bài ⚡
            </button>
          ) : (
            <button onClick={nextStep}
              style={{ padding: "10px 24px", background: "#FBBF24", border: "none", borderRadius: 10, color: "#000", fontSize: 14, fontWeight: 800, fontFamily: S.fontMain, cursor: "pointer" }}>
              Tiếp theo →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════

export default function GameApp() {
  const [screen, setScreen] = useState("landing");
  const [currentRound, setCurrentRound] = useState(null);
  const [completedRounds, setCompletedRounds] = useState([]);
  const [lastResult, setLastResult] = useState(null);

  const handleStartRound = (roundId) => {
    setCurrentRound(roundId);
    setScreen("lesson");
  };

  const handleStartQuiz = () => {
    setScreen("game");
  };

  const handleFinish = (result) => {
    setLastResult(result);

    if (result.score >= result.pass) {
      const newCompleted = [...new Set([...completedRounds, currentRound])];
      setCompletedRounds(newCompleted);
    }

    setScreen("result");
  };

  const handleRetry = () => setScreen("game");

  const handleHome = () => {
    setScreen("landing");
    setCurrentRound(null);
  };

  const handleBack = () => {
    setScreen("landing");
    setCurrentRound(null);
  };

  if (screen === "landing") {
    return (
      <LandingScreen
        onStart={handleStartRound}
        completedRounds={completedRounds}
      />
    );
  }

  if (screen === "lesson" && currentRound) {
    return (
      <LessonScreen
        roundId={currentRound}
        onStartQuiz={handleStartQuiz}
        onBack={handleBack}
      />
    );
  }

  if (screen === "game" && currentRound) {
    return (
      <GameScreen
        roundId={currentRound}
        onFinish={handleFinish}
        onBack={handleBack}
        key={`${currentRound}-${screen}`}
      />
    );
  }

  if (screen === "result" && lastResult) {
    return (
      <ResultScreen
        roundId={currentRound}
        result={lastResult}
        onRetry={handleRetry}
        onHome={handleHome}
      />
    );
  }

  return (
    <LandingScreen
      onStart={handleStartRound}
      completedRounds={completedRounds}
    />
  );
}