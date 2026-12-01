# Peržiūra: piktograma

**Sprendimas:** APPROVE (techninė savikontrolė; S1-14 trečioji patikra – dalyko mokytojo peržiūra – neatlikta, žr. „Ką keisti“)

**S1:** ☑ S1-01 ☑ S1-02 ☑ S1-07 ☑ S1-08 ☑ S1-09 ☑ S1-12 ☑ S1-13 ☑ S1-14 (su išlyga) ☑ S1-16 ☑ S1-17 ☑ S1-18

**Programa:** kodas patvirtintas — `Matematika 24.4.1` (duomenų sąvoka, statistinis tyrimas iki 20 vienetų, požymis ir jo reikšmės, piktograma ar stulpelinė diagrama, diagramos interpretavimas) ir `Matematika B1.3` iš `research/curriculum-grade1.md` §2.1 ir §2.2, patikrinti pagal V-1269 20 priedą (24 punktas). Poskyris „Patikros, kuriomis remtasi“ galioja.

## Ką tikrinau ir ką radau

1. **S1-01 (viena idėja).** `designNotes.branduolineIdeja` — „Piktogramoje viena figūrėlė žymi vieną daiktą, todėl aukščiausias stulpelis rodo daugiausiai.“ Modulis turi vieną veiksmą (rasti aukščiausią stulpelį) ir vieną taisyklę. „Kiek iš viso“ ir „kiek mažiau“ sąmoningai neišėjo į ekraną – lieka mokytojo iššūkyje. ☑
2. **S1-02 (išmatuojamas rezultatas).** `outcome`: 6 raundai, ≥5 teisingi, ≥3 iš jų su vieneto skirtumu. Skaičiuojama realiai: 2 „build“ raundai (4:2:3 ir 2:5:3) + 4 „read“ raundai (5:4:2, 3:6:5, 7:3:4, 2:5:4). Trys read raundai skiriasi vienu (5/4, 3/6 atžvilgiu 6/5, 5/4), taigi „≥3 su vieneto skirtumu“ pasiekiama. ☑
3. **S1-07 / S1-08 (pagalba keičia tipą).** Trys skirtingos pagalbos rūšys, patikrintos naršyklėje iš eilės: (1) „Šis stulpelis žemesnis – jame mažiau figūrėlių. Palygink aukštį.“ (2) tas pats, bet aukščiausias stulpelis apvedamas oranžiniu kontūru ir pasakoma, kas jame; (3) atsakymas parodomas, stulpelis pažymimas žaliai, po juo atsiranda skaičiai ir raundas užsidaro pats. ☑
4. **S1-09 (gilinimas).** `teacher.diferencijavimas.issukis` keičia kontekstą („kiek iš viso“), o ne didina skaičių. ☑
5. **S1-12 (grįžtamasis ryšys).** Nėra „blogai“, „neteisingai“, „nesugebėjai“. Kiekviena klaida sako, ką daryti toliau („Palygink aukštį“, „Skaičiuok figūrėles“). ☑
6. **S1-13 (saugi aplinka).** Nėra laikmačio, gyvybių, minusinių taškų; `success()` pasiekiamas be laiko spaudimo – patikrinta, kad 6 teisingi atsakymai iš eilės atrakina „Toliau“. ☑
7. **S1-14 (terminija, su išlyga).** Vartojami programos žodžiai: „duomenys“, „požymis“, „piktograma“, „stulpelis“, „daugiausia“, „mažiausia“. Dalykas, klasė ir sritis nurodyti. Trečioji šios taisyklės patikra (dalyko mokytojo peržiūra) neatlikta – to agentas padaryti negali. ☑ (su išlyga)
8. **S1-16 (kelias be mokytojo).** Modulis atsidaro iš hub kortelės vienu paspaudimu. ☑
9. **S1-17 (mokytojo medžiaga).** `teacher` turi tikslą, priemones, 4 žingsnius, diferencijavimą ir refleksiją; telpa į vieną A4. ☑
10. **S1-18 (jokio sekimo).** `js/sims/pictogram.js` nenaudoja `fetch`, `localStorage`, jokių išorinių išteklių. ☑
11. **Amžius ir UX (P45, P46, P10, P47).** Figūrėlių taikiniai 52 × 52 px, stulpelio plotis 320 px ekrane ≥ 72 px; trys stulpeliai, vienas klausimas. Figūrėlės skiriasi **forma** (● ▲ ■), ne vien spalva. Patikrinta 320, 375, 414 px: `documentElement.scrollWidth == innerWidth`, `#stage` be horizontalaus slinkimo, nė vieno taikinio < 44 px. ☑
12. **Pedagogika.** `evidence` — P13, P15, P10, P45, P43, P12, P03; visi įrašai yra `wiki/00-bendra/mokymosi-mokslas.md` ir egzistuoja `main`. ☑

## Klaidų, rastų ir ištaisytų statant, sąrašas

Visi trys rasti realiai veikiančiame puslapyje, ne skaitant kodą:

1. **Stulpelių aukštis buvo suplokštintas.** `minHeight` ant stulpelio rėmo vertė visas tris kolonas į 150 px, todėl 2 figūrėlės atrodė taip pat aukštai kaip 5 – tai sugriauna visą branduolinę idėją. Ištaisyta: fiksuotas rėmas (`track`), auga tik vidinis užpildas; išmatuota 130 / 104 / 52 px = 5 / 4 / 2 figūrėlės.
2. **Skaičiai likdavo kitame raunde.** `numbers` eilutė nebuvo valoma pereinant į naują raundą, todėl antras raundas prasidėdavo su praėjusio skaičiais – o tai prieštarauja P03 (skaičius neturi atsakyti už vaiką). Ištaisyta `prepare()`.
3. **Pagyrimas likdavo kitame raunde.** „Taip!“ kabėjo po dar neišspręsta piktograma. Ištaisyta `api.feedback('')` naujo raundo pradžioje.
4. **Raundas su lygiosiomis.** 4-as read raundas buvo `{2, 5, 5}` – dvi kolonos vienodo aukščio, o klausimas „kurio daugiausia“ neturi vieno teisingo atsakymo. Pakeista į `{2, 5, 4}`.
5. **Skaičius po paskutinės klaidos dingdavo po 1 s.** Balsas dar nebaigdavo sakinio, o atsakymas jau būdavo nuimtas. Po trečios klaidos pauzė pailginta iki 2,4 s (`finishReveal()`).
6. **Lietuviška daugiskaita.** „Liko 10 figūrėlės“ → `glyphWord()` duoda tris formas (1 figūrėlė / 2–9 figūrėlės / 10–20 figūrėlių).

## Ką keisti (nepatvirtinta, kitam ciklui)

1. **Garso patikra su vaiku.** Piktogramos klausimas ekrane yra ir tekstu, ir balsu. Prieš skelbiant verta pasiklausyti, ar `lt-LT` balsas žodį „piktograma“ taria natūraliai; jei ne – keisti į „paveikslėlis su stulpeliais“ ir talk dalyje, ir sim kalboje.
2. **S1-14 trečia patikra ir S1-19 pilotas** – mokytojo peržiūra ir pilotas neatlikti; PR laukia žmogaus.
3. **`reports/health.json` / `health.md`** į šakos commit'ą neįtraukti – generuojami failai, CI juos perskaičiuoja.

## Patikros, kuriomis remtasi

- `python3 tools/validate.py` — 23 moduliai, 23 simuliacijos, `OK — content valid.`, EXIT 0.
- `python3 tools/health.py --strict` — 0 klaidų, 0 įspėjimų; `s1_nepanaudotos: []`, `truksta_dalyku: []`.
- `node tools/audit.mjs --base http://127.0.0.1:8093 --port 9452` — 23 moduliai, 0 blokuojančių, 0 įspėjimų; `piktograma` praeina iki pabaigos ekrano. Du `info` įrašai (`sim-unsolved-by-bot`) – tikėtina: simuliacija reikalauja palyginti aukštį, o ne spausti viską iš eilės.
- Rankinis pasivaikščiojimas naršykle (visos 5 veiklos vienu prisėdimu): `talk` → 2 build raundai su dėliojimu → quiz → 4 read raundai → `reflect` → „Baigei modulį!“. Klaidų kelias (3 klaidos iš eilės) atskirai. `window.__errs` tuščias visuose bandymuose.
- 320 / 375 / 414 px matavimai: jokio horizontalaus slinkimo, jokio taikinio < 44 px.
