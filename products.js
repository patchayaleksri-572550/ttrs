// ข้อมูลสินค้า TTRS 40 รายการ (แก้ราคาและสเปกได้ที่ไฟล์นี้)
// หลักการ: แต่ละหมวดมีไม่เกิน 2 ยี่ห้อ เหมือนร้านค้าที่คัดสินค้ามาขาย (brand = ยี่ห้อที่ผลิตสินค้านั้น)
// หมายเหตุ: ราคา (p) เป็นราคาประมาณการ ไม่ใช่ราคาขายจริง ให้ตรวจกับร้านก่อนใช้งาน
// ค่าที่ใช้ตรวจความเข้ากันได้: sk=ซ็อกเก็ต, t=ชนิดแรม, f=ขนาดเมนบอร์ด, w=วัตต์ (ซีพียู=TDP, การ์ดจอ=TGP, PSU=กำลังไฟ),
// l=ความยาวการ์ดจอ(มม.), h=ความสูงชุดระบายความร้อน(มม.), tall=ความสูงแรม(มม.), sks=ซ็อกเก็ตที่ชุดระบายความร้อนรองรับ,
// เคส: ff=ขนาดเมนบอร์ดที่รองรับ, ml=การ์ดจอยาวสุด(มม.), mh=ซิงก์สูงสุด(มม.), glass=1 ถ้ามีกระจกใส
const AMD_SK = ["AM4", "AM5"];
const P = [
  // ---- ซีพียู (AMD) ----
  { id: "c1", c: "cpu", brand: "AMD", n: "AMD Ryzen 5 9600X", s: "AM5 / 6 คอร์ 12 เธรด / TDP 65W", p: 8500, sk: "AM5", w: 65 },
  { id: "c2", c: "cpu", brand: "AMD", n: "AMD Ryzen 7 9700X", s: "AM5 / 8 คอร์ 16 เธรด / TDP 65W", p: 11500, sk: "AM5", w: 65 },
  { id: "c3", c: "cpu", brand: "AMD", n: "AMD Ryzen 7 9800X3D", s: "AM5 / 8 คอร์ 16 เธรด / 3D V-Cache / TDP 120W", p: 16500, sk: "AM5", w: 120 },
  { id: "c4", c: "cpu", brand: "AMD", n: "AMD Ryzen 9 9900X", s: "AM5 / 12 คอร์ 24 เธรด / TDP 120W", p: 14500, sk: "AM5", w: 120 },
  { id: "c5", c: "cpu", brand: "AMD", n: "AMD Ryzen 5 5600", s: "AM4 / 6 คอร์ 12 เธรด / TDP 65W", p: 3500, sk: "AM4", w: 65 },
  // ---- เมนบอร์ด (ASUS) ----
  { id: "m1", c: "mb", brand: "ASUS", n: "ASUS PRIME A620M-K", s: "AM5 / DDR5 / Micro-ATX", p: 2600, sk: "AM5", t: "DDR5", f: "mATX" },
  { id: "m2", c: "mb", brand: "ASUS", n: "ASUS PRIME B650M-A WIFI II", s: "AM5 / DDR5 / Micro-ATX / WiFi", p: 4500, sk: "AM5", t: "DDR5", f: "mATX" },
  { id: "m3", c: "mb", brand: "ASUS", n: "ASUS TUF GAMING B650-PLUS WIFI", s: "AM5 / DDR5 / ATX / WiFi", p: 6300, sk: "AM5", t: "DDR5", f: "ATX" },
  { id: "m4", c: "mb", brand: "ASUS", n: "ASUS TUF GAMING B850-PLUS WIFI", s: "AM5 / DDR5 / ATX / WiFi", p: 8000, sk: "AM5", t: "DDR5", f: "ATX" },
  { id: "m5", c: "mb", brand: "ASUS", n: "ASUS PRIME B550M-A WIFI II", s: "AM4 / DDR4 / Micro-ATX / WiFi", p: 3400, sk: "AM4", t: "DDR4", f: "mATX" },
  // ---- แรม (Kingston, G.Skill) ----
  { id: "r1", c: "ram", brand: "Kingston", n: "Kingston FURY Beast DDR4 16GB (8x2) 3200MHz", s: "DDR4 / 16GB / แรมเตี้ย", p: 1900, t: "DDR4", tall: 34 },
  { id: "r2", c: "ram", brand: "Kingston", n: "Kingston FURY Beast DDR5 16GB (8x2) 5600MHz", s: "DDR5 / 16GB", p: 3200, t: "DDR5", tall: 35 },
  { id: "r3", c: "ram", brand: "G.Skill", n: "G.Skill Trident Z5 RGB DDR5 32GB (16x2) 6000MHz", s: "DDR5 / 32GB / ฮีตซิงก์สูง RGB", p: 7200, t: "DDR5", tall: 44 },
  // ---- การ์ดจอ (ASUS) ----
  { id: "g1", c: "gpu", brand: "ASUS", n: "ASUS Dual GeForce RTX 5060 8GB OC", s: "NVIDIA / 8GB GDDR7 / ยาว 229 มม. / 145W", p: 11500, l: 229, w: 145 },
  { id: "g2", c: "gpu", brand: "ASUS", n: "ASUS Dual GeForce RTX 5060 Ti 8GB OC", s: "NVIDIA / 8GB GDDR7 / ยาว 229 มม. / 180W", p: 14500, l: 229, w: 180 },
  { id: "g3", c: "gpu", brand: "ASUS", n: "ASUS Prime GeForce RTX 5060 Ti 16GB OC", s: "NVIDIA / 16GB GDDR7 / ยาว 304 มม. / 180W", p: 17500, l: 304, w: 180 },
  { id: "g4", c: "gpu", brand: "ASUS", n: "ASUS Dual GeForce RTX 5070 12GB OC", s: "NVIDIA / 12GB GDDR7 / ยาว 249 มม. / 250W", p: 22000, l: 249, w: 250 },
  { id: "g5", c: "gpu", brand: "ASUS", n: "ASUS TUF Gaming GeForce RTX 5070 Ti 16GB OC", s: "NVIDIA / 16GB GDDR7 / ยาว 330 มม. / 300W", p: 35000, l: 330, w: 300 },
  { id: "g6", c: "gpu", brand: "ASUS", n: "ASUS Prime Radeon RX 9070 XT 16GB OC", s: "AMD / 16GB GDDR6 / ยาว 304 มม. / 304W", p: 26500, l: 304, w: 304 },
  // ---- ฮาร์ดดิสก์ / SSD (Samsung, Seagate) ----
  { id: "s1", c: "sto", brand: "Samsung", n: "Samsung 990 EVO Plus 1TB", s: "M.2 NVMe / 1TB", p: 2900 },
  { id: "s2", c: "sto", brand: "Samsung", n: "Samsung 870 EVO 1TB", s: "SATA 2.5 นิ้ว / 1TB", p: 3200 },
  { id: "s3", c: "sto", brand: "Seagate", n: "Seagate BarraCuda 2TB", s: "HDD 3.5 นิ้ว / 2TB / 7200rpm", p: 2400 },
  // ---- พาวเวอร์ซัพพลาย (ASUS) ----
  { id: "p1", c: "psu", brand: "ASUS", n: "ASUS Prime 650W Gold", s: "650W / 80+ Gold", p: 2600, w: 650 },
  { id: "p2", c: "psu", brand: "ASUS", n: "ASUS TUF Gaming 850W Gold", s: "850W / 80+ Gold", p: 4300, w: 850 },
  // ---- ชุดระบายความร้อน (DeepCool, ASUS) ----
  { id: "k1", c: "cool", brand: "DeepCool", n: "DeepCool AK400", s: "ซิงก์สูง 155 มม. / รองรับ AM4, AM5", p: 890, h: 155, sks: AMD_SK },
  { id: "k2", c: "cool", brand: "ASUS", n: "ASUS TUF Gaming LC III 240 ARGB", s: "ชุดน้ำ 240 มม. (เคสต้องรองรับหม้อน้ำ 240 มม.)", p: 4200, h: 60, sks: AMD_SK },
  // ---- อุปกรณ์เสริมอื่นๆ ----
  { id: "a1", c: "acc", brand: "ASUS", n: "ASUS TUF Gaming TF120 ARGB Fan (3 in 1)", s: "พัดลมเคส 120 มม. 3 ตัว", p: 1200 },
  // ---- เคส (ASUS) ----
  { id: "h1", c: "case", brand: "ASUS", n: "ASUS Prime AP201 (Micro-ATX)", s: "รองรับ mATX / การ์ดจอยาวสุด 338 มม. / ซิงก์สูงสุด 170 มม.", p: 2900, ff: ["mATX"], ml: 338, mh: 170, glass: 1 },
  { id: "h2", c: "case", brand: "ASUS", n: "ASUS TUF Gaming GT301", s: "รองรับ ATX, mATX / การ์ดจอยาวสุด 320 มม. / ซิงก์สูงสุด 160 มม.", p: 2900, ff: ["ATX", "mATX"], ml: 320, mh: 160, glass: 1 },
  { id: "h3", c: "case", brand: "ASUS", n: "ASUS TUF Gaming GT502", s: "รองรับ ATX, mATX / การ์ดจอยาวสุด 400 มม. / ซิงก์สูงสุด 163 มม.", p: 5500, ff: ["ATX", "mATX"], ml: 400, mh: 163, glass: 1 },
  // ---- จอ (ASUS) ----
  { id: "n1", c: "mon", brand: "ASUS", n: "ASUS VY249HGE", s: "24 นิ้ว IPS / FHD / 144Hz", p: 3900 },
  { id: "n2", c: "mon", brand: "ASUS", n: "ASUS TUF Gaming VG27AQ1A", s: "27 นิ้ว IPS / QHD / 170Hz", p: 7900 },
  { id: "n3", c: "mon", brand: "ASUS", n: "ASUS ProArt PA278QV", s: "27 นิ้ว IPS / QHD / 75Hz / งานกราฟิก", p: 8500 },
  // ---- คีย์บอร์ด เมาส์ หูฟัง (ASUS) ----
  { id: "b1", c: "kb", brand: "ASUS", n: "ASUS TUF Gaming K3 Gen II", s: "คีย์บอร์ดเมคานิคอล / มีสาย", p: 2500 },
  { id: "b2", c: "kb", brand: "ASUS", n: "ASUS ROG Strix Scope II 96 Wireless", s: "คีย์บอร์ดเมคานิคอล 96% / ไร้สาย", p: 6500 },
  { id: "o1", c: "ms", brand: "ASUS", n: "ASUS TUF Gaming M3 Gen II", s: "เมาส์เกมมิ่ง / มีสาย", p: 890 },
  { id: "o2", c: "ms", brand: "ASUS", n: "ASUS ROG Gladius III Wireless AimPoint", s: "เมาส์เกมมิ่ง / ไร้สาย", p: 3900 },
  { id: "e1", c: "aud", brand: "ASUS", n: "ASUS TUF Gaming H3", s: "หูฟังเกมมิ่ง / มีสาย", p: 1690 },
  // ---- เครื่องพิมพ์ UPS ----
  { id: "z1", c: "prn", brand: "Epson", n: "Epson EcoTank L3250", s: "อิงค์เจ็ท All-in-One / พิมพ์ สแกน ถ่ายเอกสาร / WiFi", p: 4990 },
  { id: "u1", c: "ups", brand: "APC", n: "APC Easy UPS BV1000I-MS", s: "1000VA / 600W", p: 2990 }
];
