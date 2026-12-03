# 💶 Pinigų plovimas: schemos ir pasekmės šalies bei pasauliniam ūkiui

Interaktyvi mokomoji svetainė (ekonomikos projektas). Parašyta vien su **HTML, CSS ir JavaScript**, be jokių papildomų įrankių.

## Kaip paskelbti per GitHub Pages (adresas `vardas.github.io/...`)

1. Prisijunkite prie [github.com](https://github.com) ir spauskite **New repository**.
   - Pavadinimas, pvz., `pinigu-plovimas`
   - Pasirinkite **Public**
2. Atidarytoje repozitorijoje spauskite **Add file → Upload files** ir įtempkite **visą šio aplanko turinį**
   (`index.html`, aplankus `css/` ir `js/` ir kitus failus). Spauskite **Commit changes**.
3. Eikite į **Settings → Pages**.
   - *Source*: **Deploy from a branch**
   - *Branch*: **main**, aplankas **/ (root)** → **Save**
4. Po 1–2 minučių svetainė veiks adresu:
   `https://JŪSŲ-VARTOTOJO-VARDAS.github.io/pinigu-plovimas/`

> Svarbu: `index.html` turi būti pagrindiniame repozitorijos aplanke, ne viename iš poaplankių.

### Kaip dirbti trise
- Savininkas: **Settings → Collaborators → Add people** ir pakviečia kitus du narius.
- Patogiausia redaguoti per **VS Code** su **GitHub Desktop** arba tiesiai GitHub svetainėje (paspaudus failą → ✏️).
- Kiekvienas pakeitimas (*commit*) po minutės atsiranda svetainėje.

## Failų struktūra

```
index.html          Pradžia
kas-tai.html        Kas yra pinigų plovimas + 3 etapai („Sek eurą“)
schemos.html        8 schemos su požymiais
pasekmes.html       Pasekmės šaliai, pasauliui, tau (skirtukai)
atvejai.html        Garsiausių atvejų laiko juosta
kova.html           FATF, AMLA, FNTT, bankai
zodynas.html        Žodynėlis su paieška
saltiniai.html      Šaltiniai

tyrejas.html        🔍 Žaidimas „Banko tyrėjas“
kryziazodis.html    ✏️ Kryžiažodis
mitas-faktas.html   🃏 Mitas ar faktas?
zemelapis.html      🌍 Pasaulio žemėlapis

css/style.css       Visas dizainas (spalvos – failo viršuje, :root)
js/main.js          Navigacija, apačia, skirtukai, žodyno paieška
js/tyrejas.js       Bylos ir operacijos – masyvas BYLOS
js/kryziazodis.js   Žodžiai ir užuominos – masyvas ZODZIAI (išdėstymas generuojamas automatiškai)
js/mitas-faktas.js  Teiginiai – masyvas TEIGINIAI
js/zemelapis.js     Šalys ir taškai – masyvas TASKAI (naudojama Leaflet biblioteka)
```

## Ką dažniausiai reikės keisti

| Ką | Kur |
|---|---|
| Autorių vardus | `js/main.js`, funkcija `sukurtiFooter()` |
| Meniu punktus | `js/main.js`, masyvai `MOKYMASIS` ir `ZAIDIMAI` |
| Naują bylą „Banko tyrėjui“ | `js/tyrejas.js`, nukopijuokite vieną objektą masyve `BYLOS` |
| Kryžiažodžio žodžius | `js/kryziazodis.js`, masyvas `ZODZIAI` |
| Naujus teiginius | `js/mitas-faktas.js`, masyvas `TEIGINIAI` |
| FATF sąrašus | `js/zemelapis.js` – sąrašai atnaujinami vasarį, birželį ir spalį |
| Spalvas | `css/style.css`, `:root` blokas |

## Kaip peržiūrėti savo kompiuteryje
Tiesiog atidarykite `index.html` naršyklėje (dukart spustelėkite). Žemėlapiui reikia interneto ryšio.

Duomenys patikrinti 2026 m. gruodžio mėn.
