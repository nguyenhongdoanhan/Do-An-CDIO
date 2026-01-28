const voices = [
  {
    name: "Khánh Vy",
    desc: "Đọc truyện · Nữ · Thanh niên",
    lang: "Tiếng Việt · Miền Nam",
    users: "5,3 N",
    chars: "2,1 Tỷ"
  },
  {
    name: "Như Anh",
    desc: "Sách nói · Nữ · Trung niên",
    lang: "Tiếng Việt · Miền Bắc",
    users: "43 N",
    chars: "239 Tỷ"
  },
  {
    name: "Hùng Anh",
    desc: "Quảng cáo · Nam · Trưởng thành",
    lang: "Tiếng Việt · Miền Trung",
    users: "8 N",
    chars: "311,9 Tỷ"
  },
  {
    name: "Linh Nhi",
    desc: "Tin tức · Nữ · Thanh niên",
    lang: "Tiếng Việt · Miền Nam",
    users: "88 N",
    chars: "2,1 Tỷ"
  }
];

const list = document.getElementById("voiceList");

voices.forEach(v => {
  const div = document.createElement("div");
  div.className = "voice-item";
  div.innerHTML = `
    <div class="avatar"></div>
    <div>
      <strong>${v.name}</strong>
      <span class="badge">Nổi bật</span>
      <div class="lang">${v.desc}</div>
    </div>
    <div class="lang">${v.lang}</div>
    <div class="stats">👥 ${v.users} · 📄 ${v.chars}</div>
    <button class="use-btn">Sử dụng</button>
  `;
  list.appendChild(div);
});
