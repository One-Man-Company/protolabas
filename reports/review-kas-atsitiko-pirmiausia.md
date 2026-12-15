# Peržiūra: kas-atsitiko-pirmiausia

**Sprendimas:** APPROVE

**S1:** ☑ S1-01 ☑ S1-02 ☑ S1-07 ☑ S1-08 ☑ S1-09 ☑ S1-12 ☑ S1-13 ☑ S1-14 ☑ S1-16 ☑ S1-17 ☑ S1-18

- **S1-01** – viena branduolinė idėja: istorijos įvykių tvarka (pirma – paskui – galiausia). Antra simuliacija nėra antra tema: tas pats įgūdis, tik be eigos žodžių.
- **S1-02** – `outcome` išmatuojamas: 6 raundai, bent 4 teisingos sekos, bent 2 iš jų be žodžių „pirma“ ir „paskui“. Sim 1 turi 3 raundus (breakfast, flower, plane), sim 2 – 3 (rain, drawing, mushroom) = 6; kiekviename raunde vaikas turi vieną galutinį bandymą, o klaidos rodomos kaip informacija.
- **S1-07** – po dviejų nepavykusių bandymų rodomas lengvesnis žingsnis: įvardijamas pirmas įvykis („Pirma buvo …“) ir prašoma jį padėti į 1 vietą. Po trečios klaidos seka parodoma ir einama toliau – turinys netampa neprieinamas.
- **S1-08** – trys skirtingos pagalbos: (1) žodinis pakvietimas klausyti dar kartą, (2) įvardytas pirmas įvykis, (3) visa seka ekrane 3,6 s. Jos keičiamos viena po kitos, o ne kartojama ta pati.
- **S1-09** – aukštesnių pasiekimų vaikui antra simuliacija duoda kokybiškai kitą užduotį: istoriją be eigos žodžių, kur seką reikia nustatyti iš pačių įvykių. Tai ne „daugiau to paties“ ir ne sunkesni skaičiai.
- **S1-12 / S1-13** – klaida – informacija: „Seka dar ne ta. Paklausyk dar kartą ir pradėk nuo to, kas istorijoje buvo pirma.“ Nėra „blogai“, nėra laikmačio, gyvybių ar pralaimėjimo ekrano.
- **S1-14** – kodai su dalyko priešdėliu: `Lietuvių kalba 25.1.2`, `Lietuvių kalba 25.1.3`; `curriculum.area` – „Kalbėjimas, klausymas ir sąveika“. Pasiekimo kodas neįrašytas, nes 1–2 kl. lygmenyje šiai temai jis dar nepatvirtintas (`research/curriculum-2026-12.md` §6) – tai sąžininga, o ne spraga.
- **S1-16** – vaikas pradeda be mokytojo: modulis pasiekiamas iš hub sąrašo, pirmas ekranas paaiškina idėją balse, pradžiai nereikia kodo.
- **S1-17** – `teacher` turi tikslą, priemones, 4 žingsnių eigą, diferencijavimą (pagalba / iššūkis) ir refleksiją. Pastaba: atskiro `mokytojui.md` per modulį platformoje dar nėra nė vienam moduliui – tai bendras platformos klausimas, ne šio modulio trūkumas.
- **S1-18** – jokių tinklo užklausų, jokio sekimo, jokių naujų priklausomybių; sim naudoja tik `js/core` modulius.

**Programa:** turinio kodai patvirtinti (V-1269 13 priedas, 25.1.2 ir 25.1.3, `research/curriculum-grade1.md` §1.1). Pasiekimo kodas 13 priede yra trijų skaičių, bet 1–2 kl. atitikmuo šiai temai nepatvirtintas – modulyje jis nepaminėtas kaip kodas. Tema atitinka 25.1.2 (pasakojimas pagal paveikslėlius) ir 25.1.3 (pasakojimas chronologine seka).

**Rastos problemos:** blokuojančių nėra.
1. *(informacija, ne blokuoja)* `tools/audit.mjs` su aklu paspausdinėjimu neįveikia nė vieno iš dviejų `storyorder` sim paketų – tai tikėtina, nes sprendimas priklauso nuo eilės; abi simuliacijos rankiniu būdu pereitos naršyklėje (CDP) nuo pradžios iki pabaigos.
2. *(informacija)* 320 px ekrane „🔊 Klausyk istorijos“ mygtukas iš pradžių buvo 30 px aukščio; pataisyta į 44 px (šiame komite pataisa jau yra).
3. *(informacija)* `curriculum.codes` neturi pasiekimo kodo, nes šiam 1–2 kl. įgyvendinimui jis nepatvirtintas. Jei curriculum-researcher vėliau patvirtins konkretų kodą, jį reikės pridėti atskiru PR.

**Ką keisti (konkrečiai):** nieko, kas blokuotų šį PR. Ateityje: (a) patvirtinus lietuvių kalbos 25.1.2–25.1.3 pasiekimo kodą, įrašyti jį į `curriculum.codes`; (b) kai atsiras mokytojo medžiagos failų mechanizmas, pridėti `mokytojui.md` visiems moduliams vienu PR.
