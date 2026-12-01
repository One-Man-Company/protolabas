# Piktograma: kiek ko turime?

**Dalykas / klasė / kodas:** Matematika / 1 klasė / `Matematika 24.4.1` (turinys: duomenų sąvoka, klausimo apie kasdienį įvykį formulavimas, statistinis tyrimas iki 20 vienetų, požymis ir jo reikšmės, duomenų registravimas, **piktograma ar stulpelinė diagrama**, kur simbolis = vienas stebinys, diagramos interpretavimas atsakant į tyrimo klausimą) · pasiekimas `Matematika B1.3` (atpasakoja paprastą pranešimą, terminus vartoja konsultuodamasis). Kodai iš `research/curriculum-grade1.md` §2.1 ir §2.2, patikrinti pagal V-1269 20 priedą. Matematikos pasiekimų kode yra **du skaitmenys** (sritis · pasiekimas · lygis) – žr. §0.3 ir 2026-11-30 ciklą.

*Pastaba dėl eilės:* tai 3-a tema `curriculum-researcher` 2026-11-30 ciklo eilėje (§20), nes 24.4.1 buvo vienintelė 1 klasės matematikos sritis be jokio modulio. Ciklo failas `research/curriculum-2026-11.md` dar neregistruotas repozitorijoje – ši specifikacija remiasi tik `research/curriculum-grade1.md`, kuris yra `main`.

**Branduolinė idėja (1 sakinys):** Piktogramoje viena figūrėlė žymi vieną daiktą, todėl aukščiausias stulpelis rodo daugiausiai.

**Išmatuojamas rezultatas (S1-02):** Per 6 piktogramos raundus vaikas bent 5 kartus teisingai parodo stulpelį, kuriame daugiausia figūrėlių, iš jų bent 3 kartus – kai dviejų stulpelių skaičiai skiriasi tik vienetu.

**Prielaida (ką vaikas jau moka):** Skaičiuoja iki 20 (`skaiciai-iki-20`), lygina du kiekius (`palygink-skaicius`), grupuoja pagal vieną požymį (`teisingas-dalijimas`, `gyva-ir-negyva`). Nereikalaujama mokėti skaityti – klausimas įgarsintas, atsakoma liečiant stulpelį.

**Simuliavimo tipas (iš schemos):** `manipulate` – vaikas liečia figūrėles, jos po vieną keliasi į savo stulpelį (1 lietimas = 1 figūrėlė), ir taip pats pastato piktogramą; po to ta pati schema skaitoma atvirkščiai: stulpelis jau pilnas, reikia rasti aukščiausią.

**Kognityvinė apkrova (P10):** Ekrane – trys stulpeliai (trys požymio reikšmės) ir figūrėlių krūvelė arba trys jau užpildyti stulpeliai. NĖRA: ketvirtos kategorijos, dviejų klausimų viename ekrane, „kiek iš viso“, lentelių su dviem požymiais, skaičių iki 100, laikmačio, balų. Viename raunde – vienas sprendimas. Skaičiai po stulpeliais parodomi **tik po atsakymo** – kitaip vaikas skaitytų skaičių, o ne aukštį (P03: ženklas rodo, kur žiūrėti, o ne atsako už vaiką).

**UX (P45–P48):** Figūrėlės – neutralūs geometriniai ženklai (`●`, `▲`, `■`), ne obuoliai su lapeliais, ir kiekviena turi savo formą, ne vien spalvą (P15, P47: spalva – ne vienintelis informacijos nešėjas). Lietimui skirti taikiniai ≥48 × 48 px, tarpai ≥8 px; stulpelio plotis ≥44 px. Klausimas – vienas sakinys, įgarsintas (`lt-LT`); ekrane – tik trumpa etiketė. Klaida rodo pasekmę: „Šis stulpelis žemesnis – jame mažiau figūrėlių. Palygink aukštį.“ Po pirmos klaidos – užuomina apie aukštį, po antros – paryškinamas aukščiausias stulpelis, po trečios – atsakymas parodomas ir einama toliau (S1-07, S1-08: pagalba keičia tipą, o ne kartojasi). Jokio laikmačio, jokio pralaimėjimo ekrano.

**Įrodymai:** P13 (daiktas → paveikslėlis → simbolis: figūrėlė → skaičius po stulpeliu), P15 (neutralūs geometriniai ženklai vietoj realistinių paveikslėlių), P10 (trys stulpeliai, vienas klausimas), P45 (dideli taikiniai, jokio tempimo), P43 (klaida – informacija apie pasekmę, ne nuosprendis), P12 (perkėlimas: ta pati schema statoma ir skaitoma), P03 (paryškinamas vienas stulpelis, kai reikia pagalbos).

**5 veiklos:** `talk` (viena figūrėlė – vienas daiktas; trys pavyzdžiai su tuo pačiu klausimu) → `sim` (režimas „dėlioti“: 3 raundai, vaikas liečia figūrėles, jos kyla į savo stulpelį) → `quiz` (trys stulpeliai su skaičiais 6, 3, 4 – kuris aukščiausias) → `sim` (režimas „skaityti“: 3 raundai, du iš jų – skirtumas vienu) → `reflect` (ką galima sužinoti iš piktogramos?).

**Mokytojo medžiaga:**
- *Tikslas:* piktogramos sudarymas ir skaitymas, kai viena figūrėlė = vienas daiktas, ir aukščiausio stulpelio radimas.
- *Priemonės:* popieriaus juostelė su trimis stulpeliais, lipdukai arba sąvaržėlės, 3 rūšių daiktai (spalvoti kubeliai, sagos, lapai).
- *Eiga:* (1) suberkite daiktus į krūvelę ir paklauskite „ko daugiausia?“ – palaukite, kol vaikas spės spėlioti; (2) po vieną klijuokite lipduką į savo stulpelį, garsiai sakydami „vienas, du“; (3) atsistokite prie lentos ir palyginkite – kuris stulpelis aukščiausias; (4) leiskite vaikui atlikti modulį ir tada su lipdukais pakartokite su naujais daiktais.
- *Diferencijavimas:* `pagalba` – dvi kategorijos ir ne daugiau kaip 6 figūrėlės, klausiama tik „kur daugiausia“; `iššūkis` – trys kategorijos, kurių du skaičiai skiriasi vienu, ir papildomas klausimas „kiek iš viso“.
- *Refleksija:* „Kaip iš piktogramos sužinai, ko daugiausia, neskaičiuodamas visko?“ / „Kur suaugusieji naudoja tokius paveikslėlius?“

**Rizikos / ko nedaryti:**
1. **Nedėti ketvirtos kategorijos.** Trys stulpeliai jau yra standarto §7 riba (P10); ketvirta kategorija verčia lyginti tris poras vienu metu.
2. **Nedėti kelių klausimų viename etape** („kiek iš viso“, „kiek mažiau“, „kur mažiausia“). Tai antra branduolinė idėja – atskiras modulis, ne ilgesnis šis (S1-01).
3. **Nerodyti skaičių po stulpeliais prieš atsakymą.** Su skaičiais užduotis virsta skaičių palyginimu ir piktogramos skaitymo nebelieka (P03).
4. **Nenaudoti spalvos kaip vienintelio skirtumo.** Jei visos figūrėlės vienodos formos ir skiriasi tik spalva, daltonizmo atveju užduotis tampa neišsprendžiama (P47).
5. **Neperkelti į skaičius iki 100 ir į dviejų požymių lentelę.** 24.4.1 1 klasei – vienas požymis ir iki 20 vienetų.
6. **Nedaryti „lenktynių su laikrodžiu“.** Statistinio tyrimo idėja neturi būti susieta su greičiu (S1-13).
