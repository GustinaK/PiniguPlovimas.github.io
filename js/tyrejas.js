/* =========================================================
   BANKO TYRĖJAS
   Žaidėjas mato kliento profilį ir operacijų sąrašą.
   Paspaudus eilutę ji pažymima <i class='ti ti-flag' aria-hidden='true'></i>. Paspaudus „Pateikti
   ataskaitą“ parodoma, kurios operacijos tikrai įtartinos.

   Taškai:  +10 už teisingai pažymėtą įtartiną operaciją
            +5  už teisingai nepažymėtą normalią operaciją
            -5  už klaidą (pažymėta normali ARBA praleista įtartina)

   Naują bylą pridėti labai paprasta – nukopijuokite vieną
   objektą masyve BYLOS ir pakeiskite duomenis.
   ========================================================= */

const BYLOS = [
  {
    avatar: "<i class='ti ti-school' aria-hidden='true'></i>",
    vardas: "Tomas, 20 m.",
    aprasymas: "Studentas, dirba kavinėje puse etato. Įprastos pajamos – apie 650 € per mėnesį.",
    operacijos: [
      { data: "03-01", tekstas: "Atlyginimas iš UAB „Kavos namai“", suma: 650, itartina: false,
        paaiskinimas: "Reguliarus atlyginimas iš darbdavio – visiškai normalu." },
      { data: "03-04", tekstas: "Gautas pervedimas iš nepažįstamo asmens, paskirtis „už paslaugas“", suma: 1450, itartina: true,
        paaiskinimas: "Daugiau nei dviejų mėnesių pajamos iš nepažįstamo asmens su neaiškia paskirtimi." },
      { data: "03-04", tekstas: "Tą pačią dieną pervesta į kriptovaliutų keityklą", suma: -1400, itartina: true,
        paaiskinimas: "Pinigai iškart persiunčiami toliau – tipinis pinigų kurjerio požymis." },
      { data: "03-05", tekstas: "Mokestis už bendrabutį", suma: -120, itartina: false,
        paaiskinimas: "Įprastos studento išlaidos." },
      { data: "03-09", tekstas: "Trys pervedimai po 900 € iš trijų skirtingų asmenų", suma: 2700, itartina: true,
        paaiskinimas: "Keli siuntėjai tą pačią dieną, sumos vienodos – sąskaita naudojama svetimiems pinigams surinkti." },
      { data: "03-09", tekstas: "Grynųjų išėmimas bankomate", suma: -2600, itartina: true,
        paaiskinimas: "Gauti pinigai iškart išgryninami – taip nutraukiamas pėdsakas." },
      { data: "03-12", tekstas: "Muzikos prenumerata", suma: -6.99, itartina: false,
        paaiskinimas: "Smulkus kasdienis mokėjimas." },
    ],
  },
  {
    avatar: "<i class='ti ti-coffee' aria-hidden='true'></i>",
    vardas: "UAB „Kavos pupelė“",
    aprasymas: "Nedidelė kavinė miegamajame rajone, 30 vietų. Įprasta apyvarta – apie 15 000 € per mėnesį.",
    operacijos: [
      { data: "12-01", tekstas: "Kasdienė grynųjų įmoka (dienos pajamos)", suma: 480, itartina: false,
        paaiskinimas: "Dienos pajamos atitinka kavinės dydį." },
      { data: "12-02", tekstas: "Mokėjimas kavos pupelių tiekėjui", suma: -2300, itartina: false,
        paaiskinimas: "Įprastos verslo išlaidos." },
      { data: "12-05", tekstas: "Grynųjų įmoka 9 900 €", suma: 9900, itartina: true,
        paaiskinimas: "Daugiau nei pusės mėnesio apyvarta per vieną dieną ir vos žemiau apvalios ribos." },
      { data: "12-06", tekstas: "Grynųjų įmoka 9 900 €", suma: 9900, itartina: true,
        paaiskinimas: "Ta pati suma antrą dieną iš eilės – smulkinimo (smurfing) požymis." },
      { data: "12-07", tekstas: "Grynųjų įmoka 9 900 €", suma: 9900, itartina: true,
        paaiskinimas: "Trečia vienoda įmoka – akivaizdus bandymas išvengti dėmesio." },
      { data: "12-10", tekstas: "Darbuotojų atlyginimai", suma: -6800, itartina: false,
        paaiskinimas: "Normalios išlaidos." },
      { data: "12-11", tekstas: "Pervedimas įmonei Kipre „už rinkodaros konsultacijas“", suma: -28000, itartina: true,
        paaiskinimas: "Mažai kavinei nereikia 28 000 € užsienio konsultacijų – tikėtinas sluoksniavimas." },
      { data: "12-15", tekstas: "Patalpų nuoma", suma: -1500, itartina: false,
        paaiskinimas: "Reguliari nuoma." },
    ],
  },
  {
    avatar: "<i class='ti ti-ship' aria-hidden='true'></i>",
    vardas: "UAB „Baltic Trade Line“",
    aprasymas: "Importuoja baldus iš Azijos. Įkurta prieš 8 mėnesius, 2 darbuotojai.",
    operacijos: [
      { data: "05-02", tekstas: "Apmokėjimas tiekėjui Honkonge: 1 000 plastikinių kėdžių", suma: -180000, itartina: true,
        paaiskinimas: "180 € už plastikinę kėdę – kelis kartus daugiau už rinkos kainą. Tipinis prekybos sąskaitų klastojimas." },
      { data: "05-03", tekstas: "Logistikos paslaugos (konteinerio pervežimas)", suma: -3200, itartina: false,
        paaiskinimas: "Normalios importo išlaidos." },
      { data: "05-10", tekstas: "Muitas ir PVM", suma: -4100, itartina: false,
        paaiskinimas: "Mokesčių mokėjimas – normalu." },
      { data: "05-14", tekstas: "Gauta 250 000 € „paskola“ iš įmonės Britų Mergelių salose, be sutarties", suma: 250000, itartina: true,
        paaiskinimas: "Didelė suma iš ofšorinės įmonės, nėra paskolos sutarties, neaišku, kas savininkas." },
      { data: "05-15", tekstas: "Pervedimai trims naujoms įmonėms tuo pačiu adresu", suma: -60000, itartina: true,
        paaiskinimas: "Kelios įmonės tuo pačiu adresu ir su tuo pačiu direktoriumi – fiktyvių įmonių tinklo požymis." },
      { data: "05-20", tekstas: "Sandėlio nuoma", suma: -2000, itartina: false,
        paaiskinimas: "Įprastos išlaidos." },
    ],
  },
  {
    avatar: "<i class='ti ti-briefcase' aria-hidden='true'></i>",
    vardas: "Rasa, 45 m.",
    aprasymas: "Buhalterė, atlyginimas apie 3 100 € per mėnesį. Turi būsto paskolą.",
    operacijos: [
      { data: "09-01", tekstas: "Atlyginimas iš darbdavio", suma: 3100, itartina: false,
        paaiskinimas: "Reguliarios pajamos." },
      { data: "09-03", tekstas: "Būsto paskolos įmoka", suma: -890, itartina: false,
        paaiskinimas: "Įprastas mėnesinis mokėjimas." },
      { data: "09-05", tekstas: "Pervedimas iš sesers, paskirtis „gimtadienio dovana“", suma: 200, itartina: false,
        paaiskinimas: "Nedidelė suma iš giminaitės su aiškia paskirtimi – nėra ko įtarti." },
      { data: "09-08", tekstas: "Gauta 85 000 € iš kriptovaliutų keityklos", suma: 85000, itartina: true,
        paaiskinimas: "Klientė niekada nenurodė turinti kriptovaliutų, kilmė nepaaiškinta." },
      { data: "09-12", tekstas: "Buto pirkimas: 120 000 € įnešta grynaisiais pas notarą", suma: -120000, itartina: true,
        paaiskinimas: "Didžiulė grynųjų suma, kurios negalima paaiškinti atlyginimu." },
      { data: "09-20", tekstas: "Parama labdaros organizacijai", suma: -15, itartina: false,
        paaiskinimas: "Smulkus mokėjimas." },
      { data: "11-25", tekstas: "Butas parduotas susijusiai įmonei 30 % brangiau", suma: 156000, itartina: true,
        paaiskinimas: "Greitas perpardavimas susijusiam asmeniui neįprastai didesne kaina – integravimas per NT." },
    ],
  },
];

// ---- Žaidimo būsena ----
let bylosNr = 0;      // kurią bylą rodome
let taskai = 0;       // bendri taškai
let pateikta = false; // ar jau pateikta šios bylos ataskaita
const game = document.getElementById("game");

// Maksimalus galimas taškų skaičius (rodomas pabaigoje)
const MAX_TASKU = BYLOS.reduce(
  (sum, b) => sum + b.operacijos.reduce((s, o) => s + (o.itartina ? 10 : 5), 0), 0
);

// Suma gražiu formatu: +1 450,00 €
function formatuotiSuma(suma) {
  const zenklas = suma > 0 ? "+" : "−";
  return zenklas + Math.abs(suma).toLocaleString("lt-LT", { minimumFractionDigits: 2 }) + " €";
}

function rodytiByla() {
  const byla = BYLOS[bylosNr];
  pateikta = false;

  const eilutes = byla.operacijos.map((op, i) => `
    <tr class="tx" data-i="${i}">
      <td class="flag-cell"><i class='ti ti-square' aria-hidden='true'></i></td>
      <td class="date-col">${op.data}</td>
      <td>${op.tekstas}<div class="explain"></div></td>
      <td class="amount ${op.suma > 0 ? "in" : "out"}">${formatuotiSuma(op.suma)}</td>
    </tr>`).join("");

  game.innerHTML = `
    <div class="game-bar">
      <strong>Byla ${bylosNr + 1} iš ${BYLOS.length}</strong>
      <div class="progress"><div style="width:${(bylosNr / BYLOS.length) * 100}%"></div></div>
      <span class="score-pill">Taškai: ${taskai}</span>
    </div>

    <div class="card" style="margin-bottom:20px">
      <div class="case-profile">
        <div class="avatar">${byla.avatar}</div>
        <div>
          <h3 style="margin-bottom:4px">${byla.vardas}</h3>
          <p style="margin:0;color:var(--muted)">${byla.aprasymas}</p>
        </div>
      </div>
    </div>

    <div class="card" style="padding:0;overflow:hidden">
      <table class="tx-table">
        <thead><tr><th><i class='ti ti-flag' aria-hidden='true'></i></th><th class="date-col">Data</th><th>Operacija</th><th>Suma</th></tr></thead>
        <tbody>${eilutes}</tbody>
      </table>
    </div>

    <div id="feedback" style="margin-top:20px"></div>
    <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap">
      <button id="submit" class="btn btn-dark"><i class='ti ti-send' aria-hidden='true'></i> Pateikti ataskaitą</button>
    </div>`;

  // Eilutės paspaudimas – pažymėti / atžymėti
  game.querySelectorAll("tr.tx").forEach((tr) => {
    tr.addEventListener("click", () => {
      if (pateikta) return;
      tr.classList.toggle("flagged");
      tr.querySelector(".flag-cell").innerHTML = tr.classList.contains("flagged") ? "<i class='ti ti-flag' aria-hidden='true'></i>" : "<i class='ti ti-square' aria-hidden='true'></i>";
    });
  });

  document.getElementById("submit").addEventListener("click", tikrintiByla);
}

function tikrintiByla() {
  if (pateikta) return;
  pateikta = true;
  const byla = BYLOS[bylosNr];
  let bylosTaskai = 0, teisingi = 0;

  game.querySelector(".tx-table").classList.add("revealed");

  game.querySelectorAll("tr.tx").forEach((tr) => {
    const op = byla.operacijos[tr.dataset.i];
    const pazymeta = tr.classList.contains("flagged");
    const teisinga = pazymeta === op.itartina;

    if (teisinga) {
      teisingi++;
      bylosTaskai += op.itartina ? 10 : 5;
    } else {
      bylosTaskai -= 5;
    }

    tr.classList.remove("flagged");
    tr.classList.add(teisinga ? "correct" : "wrong");
    tr.style.cursor = "default";

    let verdiktas;
    if (op.itartina && pazymeta) verdiktas = '<span class="verdict ok">✔ Teisingai pažymėta</span>';
    else if (op.itartina && !pazymeta) verdiktas = '<span class="verdict bad">✘ Praleista įtartina operacija</span>';
    else if (!op.itartina && pazymeta) verdiktas = '<span class="verdict bad">✘ Ši operacija normali</span>';
    else verdiktas = '<span class="verdict ok">✔ Normali operacija</span>';

    tr.querySelector(".explain").innerHTML = verdiktas + " – " + op.paaiskinimas;
  });

  taskai += bylosTaskai;
  game.querySelector(".score-pill").textContent = "Taškai: " + taskai;

  const paskutine = bylosNr === BYLOS.length - 1;
  document.getElementById("feedback").innerHTML = `
    <div class="callout ${teisingi === byla.operacijos.length ? "ok" : ""}">
      Teisingai įvertinta <strong>${teisingi} iš ${byla.operacijos.length}</strong> operacijų.
      Už šią bylą: <strong>${bylosTaskai >= 0 ? "+" : ""}${bylosTaskai} tšk.</strong>
    </div>`;

  const btn = document.getElementById("submit");
  btn.innerHTML = paskutine ? "<i class='ti ti-trophy' aria-hidden='true'></i> Žiūrėti rezultatą" : "Kita byla →";
  btn.onclick = () => {
    if (paskutine) rodytiRezultata();
    else { bylosNr++; rodytiByla(); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };
  btn.removeEventListener("click", tikrintiByla);
}

function rodytiRezultata() {
  // Geriausias rezultatas išsaugomas naršyklėje (localStorage)
  let geriausias = 0;
  try {
    geriausias = Number(localStorage.getItem("tyrejas-geriausias")) || 0;
    if (taskai > geriausias) {
      geriausias = taskai;
      localStorage.setItem("tyrejas-geriausias", taskai);
    }
  } catch (e) { /* jei naršyklė neleidžia saugoti – nieko tokio */ }

  const procentai = taskai / MAX_TASKU;
  let rangas;
  if (procentai >= 0.9) rangas = "<i class='ti ti-spy' aria-hidden='true'></i> Vyriausiasis tyrėjas – nusikaltėliai tavęs bijo!";
  else if (procentai >= 0.7) rangas = "<i class='ti ti-search' aria-hidden='true'></i> Patyręs analitikas – puikus darbas!";
  else if (procentai >= 0.4) rangas = "<i class='ti ti-clipboard-list' aria-hidden='true'></i> Jaunesnysis analitikas – dar pasimokyk schemų.";
  else rangas = "<i class='ti ti-school' aria-hidden='true'></i> Stažuotojas – rekomenduojame perskaityti skyrių „Schemos“.";

  game.innerHTML = `
    <div class="card result-box">
      <p class="eyebrow" style="color:var(--muted)">Tyrimas baigtas</p>
      <div class="big">${taskai} / ${MAX_TASKU}</div>
      <h2 style="margin-top:10px">${rangas}</h2>
      <p style="color:var(--muted)">Tavo geriausias rezultatas: ${geriausias} tšk.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px">
        <button class="btn btn-dark" id="again"><i class='ti ti-refresh' aria-hidden='true'></i> Žaisti iš naujo</button>
        <a class="btn btn-outline" href="schemos.html"><i class='ti ti-books' aria-hidden='true'></i> Pasikartoti schemas</a>
      </div>
    </div>`;

  document.getElementById("again").addEventListener("click", () => {
    bylosNr = 0; taskai = 0; rodytiByla();
  });
}

rodytiByla();
