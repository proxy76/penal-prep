/* Subiecte oficiale de examen (IF, Drept penal partea generală I) și baremele oficiale.
   Grilele de examen sunt în fișierele q-*.js (id-uri „exAALL-n”). */

PP.addTheory([
  {
    id: 'T2409-1', exam: '2409', pts: 2,
    src: 'Examen sept. 2024 – Subiect teoretic 1',
    text: 'Indicați (fără motivare) care va fi pedeapsa pe care X va trebui să o execute conform regulilor din materia aplicării legii penale în timp în următoarele cazuri:\n\n'
      + 'a) X a fost condamnat la pedeapsa detențiunii pe viața pentru comiterea unei infracțiuni pentru care legea veche prevedea pedeapsa de la 15 la 25 de închisoare sau detențiunea pe viață. După rămânerea definitivă a hotărârii de condamnare, a intrat în vigoare o lege nouă care prevede pentru infracțiunea comisă de X pedeapsa închisorii de la 10 la 25 de ani sau detențiunea pe viață; (0,5 p)\n\n'
      + 'b) X a fost condamnat la pedeapsa de 7 ani închisoare pentru comiterea unei infracțiuni pentru care legea temporară prevedea pedeapsa de la 2 la 7 ani de închisoare. Ulterior rămânerii definitive a hotărârii de condamnare și ieșirii din vigoare a legii temporare a intrat în vigoare o nouă lege care prevede pentru infracțiunea săvârșită de X pedeapsa de la 1 la 5 ani de închisoare; (0,5 p)\n\n'
      + 'c) X a fost condamnat la pedeapsa de 3 ani închisoare pentru comiterea unei infracțiuni pentru care legea prevedea pedeapsa de la 2 la 5 ani de închisoare. Ulterior rămânerii definitive a hotărârii de condamnare a intrat în vigoare o nouă lege care prevede pentru infracțiunea săvârșită de X pedeapsa de la 6 luni la 2 ani de închisoare sau amenda. (1 p)',
    slots: [
      { t: 'a) detențiunea pe viață', p: 0.5 },
      { t: 'b) 7 ani de închisoare', p: 0.5 },
      { t: 'c) 2 ani de închisoare', p: 1 },
    ],
  },
  {
    id: 'T2409-2', exam: '2409', pts: 2,
    src: 'Examen sept. 2024 – Subiect teoretic 2',
    text: 'Precizați două asemănări și două deosebiri între pedepsele complementare și pedepsele accesorii.',
    rules: 'Dacă vor fi enumerate mai multe asemănări/deosebiri, punctajul se va acorda doar pentru primele două din fiecare categorie. Nu se punctează „Ambele sunt pedepse”.',
    slots: [
      { t: 'Asemănarea 1 (corectă)', p: 0.5 },
      { t: 'Asemănarea 2 (corectă)', p: 0.5 },
      { t: 'Deosebirea 1 (corectă)', p: 0.5 },
      { t: 'Deosebirea 2 (corectă)', p: 0.5 },
    ],
    examples: [
      { h: 'Asemănări (cu titlu exemplificativ):', items: [
        'Ambele pot presupune interzicerea exercitării unor drepturi;',
        'Ambele pot fi aplicate doar dacă fapta este infracțiune;',
        'Niciuna nu este o pedeapsă principală, de sine stătătoare.',
      ] },
      { h: 'Deosebiri:', items: [
        'Pedeapsa accesorie nu are o durată proprie, însă pedeapsa complementară a interzicerii exercitării unor drepturi poate fi aplicată pentru o durată cuprinsă între 1 și 5 ani;',
        'Pedeapsa complementară poate consta și în degradarea militară / publicarea hotărârii de condamnare, pedeapsa accesorie doar în interzicerea exercitării unor drepturi;',
        'Spre deosebire de pedeapsa complementară a interzicerii exercitării unor drepturi, pedeapsa accesorie se poate aplica și pe lângă pedeapsa detențiunii pe viață.',
      ] },
    ],
  },
  {
    id: 'T2501-1', exam: '2501', pts: 2,
    src: 'Examen ian. 2025 – Subiect teoretic 1',
    text: 'Precizați care sunt clasificările infracțiunii în funcție de modalitatea de comitere a elementului material și oferiți câte un exemplu concret (o situație de fapt succintă) pentru fiecare ipoteză.',
    slots: [
      { t: 'Infracțiunea comisivă', p: 0.5 },
      { t: '– exemplu concret pentru infracțiunea comisivă', p: 0.5 },
      { t: 'Infracțiunea omisivă proprie', p: 0.25 },
      { t: '– exemplu concret pentru infracțiunea omisivă proprie', p: 0.25 },
      { t: 'Infracțiunea omisivă improprie (infracțiuni comisive săvârșite prin omisiune)', p: 0.25 },
      { t: '– exemplu concret pentru infracțiunea omisivă improprie', p: 0.25 },
    ],
  },
  {
    id: 'T2501-2', exam: '2501', pts: 1.5,
    src: 'Examen ian. 2025 – Subiect teoretic 2',
    text: 'Precizați o asemănare și două deosebiri între obiectul juridic și obiectul material al infracțiunii.',
    rules: 'Dacă vor fi enumerate mai multe asemănări/deosebiri, punctajul se va acorda în ordine doar pentru prima/primele două din fiecare categorie.',
    slots: [
      { t: 'Asemănarea (corectă)', p: 0.5 },
      { t: 'Deosebirea 1 (corectă)', p: 0.5 },
      { t: 'Deosebirea 2 (corectă)', p: 0.5 },
    ],
    examples: [
      { h: 'Asemănări (cu titlu exemplificativ):', items: ['Ambele fac parte din conținutul juridic al infracțiunii.'] },
      { h: 'Deosebiri:', items: [
        'Toate infracțiunile au un obiect juridic, însă nu toate infracțiunile au un obiect material.',
        'Obiectul juridic desemnează valoarea socială ocrotită, pe când obiectul material desemnează entitatea materială împotriva căreia se îndreaptă acțiunea sau inacțiunea ilicită.',
      ] },
    ],
  },
  {
    id: 'T2509-1', exam: '2509', pts: 2,
    src: 'Examen sept. 2025 – Subiect teoretic 1',
    text: 'Arătați două asemănări și două deosebiri între starea de necesitate și excesul neimputabil în cazul stării de necesitate.',
    rules: '4 × 0,5 = 2 p. Se vor puncta primele două asemănări, respectiv primele 2 deosebiri.',
    slots: [
      { t: 'Asemănarea 1 (corectă)', p: 0.5 },
      { t: 'Asemănarea 2 (corectă)', p: 0.5 },
      { t: 'Deosebirea 1 (corectă)', p: 0.5 },
      { t: 'Deosebirea 2 (corectă)', p: 0.5 },
    ],
    examples: [
      { h: 'Exemple de asemănări:', items: [
        'Atât starea de necesitate cât și excesul neimputabil în cazul stării de necesitate au ca ipoteză îndeplinirea condițiilor stării de necesitate mai puțin cea a proporționalității.',
      ] },
      { h: 'Exemple de deosebiri:', items: [
        'Starea de necesitate este o cauză justificativă, excesul neimputabil este cauză de neimputabilitate.',
        'Spre deosebire de starea de necesitate în cazul căreia urmările fapte de salvare nu sunt vădit mai grave decât cele care s-ar fi putut produce în cazul în care pericolul nu era înlăturat, în cazul excesului neimputabil avem de a face cu o depășire a limitelor stării de necesitate, urmările fiind vădit mai grave decât cele care s-ar fi putut produce dacă pericolul nu era înlăturat.',
      ] },
    ],
  },
  {
    id: 'T2509-2', exam: '2509', pts: 1,
    src: 'Examen sept. 2025 – Subiect teoretic 2',
    text: 'Identificați subiectul activ și felul acestuia, precum și elementul material și tipul acestuia în funcție de variantele elementului material, în cazul infracțiunii de abuz de încredere prin fraudarea creditorilor, prevăzută de art. 239 alin. (1) din Codul penal – Fapta debitorului de a înstrăina, ascunde, deteriora sau distruge, în tot sau în parte, valori ori bunuri din patrimoniul său ori de a invoca acte sau datorii fictive în scopul fraudării creditorilor se pedepsește cu închisoare de la 6 luni la 3 ani sau cu amendă.',
    slots: [
      { t: 'Subiect activ calificat/circumstanțiat', p: 0.2 },
      { t: '– debitorul', p: 0.1 },
      { t: 'Elementul material se prezintă sub forma unor acțiuni', p: 0.2 },
      { t: '– și se realizează prin săvârșirea a cel puțin uneia dintre variantele alternative: înstrăinarea', p: 0.1 },
      { t: '– ascunderea', p: 0.1 },
      { t: '– deteriorarea', p: 0.1 },
      { t: '– distrugerea', p: 0.1 },
      { t: '– ori de a invoca acte sau datorii fictive', p: 0.1 },
    ],
  },
  {
    id: 'T2609-1', exam: '2609', pts: 1.5,
    src: 'Examen sept. 2026 – Subiect teoretic 1',
    text: 'Indicați 3 momente de la care începe executarea pedepsei complementare a interzicerii exercitării unor drepturi.',
    rules: '1,5 p = 3 × 0,5 p. Se vor puncta oricare 3 din momentele de mai jos.',
    slots: [
      { t: 'Momentul 1 (corect)', p: 0.5 },
      { t: 'Momentul 2 (corect)', p: 0.5 },
      { t: 'Momentul 3 (corect)', p: 0.5 },
    ],
    examples: [
      { h: 'Se vor puncta oricare 3 din următoarele:', items: [
        'de la rămânerea definitivă a hotărârii de condamnare la pedeapsa amenzii;',
        'de la rămânerea definitivă a hotărârii de condamnare prin care s-a dispus suspendarea executării pedepsei sub supraveghere;',
        'după executarea pedepsei închisorii;',
        'după grațierea totală ori a restului de pedeapsă;',
        'după împlinirea termenului de prescripție a executării pedepsei;',
        'după expirarea termenului de supraveghere a liberării condiționate.',
      ] },
    ],
  },
  {
    id: 'T2609-2', exam: '2609', pts: 1.5,
    src: 'Examen sept. 2026 – Subiect teoretic 2',
    text: 'Identificați două asemănări și o deosebire între starea de necesitate și constrângerea morală.',
    rules: '1,5 p = 2 × 0,5 pentru fiecare asemănare + 0,5 pentru deosebire. Se vor puncta numai primele două asemănări, respectiv prima deosebire indicată.',
    slots: [
      { t: 'Asemănarea 1 (corectă)', p: 0.5 },
      { t: 'Asemănarea 2 (corectă)', p: 0.5 },
      { t: 'Deosebirea (corectă)', p: 0.5 },
    ],
    examples: [
      { h: 'Exemple de asemănări:', items: [
        'Atât pericolul în cazul stării de necesitate, cât și pericolul cu care se amenință în cazul constrângerii morale nu pot fi înlăturate altfel decât prin săvârșirea faptei.',
        'În cazul ambelor, făptuitorul săvârșește o faptă prevăzută de legea penală.',
        'Atât pericolul în cazul stării de necesitate, cât și pericolul cu care se amenință în cazul constrângerii morale pot privi viața, integritatea corporală ori sănătatea făptuitorului.',
      ] },
      { h: 'Exemple de deosebiri:', items: [
        'În cazul stării de necesitate, pericolul poate să fie cauzat și de evenimente naturale, spre deosebire de constrângerea morală.',
        'Starea de necesitate este cauză justificată, iar constrângerea morală este o cauză de neimputabilitate.',
      ] },
    ],
  },
]);

PP.addSpete([
  {
    id: 'S2409', exam: '2409', full: true, pts: 3,
    src: 'Examen sept. 2024 – Speță',
    facts: 'În data de 20.02.2024, în urma unui conflict avut cu soția sa, X a început să arunce, la întâmplare, de la balconul apartamentului acestora, de la etajul 3, mai multe bunuri personale ale soției, inclusiv obiecte electrocasnice și vestimentare. O vază și un laptop, pe care inculpatul le-a aruncat de la etaj, au căzut peste victima Y, care cumpăra un ziar de la chioșcul ce se afla pe trotoarul sub balconul lui X, într-o zonă intens circulată.\n\n'
      + 'Y a fost transportat de urgență la spital unde i s-au acordat îngrijiri medicale de urgență, însă a decedat la scurt timp. În cuprinsul raportului de expertiză medico-legală s-a arătat că Y fusese implicat într-un accident la schi în data de 01.02.2024, moment în care i s-a format un hematom cranian minor ce era sub observație medicală, iar, în urma loviturilor puternice provocate de cele două obiecte s-a produs o fractură craniană care a provocat decesul victimei.\n\n'
      + 'Totodată, din raportul de expertiză psihiatrică efectuat în cazul lui X s-a constatat că acesta suferă de tulburare de personalitate bipolară, săvârșind infracțiunea în timpul unei crize maniacale când discernământul său era diminuat.',
    ask: 'Soluționați următoarele cerințe:',
    reqs: [
      { l: 'a', pts: 1, text: 'Arătați, motivat, care va fi soluția instanței în cazul în care X invocă cauza de neimputabilitate a iresponsabilității.',
        slots: [
          { t: 'Cauza de neimputabilitate nu este incidentă', p: 0.25 },
          { t: 'deși discernământul era afectat de o boală psihică, lipsa de discernământ nu era totală, acesta fiind doar diminuat', p: 0.75 },
        ] },
      { l: 'b', pts: 1, text: 'Arătați, motivat, care este forma de vinovăție cu care a acționat X raportat la moartea lui Y.',
        slots: [
          { t: 'Intenție indirectă', p: 0.5 },
          { t: 'a prevăzut rezultatul și i-a fost indiferentă producerea sa', p: 0.25 },
          { t: 'zonă circulată, fiind inclusiv un chioșc de ziare, nu avea pe ce să se bazeze că bunurile nu vor lovi pietonii', p: 0.25 },
        ] },
      { l: 'c', pts: 0.5, text: 'Arătați, motivat, ce va hotărî instanța în cazul în care X invocă lipsa legăturii de cauzalitate între fapta sa și decesul lui Y.',
        slots: [
          { t: 'Există legătură de cauzalitate', p: 0.25 },
          { t: 'din raport rezultă că fractura craniană a fost cauzată de loviturile cu cele două obiecte aruncate, decesul nefiind produs exclusiv în urma leziunilor cauzate de accidentul la schi / altă motivare din care reiese că există legătură de cauzalitate', p: 0.25 },
        ] },
      { l: 'd', pts: 0.5, text: 'În cazul în care fapta s-a petrecut în străinătate, iar X și Y sunt cetățeni români, corpul lui Y fiind ulterior adus în România pentru înmormântare, indicați (fără motivare) care principiu al aplicării legii penale în spațiu este incident cu privire la fapta lui X, presupunând că toate celelalte condiții sunt îndeplinite.',
        rules: 'Dacă se scriu 2 sau mai multe principii, nu se acordă punctajul pentru acest exercițiu, întrucât două principii nu pot fi incidente simultan.',
        slots: [{ t: 'Principiul personalității', p: 0.5 }] },
    ],
  },
  {
    id: 'S2501', exam: '2501', full: true, pts: 3.5,
    src: 'Examen ian. 2025 – Speță',
    facts: 'În data de 10.10.2024, A, în vârstă de 12 ani, l-a rugat pe B, vărul său în vârstă de 19 de ani, să îl ajute ca, împreună cu C, să filmeze un videoclip pentru contul său de TikTok. A i-a explicat lui B cum vrea să replice un videoclip de tip provocare care a devenit viral pe această rețea de socializare sub denumirea de „Sleeping Beauty Challenge” și consta în aceea că B trebuia să țină o pernă de mari dimensiuni pe fața lui A pentru ca acesta să nu poată respira timp de două minute. Pentru a-l determina să participe la realizarea videoclipului, A i-a promis lui B că îi va da 50% din valoarea donațiilor pe care le va primi de la urmăritorii săi.\n\n'
      + 'B a acceptat propunerea lui A, iar, în jurul orei 19:00, C a început să filmeze și să cronometreze, iar B a început să preseze o pernă de dimensiunea 70x90 cm pe fața lui A, în timp ce acesta stătea culcat. La începutul filmării, A i-a salutat cu mâna pe urmăritorii săi și le-a comunicat prin semne că totul este „ok”, însă, după aproximativ 70 de secunde, acesta a început să se zbată și să încerce să împingă perna de pe fața sa. B și C au început să râdă și i-au spus că nu poate să își dezamăgească urmăritorii și că mai trebuie să reziste încă 50 de secunde. Totuși, pentru că A continua să se zbată, B de teamă ca acesta să nu se sufoce a ridicat perna de pe fața acestuia. A a început să respire cu mare greutate, înecându-se cu propria salivă. Văzând că A are în continuare serioase probleme în a respira, B a apelat serviciul 112.\n\n'
      + 'Până la ajungerea echipajelor medicale la fața locului A a intrat în stop respirator, manevrele de resuscitare rămânând fără efect, decesul lui A fiind pronunțat la scurt timp. În urma cercetărilor efectuate s-a stabilit că decesul minorului A a fost cauzat de blocarea căilor respiratorii cu propria salivă a acestuia.',
    ask: 'Soluționați următoarele cerințe:',
    reqs: [
      { l: 'a', pts: 1, text: 'Arătați, motivat, care va fi soluția instanței în cazul în care B invocă cauza justificativă a consimțământului persoanei vătămate.',
        slots: [
          { t: 'Cauza justificativă nu este incidentă', p: 0.25 },
          { t: 'deoarece consimțământul nu produce efecte în cazul infracțiunilor contra vieții', p: 0.75 },
        ] },
      { l: 'b', pts: 1.5, text: 'Arătați, motivat, care este forma de vinovăție cu care a acționat B raportat la moartea lui A.',
        slots: [
          { t: 'Intenție depășită', p: 0.5 },
          { t: 'Motivare (baremul oficial acordă 1 p pentru motivare, fără a o detalia)', p: 1 },
        ],
        hint: { t: 'Intenţia depășită (praeterintenţia) este o formă mixtă de vinovăție ce cuprinde intenţia și culpa reunite. Potrivit dispoziţiilor art. 16 alin. 5 C.p. „Există intenţie depăşită când fapta constând într-o acțiune sau inacţiune intenţionată produce un rezultat mai grav, care se datorează culpei făptuitorului”.', r: 'C. Mitrache, Cr. Mitrache, Drept penal român. Partea generală, ed. a VI-a, 2025, p. 145' } },
      { l: 'c', pts: 1, text: 'Prin sentința penală nr. 123/27.01.2025 pronunțată în cauză s-a dispus condamnarea lui B pentru infracțiunea comisă la pedeapsa închisorii și s-a aplicat acestuia pedeapsa complementară a interzicerii exercitării drepturilor prevăzute de art. 66 alin. (1) lit. a), i) și j) C.pen. (dreptul de a fi ales în autoritățile publice sau în orice alte funcții publice, dreptul de a conduce anumite categorii de vehicule stabilite de instanță și dreptul de a părăsi teritoriul României) pe o perioadă de 5 ani și pedeapsa accesorie a interzicerii exercitării drepturilor prevăzute de art. 66 alin. (1) lit. a) și i) C.pen. pe o perioadă de 5 ani. De asemenea, pentru a atrage atenția asupra periculozității faptei lui B, instanța a aplicat acestuia pedeapsa complementară a publicării hotărârii definitive de condamnare pentru o perioadă de 1 an. Arătând că B a săvârșit infracțiunea pentru a obține un folos material, instanța a dispus confiscarea specială de la acesta a sumei de 200 lei, calculând un procent de 50% din media donațiilor obținute de A pentru videoclipurile sale. Indicați (fără motivare) 4 erori realizate de instanța de judecată prin sentința penală nr. 123/27.01.2025 (4 × 0,25 = 1 p).',
        rules: 'Dacă vor fi indicate mai mult de 4 erori vor fi luate în considerare în vederea punctării, în ordine, doar primele 4. Nu se punctează ca două erori diferite menționarea separată a literelor i) și j).',
        slots: [
          { t: 'Eroarea 1 (corectă)', p: 0.25 },
          { t: 'Eroarea 2 (corectă)', p: 0.25 },
          { t: 'Eroarea 3 (corectă)', p: 0.25 },
          { t: 'Eroarea 4 (corectă)', p: 0.25 },
        ],
        examples: [{ h: 'Cu titlu exemplificativ:', items: [
          'Ținând cont de împrejurările cauzei și de persoana infractorului interzicerea exercitării drepturilor prevăzute de art. 66 alin. (1) lit. i) și/sau j) C.pen. cu titlul de pedeapsă complementară și/sau accesorie nu poate fi dispusă – nu are legătură cu datele speței [nu se punctează ca două erori diferite menționarea separată a literelor i) și j)];',
          'Instanța a aplicat pedeapsa accesorie și pedeapsa complementară prevăzută de art. 66 alin. (1) lit. a) C.pen. cu încălcarea art. 66 alin. (3) C.pen. (interzicerea drepturilor prevăzute la art. 66 alin. (1) C.pen. se dispune cumulativ);',
          'Conținutul pedepsei accesorii a interzicerii exercitării unor drepturi diferă de conținutul pedepsei complementare a interzicerii exercitării unor drepturi – art. 66 alin. (1) lit. j) C.pen.;',
          'Instanța a aplicat pedeapsa accesorie pe o durată determinată, de 5 ani;',
          'Instanța a aplicat pedeapsa complementară a publicării hotărârii de condamnare pe o durată de 1 an;',
          'Instanța a dispus confiscarea specială a sumei de 200 lei.',
        ] }] },
    ],
  },
  {
    id: 'S2509', exam: '2509', full: true, pts: 4,
    src: 'Examen sept. 2025 – Speță',
    facts: 'În data de 09.08.2025, inculpații Teodor și Andrei s-au întâlnit cu vecinul lor, inculpatul George, care le-a spus acestora că le oferă suma de 500 de lei fiecăruia dacă o urmăresc pe o cunoștință de-a sa, Elena, timp de mai multe zile, întrucât are nevoie neapărat să afle care este programul acesteia, deoarece are o copie de la cheia locuinței ei și vrea să fie sigur că îi cunoaște programul înainte să intre în casă pentru a sustrage bunuri. După ce discută între ei, cei doi refuză, deoarece s-ar considera părtași la o infracțiune. În acest context, George le spune că dacă nu vor cu binișorul, mai bine o urmăresc pe Elena oricum, întrucât dacă nu vor da curs rugăminții sale, se va asigura că a doua zi locuința acestora va lua foc. Deoarece cei doi se sperie, decid să dea curs cererii lui George, astfel încât timp de o săptămână o urmăresc pe aceasta, fără drept, comunicându-i lui George programul zilnic al acesteia.\n\n'
      + 'În data de 20.08.2025, după ce a strâns suficiente informații, George decide să pătrundă în locuința Elenei. În acest sens, inculpatul se echipează cu un cuțit. Imediat după ce intră în casă, însă, George este atacat de câinele acesteia, pitbull, care îl mușcă de mai multe ori la nivelul piciorului. Speriat, George lovește câinele în mod repetat cu un obiect contondent, până când acesta îi dă drumul. Acesta reușește să se închidă în bucătărie, în timp ce câinele continuă să latre la ușă. Întrucât locuința Elenei se afla la parterul blocului, George realizează că ar putea să iasă din cameră pe geam și să plece de la locul faptei, însă, foarte tulburat fiind de faptul că mușcăturile i-au provocat răni semnificative la nivelul piciorului, folosind cuțitul, ucide câinele. Acesta ia rapid mai multe bijuterii din casă, după care părăsește locuința. Acesta amanetează bijuteriile la scurt timp după săvârșirea faptei, iar în schimbul lor primește suma de 20.000 de lei.\n\n'
      + 'Inculpații Teodor și Andrei sunt trimiși în judecată la data de 20.11.2025 pentru săvârșirea infracțiunii de hărțuire, iar George este trimis în judecată pentru săvârșirea infracțiunilor de furt calificat săvârșit prin violare de domiciliu, de o persoană înarmată și infracțiunea de ucidere, cu intenție, a animalelor, fără drept.\n\n'
      + 'În data de 30.01.2026 intră în vigoare o modificare legislativă, prin care limitele de pedeapsă pentru infracțiunea de hărțuire sunt modificate. Astfel, dacă legea prevedea inițial o pedeapsă cu închisoare de la 3 la 6 luni sau cu amenda, legea nouă prevede o pedeapsă de o lună la 1 an închisoare sau amenda.\n\n'
      + 'În data de 20.03.2026 inculpații Teodor și Andrei sunt condamnați la o pedeapsă de 1 an închisoare fiecare, instanța apreciind că se impune aplicarea celei mai mari pedepse posibile, iar inculpatul George este condamnat la o pedeapsă de 3 ani închisoare pentru infracțiunea de furt prin violare de domiciliu și la o pedeapsă de 3 ani închisoare pentru infracțiunea de ucidere, cu intenție, a animalelor, fără drept. Instanța constată că Elena nu are nicio pretenție ca inculpații să o despăgubească, dorind doar să fie pedepsiți cât mai dur.',
    ask: 'Răspundeți următoarelor cerințe, având în vedere și textele legale redate mai jos. Nu se vor avea în vedere dispoziții din legi speciale, altele decât cele indicate expres. Motivați doar unde se solicită:',
    reqs: [
      { l: 'a', pts: 0.5, text: 'Indicați două bunuri din speță față de care s-ar putea dispune confiscarea specială.',
        slots: [
          { t: 'Cuțitul folosit la uciderea câinelui', p: 0.25 },
          { t: 'Suma de bani obținută din vinderea bijuteriilor', p: 0.25 },
        ] },
      { l: 'b', pts: 0.5, text: 'Indicați cu ce formă de vinovăție (și cu ce modalitate a vinovăției) au fost săvârșite infracțiunea de hărțuire și infracțiunea de furt prin violare de domiciliu.',
        slots: [
          { t: 'Hărțuirea a fost săvârșită cu intenție directă', p: 0.25 },
          { t: 'Furtul prin violare de domiciliu a fost săvârșit cu intenție directă', p: 0.25 },
        ] },
      { l: 'c', pts: 1, text: 'Arătați motivat dacă este fondată apărarea invocată de Teodor și Andrei în sensul că s-au aflat sub imperiul constrângerii morale.',
        rules: 'Se vor puncta și motivările corecte, bazate pe o altă condiție a constrângerii morale.',
        slots: [{ t: 'Apărarea este nefondată întrucât pericolul cu care s-a amenințat putea fi înlăturat și altfel, de exemplu prin alertarea poliției cu privire la amenințare', p: 1 }] },
      { l: 'd', pts: 1, text: 'Arătați motivat dacă este fondată apărarea invocată de George, în sensul că a săvârșit infracțiunea de ucidere, cu intenție, a unui animal, sub imperiul excesului neimputabil de stare de necesitate.',
        slots: [{ t: 'Apărarea este nefondată întrucât pericolul putea fi înlăturat și altfel, prin părăsirea locuinței pe geam', p: 1 }] },
      { l: 'e', pts: 1, text: 'Arătați motivat dacă pedeapsa aplicată de instanță lui Teodor și lui Andrei este legală.',
        slots: [{ t: 'Pedeapsa este nelegală întrucât, orientându-se spre maximul special, deoarece limitele sunt asimetrice, instanța trebuia să aplice legea veche, ca lege penală mai favorabilă, întrucât aceasta prevedea un maxim special mai mic', p: 1 }] },
    ],
    laws: 'Art. 208 Hărțuirea\nFapta celui care, în mod repetat, urmărește, fără drept sau fără un interes legitim, o persoană ori îi supraveghează locuința, locul de muncă sau alte locuri frecventate de către aceasta, cauzându-i astfel o stare de temere, se pedepsește cu închisoare de la 3 la 6 luni sau cu amendă.\n\n'
      + 'Art. 229 alin. (2) lit. b), c) Furtul calificat\nDacă furtul a fost săvârșit în următoarele împrejurări: prin violare de domiciliu sau sediu profesional [...] de o persoană având asupra sa o armă, pedeapsa este închisoarea de la 2 la 7 ani.\n\n'
      + 'Art. 25 alin. (3) din Legea 205/2004\nConstituie infracțiune și se pedepsește cu închisoare de la 2 la 7 ani: a) uciderea animalelor, cu intenție, fără drept;',
  },
  {
    id: 'S2609', exam: '2609', full: true, pts: 4,
    src: 'Examen sept. 2026 (restanțe și măriri) – Speță',
    facts: 'În data de 06.06.2020, inculpatul Infidelus, imediat ce soția sa, Sofia, a plecat la părinții ei în Balchik, Bulgaria, o invită pe inculpata Atnama la locuința sa din București pentru a petrece weekendul împreună, până când se va întoarce soția sa. Victima Sofia însă nu plecase din București, ci inventase pretextul plecării sale întrucât bănuia că Infidelus o înșală. În aceste condiții, aceasta a așteptat în proximitatea casei și, în jurul orei 18:30, a surprins momentul în care Atnama a ajuns și s-a întâlnit cu soțul său. Tulburată, s-a pus pe o bancă și s-a gândit ce să facă în continuare.\n\n'
      + 'La ora 20:00, Sofia a intrat în casă, s-a înarmat din bucătărie cu cel mai mare cuțit pe care l-a găsit (cuțit de bucătar, de 21 cm) și a urcat apoi spre dormitor unde bănuia că se aflau cei doi. Pe holul de sus, aceasta a găsit telefonul marca iPhone al Atnamei, care nu avea parolă de acces, l-a deblocat și a verificat mesajele din conversația cu Infidelus, descoperind multiple probe că acesta o înșela și făcând poze cu telefonul propriu pentru a avea dovadă în eventualitatea unui proces de divorț.\n\n'
      + 'Odată ajunsă în fața ușii dormitorului, Atnama a observat-o pe Sofia cum se apropie de ei cu cuțitul și a început să țipe, moment în care Infidelus s-a ridicat și și-a cerut scuze soției, dar aceasta a început să îl atace cu cuțitul și să încerce în mod repetat să îl înjunghie, Infidelus reușind să se ferească la limită de fiecare dată. După cinci astfel de încercări, Sofia s-a îndreptat spre Atnama, moment la care Infidelus a profitat de neatenția ei și a lovit-o puternic peste mână cu vătraiul de la șemineu aflat pe o masă lângă, Sofia scăpând cuțitul ca urmare a loviturii puternice și continuând să o atace pe Atnama cu palmele și pumnii.\n\n'
      + 'Infidelus a ridicat cuțitul și a încercat, ținând cuțitul în mână dreaptă, să o imobilizeze pe Sofia care o urmărea prin cameră pe Atnama cu scopul vizibil și declarat verbal de a continua să o lovească, aceasta repetând expresia „te prind eu și te omor”. Atnama, într-un moment de calm și luciditate (ce poate fi observat și pe camerele de supraveghere), a profitat de faptul că Infidelus reușise să o imobilizeze pe Sofia cu mâna stângă și Sofia se calmase puțin, moment în care i-a luat mâna dreaptă a lui Infidelus în care era ținut cuțitul și a înjunghiat-o pe Sofia la nivelul coastelor, provocându-i leziuni ce au necesitat 100 de zile de îngrijiri medicale și care i-au pus în primejdie viața. Totodată, leziunea cauzată Sofiei de lovitura cu vătraiul peste mână a fost evaluată cu 10 zile de îngrijiri medicale.',
    ask: 'În raport de starea de fapt menționată mai sus, soluționați următoarele cerințe, citind cu atenție întrebarea și răspunzând doar la ceea ce vi se cere, motivând soluția doar acolo unde se indică:',
    reqs: [
      { l: 'a', pts: 1, text: 'Arătați, motivat, dacă este incidentă legitima apărare pentru fapta lui Infidelus de a o lovi cu vătraiul peste mână pe Sofia, în condițiile în care această o ataca pe Atnama.',
        slots: [
          { t: 'Legitima apărare este incidentă', p: 0.25 },
          { t: 'atacul fiind direct, material, imediat și injust și punând în primejdie viața Atnamei', p: 0.5 },
          { t: 'nefiind necesar ca atacul să fie îndreptat împotriva celui care realizează apărarea', p: 0.25 },
        ] },
      { l: 'b', pts: 1, text: 'Arătați, motivat, dacă poate fi atrasă răspunderea penală lui Infidelus prin raportare la înjunghierea victimei Sofia.',
        slots: [
          { t: 'Nu va răspunde penal, fiind incidentă cauza de neimputabilitate', p: 0.25 },
          { t: 'a constrângerii fizice', p: 0.5 },
          { t: 'ca urmare a unei imobilizări irezistibile din partea altei persoane', p: 0.25 },
        ] },
      { l: 'c', pts: 1, text: 'Inculpata Atnama a fost condamnată în prima instanță pentru săvârșirea faptei cu forma de vinovăție a culpei cu prevedere, instanța reținând că, deși a prevăzut faptul că înjunghierea victimei Sofia ar putea pune în primejdie viața acesteia, nu a urmărit acest rezultat. Arătați, motivat, dacă soluția instanței este corectă strict prin raportare la forma de vinovăție reținută.',
        slots: [
          { t: 'Nu este corectă', p: 0.25 },
          { t: 'chiar dacă s-ar aprecia (în mod greșit) că nu a urmărit rezultatul (deși reiese urmărirea, în raport de acțiunea de înjunghiere, dimensiunea cuțitului, zona vizată și modul în care a acționat Atnama, pe fondul unei stări de calm și luciditate), cel puțin l-a acceptat, astfel încât soluția corectă este reținerea intenției în comiterea faptei, nu a culpei', p: 0.75 },
        ] },
      { l: 'd', pts: 1, text: 'În legătură cu accesarea telefonului Atnamei, Sofia este condamnată definitiv în data de 13.02.2026 la pedeapsa închisorii de 1 an pentru infracțiunea de acces ilegal la un sistem informatic (art. 360 alin. 1 C.pen.). În data de 26.03.2026 intră în vigoare o modificare legislativă, pentru infracțiunea de acces ilegal la un sistem informatic fiind introdusă o cauză justificativă specială, la art. 360 alin. (4) C.pen., care prevede că „Nu constituie infracțiunea fapta prevăzută în art. 360 alin. (1) dacă a fost săvârșită cu scopul de a obține probe pentru o procedură judiciară de divorț”. Cunoscând că Sofia a folosit acele poze făcute la ecranul telefonului în procesul de divorț și partaj pe care îl câștigase în mod definitiv în data de 12.01.2026, indicați, fără motivare, care vor fi efectele pe care le produce această modificare legislativă în ceea ce privește condamnarea Sofiei pentru săvârșirea infracțiunii de acces ilegal la un sistem informatic.',
        slots: [{ t: 'Niciun efect / fapta nu este dezincriminată / sau orice exprimări similare, care sugerează ideea că nu se produc efecte', p: 1 }] },
    ],
    laws: 'Art. 188: Omorul\n(1) Uciderea unei persoane se pedepseşte cu închisoarea de la 10 la 20 de ani şi interzicerea exercitării unor drepturi.\n(2) Tentativa se pedepseşte.\n\n'
      + 'Art. 193: Lovirea sau alte violenţe\n(1) Lovirea sau orice acte de violenţă cauzatoare de suferinţe fizice se pedepsesc cu închisoare de la 6 luni la 3 ani sau cu amendă.\n(2) Fapta prin care se produc leziuni traumatice sau este afectată sănătatea unei persoane, a cărei gravitate este evaluată prin zile de îngrijiri medicale de cel mult 90 de zile, se pedepseşte cu închisoare de la 1 an la 5 ani sau cu amendă.\n\n'
      + 'Art. 194: Vătămarea corporală\n(1) Fapta prevăzută în art. 193, care a cauzat vreuna dintre următoarele consecinţe: a) o infirmitate; b) leziuni traumatice sau afectarea sănătăţii unei persoane, care au necesitat, pentru vindecare, mai mult de 90 de zile de îngrijiri medicale; c) un prejudiciu estetic grav şi permanent; d) avortul; e) punerea în primejdie a vieţii persoanei, se pedepseşte cu închisoarea de la 2 la 7 ani.\n\n'
      + 'Art. 196: Vătămarea corporală din culpă\n(2) Fapta prevăzută în art. 194 alin. (1) săvârşită din culpă se pedepseşte cu închisoare de la 6 luni la 2 ani sau cu amendă.\n\n'
      + 'Art. 360: Accesul ilegal la un sistem informatic\n(1) Accesul, fără drept, la un sistem informatic se pedepseşte cu închisoare de la 3 luni la 3 ani sau cu amendă.',
  },
]);

PP.addExams([
  { id: 'E2409', title: 'Examen septembrie 2024 – Seria I și a II-a', note: '6 grile · 2 subiecte teoretice (4 p) · speță (3 p)',
    grile: ['ex2409-1', 'ex2409-2', 'ex2409-3', 'ex2409-4', 'ex2409-5', 'ex2409-6'], teorie: ['T2409-1', 'T2409-2'], speta: 'S2409' },
  { id: 'E2501', title: 'Examen ianuarie 2025 – Seria I și a II-a', note: '6 grile · 2 subiecte teoretice (3,5 p) · speță (3,5 p)',
    grile: ['ex2501-1', 'ex2501-2', 'ex2501-3', 'ex2501-4', 'ex2501-5', 'ex2501-6'], teorie: ['T2501-1', 'T2501-2'], speta: 'S2501' },
  { id: 'E2509', title: 'Examen septembrie 2025 – Seria I și a II-a', note: '6 grile · 2 subiecte teoretice (3 p) · speță (4 p)',
    grile: ['ex2509-1', 'ex2509-2', 'ex2509-3', 'ex2509-4', 'ex2509-5', 'ex2509-6'], teorie: ['T2509-1', 'T2509-2'], speta: 'S2509' },
  { id: 'E2609', title: 'Examen septembrie 2026 – Restanțe și măriri', note: '6 grile · 2 subiecte teoretice (3 p) · speță (4 p)',
    grile: ['ex2609-1', 'ex2609-2', 'ex2609-3', 'ex2609-4', 'ex2609-5', 'ex2609-6'], teorie: ['T2609-1', 'T2609-2'], speta: 'S2609' },
]);
