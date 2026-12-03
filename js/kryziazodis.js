/* =========================================================
   KRYŽIAŽODIS
   Žodžius ir užuominas keiskite masyve ZODZIAI.
   Kryžiažodžio išdėstymą programa sugeneruoja AUTOMATIŠKAI,
   todėl galite laisvai pridėti ar išimti žodžių
   (rašykite DIDŽIOSIOMIS raidėmis, be tarpų).
   ========================================================= */

const ZODZIAI = [
  { zodis: "SLUOKSNIAVIMAS", uzuomina: "Antrasis pinigų plovimo etapas – pinigai „mėtomi“ per daugybę sąskaitų ir šalių" },
  { zodis: "INTEGRAVIMAS", uzuomina: "Trečiasis etapas – pinigai grįžta į legalią ekonomiką" },
  { zodis: "ĮVEDIMAS", uzuomina: "Pirmasis etapas – grynieji įvedami į finansų sistemą" },
  { zodis: "SMULKINIMAS", uzuomina: "Didelės sumos skaidymas į daug mažų įmokų" },
  { zodis: "KURJERIS", uzuomina: "Pinigų ... – žmogus, leidžiantis per savo sąskaitą pervesti svetimus pinigus" },
  { zodis: "KORUPCIJA", uzuomina: "Piktnaudžiavimas valdžia asmeninei naudai – dažnas nešvarių pinigų šaltinis" },
  { zodis: "SANKCIJOS", uzuomina: "Apribojimai šalims ar asmenims, kuriuos nusikaltėliai bando apeiti" },
  { zodis: "MOKESČIAI", uzuomina: "Ką pirmiausia praranda valstybė, kai pinigai plaunami" },
  { zodis: "OFŠORAS", uzuomina: "Teritorija su mažais mokesčiais ir dideliu slaptumu (šnekamojoje kalboje)" },
  { zodis: "KAZINO", uzuomina: "Lošimų įstaiga, kur žetonai virsta „laimėjimu“" },
  { zodis: "PANAMA", uzuomina: "Šalis, kurios vardu pavadintas 2016 m. dokumentų nutekėjimas" },
  { zodis: "DANSKE", uzuomina: "Danijos bankas, kurio Estijos filiale kilo didžiulis skandalas" },
  { zodis: "FATF", uzuomina: "Tarptautinė organizacija, skelbianti „juodąjį“ ir „pilkąjį“ sąrašus (santrumpa)" },
  { zodis: "FNTT", uzuomina: "Lietuvos tarnyba, tirianti finansinius nusikaltimus (santrumpa)" },
  { zodis: "AMLA", uzuomina: "Nauja ES kovos su pinigų plovimu institucija Frankfurte (santrumpa)" },
  { zodis: "KYC", uzuomina: "„Pažink savo klientą“ (angliška santrumpa)" },
];

/* ---------------------------------------------------------
   1. GENERATORIUS – sudėlioja žodžius į tinklelį
   Idėja: pirmas (ilgiausias) žodis dedamas horizontaliai,
   kiekvienas kitas – taip, kad susikirstų su jau padėtu
   žodžiu toje pačioje raidėje ir neliestų kitų žodžių.
   --------------------------------------------------------- */
function generuotiKryziazodi(sarasas) {
  const zodziai = [...sarasas].sort((a, b) => b.zodis.length - a.zodis.length);
  const langeliai = new Map(); // "eil,stulp" -> { raide, kryptys: Set }
  const padetiZodziai = [];

  const raktas = (r, c) => r + "," + c;
  const gauti = (r, c) => langeliai.get(raktas(r, c));

  // Ar galima padėti žodį nuo (r,c) kryptimi dir ("H" – horizontaliai, "V" – vertikaliai)?
  // Grąžina susikirtimų skaičių arba -1, jei negalima.
  function galimaPadeti(zodis, r, c, dir) {
    const dr = dir === "V" ? 1 : 0, dc = dir === "H" ? 1 : 0;
    // langelis prieš žodį ir po žodžio turi būti tušti
    if (gauti(r - dr, c - dc) || gauti(r + dr * zodis.length, c + dc * zodis.length)) return -1;
    let susikirtimai = 0;
    for (let i = 0; i < zodis.length; i++) {
      const rr = r + dr * i, cc = c + dc * i;
      const esamas = gauti(rr, cc);
      if (esamas) {
        if (esamas.raide !== zodis[i] || esamas.kryptys.has(dir)) return -1;
        susikirtimai++;
      } else {
        // šoniniai kaimynai turi būti tušti, kad nesusidarytų netikrų žodžių
        if (gauti(rr + dc, cc + dr) || gauti(rr - dc, cc - dr)) return -1;
      }
    }
    return susikirtimai;
  }

  function padeti(item, r, c, dir) {
    const dr = dir === "V" ? 1 : 0, dc = dir === "H" ? 1 : 0;
    for (let i = 0; i < item.zodis.length; i++) {
      const k = raktas(r + dr * i, c + dc * i);
      if (!langeliai.has(k)) langeliai.set(k, { raide: item.zodis[i], kryptys: new Set() });
      langeliai.get(k).kryptys.add(dir);
    }
    padetiZodziai.push({ ...item, r, c, dir });
  }

  function ribos() {
    let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity;
    for (const k of langeliai.keys()) {
      const [r, c] = k.split(",").map(Number);
      minR = Math.min(minR, r); maxR = Math.max(maxR, r);
      minC = Math.min(minC, c); maxC = Math.max(maxC, c);
    }
    return { minR, maxR, minC, maxC };
  }

  // Pirmasis žodis
  padeti(zodziai[0], 0, 0, "H");
  let like = zodziai.slice(1);

  // Keli praėjimai – žodžiai, kurių nepavyko padėti, bandomi vėl
  for (let praejimas = 0; praejimas < 4 && like.length; praejimas++) {
    const nepadeti = [];
    for (const item of like) {
      let geriausias = null;
      for (const [k, langelis] of langeliai) {
        const [r0, c0] = k.split(",").map(Number);
        for (let i = 0; i < item.zodis.length; i++) {
          if (item.zodis[i] !== langelis.raide) continue;
          for (const dir of ["H", "V"]) {
            if (langelis.kryptys.has(dir)) continue;
            const r = dir === "V" ? r0 - i : r0;
            const c = dir === "H" ? c0 - i : c0;
            const s = galimaPadeti(item.zodis, r, c, dir);
            if (s < 1) continue;
            // Vertinimas: daugiau susikirtimų geriau, mažesnis plotas geriau
            const b = ribos();
            const plotis = Math.max(b.maxC, dir === "H" ? c + item.zodis.length - 1 : c) - Math.min(b.minC, c) + 1;
            const aukstis = Math.max(b.maxR, dir === "V" ? r + item.zodis.length - 1 : r) - Math.min(b.minR, r) + 1;
            const balas = s * 100 - plotis * aukstis * 0.5 - Math.abs(plotis - aukstis) * 2;
            if (!geriausias || balas > geriausias.balas) geriausias = { r, c, dir, balas };
          }
        }
      }
      if (geriausias) padeti(item, geriausias.r, geriausias.c, geriausias.dir);
      else nepadeti.push(item);
    }
    like = nepadeti;
  }

  // Perkeliame koordinates, kad prasidėtų nuo 0
  const b = ribos();
  padetiZodziai.forEach((p) => { p.r -= b.minR; p.c -= b.minC; });

  // Numeravimas: iš kairės į dešinę, iš viršaus į apačią
  const pradzios = [...new Set(padetiZodziai.map((p) => raktas(p.r, p.c)))]
    .map((k) => k.split(",").map(Number))
    .sort((a, b2) => a[0] - b2[0] || a[1] - b2[1]);
  const numeriai = new Map(pradzios.map(([r, c], i) => [raktas(r, c), i + 1]));
  padetiZodziai.forEach((p) => { p.nr = numeriai.get(raktas(p.r, p.c)); });

  return {
    eilutes: b.maxR - b.minR + 1,
    stulpeliai: b.maxC - b.minC + 1,
    zodziai: padetiZodziai,
    nepadeti: like,
  };
}

// Leidžia testuoti generatorių su Node.js (naršyklėje ši eilutė nieko nedaro)
if (typeof module !== "undefined") module.exports = { generuotiKryziazodi, ZODZIAI };

/* ---------------------------------------------------------
   2. ŽAIDIMO SĄSAJA (veikia tik naršyklėje)
   --------------------------------------------------------- */
if (typeof document !== "undefined") {
  const kz = generuotiKryziazodi(ZODZIAI);
  const tinklelis = document.getElementById("cw-grid");
  const sarasasH = document.getElementById("clues-h");
  const sarasasV = document.getElementById("clues-v");
  const zinute = document.getElementById("cw-message");

  const laukai = {};            // "r,c" -> <input>
  const atsakymai = {};         // "r,c" -> teisinga raidė
  let kryptis = "H";            // kuria kryptimi rašome
  let aktyvusZodis = null;

  // Kiekvienam langeliui – kuriems žodžiams jis priklauso
  const langelioZodziai = {};
  kz.zodziai.forEach((z) => {
    for (let i = 0; i < z.zodis.length; i++) {
      const r = z.r + (z.dir === "V" ? i : 0);
      const c = z.c + (z.dir === "H" ? i : 0);
      const k = r + "," + c;
      atsakymai[k] = z.zodis[i];
      (langelioZodziai[k] ||= []).push(z);
    }
  });

  // Piešiame tinklelį
  tinklelis.style.gridTemplateColumns = `repeat(${kz.stulpeliai}, var(--cell))`;

  // Langelių dydis prisitaiko prie ekrano pločio (nuo 22 iki 34 px)
  function pritaikytiDydi() {
    const plotis = tinklelis.parentElement.clientWidth - 32;
    const dydis = Math.max(22, Math.min(34, Math.floor((plotis - (kz.stulpeliai - 1) * 2) / kz.stulpeliai)));
    tinklelis.style.setProperty("--cell", dydis + "px");
  }
  pritaikytiDydi();
  window.addEventListener("resize", pritaikytiDydi);
  const pradziosNr = {};
  kz.zodziai.forEach((z) => (pradziosNr[z.r + "," + z.c] = z.nr));

  for (let r = 0; r < kz.eilutes; r++) {
    for (let c = 0; c < kz.stulpeliai; c++) {
      const k = r + "," + c;
      const div = document.createElement("div");
      div.className = "cw-cell";
      if (!atsakymai[k]) {
        div.classList.add("block");
      } else {
        if (pradziosNr[k]) div.innerHTML = `<span class="cw-num">${pradziosNr[k]}</span>`;
        const input = document.createElement("input");
        input.maxLength = 2;
        input.autocomplete = "off";
        input.setAttribute("aria-label", "Langelis " + (r + 1) + ", " + (c + 1));
        input.dataset.k = k;
        div.appendChild(input);
        laukai[k] = input;
      }
      tinklelis.appendChild(div);
    }
  }

  // Užuominų sąrašai
  const surikiuoti = [...kz.zodziai].sort((a, b) => a.nr - b.nr);
  surikiuoti.forEach((z) => {
    const li = document.createElement("li");
    li.innerHTML = `<b>${z.nr}.</b>${z.uzuomina} <span style="color:var(--muted)">(${z.zodis.length})</span>`;
    li.addEventListener("click", () => pasirinktiZodi(z, true));
    z.li = li;
    (z.dir === "H" ? sarasasH : sarasasV).appendChild(li);
  });

  function zodzioLangeliai(z) {
    const res = [];
    for (let i = 0; i < z.zodis.length; i++) {
      res.push((z.r + (z.dir === "V" ? i : 0)) + "," + (z.c + (z.dir === "H" ? i : 0)));
    }
    return res;
  }

  function pasirinktiZodi(z, fokusuoti) {
    aktyvusZodis = z;
    kryptis = z.dir;
    Object.values(laukai).forEach((inp) => inp.classList.remove("hl"));
    kz.zodziai.forEach((w) => w.li.classList.remove("active"));
    zodzioLangeliai(z).forEach((k) => laukai[k].classList.add("hl"));
    z.li.classList.add("active");
    if (fokusuoti) {
      // fokusuojame pirmą tuščią langelį
      const tuscias = zodzioLangeliai(z).find((k) => !laukai[k].value) || zodzioLangeliai(z)[0];
      laukai[tuscias].focus();
    }
  }

  function kitasLangelis(k, zingsnis) {
    const [r, c] = k.split(",").map(Number);
    const nk = kryptis === "H" ? r + "," + (c + zingsnis) : (r + zingsnis) + "," + c;
    return laukai[nk] ? nk : null;
  }

  Object.entries(laukai).forEach(([k, input]) => {
    // Paspaudus langelį – parenkamas žodis; paspaudus dar kartą – keičiama kryptis
    input.addEventListener("click", () => {
      // jei langelis ką tik gavo fokusą – žodis jau parinktas, kryptį keičiame tik antru paspaudimu
      if (input.dataset.justFocused) { delete input.dataset.justFocused; return; }
      const zodziai = langelioZodziai[k];
      if (aktyvusZodis && zodziai.includes(aktyvusZodis) && zodziai.length > 1) {
        pasirinktiZodi(zodziai.find((z) => z !== aktyvusZodis), false);
      } else if (!aktyvusZodis || !zodziai.includes(aktyvusZodis)) {
        pasirinktiZodi(zodziai.find((z) => z.dir === kryptis) || zodziai[0], false);
      }
    });
    input.addEventListener("mousedown", () => {
      if (document.activeElement !== input) input.dataset.justFocused = "1";
    });
    input.addEventListener("focus", () => {
      const zodziai = langelioZodziai[k];
      if (!aktyvusZodis || !zodziai.includes(aktyvusZodis)) {
        pasirinktiZodi(zodziai.find((z) => z.dir === kryptis) || zodziai[0], false);
      }
    });

    input.addEventListener("input", () => {
      // paliekame tik paskutinę įvestą raidę ir paverčiame didžiąja
      const raide = input.value.slice(-1).toLocaleUpperCase("lt-LT");
      input.value = /\p{L}/u.test(raide) ? raide : "";
      input.classList.remove("right", "wrong");
      if (input.value) {
        const kitas = kitasLangelis(k, 1);
        if (kitas) laukai[kitas].focus();
      }
      tikrintiAtliktus();
    });

    input.addEventListener("keydown", (e) => {
      const rodykles = { ArrowRight: ["H", 1], ArrowLeft: ["H", -1], ArrowDown: ["V", 1], ArrowUp: ["V", -1] };
      if (e.key === "Backspace" && !input.value) {
        const ankstesnis = kitasLangelis(k, -1);
        if (ankstesnis) { laukai[ankstesnis].focus(); laukai[ankstesnis].value = ""; }
        e.preventDefault();
      } else if (rodykles[e.key]) {
        const [dir, zingsnis] = rodykles[e.key];
        const [r, c] = k.split(",").map(Number);
        const nk = dir === "H" ? r + "," + (c + zingsnis) : (r + zingsnis) + "," + c;
        if (laukai[nk]) {
          kryptis = dir;
          laukai[nk].focus();
          const zodziai = langelioZodziai[nk];
          pasirinktiZodi(zodziai.find((z) => z.dir === dir) || zodziai[0], false);
        }
        e.preventDefault();
      }
    });
  });

  // Išbraukiame išspręstus žodžius sąraše
  function tikrintiAtliktus() {
    let visiTeisingi = true;
    kz.zodziai.forEach((z) => {
      const ok = zodzioLangeliai(z).every((k) => laukai[k].value === atsakymai[k]);
      z.li.classList.toggle("solved", ok);
      if (!ok) visiTeisingi = false;
    });
    if (visiTeisingi) {
      zinute.innerHTML = '<div class="callout ok"><strong>Sveikinam!</strong> Kryžiažodis išspręstas teisingai!</div>';
    }
    return visiTeisingi;
  }

  document.getElementById("btn-check").addEventListener("click", () => {
    let klaidos = 0, tusti = 0;
    Object.entries(laukai).forEach(([k, input]) => {
      input.classList.remove("right", "wrong");
      if (!input.value) { tusti++; return; }
      if (input.value === atsakymai[k]) input.classList.add("right");
      else { input.classList.add("wrong"); klaidos++; }
    });
    if (!tikrintiAtliktus()) {
      zinute.innerHTML = `<div class="callout ${klaidos ? "danger" : ""}">Klaidingų raidžių: <strong>${klaidos}</strong>, tuščių langelių: <strong>${tusti}</strong>.</div>`;
    }
  });

  document.getElementById("btn-reveal").addEventListener("click", () => {
    if (!confirmReveal()) return;
    Object.entries(laukai).forEach(([k, input]) => {
      input.value = atsakymai[k];
      input.classList.remove("wrong");
      input.classList.add("right");
    });
    tikrintiAtliktus();
  });

  // Antras paspaudimas per 3 s – parodo atsakymus (be naršyklės iššokančio lango)
  let revealArmed = false;
  function confirmReveal() {
    const btn = document.getElementById("btn-reveal");
    if (revealArmed) return true;
    revealArmed = true;
    btn.textContent = "Tikrai? Spausk dar kartą";
    setTimeout(() => { revealArmed = false; btn.innerHTML = "<i class='ti ti-eye' aria-hidden='true'></i> Parodyti atsakymus"; }, 3000);
    return false;
  }

  document.getElementById("btn-clear").addEventListener("click", () => {
    Object.values(laukai).forEach((input) => { input.value = ""; input.classList.remove("right", "wrong"); });
    zinute.innerHTML = "";
    tikrintiAtliktus();
  });

  if (kz.nepadeti.length) console.warn("Nepavyko įdėti žodžių:", kz.nepadeti.map((z) => z.zodis));
  pasirinktiZodi(surikiuoti[0], false);
}
