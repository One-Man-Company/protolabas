# Kas atsitiko pirmiausia?

**Dalykas / klasė / kodas (-ai, su dalyko priešdėliu):** Lietuvių kalba / 1 klasė / `Lietuvių kalba 25.1.2` (kalbėjimo ir klausymosi veiklos pobūdis: išklausyti ir suprasti kalbantįjį, pasakojimas pagal paveikslėlius) ir `Lietuvių kalba 25.1.3` (teksto struktūra: pasakojimas chronologine seka). Tai 13 priedo 25.1.2–25.1.3 turinio numeriai, perskaityti iš V-1269 13 priedo (žr. `research/curriculum-grade1.md` §1.1); tema yra 1-a 2026 m. gruodžio ciklo eilėje (`research/curriculum-2026-12.md` §3). **Pasiekimo kodas:** 13 priede jis trijų skaičių (sritis · grupė · pasiekimas · lygis); 1–2 kl. atitikmuo šiai temai dar nepatvirtintas (`research/curriculum-2026-12.md` §6, 2 punktas), todėl modulyje jis neįrašytas kaip atskiras kodas – `curriculum.note` tiesiog pasako, kad pasiekimo kodas 13 priede yra trijų skaičių.

**Branduolinė idėja (1 sakinys):** Istorijos įvykiai turi tvarką – vienas eina po kito: pirma, paskui, galiausia.

**Išmatuojamas rezultatas (S1-02):** Per 6 simuliacijos raundus vaikas bent 4 kartus teisingai sudėlioja tris paveikslėlius į įvykių seką (pirma – paskui – galiausia), iš jų bent 2 kartus – istorijoje, kurioje nėra žodžių „pirma“ ir „paskui“.

**Prielaida (ką vaikas jau moka):** Supranta 3–4 sakinių pasakojimą iš klausos; iš kasdienės kalbos skiria „pirma“, „paskui“, „galiausia“; atpažįsta kasdienius daiktus ir veiksmus (paveikslėliai iš `raides-ir-garsai`, `skaitau-zodzius`). Nereikalaujama mokėti skaityti – nei vienas žodis ekrane nėra būtinas užduočiai atlikti.

**Simuliavimo tipas (iš schemos):** `build` – vaikas išklauso istoriją, tada pats stato trijų paveikslėlio kortelių seką į langelius „1 – pirma“, „2 – paskui“, „3 – galiausia“; neteisinga seka grąžinama į kortelių juostą ir vaikas bando iš naujo.

**Kognityvinė apkrova (P10):** Ekrane – trys paveikslėlių kortelės, trys langeliai su skaičiais 1–3 ir vienas garsinis mygtukas „Klausyk“. Istorijos tekstas lieka tik garse – ekrane jo nėra. NĖRA: daugiau nei trijų kortelių, kelių istorijų vienu metu, rašytinių sakinių, datų ar laiko juostos, laikmačio, taškų. Viename raunde – viena istorija ir vienas sprendimas.

**UX (P45–P48):** Kortelės ir langeliai ≥64 × 64 px (320 px ekrane), įprastame – iki 96 px; tarpai ≥10 px; emoji paveikslėliai be smulkių detalių (P15). Kiekviena kortelė turi `aria-label` ir paliesta pasako savo įvykį balsu (`lt-LT`). Viršuje – „🔊 Klausyk“ mygtukas (≥44 px) istorijai pakartoti; pirmą kartą istorija įskambinama pati, kai tik pasibaigia instrukcija. Klaida rodo pasekmę, o ne nuosprendį: pirma – „Seka dar ne ta. Paklausyk ir pradėk nuo to, kas buvo pirma“, antra – įvardijamas pirmas įvykis ir kortelė paryškinama, trečia – seka parodoma 2,4 s ir einama toliau. Jokio laikmačio, jokio pralaimėjimo ekrano.

**Įrodymai:** P01 (vaizdas + garsas vienu metu moko geriau nei vien tekstas), P06 (garsas ir vaizdas kartu), P09 (instrukcija – balse, ne raštu), P10 (ne daugiau kaip trys elementai vienu metu), P18 (simuliacija su parama paveikesnė už vieną), P39 (pavyzdys prieš savarankišką sprendimą – talk dalyje parodoma seka), P43 (klaida – informacija, ne bausmė), P45 (dideli taikiniai, jokio tempimo), P46 (skaitymo krūvis 1 klasėje minimalus).

**5 veiklos:** `talk` (pirma → paskui → galiausia, pavyzdys iš ryto) → `sim` (3 istorijos su eigos žodžiais „pirma / paskui / galiausia“) → `quiz` (vienas klausimas: kas buvo pirma?) → `sim` (3 kitos istorijos be eigos žodžių – perkėlimas) → `reflect` (kas padėjo suprasti eigą?).

**Mokytojo medžiaga:**
- *Tikslas:* klausymo supratimas – vaikas išklauso 3–4 sakinių istoriją ir sudėlioja tris įvykius chronologine tvarka.
- *Priemonės:* 3 paveikslėlių kortelės vienai istorijai (arba popieriaus lapas ir pieštukas joms nupiešti), rami vieta klausymuisi.
- *Eiga:* (1) perskaitykite trumpą istoriją ir paklauskite, kas atsitiko pirma; (2) duokite tris korteles ir paprašykite sudėti iš kairės į dešinę; (3) leiskite vaikui atlikti modulį ir klausykite, kaip jis aiškina savo seką; (4) sugalvokite kartu savo trijų žingsnių istoriją apie rytą.
- *Diferencijavimas:* `pagalba` – du įvykiai vietoj trijų, naudokite žodžius „pirma“ ir „paskui“, perskaitykite istoriją du kartus; `iššūkis` – paprašykite papasakoti tą pačią istoriją nuo pabaigos iki pradžios.
- *Refleksija:* „Kaip supratai, kuris įvykis buvo pirmas?“ / „Kuris žodis istorijoje tau padėjo?“

**Rizikos / ko nedaryti:**
1. **Nerodyti istorijos teksto ekrane.** Tai klausymo užduotis, o ne skaitymo; tekstas ekrane pavirstų skaitymu 1 klasėje (P04, P46). Vaikui užtenka balso ir paveikslėlių.
2. **Nedėti daugiau nei 3 kortelių ir 3 langelių.** Trys įvykiai jau yra darbinės atminties riba (P10); ketvirtas įvykis – jau kitas įgūdis (S1-01).
3. **Nedėti paveikslėlių, kurie pasako daugiau nei istorijos žodžiai.** Emoji turi atitikti būtent tą įvykį, apie kurį sakoma; papildomos detalės atitraukia (P02, P15).
4. **Neleisti seka spėti pagal kortelių eilę.** Kortelės kiekvieną raundą išmaišomos taip, kad jų tvarka nebūtų teisinga; klaidos atveju grąžinamos ta pačia tvarka, kad vaikas nepasimestų.
5. **Neduoti laikmačio ar „gyvybių“.** Klaida kartojama tiek, kiek reikia, be bausmės (S1-13); po trečios klaidos seka parodoma ir einama toliau.
6. **Antra simuliacija neturi tapti skaitymu ar rašymu.** Ji skiriasi tik tuo, kad istorijoje nėra žodžių „pirma“ ir „paskui“ – seką vaikas supranta iš pačių įvykių.
7. **Naudoti tik oficialų turinio numerį.** Pasiekimo kodo šiai temai 1–2 kl. lygmenyje neturime patvirtinto; nerašyti išgalvoto `A…` kodo nei modulyje, nei specifikacijoje.
