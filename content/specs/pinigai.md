# Pinigai: 1 € ir 2 € monetos

**Dalykas / klasė / kodas:** Matematika / 1 klasė / `Matematika 24.1.2` (turinys: finansiniai skaičiavimai – euro monetų atpažinimas pagal vertę, sumos sudėliojimas keliais deriniais, ką galima nusipirkti) · pasiekimas `Matematika A1.3` (atlieka paprastas procedūras, konsultuodamasis paaiškina; **siūlymas** – `research/curriculum-grade1.md` §2.2 A srities žymuo, patvirtinto 1 kl. pasiekimų kodo šiam punktui nėra). Kodai iš `research/curriculum-grade1.md` §2.1 (24 punktas, 24.1.2 eilutė); eilė – `research/curriculum-2026-12.md` 2026-12-28 ciklas, §3, Nr. 5.

**Branduolinė idėja (1 sakinys):** 2 € moneta verta tiek pat, kiek dvi monetos po 1 €, todėl tą pačią sumą galima sudaryti įvairiai.

**Išmatuojamas rezultatas (S1-02):** Per 6 simuliacijos raundus vaikas bent 5 kartus surenka tikslią kainą (2–5 €) iš 1 € ir 2 € monetų, o po to per 3 piniginės raundus bent 2 kartus teisingai nurodo bendrą sumą.

**Prielaida (ką vaikas jau moka):** Skaičiuoja iki 10 ir sieja kiekį su skaičiumi (`skaiciai-iki-10`, `sudetis-iki-10`, `palygink-skaicius`); atpažįsta skaitmenis 1–10; supranta žodžius „moneta“ ir „kaina“ iš kasdienės kalbos. Nereikalaujama mokėti skaityti ar žinoti centų.

**Simuliavimo tipas (iš schemos):** `manipulate` – vaikas deda 1 € ir 2 € monetas ant prekystalio ir mato, ar suma jau lygi kainai; sumai viršijus kainą moneta grąžinama. Antroje simuliacijoje tas pats įgūdis perkeliamas atvirkščiai: iš duotos piniginės su keliomis monetomis nustatoma bendra suma.

**Kognityvinė apkrova (P10):** Ekrane – viena kaina (didelis skaičius su €), tuščias prekystalis ir du monetų mygtukai: 1 € ir 2 €. NĖRA: centų, banknotų, grąžos, dviejų prekių vienu metu, „kiek dar trūksta“, laikmačio, balų. Viename raunde – viena kaina ir vienas veiksmas: paliesk monetą. Pirmoji simuliacija leidžia bet kurį tikslų derinį – ir 2 € + 1 €, ir 1 € + 1 € + 1 € yra teisingi, todėl vaikas pats atranda lygiavertiškumą (P17, P20 – su iškart parodytu pavyzdžiu talk dalyje).

**UX (P45–P48):** Monetų mygtukai ≥80 × 80 px, tarpai ≥12 px; moneta – apskritimas su užrašu „1 €“ arba „2 €“, be paveikslėlių ir be šalies herbo detalių (P15). Ant prekystalio padėta moneta yra mygtukas: paliesk ją – ji dingsta („nuimti“). Kaina rodoma skaičiumi ir ištariama balse (`lt-LT`); visas raundo sakinys – balse (P09, P04). Suma viršijus kainą – pasekmė, ne nuosprendis: „4 € – tai daugiau už 3 €. Paliesk monetą, kad nuimtum.“ Po dviejų nepavykusių bandymų paryškinama 2 € moneta (kita pagalbos rūšis, S1-08), po trečio – parodomas tikslus derinys ir einama toliau. Piniginės raunde – trys skaičių mygtukai (ne daugiau kaip 3 pasirinkimai, P10). Jokio laikmačio, jokio pralaimėjimo ekrano.

**Įrodymai:** P13 (daiktas → paveikslėlis → skaičius: moneta → skaičius su €), P08 (pirma žodynas – „moneta“, „kaina“, „suma“ – prieš užduotį), P39 (pavyzdys talk dalyje prieš savarankišką rinkimą), P10 (du monetų mygtukai ir trys skaičiai), P45 (dideli taikiniai, jokio tempimo), P43 (klaida – informacija apie pasekmę), P14 (manipuliavimas + perkėlimo užduotis piniginėje), P16 (virtualios monetos ne prastesnės už fizines).

**5 veiklos:** `talk` (dvi monetos, 2 € = 1 € + 1 €, trys pavyzdžiai) → `sim` („Parduotuvė“: 4 raundai, kainos 2–4 €, bet kuris tikslus derinys) → `quiz` (kurios monetos sudaro 3 €?) → `sim` („Piniginė“: 3 raundai, bendros sumos nustatymas – perkėlimas) → `reflect` (kur gyvenime mokėjai monetomis?).

**Mokytojo medžiaga:**
- *Tikslas:* 1 € ir 2 € monetų atpažinimas pagal vertę ir sumos sudėjimas keliais deriniais iki 5 €.
- *Priemonės:* tikros 1 € ir 2 € monetos arba jų kortelės (po 5 kiekvienos), popierinės kainų kortelės (2 €, 3 €, 4 €, 5 €), taupyklė, sąsiuvinis.
- *Eiga:* (1) parodykite 2 € monetą ir paklauskite, kiek 1 € monetų reikia jai pakeisti, nieko nerašydami; (2) užrašykite `3 € = 2 € + 1 €` ir paprašykite vaiko surinkti tą patį derinį monetomis ant stalo; (3) leiskite vaikui atlikti modulį, tada surengkite popierinę parduotuvę su 3–4 kainų kortelėmis; (4) **po savaitės** grįžkite: vaikas su suaugusiuoju suskaičiuoja tikros piniginės monetas ir pasako sumą (P76, P69 – suaugusiojo veiksmas ir sugrįžimas).
- *Diferencijavimas:* `pagalba` – pradėkite nuo kainų, kurias sudaro vienos rūšies monetos (2 € = 2 €; 4 € = 2 € + 2 €), ir kiekvieną kartą garsiai skaičiuokite kartu; `iššūkis` – duokite kainą 5 € ir paprašykite rasti du skirtingus derinius (2 € + 2 € + 1 € ir 2 € + 1 € + 1 € + 1 €) bei paaiškinti, kuris patogesnis.
- *Refleksija:* „Kaip sumokėtum 4 €, jei neturi 2 € monetos?“ / „Kur dar matai 1 € ir 2 € monetas?“

**Rizikos / ko nedaryti:**
1. **Nedėti centų ir banknotų.** 24.1.2 apima ir juos, bet centai bei didesni skaičiai – kitas šio punkto žingsnis; 1 klasei riba – monetos iki 2 € ir sumos iki 5 € (S1-01).
2. **Nedaryti „grąžos“ ir „kiek trūksta“.** Tai atimtis, kurios modulyje nėra; vaikas tik renka sumą iki kainos (S1-01, P10).
3. **Nedaryti realistiškos monetos su herbu ir žemėlapiu.** Detalė atitraukia nuo vertės (P15); moneta – apskritimas su vertė ir spalva, kuri nieko nereiškia (P47 – kontrastas, ne reikšmė).
4. **Nebalsuoti už vieną teisingą derinį.** `2 € + 1 €` ir `1 € + 1 € + 1 €` abu teisingi; klaida yra tik netiksli suma, ir jos pasekmė parodoma skaičiumi, o ne žodžiu „blogai“ (P43, S1-13).
5. **Nerašyti ilgų sakinių ekrane** – kaina, monetos ir balsas (P04, P46).
6. **Nedėti „laikrodžio / taškų“ reitingo** ir nedėti kelių kainų vienu metu (P10, S1-13).
7. **Kodo pastaba:** pasiekimo kodas `A1.3` yra siūlymas (žr. `research/curriculum-2026-12.md` §3 kodų pastabą); jei 13 priedo lentelė bus perskaityta kitaip – keisti tik `curriculum.codes`, ne turinį.
