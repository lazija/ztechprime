import { CONTACT_EMAIL, CONTACT_PHONE } from './assets/brand'
import type { Locale } from './i18n/locales'

const en = {
  seo: {
    title: 'ztech prime | IT Consulting, Custom Software & SaaS Development',
    description:
      'ztech prime helps businesses solve complex IT challenges, build reliable custom software, modernize systems, and develop scalable SaaS products.',
  },
  aria: {
    brand: 'ztech prime, powered by ztech solutions',
    primary: 'Primary',
    sections: 'Sections',
    footer: 'Footer',
    language: 'Language',
    skip: 'Skip to content',
  },
  headerCta: 'Discuss your project',
  nav: [
    { href: '#products', label: 'Products' },
    { href: '#expertise', label: 'Expertise' },
    { href: '#how-we-work', label: 'How we work' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ],
  hero: {
    eyebrow: 'IT CONSULTING · SOFTWARE ENGINEERING · SAAS DEVELOPMENT',
    title: 'Turn complex technology into business momentum.',
    body: 'ztech prime helps businesses solve critical IT challenges, build reliable custom software, and turn SaaS ideas into scalable products—from strategy and architecture to delivery.',
    primary: { href: '#contact', label: 'Discuss your project' },
    secondary: { href: '#products', label: 'See our products' },
    trust: 'Direct senior expertise · Practical solutions · End-to-end delivery',
  },
  products: {
    id: 'products',
    label: 'Our products',
    title: 'Three products we design, build and run ourselves.',
    intro:
      'The approach we bring to client work, applied to our own software. All three are ztech solutions products under the ztech prime brand.',
    switchLabel: 'Choose a view',
    demoNote: 'Real product screens with demo data.',
    items: {
      nexora: {
        name: 'Nexora',
        summary: 'Citizens file online, staff process in one place.',
        audience: 'For municipalities, institutions and utilities',
        title: 'The counter, without the queue.',
        body: 'An organisation gets its own portal. A citizen finds a service, files the request and follows it to the outcome. Staff work through the same cases on the other side.',
        points: [
          { title: 'Online or at the counter', body: 'Both routes end up in the same case queue.' },
          { title: 'Deadlines in sight', body: 'The queue shows what is late and what is due.' },
          { title: 'Documents people can check', body: 'Issued papers carry a number and a verification code.' },
          { title: 'Council sessions live', body: 'Agenda, attendance, speaking time and voting on screen.' },
        ],
        views: [
          { label: 'Citizen portal', alt: 'Nexora citizen portal of a made-up municipality, with search and a list of services' },
          { label: 'Staff overview', alt: 'Nexora staff overview with counts of open cases and the next ones due, each with applicant, status, deadline and handler' },
        ],
        link: 'Visit Nexora',
        ask: 'Ask for a Nexora demo',
        message: 'I would like a demo of Nexora. ',
      },
      sentinel: {
        name: 'Sentinel',
        summary: 'Every computer and network device, in one console.',
        audience: 'For IT teams that look after offices and servers',
        title: 'Know what is on your network, and how it is doing.',
        body: 'ZTech Sentinel finds devices in the networks you approve, watches Windows and Linux computers, and raises an alert when something needs a person. You host it yourself.',
        points: [
          { title: 'Discovery with permission', body: 'Nothing is scanned until an administrator approves the range.' },
          { title: 'Health at a glance', body: 'CPU, memory, disk and software inventory for each computer.' },
          { title: 'Remote control is off by default', body: 'An administrator allows it for each computer.' },
          { title: 'A record of what was done', body: 'Administrative actions are written to an audit log.' },
        ],
        views: [
          { label: 'Dashboard', alt: 'Sentinel dashboard with device counts, resource use, items for review and a network map' },
          { label: 'Devices', alt: 'Sentinel list of managed computers with address, presence, CPU, memory and disk use' },
        ],
        link: 'Sign in to Sentinel',
        ask: 'Ask for a Sentinel demo',
        message: 'I would like a demo of Sentinel. ',
      },
      strofa: {
        name: 'Strofa',
        summary: 'The first verse and chorus of every song, then the next.',
        audience: 'For parties, long drives and impatient listeners',
        title: 'Only the best part of every song.',
        body: 'Strofa plays the first verse and the first chorus of a YouTube song, then blends into the next one. Open it in the browser and press play.',
        points: [
          { title: 'Finds the verse and chorus', body: 'Both parts are marked on the timeline.' },
          { title: 'Blends like a DJ', body: 'On a computer, one song fades out while the next comes in.' },
          { title: 'Everyone adds songs', body: 'Open a room and guests add to the list from their phones.' },
          { title: 'Your list stays with you', body: 'Save it to an account or share it with one link.' },
        ],
        views: [
          { label: 'Computer', alt: 'Strofa player on a computer, with the verse and chorus marked on the timeline and a list of songs' },
          { label: 'Phone', alt: 'Strofa player on a phone, with the current song, the next song and the list' },
        ],
        link: 'Open Strofa',
        ask: 'Ask about Strofa',
        message: 'I have a question about Strofa. ',
      },
    },
  },
  expertise: {
    id: 'expertise',
    label: 'What we do',
    title: 'Technology expertise focused on real business outcomes.',
    intro:
      'We connect strategy, engineering, and product thinking to solve the problems that slow businesses down and build the systems that move them forward.',
    services: [
      {
        title: 'IT Strategy & Systems',
        body: 'Identify technical risks, simplify complex infrastructure, improve reliability, and create a practical roadmap for modernization.',
      },
      {
        title: 'Custom Software Development',
        body: 'Design and build secure, maintainable software shaped around your workflows, users, and long-term business goals.',
      },
      {
        title: 'SaaS Product Engineering',
        body: 'Turn a product idea into a working SaaS platform—from architecture and MVP development to integrations, scaling, and continuous improvement.',
      },
      {
        title: 'Integrations & Modernization',
        body: 'Connect disconnected systems, modernize legacy applications, and remove the technical bottlenecks limiting your operations.',
      },
    ],
  },
  about: {
    id: 'about',
    label: 'Why ztech prime',
    title: 'Senior technical thinking without unnecessary complexity.',
    body: 'You work directly with experienced technical leadership that understands both software and the business behind it. We start by identifying the real problem, define the right solution, and stay close to delivery until it works in practice.',
    benefits: [
      'Direct communication with senior technical expertise',
      'Clear recommendations before major investment',
      'Architecture designed for maintainability and growth',
      'Business, product, and engineering considered together',
      'Flexible collaboration—from focused consultation to complete delivery',
    ],
    credibility:
      'Experience across business-critical platforms, complex integrations, healthcare workflows, operational systems, and SaaS product development.',
  },
  process: {
    id: 'how-we-work',
    label: 'How we work',
    title: 'A clear path from challenge to working solution.',
    steps: [
      {
        n: '01',
        title: 'Understand',
        body: 'We examine the current system, business goal, constraints, and the problem behind the initial request.',
      },
      {
        n: '02',
        title: 'Shape',
        body: 'We define the right technical direction, priorities, architecture, and a realistic delivery plan.',
      },
      {
        n: '03',
        title: 'Build & Improve',
        body: 'We implement, integrate, test, and refine the solution with clear communication throughout delivery.',
      },
    ],
    note: 'No oversized process. No unnecessary layers. Just the right expertise applied to the right problem.',
  },
  contact: {
    id: 'contact',
    title: 'Have a technology challenge or a product worth building?',
    body: 'Tell us where you are today and where you need to go. We’ll help you identify the clearest next step.',
    primary: { href: '#project-form', label: 'Discuss your project' },
    call: `Call ${CONTACT_PHONE}`,
    email: `Email ${CONTACT_EMAIL}`,
    form: {
      name: 'Name',
      email: 'Work email',
      company: 'Company — optional',
      message: 'What are you looking to solve or build?',
      placeholder: 'Briefly describe your goal, current challenge, and any important timeline.',
      submit: 'Send project details',
      support: 'Share as much or as little as you have. We’ll get back to you with a clear next step.',
      sending: 'Sending…',
      success: 'Received. We’ll reply with a clear next step.',
      error: 'The message could not be sent from the site. Use email or try again.',
      fallback: `Email ${CONTACT_EMAIL}`,
      invalid: 'Add your name, a work email, and a short description of the work.',
      mailtoSubject: 'Project inquiry — {name}',
    },
  },
}

export type Copy = typeof en

const bs: Copy = {
  seo: {
    title: 'ztech prime | IT konsalting, custom software i SaaS razvoj',
    description:
      'ztech prime pomaže kompanijama da riješe složene IT izazove, izgrade pouzdan custom software, modernizuju sisteme i razviju SaaS proizvode koji mogu rasti.',
  },
  aria: {
    brand: 'ztech prime, powered by ztech solutions',
    primary: 'Glavna navigacija',
    sections: 'Sekcije',
    footer: 'Podnožje',
    language: 'Jezik',
    skip: 'Preskoči na sadržaj',
  },
  headerCta: 'Razgovarajmo o projektu',
  nav: [
    { href: '#products', label: 'Proizvodi' },
    { href: '#expertise', label: 'Ekspertiza' },
    { href: '#how-we-work', label: 'Kako radimo' },
    { href: '#about', label: 'O nama' },
    { href: '#contact', label: 'Kontakt' },
  ],
  hero: {
    eyebrow: 'IT KONSALTING · SOFTWARE ENGINEERING · SAAS RAZVOJ',
    title: 'Pretvorite složenu tehnologiju u poslovni zamah.',
    body: 'ztech prime pomaže kompanijama da riješe kritične IT izazove, izgrade pouzdan custom software i pretvore SaaS ideje u proizvode koji skaliraju — od strategije i arhitekture do isporuke.',
    primary: { href: '#contact', label: 'Razgovarajmo o projektu' },
    secondary: { href: '#products', label: 'Pogledajte proizvode' },
    trust: 'Direktna seniorska ekspertiza · Praktična rješenja · Isporuka od početka do kraja',
  },
  products: {
    id: 'products',
    label: 'Naši proizvodi',
    title: 'Tri proizvoda koja sami osmišljavamo, gradimo i održavamo.',
    intro:
      'Isti pristup koji donosimo klijentima, primijenjen na vlastiti software. Sva tri su proizvodi kompanije ztech solutions, pod brendom ztech prime.',
    switchLabel: 'Izaberite prikaz',
    demoNote: 'Stvarni ekrani proizvoda, sa demo podacima.',
    items: {
      nexora: {
        name: 'Nexora',
        summary: 'Građani predaju online, služba obrađuje na jednom mjestu.',
        audience: 'Za opštine, ustanove i komunalna preduzeća',
        title: 'Šalter, bez reda pred šalterom.',
        body: 'Organizacija dobija svoj portal. Građanin pronađe uslugu, preda zahtjev i prati ga do ishoda. Služba s druge strane radi na istim predmetima.',
        points: [
          { title: 'Online ili na šalteru', body: 'Oba puta vode u isti red predmeta.' },
          { title: 'Rokovi na vidiku', body: 'Red pokazuje šta kasni i šta uskoro ističe.' },
          { title: 'Dokumenti koji se mogu provjeriti', body: 'Izdati akt ima broj i kod za provjeru.' },
          { title: 'Sjednice skupštine uživo', body: 'Dnevni red, prisustvo, vrijeme govornika i glasanje na ekranu.' },
        ],
        views: [
          { label: 'Portal za građane', alt: 'Nexora portal izmišljene opštine za građane, s pretragom i listom usluga' },
          { label: 'Pregled za službu', alt: 'Nexora pregled za službu: broj otvorenih predmeta i sljedeći za obradu, s podnosiocem, statusom, rokom i osobom koja obrađuje' },
        ],
        link: 'Posjetite Nexoru',
        ask: 'Zatražite demo Nexore',
        message: 'Želim demo Nexore. ',
      },
      sentinel: {
        name: 'Sentinel',
        summary: 'Svi računari i mrežni uređaji u jednoj konzoli.',
        audience: 'Za IT timove koji brinu o kancelarijama i serverima',
        title: 'Znajte šta je na mreži i u kakvom je stanju.',
        body: 'ZTech Sentinel pronalazi uređaje u mrežama koje odobrite, prati Windows i Linux računare i javlja kad nešto traži čovjeka. Radi na vašem serveru.',
        points: [
          { title: 'Otkrivanje uz dozvolu', body: 'Ništa se ne skenira dok administrator ne odobri opseg.' },
          { title: 'Stanje na prvi pogled', body: 'CPU, memorija, disk i popis programa za svaki računar.' },
          { title: 'Udaljena kontrola je isključena', body: 'Administrator je dozvoljava za svaki računar posebno.' },
          { title: 'Trag o svemu što je urađeno', body: 'Administratorske radnje se upisuju u audit zapis.' },
        ],
        views: [
          { label: 'Kontrolna tabla', alt: 'Sentinel kontrolna tabla s brojem uređaja, iskorištenošću resursa, stavkama za pregled i mapom mreže' },
          { label: 'Uređaji', alt: 'Sentinel lista upravljanih računara s adresom, prisutnošću, CPU, memorijom i diskom' },
        ],
        link: 'Prijava na Sentinel',
        ask: 'Zatražite demo Sentinela',
        message: 'Želim demo Sentinela. ',
      },
      strofa: {
        name: 'Strofa',
        summary: 'Prva strofa i prvi refren svake pjesme, pa sljedeća.',
        audience: 'Za žurke, duge vožnje i nestrpljive slušaoce',
        title: 'Samo najbolji dio svake pjesme.',
        body: 'Strofa pusti prvu strofu i prvi refren YouTube pjesme, pa se pretopi u sljedeću. Otvorite je u pregledniku i pritisnite play.',
        points: [
          { title: 'Pronalazi strofu i refren', body: 'Oba dijela su označena na traci pjesme.' },
          { title: 'Pretapa kao DJ', body: 'Na računaru se jedna pjesma stišava dok druga ulazi.' },
          { title: 'Pjesme dodaju svi', body: 'Otvorite sobu i gosti dodaju pjesme sa svog telefona.' },
          { title: 'Lista ostaje vaša', body: 'Sačuvajte je na nalogu ili podijelite jednim linkom.' },
        ],
        views: [
          { label: 'Računar', alt: 'Strofa na računaru, sa strofom i refrenom označenim na traci i listom pjesama' },
          { label: 'Telefon', alt: 'Strofa na telefonu, s trenutnom pjesmom, sljedećom pjesmom i listom' },
        ],
        link: 'Otvorite Strofu',
        ask: 'Pitajte za Strofu',
        message: 'Imam pitanje o Strofi. ',
      },
    },
  },
  expertise: {
    id: 'expertise',
    label: 'Šta radimo',
    title: 'Tehnološka ekspertiza usmjerena na stvarne poslovne rezultate.',
    intro:
      'Povezujemo strategiju, inženjering i product razmišljanje da riješimo probleme koji usporavaju poslovanje i izgradimo sisteme koji ga pomjeraju naprijed.',
    services: [
      {
        title: 'IT strategija i sistemi',
        body: 'Identifikujte tehničke rizike, pojednostavite složenu infrastrukturu, poboljšajte pouzdanost i dobijte praktičan plan modernizacije.',
      },
      {
        title: 'Custom software development',
        body: 'Dizajniramo i gradimo siguran, održiv software prilagođen vašim procesima, korisnicima i dugoročnim poslovnim ciljevima.',
      },
      {
        title: 'SaaS product engineering',
        body: 'Pretvorite ideju u SaaS platformu koja radi — od arhitekture i MVP-a do integracija, skaliranja i stalnog unapređenja.',
      },
      {
        title: 'Integracije i modernizacija',
        body: 'Povežite nepovezane sisteme, modernizujte naslijeđene aplikacije i uklonite tehnička uska grla koja koče operacije.',
      },
    ],
  },
  about: {
    id: 'about',
    label: 'Zašto ztech prime',
    title: 'Seniorsko tehničko razmišljanje, bez nepotrebne složenosti.',
    body: 'Radite direktno sa iskusnim tehničkim vodstvom koje razumije i software i posao iza njega. Krećemo od pravog problema, definišemo pravo rješenje i ostajemo uz isporuku dok ne proradi u praksi.',
    benefits: [
      'Direktna komunikacija sa seniorskom tehničkom ekspertizom',
      'Jasne preporuke prije veće investicije',
      'Arhitektura osmišljena za održavanje i rast',
      'Biznis, product i inženjering se gledaju zajedno',
      'Fleksibilna saradnja — od fokusiranog konsaltinga do kompletne isporuke',
    ],
    credibility:
      'Iskustvo na poslovno kritičnim platformama, složenim integracijama, healthcare tokovima, operativnim sistemima i razvoju SaaS proizvoda.',
  },
  process: {
    id: 'how-we-work',
    label: 'Kako radimo',
    title: 'Jasan put od izazova do rješenja koje radi.',
    steps: [
      {
        n: '01',
        title: 'Razumijevanje',
        body: 'Pregledamo trenutni sistem, poslovni cilj, ograničenja i problem iza prvog zahtjeva.',
      },
      {
        n: '02',
        title: 'Oblikovanje',
        body: 'Definišemo pravi tehnički smjer, prioritete, arhitekturu i realan plan isporuke.',
      },
      {
        n: '03',
        title: 'Izgradnja i unapređenje',
        body: 'Implementiramo, integrišemo, testiramo i dorađujemo rješenje, uz jasnu komunikaciju tokom cijele isporuke.',
      },
    ],
    note: 'Bez prevelikog procesa. Bez nepotrebnih slojeva. Prava ekspertiza na pravom problemu.',
  },
  contact: {
    id: 'contact',
    title: 'Imate tehnološki izazov ili proizvod koji vrijedi graditi?',
    body: 'Recite nam gdje ste danas i kuda trebate stići. Pomoći ćemo vam da vidite najjasniji sljedeći korak.',
    primary: { href: '#project-form', label: 'Razgovarajmo o projektu' },
    call: `Pozovite ${CONTACT_PHONE}`,
    email: `Pišite na ${CONTACT_EMAIL}`,
    form: {
      name: 'Ime',
      email: 'Poslovni email',
      company: 'Kompanija — opcionalno',
      message: 'Šta želite riješiti ili izgraditi?',
      placeholder: 'Ukratko opišite cilj, trenutni izazov i bitan rok, ako ga ima.',
      submit: 'Pošaljite detalje projekta',
      support: 'Pošaljite koliko imate — malo ili više. Javit ćemo se sa jasnim sljedećim korakom.',
      sending: 'Šaljemo…',
      success: 'Primljeno. Javit ćemo se sa jasnim sljedećim korakom.',
      error: 'Poruka nije mogla biti poslana sa sajta. Koristite email ili pokušajte ponovo.',
      fallback: `Pišite na ${CONTACT_EMAIL}`,
      invalid: 'Unesite ime, poslovni email i kratak opis posla.',
      mailtoSubject: 'Upit za projekat — {name}',
    },
  },
}

const sr: Copy = {
  seo: {
    title: 'ztech prime | IT консалтинг, custom software и SaaS развој',
    description:
      'ztech prime помаже компанијама да реше сложене IT изазове, изграде поуздан custom software, модернизују системе и развију SaaS производе који могу да расту.',
  },
  aria: {
    brand: 'ztech prime, powered by ztech solutions',
    primary: 'Главна навигација',
    sections: 'Секције',
    footer: 'Подножје',
    language: 'Језик',
    skip: 'Прескочи на садржај',
  },
  headerCta: 'Разговарајмо о пројекту',
  nav: [
    { href: '#products', label: 'Производи' },
    { href: '#expertise', label: 'Експертиза' },
    { href: '#how-we-work', label: 'Како радимо' },
    { href: '#about', label: 'О нама' },
    { href: '#contact', label: 'Контакт' },
  ],
  hero: {
    eyebrow: 'IT КОНСАЛТИНГ · SOFTWARE ENGINEERING · SAAS РАЗВОЈ',
    title: 'Претворите сложену технологију у пословни замах.',
    body: 'ztech prime помаже компанијама да реше критичне IT изазове, изграде поуздан custom software и претворе SaaS идеје у производе који скалирају — од стратегије и архитектуре до испоруке.',
    primary: { href: '#contact', label: 'Хајде да разговарамо о пројекту' },
    secondary: { href: '#products', label: 'Погледајте производе' },
    trust: 'Директна сениорска експертиза · Практична решења · Испорука од почетка до краја',
  },
  products: {
    id: 'products',
    label: 'Наши производи',
    title: 'Три производа која сами осмишљавамо, градимо и одржавамо.',
    intro:
      'Исти приступ који доносимо клијентима, примењен на сопствени software. Сва три су производи компаније ztech solutions, под брендом ztech prime.',
    switchLabel: 'Изаберите приказ',
    demoNote: 'Стварни екрани производа, са демо подацима.',
    items: {
      nexora: {
        name: 'Nexora',
        summary: 'Грађани предају онлајн, служба обрађује на једном месту.',
        audience: 'За општине, установе и комунална предузећа',
        title: 'Шалтер, без реда пред шалтером.',
        body: 'Организација добија свој портал. Грађанин пронађе услугу, преда захтев и прати га до исхода. Служба с друге стране ради на истим предметима.',
        points: [
          { title: 'Онлајн или на шалтеру', body: 'Оба пута воде у исти ред предмета.' },
          { title: 'Рокови на видику', body: 'Ред показује шта касни и шта ускоро истиче.' },
          { title: 'Документи који се могу проверити', body: 'Издати акт има број и код за проверу.' },
          { title: 'Седнице скупштине уживо', body: 'Дневни ред, присуство, време говорника и гласање на екрану.' },
        ],
        views: [
          { label: 'Портал за грађане', alt: 'Nexora портал измишљене општине за грађане, с претрагом и листом услуга' },
          { label: 'Преглед за службу', alt: 'Nexora преглед за службу: број отворених предмета и следећи за обраду, с подносиоцем, статусом, роком и особом која обрађује' },
        ],
        link: 'Посетите Nexora портал',
        ask: 'Затражите демо за Nexora',
        message: 'Желим демо за Nexora. ',
      },
      sentinel: {
        name: 'Sentinel',
        summary: 'Сви рачунари и мрежни уређаји у једној конзоли.',
        audience: 'За IT тимове који брину о канцеларијама и серверима',
        title: 'Знајте шта је на мрежи и у каквом је стању.',
        body: 'ZTech Sentinel проналази уређаје у мрежама које одобрите, прати Windows и Linux рачунаре и јавља кад нешто тражи човека. Ради на вашем серверу.',
        points: [
          { title: 'Откривање уз дозволу', body: 'Ништа се не скенира док администратор не одобри опсег.' },
          { title: 'Стање на први поглед', body: 'CPU, меморија, диск и попис програма за сваки рачунар.' },
          { title: 'Удаљена контрола је искључена', body: 'Администратор је дозвољава за сваки рачунар посебно.' },
          { title: 'Траг о свему што је урађено', body: 'Администраторске радње се уписују у audit запис.' },
        ],
        views: [
          { label: 'Контролна табла', alt: 'Sentinel контролна табла с бројем уређаја, искоришћеношћу ресурса, ставкама за преглед и мапом мреже' },
          { label: 'Уређаји', alt: 'Sentinel листа управљаних рачунара с адресом, присутношћу, CPU, меморијом и диском' },
        ],
        link: 'Пријава на Sentinel',
        ask: 'Затражите демо за Sentinel',
        message: 'Желим демо за Sentinel. ',
      },
      strofa: {
        name: 'Strofa',
        summary: 'Прва строфа и први рефрен сваке песме, па следећа.',
        audience: 'За журке, дуге вожње и нестрпљиве слушаоце',
        title: 'Само најбољи део сваке песме.',
        body: 'Strofa пусти прву строфу и први рефрен YouTube песме, па се претопи у следећу. Отворите је у прегледачу и притисните play.',
        points: [
          { title: 'Проналази строфу и рефрен', body: 'Оба дела су означена на траци песме.' },
          { title: 'Претапа као DJ', body: 'На рачунару се једна песма стишава док друга улази.' },
          { title: 'Песме додају сви', body: 'Отворите собу и гости додају песме са свог телефона.' },
          { title: 'Листа остаје ваша', body: 'Сачувајте је на налогу или поделите једним линком.' },
        ],
        views: [
          { label: 'Рачунар', alt: 'Strofa на рачунару, са строфом и рефреном означеним на траци и листом песама' },
          { label: 'Телефон', alt: 'Strofa на телефону, с тренутном песмом, следећом песмом и листом' },
        ],
        link: 'Отворите Strofa плејер',
        ask: 'Питајте за Strofa плејер',
        message: 'Имам питање о апликацији Strofa. ',
      },
    },
  },
  expertise: {
    id: 'expertise',
    label: 'Шта радимо',
    title: 'Технолошка експертиза усмерена на стварне пословне резултате.',
    intro:
      'Повезујемо стратегију, инжењеринг и product размишљање да решимо проблеме који успоравају пословање и изградимо системе који га померају напред.',
    services: [
      {
        title: 'IT стратегија и системи',
        body: 'Идентификујте техничке ризике, поједноставите сложену инфраструктуру, побољшајте поузданост и добијте практичан план модернизације.',
      },
      {
        title: 'Custom software development',
        body: 'Дизајнирамо и градимо сигуран, одржив software прилагођен вашим процесима, корисницима и дугорочним пословним циљевима.',
      },
      {
        title: 'SaaS product engineering',
        body: 'Претворите идеју у SaaS платформу која ради — од архитектуре и MVP-а до интеграција, скалирања и сталног унапређења.',
      },
      {
        title: 'Интеграције и модернизација',
        body: 'Повежите неповезане системе, модернизујте наслеђене апликације и уклоните техничка уска грла која коче операције.',
      },
    ],
  },
  about: {
    id: 'about',
    label: 'Зашто ztech prime',
    title: 'Сениорско техничко размишљање, без непотребне сложености.',
    body: 'Радите директно са искусним техничким руководством које разуме и software и посао иза њега. Крећемо од правог проблема, дефинишемо право решење и остајемо уз испоруку док не проради у пракси.',
    benefits: [
      'Директна комуникација са сениорском техничком експертизом',
      'Јасне препоруке пре веће инвестиције',
      'Архитектура осмишљена за одржавање и раст',
      'Бизнис, product и инжењеринг се гледају заједно',
      'Флексибилна сарадња — од фокусираног консалтинга до комплетне испоруке',
    ],
    credibility:
      'Искуство на пословно критичним платформама, сложеним интеграцијама, healthcare токовима, оперативним системима и развоју SaaS производа.',
  },
  process: {
    id: 'how-we-work',
    label: 'Како радимо',
    title: 'Јасан пут од изазова до решења које ради.',
    steps: [
      {
        n: '01',
        title: 'Разумевање',
        body: 'Прегледамо тренутни систем, пословни циљ, ограничења и проблем иза првог захтева.',
      },
      {
        n: '02',
        title: 'Обликовање',
        body: 'Дефинишемо прави технички смер, приоритете, архитектуру и реалан план испоруке.',
      },
      {
        n: '03',
        title: 'Изградња и унапређење',
        body: 'Имплементирамо, интегришемо, тестирамо и дорађујемо решење, уз јасну комуникацију током целе испоруке.',
      },
    ],
    note: 'Без превеликог процеса. Без непотребних слојева. Права експертиза на правом проблему.',
  },
  contact: {
    id: 'contact',
    title: 'Имате технолошки изазов или производ који вреди градити?',
    body: 'Реците нам где сте данас и куда треба да стигнете. Помоћи ћемо вам да видите најјаснији следећи корак.',
    primary: { href: '#project-form', label: 'Хајде да разговарамо о пројекту' },
    call: `Позовите ${CONTACT_PHONE}`,
    email: `Пишите на ${CONTACT_EMAIL}`,
    form: {
      name: 'Име',
      email: 'Пословни имејл',
      company: 'Компанија — опционално',
      message: 'Шта желите да решите или изградите?',
      placeholder: 'Укратко опишите циљ, тренутни изазов и битан рок, ако га има.',
      submit: 'Пошаљите детаље пројекта',
      support: 'Пошаљите колико имате — мало или више. Јавићемо се са јасним следећим кораком.',
      sending: 'Шаљемо…',
      success: 'Примљено. Јавићемо се са јасним следећим кораком.',
      error: 'Порука није могла да буде послата са сајта. Користите имејл или покушајте поново.',
      fallback: `Пишите на ${CONTACT_EMAIL}`,
      invalid: 'Унесите име, пословни имејл и кратак опис посла.',
      mailtoSubject: 'Упит за пројекат — {name}',
    },
  },
}

export const copies: Record<Locale, Copy> = { en, bs, sr }
