/* =========================================================
   MITAS AR FAKTAS?
   faktas: true  -> teiginys teisingas
   faktas: false -> teiginys yra mitas
   Teiginiai kiekvieną kartą sumaišomi atsitiktine tvarka.
   ========================================================= */

const TEIGINIAI = [
  { tekstas: "Pinigų plovimas – tik didelių nusikaltėlių problema, paprastam žmogui ji negresia.", faktas: false,
    paaiskinimas: "Nusikaltėliai verbuoja studentus ir moksleivius tapti pinigų kurjeriais. Už tai gresia baudžiamoji atsakomybė." },
  { tekstas: "Leidęs kitam naudotis savo banko sąskaita, gali atsakyti už pinigų plovimą.", faktas: true,
    paaiskinimas: "Net jei pats pinigų nepavogei, padėjai juos „išplauti“. Bankas taip pat gali uždaryti tavo sąskaitą." },
  { tekstas: "Kriptovaliutos yra visiškai anonimiškos, todėl jų neįmanoma atsekti.", faktas: false,
    paaiskinimas: "Blokų grandinės operacijos viešos. Specializuotos įmonės ir policija dažnai atseka lėšų kelią." },
  { tekstas: "JT vertinimu, kasmet išplaunama apie 2–5 % pasaulio BVP.", faktas: true,
    paaiskinimas: "Tai UNODC įvertis. Tikslaus skaičiaus niekas nežino, nes nusikalstami pinigai slepiami." },
  { tekstas: "Ofšorinė įmonė savaime yra nelegali.", faktas: false,
    paaiskinimas: "Ofšorines įmones galima naudoti teisėtai. Problema – slaptumas, kurį išnaudoja nusikaltėliai." },
  { tekstas: "Pinigų plovimas gali didinti būsto kainas.", faktas: true,
    paaiskinimas: "Nešvarūs pinigai plūsta į nekilnojamąjį turtą, nes plovėjams kaina mažai svarbi – tai kelia kainas visiems." },
  { tekstas: "Bankai privalo pranešti apie įtartinas operacijas atsakingai institucijai.", faktas: true,
    paaiskinimas: "Lietuvoje pranešimai teikiami FNTT. Klientui apie pranešimą sakyti draudžiama." },
  { tekstas: "Jei suma maža, ji niekada nesukels įtarimų.", faktas: false,
    paaiskinimas: "Daug mažų panašių operacijų – tai smulkinimo (smurfing) požymis, kurį bankų sistemos atpažįsta." },
  { tekstas: "FATF „juodajame“ sąraše yra daugiau nei 20 šalių.", faktas: false,
    paaiskinimas: "2026 m. spalio duomenimis jame tik 3 šalys: Šiaurės Korėja, Iranas ir Mianmaras. „Pilkajame“ – 18 jurisdikcijų." },
  { tekstas: "Per Danske Bank filialą Estijoje praėjo apie 200 mlrd. € nerezidentų mokėjimų.", faktas: true,
    paaiskinimas: "Didelė dalis jų buvo įtartini. 2022 m. bankas JAV pripažino kaltę ir sutiko sumokėti apie 2 mlrd. $." },
  { tekstas: "Pinigų plovimas – nusikaltimas be aukų.", faktas: false,
    paaiskinimas: "Aukos – visi mokesčių mokėtojai, sąžiningi verslai ir pirminių nusikaltimų (sukčiavimo, prekybos žmonėmis) aukos." },
  { tekstas: "Nuo 2028 m. ES institucija AMLA tiesiogiai prižiūrės didžiausios rizikos finansų įstaigas.", faktas: true,
    paaiskinimas: "AMLA įsikūrusi Frankfurte ir prižiūrės iki 40 didžiausios rizikos įstaigų." },
  { tekstas: "Grynieji pinigai pinigų plovimui jau visai nebenaudojami.", faktas: false,
    paaiskinimas: "Grynieji vis dar labai svarbūs, ypač įvedimo etape. Todėl ES nuo 2027 m. riboja didelius grynųjų mokėjimus." },
  { tekstas: "Lietuvoje už pinigų plovimą atsakomybė numatyta Baudžiamajame kodekse.", faktas: true,
    paaiskinimas: "Tai BK 216 straipsnis „Nusikalstamu būdu įgyto turto legalizavimas“." },
];

const vieta = document.getElementById("mf-game");
let tvarka = [];   // sumaišyti teiginiai
let nr = 0;
let taskai = 0;
let atsakyta = false;

// Fisher–Yates maišymas
function sumaisyti(masyvas) {
  const a = [...masyvas];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pradeti() {
  tvarka = sumaisyti(TEIGINIAI);
  nr = 0;
  taskai = 0;
  rodytiKortele();
}

function rodytiKortele() {
  atsakyta = false;
  const t = tvarka[nr];

  vieta.innerHTML = `
    <div class="game-bar" style="max-width:640px;margin:0 auto 18px">
      <strong>${nr + 1} / ${tvarka.length}</strong>
      <div class="progress"><div style="width:${(nr / tvarka.length) * 100}%"></div></div>
      <span class="score-pill">✔ ${taskai}</span>
    </div>

    <div class="flip-wrap">
      <div class="flip-card" id="card">
        <div class="flip-face flip-front">
          <div style="font-size:2.5rem;margin-bottom:12px"><i class='ti ti-help' aria-hidden='true'></i></div>
          <div class="statement">${t.tekstas}</div>
        </div>
        <div class="flip-face flip-back ${t.faktas ? "is-fact" : "is-myth"}">
          <div class="answer">${t.faktas ? "<i class='ti ti-circle-check' aria-hidden='true'></i> FAKTAS" : "<i class='ti ti-circle-x' aria-hidden='true'></i> MITAS"}</div>
          <div class="you" id="you"></div>
          <p style="margin:0">${t.paaiskinimas}</p>
        </div>
      </div>
    </div>

    <div class="mf-buttons" id="answer-btns">
      <button class="btn btn-dirty" data-ans="false"><i class='ti ti-circle-x' aria-hidden='true'></i> Mitas</button>
      <button class="btn btn-clean" data-ans="true"><i class='ti ti-circle-check' aria-hidden='true'></i> Faktas</button>
    </div>`;

  vieta.querySelectorAll("[data-ans]").forEach((btn) =>
    btn.addEventListener("click", () => atsakyti(btn.dataset.ans === "true"))
  );
}

function atsakyti(spejimas) {
  if (atsakyta) return;
  atsakyta = true;
  const t = tvarka[nr];
  const teisingai = spejimas === t.faktas;
  if (teisingai) taskai++;

  document.getElementById("you").textContent = teisingai ? "Tu atsakei teisingai!" : "Deja, neteisingai.";
  document.getElementById("card").classList.add("flipped");
  vieta.querySelector(".score-pill").textContent = "✔ " + taskai;

  const paskutinis = nr === tvarka.length - 1;
  document.getElementById("answer-btns").innerHTML =
    `<button class="btn btn-dark" id="next">${paskutinis ? "<i class='ti ti-trophy' aria-hidden='true'></i> Rezultatas" : "Kitas teiginys →"}</button>`;
  document.getElementById("next").addEventListener("click", () => {
    if (paskutinis) rodytiRezultata();
    else { nr++; rodytiKortele(); }
  });
}

function rodytiRezultata() {
  const proc = Math.round((taskai / tvarka.length) * 100);
  let zinute;
  if (proc >= 90) zinute = "Puikiai! Tavęs neapgausi <i class='ti ti-trophy' aria-hidden='true'></i>";
  else if (proc >= 70) zinute = "Labai gerai! <i class='ti ti-thumb-up' aria-hidden='true'></i>";
  else if (proc >= 50) zinute = "Neblogai, bet dar yra ką pasimokyti <i class='ti ti-books' aria-hidden='true'></i>";
  else zinute = "Verta dar kartą perskaityti mokomąją dalį <i class='ti ti-mood-smile' aria-hidden='true'></i>";

  vieta.innerHTML = `
    <div class="card result-box" style="max-width:640px;margin:0 auto">
      <div class="big">${taskai} / ${tvarka.length}</div>
      <h2 style="margin-top:10px">${zinute}</h2>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px">
        <button class="btn btn-dark" id="again"><i class='ti ti-refresh' aria-hidden='true'></i> Žaisti dar kartą</button>
        <a class="btn btn-outline" href="kryziazodis.html"><i class='ti ti-pencil' aria-hidden='true'></i> Į kryžiažodį</a>
      </div>
    </div>`;
  document.getElementById("again").addEventListener("click", pradeti);
}

pradeti();
