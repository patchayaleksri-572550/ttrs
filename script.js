const G = {
  in: [
    "ฮาร์ดแวร์ภายใน",
    [
      ["cpu", "ซีพียู"],
      ["mb", "เมนบอร์ด"],
      ["ram", "แรม"],
      ["gpu", "การ์ดจอ"],
      ["sto", "ฮาร์ดดิสก์ / SSD"],
      ["psu", "พาวเวอร์ซัพพลาย"],
      ["cool", "ชุดระบายความร้อน"],
      ["acc", "อุปกรณ์เสริมอื่นๆ"],
    ],
  ],
  out: [
    "อุปกรณ์ต่อพ่วงภายนอก",
    [
      ["mon", "จอ"],
      ["kb", "คีย์บอร์ด"],
      ["ms", "เมาส์"],
      ["case", "เคส"],
      ["aud", "ลำโพงและหูฟัง"],
      ["prn", "เครื่องพิมพ์และสแกนเนอร์"],
      ["ups", "เครื่องสำรองไฟฟ้า"],
    ],
  ],
};
// attrs: sk=socket, w=watts(TDP/TGP/capacity), t=ram type, f=form factor, l=gpu length mm, h=cooler height mm, ml=max gpu len, mh=max cooler height, ff=supported forms, sks=cooler sockets, tall=ram height mm
// ข้อมูลสินค้า (P) อยู่ในไฟล์ products.js

const $ = (id) => document.getElementById(id),
  baht = (n) => n.toLocaleString("th-TH") + " บาท";
const IC = {
  cpu: "🧠",
  mb: "🧩",
  ram: "💾",
  gpu: "🎮",
  sto: "💽",
  psu: "🔋",
  cool: "❄️",
  acc: "🧰",
  mon: "🖥️",
  kb: "⌨️",
  ms: "🖱️",
  case: "🗄️",
  aud: "🎧",
  prn: "🖨️",
  ups: "⚡",
};
const NAME = {};
Object.values(G).forEach((g) => g[1].forEach(([k, t]) => (NAME[k] = t)));
// ภาพสินค้า: ใส่ไฟล์ในโฟลเดอร์ images/ ตั้งชื่อตามรหัสสินค้า เช่น images/g1.jpg (ดูรายการใน images/รายการภาพสินค้า.txt)
// ถ้าสินค้าไหนไม่มีไฟล์ภาพ จะแสดงภาพวาดประจำหมวดแทนอัตโนมัติ
// อยากใช้ชื่อไฟล์หรือลิงก์อื่น ให้ใส่ img: "..." ในสินค้านั้นที่ products.js
let brand = "";
const IMG_DIR = "images/";
const imgSrc = (p) => p.img || IMG_DIR + p.id + ".jpg";
const B = {
  cpu: '<rect class="f" x="35" y="20" width="50" height="50" rx="6"/><rect class="c" x="47" y="32" width="26" height="26" rx="3"/><path d="M45 12v8M60 12v8M75 12v8M45 70v8M60 70v8M75 70v8M27 32h8M27 45h8M27 58h8M85 32h8M85 45h8M85 58h8"/>',
  mb: '<rect class="f" x="20" y="10" width="80" height="70" rx="5"/><rect class="c" x="30" y="20" width="28" height="28" rx="3"/><path d="M70 20v30M78 20v30M86 20v30M30 62h40M30 70h24"/><circle cx="84" cy="66" r="4"/>',
  ram: '<rect class="f" x="10" y="26" width="100" height="36" rx="3"/><rect class="c" x="19" y="34" width="18" height="20"/><rect class="c" x="42" y="34" width="18" height="20"/><rect class="c" x="65" y="34" width="18" height="20"/><path d="M18 62v8M28 62v8M38 62v8M48 62v8M72 62v8M82 62v8M92 62v8M100 62v8"/>',
  gpu: '<rect class="f" x="10" y="20" width="100" height="46" rx="6"/><circle class="c" cx="39" cy="43" r="15"/><circle class="c" cx="81" cy="43" r="15"/><circle cx="39" cy="43" r="4"/><circle cx="81" cy="43" r="4"/><path d="M30 66v8h40v-8M10 28v30"/>',
  sto: '<rect class="f" x="18" y="20" width="84" height="50" rx="7"/><path d="M30 36h36M30 46h24"/><circle class="c" cx="86" cy="52" r="8"/><path d="M30 62h10"/>',
  psu: '<rect class="f" x="16" y="16" width="88" height="58" rx="6"/><circle class="c" cx="46" cy="45" r="18"/><circle cx="46" cy="45" r="4"/><path d="M78 32h14M78 45h14M78 58h14"/>',
  cool: '<circle class="f" cx="60" cy="45" r="34"/><ellipse class="c" cx="60" cy="27" rx="8" ry="14"/><ellipse class="c" cx="60" cy="27" rx="8" ry="14" transform="rotate(90 60 45)"/><ellipse class="c" cx="60" cy="27" rx="8" ry="14" transform="rotate(180 60 45)"/><ellipse class="c" cx="60" cy="27" rx="8" ry="14" transform="rotate(270 60 45)"/><circle cx="60" cy="45" r="5"/>',
  acc: '<rect class="f" x="20" y="32" width="80" height="42" rx="6"/><path d="M44 32v-9h32v9M20 52h80"/><rect class="c" x="54" y="46" width="12" height="13" rx="2"/>',
  mon: '<rect class="f" x="14" y="10" width="92" height="54" rx="5"/><path class="c" d="M24 52l20-14 14 8 20-16 18 12"/><path d="M60 64v12M42 78h36"/>',
  kb: '<rect class="f" x="8" y="24" width="104" height="44" rx="6"/><path class="c" d="M20 36h6M32 36h6M44 36h6M56 36h6M68 36h6M80 36h6M92 36h6M24 47h6M36 47h6M48 47h6M60 47h6M72 47h6M84 47h6"/><path d="M32 58h56"/>',
  ms: '<rect class="f" x="38" y="10" width="44" height="70" rx="22"/><path d="M38 38h44M60 10v28"/><rect class="c" x="56" y="18" width="8" height="13" rx="4"/>',
  case: '<rect class="f" x="30" y="6" width="60" height="78" rx="6"/><rect class="c" x="38" y="14" width="44" height="40" rx="3"/><circle cx="60" cy="34" r="11"/><circle cx="60" cy="34" r="3"/><path d="M42 70h36"/><circle cx="60" cy="62" r="3"/>',
  aud: '<path d="M28 58V48a32 32 0 0 1 64 0v10"/><rect class="f" x="18" y="52" width="18" height="28" rx="7"/><rect class="f" x="84" y="52" width="18" height="28" rx="7"/><path class="c" d="M46 70h28"/>',
  prn: '<rect class="f" x="18" y="32" width="84" height="38" rx="6"/><rect x="32" y="10" width="56" height="22"/><rect class="c" x="32" y="56" width="56" height="24"/><path d="M40 66h40M40 73h26"/><circle cx="90" cy="42" r="2"/>',
  ups: '<rect class="f" x="22" y="10" width="76" height="68" rx="7"/><path class="c" d="M66 18L48 46h13l-7 20 20-28H62z"/><path d="M36 72h6M50 72h6M64 72h6M78 72h6"/>',
};
const ill = (c) =>
  '<svg class="ill" viewBox="0 0 120 90" aria-hidden="true">' +
  (B[c] || "") +
  "</svg>";
let cat = "",
  q = "",
  cart = 0,
  tm;
function drawMenu() {
  $("side").innerHTML =
    `<button class="mi ${!cat ? "on" : ""}" data-c="">ทั้งหมด</button>` +
    Object.values(G)
      .map(
        (g) =>
          `<h3>${g[0]}</h3>` +
          g[1]
            .map(
              ([k, t]) =>
                `<button class="mi ${k == cat ? "on" : ""}" data-c="${k}"><span>${IC[k]} ${t}</span><em>${P.filter((p) => p.c == k).length}</em></button>`,
            )
            .join(""),
      )
      .join("");
}
function drawList() {
  const s = q.trim().toLowerCase();
  const base = P.filter(
    (p) =>
      (!cat || p.c == cat) &&
      (!s || (p.n + p.s + NAME[p.c]).toLowerCase().includes(s)),
  );
  const brands = [...new Set(base.map((p) => p.brand))];
  if (!brands.includes(brand)) brand = "";
  const items = base.filter((p) => !brand || p.brand == brand);
  $("brands").innerHTML =
    brands.length > 1
      ? `<button class="bchip ${!brand ? "on" : ""}" data-b="">ทุกยี่ห้อ</button>` +
        brands
          .map(
            (b) =>
              `<button class="bchip ${b == brand ? "on" : ""}" data-b="${b}">${b}</button>`,
          )
          .join("")
      : "";
  $("hero").hidden = !!(cat || s);
  $("ttl").textContent = s ? "ผลการค้นหา" : cat ? NAME[cat] : "สินค้าทั้งหมด";
  $("cnt").textContent = items.length + " รายการ";
  $("list").innerHTML =
    items
      .map(
        (p) =>
          `<div class="card"><div class="img"><span class="tag">${NAME[p.c]}</span>${ill(p.c)}<img src="${imgSrc(p)}" alt="${p.n}" loading="lazy" onerror="this.remove()"></div><div class="cb"><small class="brandline">${p.brand}</small><b>${p.n}</b><small>${p.s}</small><div class="row"><span class="price">${baht(p.p)}${p.old ? `<s class="old">${baht(p.old)}</s>` : ""}</span><button class="add" data-id="${p.id}">+ เพิ่ม</button></div></div></div>`,
      )
      .join("") || '<div class="empty">ไม่พบสินค้าที่ค้นหา</div>';
}
$("brands").onclick = (e) => {
  const b = e.target.closest("[data-b]");
  if (!b) return;
  brand = b.dataset.b;
  drawList();
};
function toast(m) {
  const t = $("toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(tm);
  tm = setTimeout(() => t.classList.remove("show"), 1400);
}
$("menub").onclick = () => document.body.classList.toggle("menu");
$("side").onclick = (e) => {
  const b = e.target.closest(".mi");
  if (!b) return;
  cat = b.dataset.c;
  brand = "";
  tab(1);
  drawMenu();
  drawList();
  if (innerWidth <= 800) document.body.classList.remove("menu");
};
$("q").oninput = (e) => {
  q = e.target.value;
  tab(1);
  drawList();
};
$("list").onclick = (e) => {
  const b = e.target.closest(".add");
  if (!b) return;
  addCart(b.dataset.id);
};
$("go").onclick = () => tab(2);
// ---------- builder
const SL = [
  ["case", "เคส"],
  ["mb", "เมนบอร์ด"],
  ["cpu", "ซีพียู"],
  ["cool", "ชุดระบายความร้อน"],
  ["ram", "แรม"],
  ["gpu", "การ์ดจอ"],
  ["sto", "ฮาร์ดดิสก์ / SSD"],
  ["psu", "พาวเวอร์ซัพพลาย"],
];
const sel = {};
const get = (c) => P.find((p) => p.id == sel[c]);
function reason(p) {
  // reasons an option conflicts with the chosen case (case-first filtering)
  const cs = get("case");
  if (!cs) return "";
  if (p.c == "mb" && !cs.ff.includes(p.f)) return "ใหญ่เกินเคส";
  if (p.c == "gpu" && p.l > cs.ml) return "ยาวเกินเคส";
  if (p.c == "cool" && p.h > cs.mh) return "สูงเกินเคส";
  return "";
}
function drawSlots() {
  $("slots").innerHTML = SL.map(([c, t]) => {
    const opts = P.filter((p) => p.c == c)
      .map((p) => {
        const r = reason(p);
        return `<option value="${p.id}" ${r ? "disabled" : ""} ${sel[c] == p.id ? "selected" : ""}>${p.n} - ${baht(p.p)}${r ? " (" + r + ")" : ""}</option>`;
      })
      .join("");
    return `<div class="slot"><label>${t}</label><select data-s="${c}"><option value="">-- เลือก${t} --</option>${opts}</select></div>`;
  }).join("");
}
$("slots").onchange = (e) => {
  const c = e.target.dataset.s;
  if (!c) return;
  sel[c] = e.target.value;
  // drop any selection that the case no longer fits
  ["mb", "gpu", "cool"].forEach((k) => {
    const p = get(k);
    if (p && reason(p)) delete sel[k];
  });
  drawSlots();
  check();
};
function check() {
  const M = [],
    cs = get("case"),
    mb = get("mb"),
    cpu = get("cpu"),
    cl = get("cool"),
    ram = get("ram"),
    gpu = get("gpu"),
    psu = get("psu");
  const add = (t, m) => M.push(`<div class="msg ${t}">${m}</div>`);
  if (cpu && mb && cpu.sk != mb.sk)
    add(
      "err",
      `ซีพียู (${cpu.sk}) ไม่เข้ากับเมนบอร์ด (${mb.sk}) แนะนำเปลี่ยนเป็น ${P.filter(
        (p) => p.c == "mb" && p.sk == cpu.sk,
      )
        .map((p) => p.n)
        .join(" หรือ ")}`,
    );
  if (ram && mb && ram.t != mb.t)
    add("err", `แรม ${ram.t} ใช้กับเมนบอร์ด ${mb.t} ไม่ได้ ต้องใช้แรม ${mb.t} เท่านั้น`);
  if (cpu && cl && !cl.sks.includes(cpu.sk))
    add("err", `ชุดระบายความร้อนนี้ไม่รองรับซ็อกเก็ต ${cpu.sk}`);
  if (cpu && cpu.w >= 120 && cl && cl.h < 100)
    add(
      "warn",
      "ซีพียูตัวแรงความร้อนสูง ฮีตซิงก์ Low-Profile อาจระบายความร้อนไม่พอ แนะนำชุดระบายความร้อนแบบทาวเวอร์",
    );
  if (ram && cl && cs && ram.tall >= 40 && cl.h >= 150)
    add(
      "warn",
      "แรมฮีตซิงก์สูงกับชุดระบายความร้อนทาวเวอร์ขนาดใหญ่ อาจชนกัน ควรตรวจสอบระยะก่อนซื้อ",
    );
  if (mb && cs && !cs.ff.includes(mb.f))
    add("err", `เมนบอร์ด ${mb.f} ไม่พอดีกับเคสนี้`);
  if (gpu && cs && gpu.l > cs.ml)
    add("err", `การ์ดจอยาว ${gpu.l}mm เกินที่เคสรองรับ (${cs.ml}mm)`);
  else if (gpu && cs && cs.ml - gpu.l < 15)
    add("warn", `การ์ดจอเหลือที่ว่างในเคสน้อยกว่า 15mm อากาศอาจไหลเวียนไม่ดี`);
  if (cl && cs && cl.h > cs.mh)
    add("err", `ชุดระบายความร้อนสูง ${cl.h}mm เกินที่เคสรองรับ (${cs.mh}mm)`);
  if (cs && cs.glass && gpu && gpu.w >= 200)
    add(
      "warn",
      "เคสกระจกใส/ข้างโปร่งทำให้ความร้อนสะสมได้ง่าย เมื่อใช้การ์ดจอกินไฟสูง ควรเพิ่มพัดลมเคสอย่างน้อย 3 ตัว",
    );
  if (cs && cs.glass)
    add("tip", "เคสกระจกใสบางรุ่นหนักและบาง ควรตรวจสอบรุ่นก่อนซื้อและระวังตอนขนส่ง");
  if (cpu && gpu) {
    const need = cpu.w + gpu.w + 150;
    if (psu) {
      psu.w < need
        ? add("err", `พาวเวอร์ซัพพลาย ${psu.w}W ไม่เพียงพอ แนะนำอย่างน้อย ${need}W`)
        : add("ok", `พาวเวอร์ซัพพลาย ${psu.w}W เพียงพอ (ต้องการประมาณ ${need}W)`);
    } else add("tip", `ระบบนี้ควรใช้พาวเวอร์ซัพพลายอย่างน้อย ${need}W`);
  }
  if (mb && !ram) add("tip", `เมนบอร์ดนี้ใช้แรม ${mb.t}`);
  if (ram)
    add(
      "tip",
      "ปัญหาที่พบบ่อย: ความเข้ากันของแรม แนะนำเลือกแรมเป็นคู่ชุดเดียวกัน (Kit) และดูรายชื่อรุ่นที่รองรับ (QVL) ของเมนบอร์ดก่อนซื้อ",
    );
  if (cs && !mb && !gpu)
    add(
      "tip",
      `เคสนี้รองรับเมนบอร์ด ${cs.ff.join(", ")} และการ์ดจอยาวไม่เกิน ${cs.ml}mm`,
    );
  if (!M.length) add("tip", "เริ่มเลือกชิ้นส่วนเพื่อดูคำแนะนำ");
  $("adv").innerHTML = M.join("");
  const rows = SL.map(([c, t]) => {
    const p = get(c);
    return p ? `<tr><td>${t}: ${p.n}</td><td>${baht(p.p)}</td></tr>` : "";
  }).join("");
  const tot = SL.reduce((a, [c]) => a + (get(c) ? get(c).p : 0), 0);
  $("sum").innerHTML =
    rows + `<tr><td><b>รวมทั้งหมด</b></td><td><b>${baht(tot)}</b></td></tr>`;
}

function tab(n) {
  $("v1").hidden = n != 1;
  $("v2").hidden = n != 2;
  $("n1").className = n == 1 ? "on" : "";
  $("n2").className = n == 2 ? "on" : "";
}
$("n1").onclick = () => {
  cat = "";
  brand = "";
  q = "";
  $("q").value = "";
  drawMenu();
  drawList();
  tab(1);
};
$("n2").onclick = () => tab(2);
drawMenu();
drawList();
drawSlots();
check();

// ===== ตะกร้า โปรโมชั่น และการสั่งซื้อ =====
// ตั้งค่า: api = ลิงก์ Google Apps Script (ดูไฟล์ README) ถ้าเว้นว่างจะเป็นโหมดทดลอง
const CFG = {
  api: "https://script.google.com/macros/s/AKfycbwoijEC9ck80LF1ySa3Jq7jheS7aJdpqzvs4PjNLKk4-bsQ8VtT_CC11Lvfb_2Qjsj79g/exec",
  ship: 60,
  freeShip: 2000,
  pay: "โอนเงิน/พร้อมเพย์ เลขที่ 2132994032 ธนาคารกสิกรไทย ชื่อบัญชี บริษัท ทีทีอาร์เอส จำกัด",
};
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
let promos = [
  {
    kind: "percent",
    code: "NEW10",
    value: 10,
    min: 1000,
    label: "ลด 10% เมื่อซื้อครบ 1,000 บาท",
  },
  {
    kind: "amount",
    code: "GAMER500",
    value: 500,
    min: 10000,
    label: "ลด 500 บาท เมื่อซื้อครบ 10,000 บาท",
  },
  { kind: "sale", code: "g1", value: 10 },
  { kind: "sale", code: "c3", value: 8 },
];
const base = {};
P.forEach((p) => (base[p.id] = p.p));
const prod = (id) => P.find((p) => p.id == id);
let bag = {},
  coupon = null,
  view = "cart",
  lastOrder = null;
try {
  bag = JSON.parse(localStorage.getItem("ttrs_cart") || "{}");
} catch (e) {}
Object.keys(bag).forEach((id) => {
  if (!prod(id)) delete bag[id];
});
const saveBag = () => {
  try {
    localStorage.setItem("ttrs_cart", JSON.stringify(bag));
  } catch (e) {}
};
function applySales() {
  P.forEach((p) => {
    p.p = base[p.id];
    delete p.old;
  });
  promos
    .filter((x) => x.kind == "sale")
    .forEach((x) => {
      const p = prod(x.code);
      if (p) {
        p.old = base[p.id];
        p.p = Math.round(base[p.id] * (1 - x.value / 100));
      }
    });
}
function calc() {
  let sub = 0,
    n = 0;
  for (const id in bag) {
    const p = prod(id);
    if (p) {
      sub += p.p * bag[id];
      n += bag[id];
    }
  }
  let disc = 0;
  if (coupon && sub >= coupon.min)
    disc =
      coupon.kind == "percent"
        ? Math.round((sub * coupon.value) / 100)
        : Math.min(coupon.value, sub);
  const after = sub - disc,
    ship = !n || after >= CFG.freeShip ? 0 : CFG.ship;
  return { sub, n, disc, ship, after, total: after + ship };
}
function updCart() {
  $("cart").textContent = "🛒 ตะกร้า (" + calc().n + ")";
  if (!$("drawer").hidden) drawCart();
}
function addCartQuiet(id) {
  bag[id] = (bag[id] || 0) + 1;
  saveBag();
  updCart();
}
function addCart(id) {
  addCartQuiet(id);
  toast("เพิ่มลงตะกร้าแล้ว");
}
function drawPromos() {
  const codes = promos.filter((x) => x.kind != "sale"),
    sales = promos.filter((x) => x.kind == "sale" && prod(x.code)).length;
  $("promos").innerHTML =
    (sales ? `<div class="pchip">🔥 <b>${sales}</b> สินค้าลดราคา</div>` : "") +
    codes
      .map(
        (x) =>
          `<button class="pchip" data-code="${esc(x.code)}">🎁 <b>${esc(x.code)}</b> ${esc(x.label || "")}</button>`,
      )
      .join("") +
    `<div class="pchip">🚚 ส่งฟรีเมื่อซื้อครบ ${baht(CFG.freeShip)}</div>`;
}
$("promos").onclick = (e) => {
  const b = e.target.closest("[data-code]");
  if (!b) return;
  coupon =
    promos.find((x) => x.code == b.dataset.code && x.kind != "sale") || null;
  updCart();
  toast("เลือกโค้ด " + b.dataset.code + " แล้ว");
};
function openCart() {
  view = "cart";
  $("drawer").hidden = false;
  $("dim").hidden = false;
  drawCart();
}
function closeCart() {
  $("drawer").hidden = true;
  $("dim").hidden = true;
}
$("cart").onclick = openCart;
$("dclose").onclick = closeCart;
$("dim").onclick = closeCart;
document.addEventListener("keydown", (e) => {
  if (e.key == "Escape") closeCart();
});
function drawCart() {
  const c = calc(),
    el = $("dbody");
  if (view == "done") {
    el.innerHTML = `<h3 style="margin-top:0">สั่งซื้อสำเร็จ 🎉</h3><p>หมายเลขคำสั่งซื้อ <b>${esc(lastOrder.no)}</b><br>ยอดชำระ <b>${baht(lastOrder.total)}</b></p><p>${lastOrder.pay == "cod" ? "ชำระเงินปลายทางเมื่อรับสินค้า" : "ช่องทางชำระเงิน: " + esc(CFG.pay)}</p>${CFG.api ? '<p class="mu">ร้านจะติดต่อกลับทางเบอร์โทรที่ให้ไว้</p>' : '<div class="msg tip">โหมดทดลอง: คำสั่งซื้อนี้บันทึกในเครื่องนี้เท่านั้น ยังไม่ได้เชื่อมต่อ Google Sheets</div>'}<button class="cta" id="dclose2">ปิด</button>`;
    return;
  }
  if (!c.n) {
    el.innerHTML = '<p class="mu">ตะกร้ายังว่าง เลือกสินค้าแล้วกด "+ เพิ่ม"</p>';
    return;
  }
  const sum = `<table><tr><td>ราคาสินค้า</td><td>${baht(c.sub)}</td></tr>${c.disc ? `<tr><td>ส่วนลด (${esc(coupon.code)})</td><td>-${baht(c.disc)}</td></tr>` : ""}<tr><td>ค่าจัดส่ง</td><td>${c.ship ? baht(c.ship) : "ฟรี"}</td></tr><tr><td><b>รวมทั้งหมด</b></td><td><b>${baht(c.total)}</b></td></tr></table>`;
  if (view == "cart") {
    const rows = Object.keys(bag)
      .map((id) => {
        const p = prod(id);
        return `<div class="ci"><div><b>${p.n}</b><small>${baht(p.p)}</small></div><div class="qty"><button data-q="-1" data-id="${id}">−</button><span>${bag[id]}</span><button data-q="1" data-id="${id}">+</button><button data-q="del" data-id="${id}" title="ลบ">🗑</button></div></div>`;
      })
      .join("");
    const m =
      coupon && c.sub < coupon.min
        ? `โค้ด ${coupon.code} ใช้ได้เมื่อซื้อครบ ${baht(coupon.min)}`
        : coupon && c.disc
          ? `ใช้โค้ด ${coupon.code} แล้ว`
          : "";
    const hint =
      c.after < CFG.freeShip
        ? `<div class="mu">ซื้อเพิ่มอีก ${baht(CFG.freeShip - c.after)} ส่งฟรี</div>`
        : "";
    el.innerHTML =
      rows +
      `<div class="cpn"><input id="cin" placeholder="โค้ดส่วนลด" value="${coupon ? esc(coupon.code) : ""}"><button id="capply" class="add">ใช้โค้ด</button></div><div class="mu" id="cmsg">${esc(m)}</div>` +
      sum +
      hint +
      `<button class="cta" id="tocheckout" style="width:100%;margin-top:12px">ดำเนินการสั่งซื้อ</button>`;
    return;
  }
  el.innerHTML = `<h3 style="margin:0 0 8px">ข้อมูลจัดส่ง</h3><div class="fld"><label>ชื่อ-นามสกุล</label><input id="fn" autocomplete="name"></div><div class="fld"><label>เบอร์โทร</label><input id="fp" inputmode="tel" maxlength="10" autocomplete="tel"></div><div class="fld"><label>ที่อยู่จัดส่ง</label><textarea id="fa" rows="3"></textarea></div><div class="fld"><label>วิธีชำระเงิน</label><select id="fpay"><option value="transfer">โอนเงิน/พร้อมเพย์</option><option value="cod">ชำระเงินปลายทาง</option></select></div><div class="fld"><label>หมายเหตุ (ถ้ามี)</label><input id="fnote"></div>${sum}<div id="ferr" class="msg err" hidden></div><div style="display:flex;gap:8px;margin-top:12px"><button class="add" id="fback">ย้อนกลับ</button><button class="cta" id="fok" style="flex:1">ยืนยันสั่งซื้อ</button></div>`;
}
async function place(o) {
  if (CFG.api) {
    const r = await fetch(CFG.api, {
      method: "POST",
      body: JSON.stringify({ action: "order", order: o }),
    });
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || "ส่งไม่สำเร็จ");
    return;
  }
  try {
    const a = JSON.parse(localStorage.getItem("ttrs_orders") || "[]");
    a.push(o);
    localStorage.setItem("ttrs_orders", JSON.stringify(a));
  } catch (e) {}
}
$("dbody").onclick = async (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.q) {
    const id = b.dataset.id;
    if (b.dataset.q == "del") delete bag[id];
    else {
      bag[id] += +b.dataset.q;
      if (bag[id] <= 0) delete bag[id];
    }
    saveBag();
    updCart();
    return;
  }
  if (b.id == "capply") {
    const code = $("cin").value.trim().toUpperCase();
    const f = promos.find(
      (x) => x.kind != "sale" && String(x.code).toUpperCase() == code,
    );
    coupon = f || null;
    updCart();
    if (!f) $("cmsg").textContent = code ? "ไม่พบโค้ดนี้" : "";
    return;
  }
  if (b.id == "tocheckout") {
    view = "form";
    drawCart();
    return;
  }
  if (b.id == "fback") {
    view = "cart";
    drawCart();
    return;
  }
  if (b.id == "dclose2") {
    closeCart();
    return;
  }
  if (b.id == "fok") {
    const v = (id) => $(id).value.trim(),
      err = (t) => {
        $("ferr").textContent = t;
        $("ferr").hidden = false;
      };
    if (v("fn").length < 2) return err("กรุณากรอกชื่อ-นามสกุล");
    if (!/^0\d{8,9}$/.test(v("fp")))
      return err("กรุณากรอกเบอร์โทรให้ถูกต้อง (ตัวเลข 9-10 หลัก)");
    if (v("fa").length < 10) return err("กรุณากรอกที่อยู่จัดส่งให้ครบถ้วน");
    const c = calc(),
      d = new Date(),
      pad = (n) => String(n).padStart(2, "0");
    const o = {
      no:
        "TTRS-" +
        d.getFullYear() +
        pad(d.getMonth() + 1) +
        pad(d.getDate()) +
        "-" +
        Math.floor(1000 + Math.random() * 9000),
      time: d.toISOString(),
      name: v("fn"),
      phone: v("fp"),
      address: v("fa"),
      pay: v("fpay"),
      note: v("fnote"),
      items: Object.keys(bag).map((id) => ({
        id,
        name: prod(id).n,
        qty: bag[id],
        price: prod(id).p,
      })),
      sub: c.sub,
      disc: c.disc,
      ship: c.ship,
      total: c.total,
      coupon: c.disc && coupon ? coupon.code : "",
    };
    b.disabled = true;
    b.textContent = "กำลังส่ง...";
    try {
      await place(o);
      lastOrder = o;
      bag = {};
      saveBag();
      coupon = null;
      view = "done";
      updCart();
      drawCart();
    } catch (x) {
      b.disabled = false;
      b.textContent = "ยืนยันสั่งซื้อ";
      err("ส่งคำสั่งซื้อไม่สำเร็จ กรุณาลองใหม่อีกครั้ง");
    }
  }
};
$("addbuild").onclick = () => {
  if ($("adv").querySelector(".msg.err"))
    return toast("ชุดนี้มีชิ้นส่วนที่เข้ากันไม่ได้ กรุณาแก้ไขก่อน");
  let n = 0;
  SL.forEach(([c]) => {
    if (sel[c]) {
      addCartQuiet(sel[c]);
      n++;
    }
  });
  toast(n ? "เพิ่ม " + n + " ชิ้นลงตะกร้าแล้ว" : "ยังไม่ได้เลือกชิ้นส่วน");
};
async function loadPromos() {
  if (!CFG.api) return;
  try {
    const r = await fetch(CFG.api + "?action=promos");
    const j = await r.json();
    if (j.ok && Array.isArray(j.promos)) {
      promos = j.promos;
      refresh();
    }
  } catch (e) {}
}
function refresh() {
  applySales();
  drawList();
  drawSlots();
  check();
  drawPromos();
  if (coupon)
    coupon =
      promos.find((x) => x.code == coupon.code && x.kind != "sale") || null;
  updCart();
}
refresh();
loadPromos();
