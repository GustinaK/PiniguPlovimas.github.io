/* =========================================================
   main.js – bendras kodas VISIEMS puslapiams
   1) Sukuria viršutinę navigaciją ir apačią (kad nereikėtų
      kopijuoti to paties HTML į kiekvieną failą).
   2) Skirtukai (tabs), „Sek eurą“ žingsniai, žodyno paieška.
   ========================================================= */

// ---- 1. Navigacijos meniu duomenys ----
// Norėdami pridėti naują puslapį – tiesiog įrašykite jį čia.
const MOKYMASIS = [
  { href: "kas-tai.html", text: "Kas yra pinigų plovimas?" },
  { href: "schemos.html", text: "Schemos" },
  { href: "pasekmes.html", text: "Pasekmės ūkiui" },
  { href: "atvejai.html", text: "Garsiausi atvejai" },
  { href: "kova.html", text: "Kaip su tuo kovojama" },
  { href: "zodynas.html", text: "Žodynėlis" },
];

const ZAIDIMAI = [
  { href: "tyrejas.html", text: "<i class='ti ti-zoom-money' aria-hidden='true'></i> Banko tyrėjas" },
  { href: "kryziazodis.html", text: "<i class='ti ti-pencil' aria-hidden='true'></i> Kryžiažodis" },
  { href: "mitas-faktas.html", text: "<i class='ti ti-cards' aria-hidden='true'></i> Mitas ar faktas?" },
  { href: "zemelapis.html", text: "<i class='ti ti-world' aria-hidden='true'></i> Pasaulio žemėlapis" },
];

// Kuris puslapis dabar atidarytas? (pvz. "schemos.html")
const dabartinis = location.pathname.split("/").pop() || "index.html";

function nuoroda(item) {
  const aktyvi = item.href === dabartinis ? ' class="active"' : "";
  return `<li><a href="${item.href}"${aktyvi}>${item.text}</a></li>`;
}

function sukurtiHeader() {
  const vieta = document.getElementById("site-header");
  if (!vieta) return;
  vieta.className = "site-header";
  vieta.innerHTML = `
    <nav class="container nav">
      <a class="logo" href="index.html"><i class='ti ti-currency-euro' aria-hidden='true'></i> Pinigų <span>plovimas</span></a>
      <button class="menu-toggle" aria-label="Atidaryti meniu"><i class="ti ti-menu-2"></i></button>
      <ul class="nav-links">
        ${nuoroda({ href: "index.html", text: "Pradžia" })}
        <li class="dropdown">
          <button>Mokymasis ▾</button>
          <ul class="dropdown-menu">${MOKYMASIS.map(nuoroda).join("")}</ul>
        </li>
        <li class="dropdown">
          <button>Žaidimai ▾</button>
          <ul class="dropdown-menu">${ZAIDIMAI.map(nuoroda).join("")}</ul>
        </li>
        ${nuoroda({ href: "saltiniai.html", text: "Šaltiniai" })}
      </ul>
    </nav>`;

  // Mobilaus meniu atidarymas / uždarymas
  const mygtukas = vieta.querySelector(".menu-toggle");
  const meniu = vieta.querySelector(".nav-links");
  mygtukas.addEventListener("click", () => {
    meniu.classList.toggle("open");
    mygtukas.innerHTML = meniu.classList.contains("open") ? '<i class="ti ti-x"></i>' : '<i class="ti ti-menu-2"></i>';
  });
}

function sukurtiFooter() {
  const vieta = document.getElementById("site-footer");
  if (!vieta) return;
  vieta.className = "site-footer";
  vieta.innerHTML = `
    <div class="container cols">
      <div>
        <strong style="color:#fff">Pinigų plovimas: schemos ir pasekmės šalies bei pasauliniam ūkiui</strong><br>
        Ekonomikos projektas, ${new Date().getFullYear()} m.
      </div>
      <div>
        Projektą parengė: Gabrielė Gurskaitė · Aistė Eičinaitė · Gustina Kairytė<br>
        <a href="saltiniai.html">Naudoti šaltiniai</a>
      </div>
    </div>`;
}

// ---- 2. Skirtukai (tabs) ----
// HTML: <div class="tabs"><button data-tab="a">...</button></div>
//       <div class="tab-panel" id="a">...</div>
function paruostiSkirtukus() {
  document.querySelectorAll(".tabs").forEach((tabs) => {
    const mygtukai = tabs.querySelectorAll("button");
    mygtukai.forEach((btn) => {
      btn.addEventListener("click", () => {
        mygtukai.forEach((b) => {
          b.classList.remove("active");
          document.getElementById(b.dataset.tab).classList.remove("active");
        });
        btn.classList.add("active");
        document.getElementById(btn.dataset.tab).classList.add("active");
      });
    });
  });
}

// ---- 3. „Sek eurą“ – etapų žingsniai ----
function paruostiZingsnius() {
  document.querySelectorAll(".stepper").forEach((stepper) => {
    const mygtukai = stepper.querySelectorAll(".stepper-track button");
    const paneles = stepper.querySelectorAll(".stepper-panel");
    const coin = stepper.querySelector(".coin");
    const spalvos = ["dirty", "dirty", "mid", "clean"]; // monetos spalva kiekviename žingsnyje

    function rodyti(i) {
      mygtukai.forEach((b, j) => {
        b.classList.toggle("active", j === i);
        b.classList.toggle("done", j < i);
      });
      paneles.forEach((p, j) => p.classList.toggle("active", j === i));
      if (coin) coin.className = "coin " + spalvos[i];
    }

    mygtukai.forEach((b, i) => b.addEventListener("click", () => rodyti(i)));
    stepper.querySelectorAll("[data-next]").forEach((b) =>
      b.addEventListener("click", () => rodyti(Number(b.dataset.next)))
    );
    rodyti(0);
  });
}

// ---- 4. Žodyno paieška ----
function paruostiZodyna() {
  const laukas = document.getElementById("glossary-search");
  if (!laukas) return;
  const irasai = document.querySelectorAll(".g-item");
  const nieko = document.getElementById("glossary-empty");

  laukas.addEventListener("input", () => {
    const q = laukas.value.trim().toLowerCase();
    let rasta = 0;
    irasai.forEach((el) => {
      const tinka = el.textContent.toLowerCase().includes(q);
      el.style.display = tinka ? "" : "none";
      if (tinka) rasta++;
    });
    nieko.style.display = rasta === 0 ? "block" : "none";
  });
}

// Viską paleidžiame, kai puslapis užkrautas
document.addEventListener("DOMContentLoaded", () => {
  sukurtiHeader();
  sukurtiFooter();
  paruostiSkirtukus();
  paruostiZingsnius();
  paruostiZodyna();
});
