/* =========================================================
   PASAULIO ŽEMĖLAPIS (naudojama Leaflet biblioteka)
   Duomenys – masyve TASKAI. Kiekvienas taškas turi kategoriją,
   koordinates [platuma, ilguma] ir aprašymą.
   FATF sąrašai atnaujinami 3 kartus per metus (vasarį, birželį,
   spalį) – tikrinkite fatf-gafi.org ir atnaujinkite čia.
   ========================================================= */

const KATEGORIJOS = {
  juodas:  { pavadinimas: "FATF „juodasis“ sąrašas", spalva: "#1a1a1a" },
  pilkas:  { pavadinimas: "FATF „pilkasis“ sąrašas", spalva: "#8a8f98" },
  atvejis: { pavadinimas: "Garsūs skandalai", spalva: "#d64545" },
  slaptumas: { pavadinimas: "Finansinio slaptumo centrai", spalva: "#e0a526" },
  institucija: { pavadinimas: "Kovos institucijos", spalva: "#12a37f" },
};

const PILKAS_TEKSTAS = "Sustiprintai stebima FATF: šalis įsipareigojo per sutartą laiką ištaisyti kovos su pinigų plovimu sistemos trūkumus.";

const TASKAI = [
  // --- FATF juodasis sąrašas ---
  { kat: "juodas", salis: "Šiaurės Korėja (KLDR)", koord: [40.3, 127.5],
    tekstas: "Didelės rizikos jurisdikcija. FATF ragina taikyti atsakomąsias priemones. Ypač didelė masinio naikinimo ginklų platinimo finansavimo rizika." },
  { kat: "juodas", salis: "Iranas", koord: [32.4, 53.7],
    tekstas: "Didelės rizikos jurisdikcija. Liks sąraše, kol visiškai neįgyvendins FATF veiksmų plano." },
  { kat: "juodas", salis: "Mianmaras", koord: [21.9, 95.9],
    tekstas: "Didelės rizikos jurisdikcija. FATF ypač ragina kovoti su iš šalies vykdomu masiniu sukčiavimu („sukčių centrais“)." },

  // --- FATF pilkasis sąrašas (2026-10-30) ---
  { kat: "pilkas", salis: "Angola", koord: [-11.2, 17.9] },
  { kat: "pilkas", salis: "Bolivija", koord: [-16.3, -63.6] },
  { kat: "pilkas", salis: "Bosnija ir Hercegovina", koord: [43.9, 17.7] },
  { kat: "pilkas", salis: "Kamerūnas", koord: [5.7, 12.4] },
  { kat: "pilkas", salis: "Haitis", koord: [19.0, -72.4] },
  { kat: "pilkas", salis: "Irakas", koord: [33.2, 43.7] },
  { kat: "pilkas", salis: "Kenija", koord: [0.2, 37.9] },
  { kat: "pilkas", salis: "Kuveitas", koord: [29.3, 47.5] },
  { kat: "pilkas", salis: "Laosas", koord: [19.9, 102.5] },
  { kat: "pilkas", salis: "Libanas", koord: [33.9, 35.9] },
  { kat: "pilkas", salis: "Nepalas", koord: [28.4, 84.1] },
  { kat: "pilkas", salis: "Papua Naujoji Gvinėja", koord: [-6.3, 143.9] },
  { kat: "pilkas", salis: "Pietų Sudanas", koord: [7.0, 30.0] },
  { kat: "pilkas", salis: "Sirija", koord: [35.0, 38.5] },
  { kat: "pilkas", salis: "Venesuela", koord: [7.0, -66.0] },
  { kat: "pilkas", salis: "Vietnamas", koord: [14.1, 108.3],
    tekstas: PILKAS_TEKSTAS + " FATF įspėjo, kad svarstys tolesnius žingsnius, jei iki kito posėdžio nebus apčiuopiamos pažangos." },
  { kat: "pilkas", salis: "Britų Mergelių salos", koord: [18.42, -64.62],
    tekstas: PILKAS_TEKSTAS + " Kartu tai vienas žinomiausių ofšorinių centrų – čia registruota daugybė „Panamos dokumentuose“ minėtų įmonių." },
  { kat: "pilkas", salis: "Jemenas", koord: [15.6, 48.0] },

  // --- Garsūs atvejai ---
  { kat: "atvejis", salis: "Estija – Danske Bank", koord: [59.44, 24.75],
    tekstas: "2007–2015 m. per Danske Bank filialą Taline praėjo apie 200 mlrd. € nerezidentų mokėjimų, daug jų – įtartini. 2022 m. bankas JAV sutiko sumokėti apie 2 mlrd. $." },
  { kat: "atvejis", salis: "Latvija – ABLV bankas", koord: [56.95, 24.1],
    tekstas: "2018 m. JAV FinCEN apkaltino banką institucionalizuotu pinigų plovimu – bankas buvo likviduotas. Per Latvijos bankus ėjo ir „Rusijos skalbyklos“ pinigai." },
  { kat: "atvejis", salis: "Švedija – Swedbank", koord: [59.33, 18.07],
    tekstas: "Per Baltijos šalių padalinius ėjo įtartini nerezidentų mokėjimai. 2020 m. – 4 mlrd. SEK (apie 360 mln. €) bauda." },
  { kat: "atvejis", salis: "Lietuva – Revolut Bank bauda", koord: [54.6, 25.1],
    tekstas: "2025 m. Lietuvos bankas skyrė 3,5 mln. € baudą už pinigų plovimo prevencijos pažeidimus operacijų stebėsenos srityje." },
  { kat: "atvejis", salis: "Moldova – „Rusijos skalbykla“", koord: [47.01, 28.86],
    tekstas: "2010–2014 m. mažiausiai ~20 mlrd. $ išvesta iš Rusijos per papirktų Moldovos teisėjų patvirtintas fiktyvias skolas." },
  { kat: "atvejis", salis: "Malaizija – 1MDB", koord: [3.14, 101.69],
    tekstas: "Iš valstybinio fondo išgrobstyti milijardai dolerių; pirktos jachtos, menas, NT. Buvęs premjeras nuteistas." },
  { kat: "atvejis", salis: "Panama – „Panamos dokumentai“", koord: [8.98, -79.52],
    tekstas: "2016 m. nutekėjo 11,5 mln. teisinės firmos „Mossack Fonseca“ dokumentų apie daugiau kaip 200 000 ofšorinių įmonių." },

  // --- Finansinio slaptumo centrai (dažnai minimi Tax Justice Network ir kt.) ---
  { kat: "slaptumas", salis: "Kaimanų salos", koord: [19.3, -81.25],
    tekstas: "Britų užjūrio teritorija, didelis fondų ir įmonių registravimo centras be pelno mokesčio." },
  { kat: "slaptumas", salis: "Šveicarija", koord: [46.8, 8.2],
    tekstas: "Istoriškai garsėjo banko paslaptimi. Po 2014–2017 m. reformų keičiasi informacija su kitomis šalimis, bet išlieka svarbus turto valdymo centras." },
  { kat: "slaptumas", salis: "JAV – Delaveras", koord: [39.0, -75.5],
    tekstas: "Viena paprasčiausių vietų pasaulyje įsteigti įmonę. Pagal finansinio slaptumo indeksą JAV užima vieną aukščiausių vietų." },
  { kat: "slaptumas", salis: "Singapūras", koord: [1.35, 103.82],
    tekstas: "Didelis Azijos finansų centras. 2023 m. čia atskleista viena didžiausių pinigų plovimo bylų šalies istorijoje." },
  { kat: "slaptumas", salis: "Honkongas", koord: [22.3, 114.17],
    tekstas: "Prekybos ir finansų centras; dažnai minimas prekybos sąskaitų klastojimo schemose." },
  { kat: "slaptumas", salis: "Jungtiniai Arabų Emyratai (Dubajus)", koord: [25.2, 55.27],
    tekstas: "Prekybos auksu ir NT centras. 2022–2024 m. buvo FATF pilkajame sąraše." },
  { kat: "slaptumas", salis: "Kipras", koord: [35.1, 33.4],
    tekstas: "ES šalis, ilgai naudota kaip tarpinė stotelė pinigams iš Rytų Europos ir Rusijos." },
  { kat: "slaptumas", salis: "Liuksemburgas", koord: [49.8, 6.1],
    tekstas: "Vienas didžiausių investicinių fondų centrų pasaulyje; 2014 m. „LuxLeaks“ atskleidė slaptus mokesčių susitarimus." },

  // --- Institucijos ---
  { kat: "institucija", salis: "Paryžius – FATF", koord: [48.86, 2.35],
    tekstas: "Finansinių veiksmų darbo grupės sekretoriatas. Čia sudaromi juodasis ir pilkasis sąrašai." },
  { kat: "institucija", salis: "Frankfurtas – AMLA", koord: [50.11, 8.68],
    tekstas: "Nauja ES kovos su pinigų plovimu institucija. Nuo 2028 m. tiesiogiai prižiūrės iki 40 didžiausios rizikos finansų įstaigų." },
  { kat: "institucija", salis: "Vilnius – FNTT", koord: [54.72, 25.35],
    tekstas: "Finansinių nusikaltimų tyrimo tarnyba – Lietuvos finansinės žvalgybos padalinys." },
  { kat: "institucija", salis: "Viena – UNODC", koord: [48.21, 16.37],
    tekstas: "JT Narkotikų ir nusikalstamumo biuras. Vertina, kad kasmet išplaunama 2–5 % pasaulio BVP." },
  { kat: "institucija", salis: "Strasbūras – MONEYVAL", koord: [48.58, 7.75],
    tekstas: "Europos Tarybos komitetas, vertinantis Lietuvos ir kitų šalių kovos su pinigų plovimu sistemas." },
];

const info = document.getElementById("info");

function rodytiInfo(t) {
  const k = KATEGORIJOS[t.kat];
  info.innerHTML = `
    <span class="tag" style="background:${k.spalva};color:#fff">${k.pavadinimas}</span>
    <h3 style="margin-top:12px">${t.salis}</h3>
    <p>${t.tekstas || PILKAS_TEKSTAS}</p>`;
}

// ---- Filtrai (žymimieji langeliai) ----
const filtrai = document.getElementById("filters");
const rodomos = new Set(Object.keys(KATEGORIJOS));
Object.entries(KATEGORIJOS).forEach(([raktas, k]) => {
  const kiekis = TASKAI.filter((t) => t.kat === raktas).length;
  const label = document.createElement("label");
  label.innerHTML = `<input type="checkbox" checked> <span class="dot" style="background:${k.spalva}"></span> ${k.pavadinimas} (${kiekis})`;
  label.querySelector("input").addEventListener("change", (e) => {
    e.target.checked ? rodomos.add(raktas) : rodomos.delete(raktas);
    atnaujintiZymeklius();
  });
  filtrai.appendChild(label);
});

// ---- Žemėlapis ----
let zymekliai = [];
let map = null;

if (typeof L !== "undefined") {
  map = L.map("map", { worldCopyJump: true }).setView([30, 15], 2);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 8,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  zymekliai = TASKAI.map((t) => {
    const m = L.circleMarker(t.koord, {
      radius: t.kat === "juodas" ? 10 : 8,
      color: "#fff", weight: 2,
      fillColor: KATEGORIJOS[t.kat].spalva, fillOpacity: 0.95,
    });
    m.bindTooltip(t.salis);
    m.on("click", () => rodytiInfo(t));
    m.taskas = t;
    m.addTo(map);
    return m;
  });
} else {
  // Jei biblioteka neužsikrovė (pvz., nėra interneto) – rodome pranešimą, sąrašas lieka veikti
  document.getElementById("map").innerHTML =
    '<div class="map-offline"><i class="ti ti-map-2" aria-hidden="true"></i> Žemėlapio nepavyko užkrauti (reikia interneto ryšio). Visą informaciją rasite sąraše žemiau.</div>';
}

function atnaujintiZymeklius() {
  zymekliai.forEach((m) => {
    if (rodomos.has(m.taskas.kat)) m.addTo(map);
    else m.remove();
  });
  piestiSarasa();
}

// ---- Sąrašas po žemėlapiu ----
function piestiSarasa() {
  const list = document.getElementById("list");
  list.innerHTML = Object.entries(KATEGORIJOS)
    .filter(([raktas]) => rodomos.has(raktas))
    .map(([raktas, k]) => {
      const elementai = TASKAI.filter((t) => t.kat === raktas)
        .map((t) => `<li><a href="#map" data-salis="${t.salis}">${t.salis}</a></li>`).join("");
      return `<h3><span class="dot" style="background:${k.spalva}"></span> ${k.pavadinimas}</h3><ul class="country-list">${elementai}</ul>`;
    }).join("");

  list.querySelectorAll("a[data-salis]").forEach((a) =>
    a.addEventListener("click", () => {
      const t = TASKAI.find((x) => x.salis === a.dataset.salis);
      rodytiInfo(t);
      if (map) map.flyTo(t.koord, 4);
    })
  );
}

piestiSarasa();
