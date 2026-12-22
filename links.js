// =========================================================================
// 1. ตั้งค่าลิงก์เริ่มต้น (ทำงานอัตโนมัติเมื่อจังหวัดนั้นๆ ยังไม่ได้ใส่ลิงก์เฉพาะ)
// =========================================================================
const DEFAULT_LINKS = {
  material: "https://yourshop.com/all-materials", // ลิงก์หน้าหาวัสดุรวม
  tech: "https://yourshop.com/all-technicians"    // ลิงก์หน้าหาช่างรวม
};

// =========================================================================
// 2. ข้อมูลทั้ง 77 จังหวัด (แก้ไขลิงก์ในช่อง material และ tech ได้เลย)
// หมายเหตุ: num คือตัวเลข 1-10 ที่แสดงตอนซูมออก (อ้างอิงตามภาพต้นแบบ)
// =========================================================================
const PROVINCE_CONFIG = {
  // --- ภาคกลาง & ตะวันตก ---
  "TH10": { name: "กรุงเทพมหานคร", shortName: "กรุงเทพฯ", num: "1", region: "central", material: "https://m.me/1575692205616289", tech: "https://m.me/1575692205616289" },
  "TH12": { name: "นนทบุรี", num: "2", region: "central", material: "", tech: "" },
  "TH13": { name: "ปทุมธานี", num: "3", region: "central", material: "", tech: "" },
  "TH73": { name: "นครปฐม", num: "4", region: "central", material: "", tech: "" },
  "TH11": { name: "สมุทรปราการ", num: "5", region: "central", material: "", tech: "" },
  "TH74": { name: "สมุทรสาคร", num: "6", region: "central", material: "", tech: "" },
  "TH75": { name: "สมุทรสงคราม", num: "7", region: "central", material: "", tech: "" },
  "TH14": { name: "พระนครศรีอยุธยา", shortName: "อยุธยา", num: "8", region: "central", material: "", tech: "" },
  "TH15": { name: "อ่างทอง", num: "9", region: "central", material: "", tech: "" },
  "TH17": { name: "สิงห์บุรี", num: "10", region: "central", material: "", tech: "" },
  "TH18": { name: "ชัยนาท", region: "central", material: "", tech: "" },
  "TH16": { name: "ลพบุรี", region: "central", material: "", tech: "" },
  "TH19": { name: "สระบุรี", region: "central", material: "", tech: "" },
  "TH60": { name: "นครสวรรค์", region: "central", material: "", tech: "" },
  "TH61": { name: "อุทัยธานี", region: "central", material: "", tech: "" },
  "TH72": { name: "สุพรรณบุรี", region: "central", material: "", tech: "" },
  "TH71": { name: "กาญจนบุรี", region: "central", material: "", tech: "" },
  "TH70": { name: "ราชบุรี", region: "central", material: "", tech: "" },

  // --- ภาคตะวันออก ---
  "TH26": { name: "นครนายก", region: "east", material: "", tech: "" },
  "TH25": { name: "ปราจีนบุรี", region: "east", material: "", tech: "" },
  "TH27": { name: "สระแก้ว", region: "east", material: "", tech: "" },
  "TH24": { name: "ฉะเชิงเทรา", region: "east", material: "", tech: "" },
  "TH20": { name: "ชลบุรี", region: "east", material: "https://yourshop.com/mat/chonburi", tech: "https://yourshop.com/tech/chonburi" },
  "TH21": { name: "ระยอง", region: "east", material: "", tech: "" },
  "TH22": { name: "จันทบุรี", region: "east", material: "", tech: "" },
  "TH23": { name: "ตราด", region: "east", material: "", tech: "" },

  // --- ภาคเหนือ (จัดกลุ่มสีตามภาพต้นแบบ) ---
  "TH58": { name: "แม่ฮ่องสอน", region: "north", material: "", tech: "" },
  "TH50": { name: "เชียงใหม่", region: "north", material: "", tech: "" },
  "TH57": { name: "เชียงราย", region: "north", material: "", tech: "" },
  "TH51": { name: "ลำพูน", region: "north", material: "", tech: "" },
  "TH52": { name: "ลำปาง", region: "north", material: "", tech: "" },
  "TH56": { name: "พะเยา", region: "north", material: "", tech: "" },
  "TH54": { name: "แพร่", region: "north", material: "", tech: "" },
  "TH55": { name: "น่าน", region: "north", material: "", tech: "" },
  "TH53": { name: "อุตรดิตถ์", region: "north", material: "", tech: "" },
  "TH63": { name: "ตาก", region: "north", dx: -5, material: "", tech: "" },
  "TH64": { name: "สุโขทัย", region: "north", material: "", tech: "" },
  "TH65": { name: "พิษณุโลก", region: "north", material: "", tech: "" },
  "TH62": { name: "กำแพงเพชร", region: "north", material: "", tech: "" },
  "TH66": { name: "พิจิตร", region: "north", material: "", tech: "" },
  "TH67": { name: "เพชรบูรณ์", region: "north", material: "", tech: "" },

  // --- ภาคตะวันออกเฉียงเหนือ (อีสาน) ---
  "TH42": { name: "เลย", region: "northeast", material: "", tech: "" },
  "TH43": { name: "หนองคาย", region: "northeast", material: "", tech: "" },
  "TH38": { name: "บึงกาฬ", region: "northeast", material: "", tech: "" },
  "TH39": { name: "หนองบัวลำภู", region: "northeast", material: "", tech: "" },
  "TH41": { name: "อุดรธานี", region: "northeast", material: "", tech: "" },
  "TH47": { name: "สกลนคร", region: "northeast", material: "", tech: "" },
  "TH48": { name: "นครพนม", region: "northeast", material: "", tech: "" },
  "TH40": { name: "ขอนแก่น", region: "northeast", material: "", tech: "" },
  "TH46": { name: "กาฬสินธุ์", region: "northeast", material: "", tech: "" },
  "TH49": { name: "มุกดาหาร", region: "northeast", material: "", tech: "" },
  "TH36": { name: "ชัยภูมิ", region: "northeast", material: "", tech: "" },
  "TH44": { name: "มหาสารคาม", region: "northeast", material: "", tech: "" },
  "TH45": { name: "ร้อยเอ็ด", region: "northeast", material: "", tech: "" },
  "TH35": { name: "ยโสธร", region: "northeast", material: "", tech: "" },
  "TH37": { name: "อำนาจเจริญ", region: "northeast", material: "", tech: "" },
  "TH30": { name: "นครราชสีมา", region: "northeast", material: "", tech: "" },
  "TH31": { name: "บุรีรัมย์", region: "northeast", material: "", tech: "" },
  "TH32": { name: "สุรินทร์", region: "northeast", material: "", tech: "" },
  "TH33": { name: "ศรีสะเกษ", region: "northeast", material: "", tech: "" },
  "TH34": { name: "อุบลราชธานี", region: "northeast", material: "", tech: "" },

  // --- ภาคใต้ฝั่งอ่าวไทย & ตอนบน ---
  "TH76": { name: "เพชรบุรี", region: "south_gulf", material: "", tech: "" },
  "TH77": { name: "ประจวบคีรีขันธ์", region: "south_gulf", dx: 5, material: "m.me/1660260560499578", tech: "m.me/1660260560499578" },
  "TH86": { name: "ชุมพร", region: "south_gulf", material: "", tech: "" },
  "TH85": { name: "ระนอง", region: "south_gulf", material: "", tech: "" },
  "TH84": { name: "สุราษฎร์ธานี", region: "south_gulf", material: "", tech: "" },
  "TH80": { name: "นครศรีธรรมราช", region: "south_gulf", material: "", tech: "" },
  "TH93": { name: "พัทลุง", region: "south_gulf", material: "", tech: "" },
  "TH90": { name: "สงขลา", region: "south_gulf", material: "", tech: "" },
  "TH94": { name: "ปัตตานี", region: "south_gulf", material: "", tech: "" },
  "TH95": { name: "ยะลา", region: "south_gulf", material: "", tech: "" },
  "TH96": { name: "นราธิวาส", region: "south_gulf", material: "", tech: "" },

  // --- ภาคใต้ฝั่งอันดามัน ---
  "TH82": { name: "พังงา", region: "south_andaman", material: "", tech: "" },
  "TH83": { name: "ภูเก็ต", region: "south_andaman", material: "", tech: "" },
  "TH81": { name: "กระบี่", region: "south_andaman", material: "", tech: "" },
  "TH92": { name: "ตรัง", region: "south_andaman", material: "", tech: "" },
  "TH91": { name: "สตูล", region: "south_andaman", material: "", tech: "" }
};
