const $ = id => document.getElementById(id);
const WA = "6282338520922";

let base = "IDR";
let rates = {};
let calc = null;

// Kurs tetap berdasarkan snapshot 26 Desember 2026.
// Nilai menunjukkan jumlah mata uang tujuan untuk 1 USD.
const usdRates = {
  AED: 3.6725, ALL: 83.8444, AMD: 357.7225, AOA: 937.0773,
  ARS: 1629.9277, AUD: 1.5336, AZN: 1.6994, BDT: 124.9355,
  BGN: 1.8279, BHD: 0.376, BND: 1.2989, BOB: 11.6786,
  BRL: 5.6482, BWP: 14.7644, CAD: 1.4349, CHF: 0.8637,
  CLP: 1014.0259, CNY: 6.6886, COP: 3427.8192, CRC: 442.9278,
  CZK: 22.8687, DKK: 6.9842, DOP: 60.7464, DZD: 140.0459,
  EGP: 53.8774, ETB: 161.3669, EUR: 0.9346, FJD: 2.3204,
  GBP: 0.7819, GEL: 2.5859, GHS: 12.0640, GTQ: 7.6494,
  HKD: 7.8382, HNL: 26.8288, HUF: 341.9863, IDR: 18430.8766,
  ILS: 3.2974, INR: 92.9465, ISK: 126.9289, JMD: 158.3109,
  JOD: 0.709, JPY: 161.8940, KES: 129.9863, KGS: 87.4531,
  KHR: 4077.9563, KRW: 1335.3927, KWD: 0.3118, KZT: 459.5509,
  LAK: 22394.0478, MAD: 10.2887, MDL: 18.7601, MMK: 2096.4854,
  MNT: 3615.5382, MUR: 47.4509, MVR: 15.4378, MXN: 19.8725,
  MYR: 4.1585, MZN: 63.9062, NAD: 17.7349, NGN: 1395.3976,
  NIO: 36.7789, NOK: 9.9504, NPR: 148.7141, NZD: 1.8554,
  OMR: 0.3845, PAB: 1, PEN: 3.4864, PGK: 4.5225,
  PHP: 64.1071, PKR: 276.4461, PLN: 4.1332, PYG: 6187.5088,
  QAR: 3.64, RON: 4.9989, RSD: 110.0797, RWF: 1483.8362,
  SAR: 3.75, SEK: 10.4969, SGD: 1.2989, LKR: 333.2421,
  THB: 33.939, TJS: 9.2553, TND: 3.1158, TRY: 51.6378,
  TWD: 33.0314, TZS: 2804.758, UAH: 44.8858, UGX: 4288.8981,
  USD: 1, UYU: 41.3963, UZS: 12065.5175, VND: 25963.4383,
  ZAR: 17.7349, ZMW: 22.6651
};

function adminFee(b, a) {
  if (a <= 0) return 0;

  if (b === "IDR") {
    if (a <= 2e5) return 6e4;
    if (a <= 5e5) return 125e3;
    if (a <= 1e6) return 205e3;
    if (a <= 2e6) return 305e3;
    if (a <= 3e6) return 405e3;
    if (a <= 4e6) return 505e3;
    if (a <= 5e6) return 605e3;
    if (a <= 6e6) return 705e3;
    return 705e3 + Math.ceil((a - 6e6) / 1e6) * 1e5;
  }

  if (b === "INR") {
    if (a <= 1e3) return 320;
    if (a <= 2700) return 730;
    if (a <= 5400) return 1100;
    if (a <= 10400) return 1650;
    if (a <= 16e3) return 2200;
    if (a <= 21e3) return 2850;
    if (a <= 26500) return 3300;
    if (a <= 32100) return 3850;
    return 3850 + Math.ceil((a - 32100) / 5500) * 550;
  }

  return 0;
}const raw = "AED|🇦🇪|د.إ|United Arab Emirates,ALL|🇦🇱|L|Albania,AMD|🇦🇲|֏|Armenia,AOA|🇦🇴|Kz|Angola,ARS|🇦🇷|$|Argentina,AUD|🇦🇺|A$|Australia,EUR|🇦🇹|€|Austria,AZN|🇦🇿|₼|Azerbaijan,BDT|🇧🇩|৳|Bangladesh,EUR|🇧🇪|€|Belgium,EUR|🇳🇱|€|Netherlands,BGN|🇧🇬|лв|Bulgaria,BHD|🇧🇭|.د.ب|Bahrain,BND|🇧🇳|B$|Brunei,BOB|🇧🇴|Bs.|Bolivia,BRL|🇧🇷|R$|Brazil,BWP|🇧🇼|P|Botswana,CAD|🇨🇦|C$|Canada,CHF|🇨🇭|CHF|Switzerland,CLP|🇨🇱|$|Chile,CNY|🇨🇳|¥|China,COP|🇨🇴|$|Colombia,CRC|🇨🇷|₡|Costa Rica,CZK|🇨🇿|Kč|Czech Republic,DKK|🇩🇰|kr|Denmark,DOP|🇩🇴|RD$|Dominican Republic,DZD|🇩🇿|د.ج|Algeria,EGP|🇪🇬|E£|Egypt,EUR|🇪🇪|€|Estonia,ETB|🇪🇹|Br|Ethiopia,PHP|🇵🇭|₱|Philippines,EUR|🇫🇮|€|Finland,FJD|🇫🇯|FJ$|Fiji,GBP|🇬🇧|£|United Kingdom,GEL|🇬🇪|₾|Georgia,GHS|🇬🇭|₵|Ghana,GTQ|🇬🇹|Q|Guatemala,HKD|🇭🇰|HK$|Hong Kong,HNL|🇭🇳|L|Honduras,HUF|🇭🇺|Ft|Hungary,INR|🇮🇳|₹|India,IDR|🇮🇩|Rp|Indonesia,EUR|🇮🇪|€|Ireland,ISK|🇮🇸|kr|Iceland,ILS|🇮🇱|₪|Israel,EUR|🇮🇹|€|Italy,JMD|🇯🇲|J$|Jamaica,JPY|🇯🇵|¥|Japan,EUR|🇩🇪|€|Germany,JOD|🇯🇴|JD|Jordan,KHR|🇰🇭|៛|Cambodia,KES|🇰🇪|KSh|Kenya,KGS|🇰🇬|сом|Kyrgyzstan,KRW|🇰🇷|₩|South Korea,KWD|🇰🇼|KD|Kuwait,KZT|🇰🇿|₸|Kazakhstan,LAK|🇱🇦|₭|Laos,EUR|🇱🇻|€|Latvia,EUR|🇱🇹|€|Lithuania,EUR|🇱🇺|€|Luxembourg,MYR|🇲🇾|RM|Malaysia,MVR|🇲🇻|Rf|Maldives,EUR|🇲🇹|€|Malta,MAD|🇲🇦|MAD|Morocco,MUR|🇲🇺|₨|Mauritius,MXN|🇲🇽|Mex$|Mexico,MDL|🇲🇩|L|Moldova,MNT|🇲🇳|₮|Mongolia,MZN|🇲🇿|MT|Mozambique,MMK|🇲🇲|K|Myanmar,NAD|🇳🇦|N$|Namibia,NPR|🇳🇵|रू|Nepal,NGN|🇳🇬|₦|Nigeria,NIO|🇳🇮|C$|Nicaragua,NOK|🇳🇴|kr|Norway,OMR|🇴🇲|ر.ع.|Oman,PKR|🇵🇰|₨|Pakistan,PAB|🇵🇦|B/.|Panama,PGK|🇵🇬|K|Papua New Guinea,PYG|🇵🇾|₲|Paraguay,PEN|🇵🇪|S/|Peru,PLN|🇵🇱|zł|Poland,EUR|🇵🇹|€|Portugal,EUR|🇫🇷|€|France,QAR|🇶🇦|QR|Qatar,RON|🇷🇴|lei|Romania,RWF|🇷🇼|RF|Rwanda,SAR|🇸🇦|﷼|Saudi Arabia,NZD|🇳🇿|NZ$|New Zealand,RSD|🇷🇸|дин|Serbia,SGD|🇸🇬|S$|Singapore,EUR|🇸🇰|€|Slovakia,EUR|🇸🇮|€|Slovenia,EUR|🇪🇸|€|Spain,LKR|🇱🇰|Rs|Sri Lanka,SEK|🇸🇪|kr|Sweden,TWD|🇹🇼|NT$|Taiwan,TJS|🇹🇯|SM|Tajikistan,TZS|🇹🇿|TSh|Tanzania,THB|🇹🇭|฿|Thailand,TND|🇹🇳|DT|Tunisia,TRY|🇹🇷|₺|Turkey,UGX|🇺🇬|USh|Uganda,UAH|🇺🇦|₴|Ukraine,USD|🇺🇸|$|United States,UYU|🇺🇾|$U|Uruguay,UZS|🇺🇿|so'm|Uzbekistan,VND|🇻🇳|₫|Vietnam,EUR|🇬🇷|€|Greece,ZMW|🇿🇲|ZK|Zambia,ZAR|🇿🇦|R|South Africa";

raw.split(",").forEach(item => {
  const [c, f, s, n] = item.split("|");
  const o = document.createElement("option");

  o.value = c;
  o.dataset.sym = s;
  o.dataset.cnt = f + " " + n;
  o.textContent = `${f} ${n} — ${c} (${s})`;

  if (c === "INR" && n === "India") o.selected = true;

  $("recipient").appendChild(o);
});

function sync() {
  $("prefix").textContent = base === "IDR" ? "Rp" : "₹";

  const o = $("recipient").options[$("recipient").selectedIndex];
  $("badge").textContent = o ? o.dataset.sym : "—";
}

// Menghitung kurs silang dari USD.
function buildRates() {
  const senderRate = usdRates[base];
  rates = {};

  Object.keys(usdRates).forEach(currency => {
    rates[currency] = usdRates[currency] / senderRate;
  });
}

function load() {
  sync();
  buildRates();
  calcUpdate();

  $("status").textContent =
    "Kurs tetap · Snapshot 26 Desember 2026";
}

function calcUpdate() {
  sync();

  const t = $("recipient").value;
  const o = $("recipient").options[$("recipient").selectedIndex];
  const amt = Number($("amount").value);
  const rt = rates[t];

  if (rt === undefined || !Number.isFinite(amt) || amt <= 0) {
    $("rate").textContent = "—";
    $("gets").textContent = "—";
    calc = null;
    return;
  }

  const fee = adminFee(base, amt);
  const tot = amt + fee;
  const got = amt * rt;

  const sSym = base === "IDR" ? "Rp" : "₹";
  const tSym = o.dataset.sym;

  const fS = `${sSym} ${amt.toLocaleString("en-US", {
    maximumFractionDigits: 2
  })} ${base}`;

  const fA = `${sSym} ${fee.toLocaleString("en-US", {
    maximumFractionDigits: 2
  })} ${base}`;

  const fT = `${sSym} ${tot.toLocaleString("en-US", {
    maximumFractionDigits: 2
  })} ${base}`;

  const fG = `${tSym} ${got.toLocaleString("en-US", {
    maximumFractionDigits: 2
  })} ${t}`;

  $("rate").textContent =
    `1 ${base} = ${Number(rt).toLocaleString("en-US", {
      maximumFractionDigits: 6
    })} ${t}`;

  $("sendTxt").textContent = fS;
  $("feeTxt").textContent = fA;
  $("totTxt").textContent = fT;
  $("gets").textContent = fG;

  calc = {
    base,
    t,
    cnt: o.dataset.cnt,
    fS,
    fA,
    fT,
    fG
  };
}

function setBase(c) {
  base = c;

  $("pillIDR").classList.toggle("active", c === "IDR");
  $("pillINR").classList.toggle("active", c === "INR");

  $("amount").value = c === "INR" ? 5000 : 500000;

  const want = c === "INR" ? "IDR" : "INR";

  for (let i = 0; i < $("recipient").options.length; i++) {
    if ($("recipient").options[i].value === want) {
      $("recipient").selectedIndex = i;
      break;
    }
  }

  load();
}

function show(n) {
  [1, 2, 3].forEach(i => {
    $("step" + i).classList.toggle("hidden", i !== n);
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

$("pillIDR").onclick = () => setBase("IDR");
$("pillINR").onclick = () => setBase("INR");

$("recipient").onchange = calcUpdate;
$("amount").oninput = calcUpdate;$("to2").onclick = () => {
  if (!calc) {
    return alert("Please enter a valid amount.");
  }

  $("destLbl").textContent = calc.cnt;

  const bf = $("bankFields");

  if (calc.t === "INR") {
    bf.innerHTML = `
      <label>Payout method *</label>
      <select id="inM">
        <option value="BANK">Bank Transfer (Account + IFSC)</option>
        <option value="UPI">UPI ID</option>
      </select>

      <div id="bBox">
        <label>Bank name *</label>
        <input id="bName" placeholder="e.g. HDFC Bank">

        <label>Account number *</label>
        <input id="acc" placeholder="Account number">

        <label>IFSC code *</label>
        <input id="bCode" placeholder="e.g. HDFC0001234"
          style="text-transform:uppercase">
      </div>

      <div id="uBox" class="hidden">
        <label>UPI ID *</label>
        <input id="upiIn" placeholder="e.g. name@okhdfcbank">
      </div>
    `;

    $("inM").onchange = () => {
      const u = $("inM").value === "UPI";

      $("bBox").classList.toggle("hidden", u);
      $("uBox").classList.toggle("hidden", !u);
    };

  } else if (calc.t === "IDR") {
    bf.innerHTML = `
      <label>Bank / E-Wallet name *</label>
      <input id="bName"
        placeholder="BCA, BRI, Mandiri, DANA, GoPay">

      <label>Account / Phone number *</label>
      <input id="acc"
        placeholder="Account or e-wallet number">
    `;

  } else if (calc.t === "EUR") {
    bf.innerHTML = `
      <label>IBAN *</label>
      <input id="acc" placeholder="DE893704..."
        style="text-transform:uppercase">

      <label>BIC / SWIFT (optional)</label>
      <input id="bCode" placeholder="COBADEFFXXX"
        style="text-transform:uppercase">
    `;

  } else if (calc.t === "GBP") {
    bf.innerHTML = `
      <label>Sort Code (6 digits) *</label>
      <input id="bCode" placeholder="12-34-56">

      <label>Account Number (8 digits) *</label>
      <input id="acc" placeholder="12345678">
    `;

  } else if (calc.t === "USD") {
    bf.innerHTML = `
      <label>ACH Routing Number *</label>
      <input id="bCode" placeholder="9 digits">

      <label>Account Number *</label>
      <input id="acc" placeholder="Account number">

      <label>Account Type *</label>
      <select id="bName">
        <option>Checking</option>
        <option>Savings</option>
      </select>
    `;

  } else {
    bf.innerHTML = `
      <label>Bank / E-Wallet name *</label>
      <input id="bName" placeholder="Bank or wallet name">

      <label>Account / IBAN / Mobile number *</label>
      <input id="acc" placeholder="Account or mobile number">

      <label>SWIFT / BIC / Branch code</label>
      <input id="bCode" placeholder="SWIFT / BIC / BSB">
    `;
  }

  show(2);
};


$("to3").onclick = () => {
  const sN = $("sName").value.trim();
  const sP = $("sPhone").value.trim();
  const rN = $("rName").value.trim();

  if (!sN || !sP || !rN) {
    return alert(
      "Please complete Sender name, WhatsApp number, and Recipient full name."
    );
  }

  let det = "";

  if (
    calc.t === "INR" &&
    $("inM") &&
    $("inM").value === "UPI"
  ) {
    const u = $("upiIn").value.trim();

    if (!u) {
      return alert("Please enter UPI ID.");
    }

    det = "UPI ID: " + u;

  } else {
    const acc = $("acc")
      ? $("acc").value.trim()
      : "";

    if (!acc) {
      return alert("Please enter account number.");
    }

    det = [
      $("bName") ? $("bName").value.trim() : "",
      acc,
      $("bCode") ? $("bCode").value.trim() : ""
    ].filter(Boolean).join(" | ");
  }

  $("sumS").textContent = `${sN} (${sP})`;
  $("sumR").textContent = `${rN} — ${calc.cnt}`;
  $("sumG").textContent = calc.fG;
  $("sumT").textContent = calc.fT;

  $("qrID").classList.toggle(
    "hidden",
    calc.base !== "IDR"
  );

  $("qrIN").classList.toggle(
    "hidden",
    calc.base !== "INR"
  );

  const msg = `Money Transfer Details (perfectieps.website)
Sender name: ${sN} (${sP})
Recipient: ${rN} (${calc.cnt} | ${det})
Total send: ${calc.fT} (Amount ${calc.fS} + Admin ${calc.fA} | Recipient gets: ${calc.fG})
Payment screenshot: (Please attach your payment receipt below)`;

  $("waBtn").href =
    `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

  show(3);
};


$("back1").onclick = () => show(1);
$("back2").onclick = () => show(2);


$("copyUpi").onclick = () => {
  navigator.clipboard.writeText(
    "arifiqbal695@okhdfcbank"
  );

  $("copyUpi").textContent = "Copied!";

  setTimeout(() => {
    $("copyUpi").textContent = "Copy UPI ID";
  }, 2000);
};


// Jalankan kalkulator saat halaman dibuka.
load();
