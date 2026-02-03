document.getElementById("userInput").addEventListener("keydown", e => {
  if (e.key === "Enter") askAI();
});

function normalize(text) {
  return text.toLowerCase()
    .replaceAll("ə","e")
    .replaceAll("ı","i")
    .replaceAll("ö","o")
    .replaceAll("ü","u")
    .replaceAll("ş","s")
    .replaceAll("ç","c")
    .replaceAll("ğ","g")
    .trim();
}

function sendAnswer(text, img="", info="") {
  const chat = document.getElementById("chat");
  let html = `<div class="ai">🤖 <b>${text}</b></div>`;
  if(img) html += `<div class="ai"><img src="${img}" style="max-width:100%; border-radius:10px; margin-top:5px;"></div>`;
  if(info) html += `<div class="ai" style="margin-bottom:10px; white-space: pre-line;">ℹ️ ${info}</div>`;
  chat.innerHTML += html;
  chat.scrollTop = chat.scrollHeight;
}

// --- BÜTÜN MƏLUMATLAR (HEÇ BİRİ QISALMADI) ---

const teachers = [
  {
    name: "Taliyə Şıxəliyeva Elbrus",
    info: `Ad: Taliyə Şıxəliyeva Elbrus
Vəzifə: Müəllim
Fənn: Azərbaycan dili, Ədəbiyyat
Bitirdiyi təhsil müəssisəsi: Gəncə Dövlət İnstitutu
Təvəllüd: 02.10.1981
İlk fəaliyyət ili: 15.09.2007
2002-ci ildə Ucar şəhəri, Qazyan kənd 2 saylı orta məktəbə Azərbaycan dili və ədəbiyyat müəllimi vəzifəsinə təyin edilib.
15.09.2007-ci ildə 308 saylı tam orta məktəbə öz ixtisasına uyğun olaraq müəllim vəzifəsinə təyin edilib.
Əlaqəli xəbərlər: “Ədəbiyyat biliciləri”`
  }
];

const viceDirectors = [
  {
    name: "Aytən Baxışova Bəhlul",
    info: `Ad: Aytən Baxışova Bəhlul
Vəzifə: Təlim-tərbiyə işləri üzrə direktor müavini
Fənn: Biologiya
Bitirdiyi təhsil müəssisəsi: Azərbaycan Dövlət Pedaqoji Universiteti
Təvəllüd: 05.05.1978
İlk fəaliyyət ili: 08.10.2012`
  },
  {
    name: "Ziyafət Əliyeva Həsən",
    info: `Ad: Ziyafət Əliyeva Həsən
Vəzifə: Məktəbdənkənar və sinifdənxaric tərbiyə işi üzrə təşkilatçı
Fənn: Azərbaycan dili, Həyati bacarıqlar
Bitirdiyi təhsil müəssisəsi: Bakı şəhəri M.F. Axundov adına Rus dili və ədəbiyyat institutu, Bakı şəhəri Azərbaycan Müəllimlər İnstitutu
Təvəllüd: 03.03.1965
İlk fəaliyyət ili: 01.09.1982
01.09.2009-cu ildən 308 №-li tam orta məktəbdə Tərbiyə işləri üzrə təşkilat rəhbəri vəzifəsində çalışır.`
  },
  {
    name: "Təhminə Ələkbərova Azim",
    info: `Ad: Təhminə Ələkbərova Azim
Vəzifə: Təlim-tərbiyə işləri üzrə direktor müavini
Fənn: Azərbaycan dili, Ədəbiyyat
Bitirdiyi təhsil müəssisəsi: BSU
Təvəllüd: 15.05.1991
İlk fəaliyyət ili: 02.10.2014
2022-ci ildən 308 saylı tam orta məktəbdə Təlim-tərbiyə işləri üzrə direktor müavini vəzifəsində çalışır.`
  },
  {
    name: "Həcər Əliyeva Tağı",
    info: `Ad: Həcər Əliyeva Tağı
Vəzifə: Təlim-tərbiyə işləri üzrə direktor müavini
Fənn: Azərbaycan dili, Həyati bacarıqlar
Bitirdiyi təhsil müəssisəsi: Naxçıvan Dövlət Pedaqoji İnstitutu
Təvəllüd: 08.12.1966`
  },
  {
    name: "Nərgiz Abdullayeva Bəxtiyar",
    info: `Ad: Nərgiz Abdullayeva Bəxtiyar
Vəzifə: Təlim-tərbiyə işləri üzrə direktor müavini
Fənn: İbtidai təhsil
Bitirdiyi təhsil müəssisəsi: ADPİ
Təvəllüd: 17.10.1990
İlk fəaliyyət ili: 03.09.2012`
}
];

const director = [
  {
    name: "Nigar Osmanlı Tərlan",
    info: `Ad: Nigar Osmanlı Tərlan
Vəzifə: Direktor vəzifəsini müvəqqəti icra edən
Fənn: İbtidai təhsil
Bitirdiyi təhsil müəssisəsi: ADPU
Təvəllüd: 16.12.1985
İlk fəaliyyət ili: 01.09.2008
Osmanlı Nigar Tərlan qızı 16.12.1985-ci ildə anadan olub.
2003–2007-ci illərdə ADPU-nin ibtidai təhsilin metodikası fakültəsini bitirib.
2007–2009-cu illərdə magistraturanı bitirmişdir.
2020-ci ildən 308 saylı məktəbdə ibtidai sinif müəlliməsi işləyib.
29.09.2025-ci ildən 308 saylı məktəbdə direktor vəzifəsini icra edir.`
  }
];

function hasAny(text, arr) {
  return arr.some(w => text.includes(w));
}

// --- AI FUNKSİYASI ---

function askAI(userMessage="") {
  let input = document.getElementById("userInput");
  let rawText = userMessage || input.value;
  let q = normalize(rawText);
  if(!rawText) return;

  if(!userMessage) {
    document.getElementById("chat").innerHTML += `<div class="user">👤 ${rawText}</div>`;
    input.value = "";
  }

  if(userMessage === "init") {
    sendAnswer("Salam 😊 Mən 308 nömrəli məktəbin AI köməkçisiyəm. Nə soruşmaq istəyirsən?");
    return;
  }

  sendAnswer("Gözləyin... ⏳");

  setTimeout(() => {
    
    // FORMA (YENİDƏN ƏLAVƏ EDİLDİ ✅)
    if(q.includes("forma") || q.includes("geyimi")) {
      sendAnswer("Məktəbdə məktəbli forması belədir:", "images/images.jpeg");
      return;
    }

    // ŞƏKİL
    if(q.includes("sekil") || q.includes("gorunus")) {
      sendAnswer("Məktəbimizin binası:", "images/142549482954f7532d593468.78374661 copy.jpg");
      return;
    }

    // BUFET
    if(q.includes("bufet") || q.includes("yemek")) {
      sendAnswer("Məktəbimizin bufeti çox geniş və təmizdir. Şagirdlərin qidalanması üçün hər bir şərait yaradılmışdır.");
      return;
    }

    // AKT ZALI
    if(q.includes("akt zali") || q.includes("zal")) {
      sendAnswer("Məktəbin akt zalı çox böyükdür və 300-dən çox nəfərlik yeri var.");
      return;
    }

    // ŞAGİRD SAYI
    if(q.includes("sagird") || q.includes("sayi") || q.includes("nece usaq")) {
      sendAnswer("Məktəbdə 2000-dən çox şagird təhsil alır.");
      return;
    }

    // NÖVBƏLƏR
    if(q.includes("novbe")) {
      sendAnswer("Məktəbimiz iki növbədən ibarətdir: Səhər növbəsi və Günorta növbəsi.");
      return;
    }

    // DİREKTOR
    if(q.includes("direktor")) {
      director.forEach(d => sendAnswer(d.name, "", d.info));
      return;
    }

    // MÜAVİNLƏR
    if (q.includes("muavin")) {
      viceDirectors.forEach(v => sendAnswer(v.name, "", v.info));
      return;
    }

    // MÜƏLLİMLƏR
    if(q.includes("muellimler") || q.includes("muellim heyeti")) {
      sendAnswer("Məktəbimizin müəllim heyəti:");
      teachers.forEach(t => sendAnswer(t.name, "", t.info));
      return;
    }

    // KONKRET MÜƏLLİM
    let found = teachers.find(t => normalize(t.name).includes(q));
    if(found) {
      sendAnswer(found.name, "", found.info);
      return;
    }

    // SALAM
    if(hasAny(q, ["salam","hi","hello"])) {
      sendAnswer("Salam 😊 Sizə necə kömək edə bilərəm?");
    } else {
      sendAnswer("Tam başa düşmədim 🤔 Zəhmət olmasa 308 məktəblə bağlı yazın.");
    }

  }, 1000); 
}

window.onload = () => askAI("init");