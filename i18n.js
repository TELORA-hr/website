(() => {
  const STORAGE_KEY = "telora-lang";

  // Copy grounded in raise-pack / model 5.0 locks.
  // Short-stay stays out of base messaging.
  const dict = {
    hr: {
      "meta.title.home": "TELORA — Studentski smještaj u Zagrebu",
      "meta.title.rooms": "TELORA — Sobe",
      "meta.title.help": "TELORA — Pomoć",

      "lang.aria": "Jezik",
      "lang.bar": "Jezik",
      "nav.floor": "Kat",
      "nav.days": "Život u kući",
      "nav.mates": "Cimeri",
      "nav.rooms": "Sobe",
      "nav.help": "Pomoć",
      "nav.home": "Početna",
      "nav.contact": "Kontakt",
      "nav.faq": "Pitanja",
      "nav.ask": "Pitajte nas",
      "nav.login": "Prijava",
      "nav.start": "Prijavite interes",
      "nav.reserve": "Prijavite interes",
      "nav.living": "Život ovdje",
      "nav.stays": "Boravak",
      "nav.menu": "Izbornik",

      "home.eyebrow": "Zagreb · studentski smještaj",
      "home.hero.title": "Privatna soba. Zajednički kat.",
      "home.hero.copy":
        "TELORA kupuje i adaptira kuće uz tramvaj i fakultete. Šest privatnih soba, dvije kupaonice, kuhinja i dnevni boravak na katu. Između studentskog doma i skupog studija.",
      "home.hero.walk": "Pogledajte kat",
      "home.hero.rooms": "Sobe i raspored",
      "home.hero.prev": "Prethodno",
      "home.hero.next": "Sljedeće",

      "home.hero.1.title": "Privatna soba. Zajednički kat.",
      "home.hero.1.copy":
        "TELORA kupuje i adaptira kuće uz tramvaj i fakultete. Šest privatnih soba, dvije kupaonice, kuhinja i dnevni boravak na katu. Između studentskog doma i skupog studija.",
      "home.hero.2.title": "Godina studija, ne turistički turnus",
      "home.hero.2.copy":
        "Ugovor na studentske mjesece. Osnova je akademska godina. Kuća se puni preko fakulteta i razmjena, ne preko kratkog najma.",
      "home.hero.3.title": "Prvo jedna zagrebačka kuća",
      "home.hero.3.copy":
        "Tri kata, oko 150 m² po katu, osamnaest soba. Dokazati jednu kuću. Tek onda širenje.",

      "home.film.palette": "Boje kuće",
      "home.film.room": "Vaša soba, vaša vrata",
      "home.film.mark": "Radni znak",
      "home.film.kitchen": "Kuhinja kata",
      "home.film.metal": "Metal i zemlja",
      "home.film.clay": "Terakota",
      "home.film.aria": "Kadovi studentske kuće",

      "home.story.link": "Sobe i raspored →",
      "home.story.0.eyebrow": "Dnevni boravak",
      "home.story.0.title": "Prvo zajednički prostor",
      "home.story.0.body":
        "Na katu živi šest ljudi. Dnevni boravak je mjesto gdje se sastaju. Dnevno svjetlo, stol, kauč. To nije hotel.",
      "home.story.1.eyebrow": "Kuhinja",
      "home.story.1.title": "Jedna kuhinja za cijeli kat",
      "home.story.1.body":
        "Kuhate nakon predavanja. Ostavite poruku. Jedete skupa kad tjedan dopusti. Radna kuhinja, ne kafić.",
      "home.story.2.eyebrow": "Soba",
      "home.story.2.title": "Krevet, stol, ormar, ključ",
      "home.story.2.body":
        "Svaka soba ima krevet, radni stol, ormar, prozor i vrata koja se zaključavaju. Roditelj treba vidjeti krevet. Student treba zatvoriti vrata.",
      "home.story.3.eyebrow": "Ispiti",
      "home.story.3.title": "Mir kad treba učiti",
      "home.story.3.body":
        "Zajednički stol postaje mjesto za učenje. Cimeri su blizu, bez dugog hodnika studentskog doma.",

      "home.ch1.eyebrow": "Lokacija",
      "home.ch1.title": "Uz tramvaj i fakultete",
      "home.ch1.body":
        "Tražimo kuće u središnjem Zagrebu i tramvajskim dijelovima grada, uključujući Novi Zagreb. Točna adresa ostaje otvorena dok ne zaključamo zgradu.",
      "home.ch2.eyebrow": "Formula",
      "home.ch2.title": "Šest soba. Jedan kat.",
      "home.ch2.body":
        "Radni model: oko 150 m², šest privatnih soba, dvije kupaonice, jedna kuhinja, jedan dnevni boravak. Tri kata daju osamnaest soba. Kupnja i adaptacija, ne gradnja od nule.",
      "home.ch3.eyebrow": "Zašto",
      "home.ch3.title": "Doma nema dovoljno kreveta",
      "home.ch3.body":
        "U Zagrebu je više od 70.000 studenata, a studentskih domova oko 7.500 mjesta. Privatni studio često košta 450–600 eura. TELORA nudi privatnu sobu u uređenoj kući, između ta dva svijeta.",

      "home.stage.title": "Što pokazujemo",
      "home.stage.prev": "Prethodno",
      "home.stage.next": "Sljedeće",
      "home.stage.ink": "Tinta i terakota",
      "home.stage.room": "Privatna soba",
      "home.stage.forest": "Šuma",
      "home.stage.clay": "Terakota",
      "home.stage.aria": "Vizuali kuće",

      "home.mosaic.eyebrow": "Dok nema gotove kuće",
      "home.mosaic.title": "Boje i prvi kadrovi",
      "home.mosaic.body":
        "Dok se zgrada ne kupi i adaptira, na stranici su boje brenda i privremeni kadrovi soba. Pravo redoslijed: dnevni boravak, kuhinja, privatna soba.",

      "home.join.title": "Prijavite se za prvu kuću.",
      "home.join.body":
        "Tražimo studente, fakultetske partnere i ljude koji žele znati kad se sobe otvore. Zagreb prvo. Onda dalje.",
      "home.join.rooms": "Pogledajte sobe",
      "home.join.ask": "Pišite nam",

      "footer.tag": "TELORA. Studentski smještaj u Zagrebu. Privatne sobe na zajedničkim katovima.",
      "footer.explore": "Istražite",
      "footer.more": "Više",
      "footer.note": "Navigacija",
      "footer.first": "Početak",
      "footer.last": "Prijava",
      "footer.join": "Prijava",
      "footer.company": "Tvrtka",
      "footer.about": "O nama",
      "footer.rooms_col": "Sobe",
      "footer.layout": "Raspored",
      "footer.zagreb": "Zagreb prvo",
      "footer.stays": "Boravak",
      "footer.help_col": "Pomoć",

      "rooms.hero.title": "Osamnaest soba. Jedna kuća.",
      "rooms.hero.copy":
        "Tri kata od oko 150 m². Na svakom: šest privatnih soba, dvije kupaonice, jedna kuhinja, jedan dnevni boravak. Radna najamnina u modelu: 450 eura po sobi mjesečno, jedanaest studentskih mjeseci.",
      "rooms.hero.layout": "Raspored kata",
      "rooms.hero.stays": "Vrste boravka",

      "rooms.f1.title": "Privatna soba s ključem",
      "rooms.f1.body":
        "Krevet, stol, ormar, prozor, zaključiva vrata. Soba stoji između kreveta u domu i skupog studija. Dovoljno ozbiljna da student dovede roditelja.",
      "rooms.f1.cta": "Usporedite boravke",
      "rooms.f2.title": "Kuhinja i dnevni boravak",
      "rooms.f2.body":
        "Jedan zajednički život po katu. Nisu tri odvojena stana. Nije hostel. Šest ljudi dijeli kuhinju i boravak.",
      "rooms.f2.cta": "Natrag na kat",
      "rooms.f3.title": "Kupnja i adaptacija",
      "rooms.f3.body":
        "Preferiramo postojeće zgrade uz tramvaj i fakultete. Gradnja od nule obično premašuje budžet i zapinje na zoni i parkingu.",
      "rooms.f3.cta": "Javite se timu",

      "rooms.stats.title": "Radni brojevi (model 5.0)",
      "rooms.stats.copy": "Okvir za prvu zagrebačku kuću. Nisu jamstvo prinosa.",
      "rooms.stats.rooms": "Privatne sobe",
      "rooms.stats.floors": "Kata",
      "rooms.stats.months": "Studentskih mjeseci u bazi",
      "rooms.stats.rent": "Najamnina / soba / mjesec",

      "rooms.z1.title": "Zagreb prvo",
      "rooms.z1.body":
        "Dokazati jednu adaptiranu kuću. Tek onda lanac. Adresa ostaje otvorena dok zgrada nije pod ponudom.",
      "rooms.z1.cta": "Pitanja o lokaciji",
      "rooms.z2.title": "Popuna preko institucija",
      "rooms.z2.body":
        "Fakulteti, Erasmus i slični kanali. Prvo ZSEM, zatim ostali. Osnova je studentska godina, ne kratki turistički boravak.",
      "rooms.z2.cta": "Vrste boravka",
      "rooms.z3.title": "Mali tim",
      "rooms.z3.body":
        "Najviše četiri do pet ključnih ljudi. Tri su već poznata. Vlasnički postotci ostaju otvoreni dok se društvo ne formira.",
      "rooms.z3.cta": "Kontakt",

      "rooms.who.title": "Za koga su sobe",
      "rooms.who.copy": "Studenti iz Zagreba, dolasci u grad i razmjene.",
      "rooms.tab.local": "Lokalni studenti",
      "rooms.tab.new": "Novi u Zagrebu",
      "rooms.tab.erasmus": "Razmjena / Erasmus",
      "rooms.tile.year": "Akademska godina",
      "rooms.tile.year.body": "Stabilan boravak kroz studentsku godinu. Privatna soba na zajedničkom katu.",
      "rooms.tile.tram": "Uz tramvaj",
      "rooms.tile.tram.body": "Središnji Zagreb i tramvajski dijelovi, uključujući Novi Zagreb.",
      "rooms.tile.house": "Kuća, ne hostel",
      "rooms.tile.house.body": "Cimeri na katu. Nema turističkog turnusa u osnovnom modelu.",
      "rooms.tile.desk": "Stol spreman",
      "rooms.tile.desk.body": "Krevet, stol, ormar, ključ, dnevno svjetlo.",
      "rooms.tile.meet": "Život na katu",
      "rooms.tile.meet.body": "Zajednički prostori za ljude koji dijele semestar.",
      "rooms.tile.city": "Do fakulteta",
      "rooms.tile.city.body": "Blizu tramvaja i sveučilišta. Putovanje ostaje kratko.",
      "rooms.tile.term": "Jasan termin",
      "rooms.tile.term.body": "Boravak računat na studentske mjesece. Prikladno za razmjenu.",
      "rooms.tile.en": "Pomoć na engleskom",
      "rooms.tile.en.body": "Uvod i podrška za međunarodne studente u Zagrebu.",
      "rooms.tile.mou": "Fakultetski partneri",
      "rooms.tile.mou.body": "Rezervacije preko ustanova. ZSEM prvi, zatim ostali.",

      "rooms.plans.title": "Vrste boravka",
      "rooms.plans.copy":
        "Radni paketi dok zgrada nije zaključana. Konačni uvjeti slijede nakon kupnje i adaptacije.",
      "rooms.plan.term": "Godina",
      "rooms.plan.term.price": "Akademska godina",
      "rooms.plan.term.1": "Privatna soba",
      "rooms.plan.term.2": "Kuhinja i dnevni boravak",
      "rooms.plan.term.3": "Jedanaest studentskih mjeseci",
      "rooms.plan.sem": "Semestar",
      "rooms.plan.sem.price": "Jedan semestar",
      "rooms.plan.sem.1": "Privatna soba",
      "rooms.plan.sem.2": "Pristup katu",
      "rooms.plan.sem.3": "Fleksibilnije useljenje",
      "rooms.plan.ex": "Razmjena",
      "rooms.plan.ex.price": "Erasmus / razmjena",
      "rooms.plan.ex.1": "Namještena soba",
      "rooms.plan.ex.2": "Pomoć pri dolasku",
      "rooms.plan.ex.3": "Kanal preko fakulteta",
      "rooms.plan.early": "Rana lista",
      "rooms.plan.early.price": "Prije otvaranja",
      "rooms.plan.early.1": "Lista interesa",
      "rooms.plan.early.2": "Prioritet prvih soba",
      "rooms.plan.early.3": "Obavijest o otvaranju",
      "rooms.plan.partner": "Fakultetski blok",
      "rooms.plan.partner.price": "Sporazum s ustanovom",
      "rooms.plan.partner.1": "Blok soba",
      "rooms.plan.partner.2": "Imenovana ustanova",
      "rooms.plan.partner.3": "Usklađena operacija",
      "rooms.plan.selected": "Odabrano",
      "rooms.cta.title": "Prva zagrebačka kuća",
      "rooms.cta.body":
        "Prikupljamo milijun eura za kupnju i adaptaciju prve kuće, s malim operativnim jastukom. Cilj: kontrolirati zgradu, otvoriti osamnaest soba, pokazati brojke za sljedeću.",
      "rooms.cta.continue": "Nastavite s Godina",
      "rooms.cta.talk": "Pišite nam",

      "help.hero.title": "Pitanja o TELORI?",
      "help.hero.copy":
        "Sobe, boravak, Zagreb ili investicija. Pišite. Odgovaramo.",
      "help.hero.contact": "Kontakt",
      "help.hero.faq": "Česta pitanja",

      "help.direct.title": "Tko odgovara",
      "help.direct.copy":
        "Mali tim iza prve zagrebačke kuće. Za listu interesa i fakultete najbolje je e-mail.",
      "help.card.student": "Studenti",
      "help.card.student.body":
        "Želite sobu kad se prva kuća otvori? Upišite fakultet i željeni termin.",
      "help.card.student.cta": "Na listu",
      "help.card.uni": "Fakulteti i Erasmus",
      "help.card.uni.body":
        "Sporazumi kreću od ZSEM-a, zatim ostali. Pišite ako smještate studente.",
      "help.card.uni.cta": "Partnerska pitanja",
      "help.card.inv": "Investitori i nekretnine",
      "help.card.inv.body":
        "Kapital za kupnju i adaptaciju. Partneri s podkorištenom zgradom također. Zatražite projektni paket.",
      "help.card.inv.cta": "Zatražite paket",

      "help.form.title": "Poruka",
      "help.form.copy": "Demo obrazac. Poruke ostaju u ovoj sesiji preglednika.",
      "help.form.name": "Ime",
      "help.form.email": "E-mail",
      "help.form.topic": "Tema",
      "help.form.message": "Poruka",
      "help.form.send": "Pošalji",
      "help.form.ph.name": "Vaše ime",
      "help.form.ph.email": "vi@fakultet.hr",
      "help.form.ph.message": "Što vam treba?",
      "help.form.opt": "Odaberite",
      "help.form.opt.student": "Interes za sobu",
      "help.form.opt.uni": "Fakultet / Erasmus",
      "help.form.opt.inv": "Investitor",
      "help.form.opt.prop": "Partner za zgradu",
      "help.form.opt.other": "Nešto drugo",

      "help.faq.title": "Česta pitanja",
      "help.faq.copy": "Kratki odgovori iz radnog modela prve kuće.",
      "help.faq.1.q": "Što je TELORA?",
      "help.faq.1.a":
        "Lanac studentskog smještaja koji kreće u Zagrebu. Privatne sobe na zajedničkim katovima. Jedna kuća, pa sljedeća.",
      "help.faq.2.q": "Kako izgleda kat?",
      "help.faq.2.a":
        "Oko 150 m²: šest privatnih soba, dvije kupaonice, jedna kuhinja, jedan dnevni boravak. Tri kata, osamnaest soba.",
      "help.faq.3.q": "Gdje u Zagrebu?",
      "help.faq.3.a":
        "Uz tramvaj i fakultete, uključujući Novi Zagreb. Točna adresa ostaje otvorena dok ne zaključamo zgradu.",
      "help.faq.4.q": "Je li ovo kratki turistički najam?",
      "help.faq.4.a":
        "Nije. Osnova su studentski mjeseci kroz akademsku godinu. Kratki boravak nije u osnovnom modelu ni u materijalima za investitore.",
      "help.faq.5.q": "Koliki je kapitalni krug?",
      "help.faq.5.a":
        "Milijun eura za kupnju i adaptaciju prve kuće, s malim operativnim jastukom. Gradnja od nule obično košta više.",
      "help.faq.6.q": "Kad mogu useliti?",
      "help.faq.6.a":
        "Nakon kupnje, adaptacije i upisa zgrade. Upišite se na listu i javit ćemo vam kad se sobe otvore.",
    },

    en: {
      "meta.title.home": "TELORA — Student housing in Zagreb",
      "meta.title.rooms": "TELORA — Rooms",
      "meta.title.help": "TELORA — Help",

      "lang.aria": "Language",
      "lang.bar": "Language",
      "nav.floor": "The floor",
      "nav.days": "House life",
      "nav.mates": "Housemates",
      "nav.rooms": "Rooms",
      "nav.help": "Help",
      "nav.home": "Home",
      "nav.contact": "Contact",
      "nav.faq": "FAQs",
      "nav.ask": "Ask us",
      "nav.login": "Log in",
      "nav.start": "Join the list",
      "nav.reserve": "Join the list",
      "nav.living": "Living here",
      "nav.stays": "Stays",
      "nav.menu": "Menu",

      "home.eyebrow": "Zagreb · student housing",
      "home.hero.title": "A private room on a shared floor",
      "home.hero.copy":
        "TELORA buys and adapts houses near tram lines and universities. Six private rooms, two baths, a kitchen and a living room per floor. Between a dorm bed and an expensive studio.",
      "home.hero.walk": "See the floor",
      "home.hero.rooms": "Rooms and layout",
      "home.hero.prev": "Previous",
      "home.hero.next": "Next",

      "home.hero.1.title": "A private room on a shared floor",
      "home.hero.1.copy":
        "TELORA buys and adapts houses near tram lines and universities. Six private rooms, two baths, a kitchen and a living room per floor. Between a dorm bed and an expensive studio.",
      "home.hero.2.title": "Built for the student year",
      "home.hero.2.copy":
        "Contracts run on student months. The base case is the academic year. We fill through universities and exchange offices, not short-stay listings.",
      "home.hero.3.title": "One Zagreb house first",
      "home.hero.3.copy":
        "Three floors, about 150 m² each, eighteen rooms. Prove one house. Then grow.",

      "home.film.palette": "House colours",
      "home.film.room": "Your room, your door",
      "home.film.mark": "Working mark",
      "home.film.kitchen": "Floor kitchen",
      "home.film.metal": "Metal and earth",
      "home.film.clay": "Terracotta",
      "home.film.aria": "Student house frames",

      "home.story.link": "Rooms and layout →",
      "home.story.0.eyebrow": "Living room",
      "home.story.0.title": "Shared living comes first",
      "home.story.0.body":
        "Six people live on the floor. The living room is where they meet. Daylight, a table, a sofa. This is a house, not a hotel.",
      "home.story.1.eyebrow": "Kitchen",
      "home.story.1.title": "One kitchen for the floor",
      "home.story.1.body":
        "Cook after class. Leave a note. Eat together when the week allows. A working kitchen, not a café counter.",
      "home.story.2.eyebrow": "Room",
      "home.story.2.title": "Bed, desk, wardrobe, lock",
      "home.story.2.body":
        "Every room gets a bed, a desk, a wardrobe, a window, and a lock. A parent should see the bed. You should feel the door close.",
      "home.story.3.eyebrow": "Exams",
      "home.story.3.title": "Quiet enough to study",
      "home.story.3.body":
        "The shared table becomes a study hall. Housemates nearby, without a long dorm corridor.",

      "home.ch1.eyebrow": "Location",
      "home.ch1.title": "Tram lines and universities",
      "home.ch1.body":
        "We search central Zagreb and tram-served areas, including Novi Zagreb. Exact address stays open until a building is locked.",
      "home.ch2.eyebrow": "Formula",
      "home.ch2.title": "Six rooms. One floor.",
      "home.ch2.body":
        "Working plate: about 150 m², six private rooms, two baths, one kitchen, one living room. Three floors make eighteen rooms. Buy and adapt. Not a new build.",
      "home.ch3.eyebrow": "Why",
      "home.ch3.title": "Zagreb is short on beds",
      "home.ch3.body":
        "More than 70,000 students. About 7,500 dorm beds. Private studios often run €450–€600 a month. TELORA sits in the middle: a private room in a finished house.",

      "home.stage.title": "What we show",
      "home.stage.prev": "Previous",
      "home.stage.next": "Next",
      "home.stage.ink": "Ink and terracotta",
      "home.stage.room": "Private room",
      "home.stage.forest": "Forest",
      "home.stage.clay": "Terracotta",
      "home.stage.aria": "House visuals",

      "home.mosaic.eyebrow": "Before the finished house",
      "home.mosaic.title": "Colour and early frames",
      "home.mosaic.body":
        "Until a building is bought and adapted, you see brand colours and temporary room frames. Picture order: living room, kitchen, private room.",

      "home.join.title": "Join the list for the first house.",
      "home.join.body":
        "Students, university partners, and anyone who wants notice when rooms open. Zagreb first. Then the next city.",
      "home.join.rooms": "See the rooms",
      "home.join.ask": "Write to us",

      "footer.tag": "TELORA. Student housing in Zagreb. Private rooms on shared floors.",
      "footer.explore": "Explore",
      "footer.more": "More",
      "footer.note": "Navigate",
      "footer.first": "Start",
      "footer.last": "Join",
      "footer.join": "Join",
      "footer.company": "Company",
      "footer.about": "About",
      "footer.rooms_col": "Rooms",
      "footer.layout": "Layout",
      "footer.zagreb": "Zagreb first",
      "footer.stays": "Stays",
      "footer.help_col": "Help",

      "rooms.hero.title": "Eighteen rooms. One house.",
      "rooms.hero.copy":
        "Three floors of about 150 m². On each: six private rooms, two baths, one kitchen, one living room. Working model rent: €450 per room per month across eleven student months.",
      "rooms.hero.layout": "Floor layout",
      "rooms.hero.stays": "Stay types",

      "rooms.f1.title": "A private room with a lock",
      "rooms.f1.body":
        "Bed, desk, wardrobe, window, lockable door. Between a dorm bed and a solo studio. Finished enough that a student can walk a parent through it.",
      "rooms.f1.cta": "Compare stays",
      "rooms.f2.title": "Kitchen and living room",
      "rooms.f2.body":
        "One shared life per floor. Not three separate flats. Not a hostel. Six people share the kitchen and living room.",
      "rooms.f2.cta": "Back to the floor",
      "rooms.f3.title": "Buy and adapt",
      "rooms.f3.body":
        "We prefer existing buildings near tram lines and universities. Ground-up usually breaks the budget and stalls on zoning and parking.",
      "rooms.f3.cta": "Talk to the team",

      "rooms.stats.title": "Working numbers (model 5.0)",
      "rooms.stats.copy": "Frame for the first Zagreb house. Not a yield promise.",
      "rooms.stats.rooms": "Private rooms",
      "rooms.stats.floors": "Floors",
      "rooms.stats.months": "Student months in the base case",
      "rooms.stats.rent": "Rent / room / month",

      "rooms.z1.title": "Zagreb first",
      "rooms.z1.body":
        "Prove one adapted house. Then grow a chain. Street address stays open until a building is under offer.",
      "rooms.z1.cta": "Location questions",
      "rooms.z2.title": "Fill through institutions",
      "rooms.z2.body":
        "Universities, Erasmus, and similar channels. ZSEM first, then others. Base case is the student year, not short-stay tourism.",
      "rooms.z2.cta": "Stay types",
      "rooms.z3.title": "A small team",
      "rooms.z3.body":
        "Cap of four to five key people. Three are identified. Ownership percentages stay open until the company is formed.",
      "rooms.z3.cta": "Contact",

      "rooms.who.title": "Who the rooms are for",
      "rooms.who.copy": "Local students, people moving to Zagreb, and exchange terms.",
      "rooms.tab.local": "Local students",
      "rooms.tab.new": "New to Zagreb",
      "rooms.tab.erasmus": "Exchange / Erasmus",
      "rooms.tile.year": "Academic year",
      "rooms.tile.year.body": "A private room on a shared floor for the student year.",
      "rooms.tile.tram": "On the tram",
      "rooms.tile.tram.body": "Central Zagreb and tram areas, including Novi Zagreb.",
      "rooms.tile.house": "House, not hostel",
      "rooms.tile.house.body": "Housemates on your floor. No tourist turnover in the base case.",
      "rooms.tile.desk": "Desk ready",
      "rooms.tile.desk.body": "Bed, desk, wardrobe, lock, daylight.",
      "rooms.tile.meet": "Floor life",
      "rooms.tile.meet.body": "Shared rooms for people who share a semester.",
      "rooms.tile.city": "Near campus",
      "rooms.tile.city.body": "Close to tram stops and universities. Short commute.",
      "rooms.tile.term": "Clear term",
      "rooms.tile.term.body": "Stays counted in student months. Built for exchange terms.",
      "rooms.tile.en": "Help in English",
      "rooms.tile.en.body": "Onboarding and support for international students in Zagreb.",
      "rooms.tile.mou": "University partners",
      "rooms.tile.mou.body": "Reserved places through institutions. ZSEM first, then others.",

      "rooms.plans.title": "Stay types",
      "rooms.plans.copy":
        "Working packages until a building is locked. Final terms follow purchase and adaptation.",
      "rooms.plan.term": "Year",
      "rooms.plan.term.price": "Academic year",
      "rooms.plan.term.1": "Private room",
      "rooms.plan.term.2": "Kitchen and living room",
      "rooms.plan.term.3": "Eleven student months",
      "rooms.plan.sem": "Semester",
      "rooms.plan.sem.price": "One semester",
      "rooms.plan.sem.1": "Private room",
      "rooms.plan.sem.2": "Floor access",
      "rooms.plan.sem.3": "More flexible move-in",
      "rooms.plan.ex": "Exchange",
      "rooms.plan.ex.price": "Erasmus / exchange",
      "rooms.plan.ex.1": "Furnished room",
      "rooms.plan.ex.2": "Arrival help",
      "rooms.plan.ex.3": "University channel",
      "rooms.plan.early": "Early list",
      "rooms.plan.early.price": "Before opening",
      "rooms.plan.early.1": "Interest list",
      "rooms.plan.early.2": "Priority on first rooms",
      "rooms.plan.early.3": "Opening notice",
      "rooms.plan.partner": "University block",
      "rooms.plan.partner.price": "Institution agreement",
      "rooms.plan.partner.1": "Block of rooms",
      "rooms.plan.partner.2": "Named institution",
      "rooms.plan.partner.3": "Shared operations",
      "rooms.plan.selected": "Selected",
      "rooms.cta.title": "The first Zagreb house",
      "rooms.cta.body":
        "We are raising €1,000,000 to buy and adapt the first house, with a thin ops cushion. Goal: control the building, open eighteen rooms, show numbers for the next one.",
      "rooms.cta.continue": "Continue with Year",
      "rooms.cta.talk": "Write to us",

      "help.hero.title": "Questions about TELORA?",
      "help.hero.copy":
        "Rooms, stays, Zagreb, or the raise. Write to us. We answer.",
      "help.hero.contact": "Contact",
      "help.hero.faq": "FAQs",

      "help.direct.title": "Who answers",
      "help.direct.copy":
        "The small team behind the first Zagreb house. Email works best for interest lists and universities.",
      "help.card.student": "Students",
      "help.card.student.body":
        "Want a room when the first house opens? Tell us your university and preferred term.",
      "help.card.student.cta": "Join the list",
      "help.card.uni": "Universities and Erasmus",
      "help.card.uni.body":
        "Agreements start with ZSEM, then other Zagreb schools. Write if you place students.",
      "help.card.uni.cta": "Partner questions",
      "help.card.inv": "Investors and property",
      "help.card.inv.body":
        "Equity to buy and adapt. Underused buildings welcome. Ask for the project pack.",
      "help.card.inv.cta": "Request the pack",

      "help.form.title": "Message",
      "help.form.copy": "Demo form. Messages stay in this browser session.",
      "help.form.name": "Name",
      "help.form.email": "Email",
      "help.form.topic": "Topic",
      "help.form.message": "Message",
      "help.form.send": "Send",
      "help.form.ph.name": "Your name",
      "help.form.ph.email": "you@university.hr",
      "help.form.ph.message": "What do you need?",
      "help.form.opt": "Choose one",
      "help.form.opt.student": "Room interest",
      "help.form.opt.uni": "University / Erasmus",
      "help.form.opt.inv": "Investor",
      "help.form.opt.prop": "Building partner",
      "help.form.opt.other": "Something else",

      "help.faq.title": "FAQs",
      "help.faq.copy": "Short answers from the working model for the first house.",
      "help.faq.1.q": "What is TELORA?",
      "help.faq.1.a":
        "A student housing chain that starts in Zagreb. Private rooms on shared floors. One house, then the next.",
      "help.faq.2.q": "How is a floor laid out?",
      "help.faq.2.a":
        "About 150 m²: six private rooms, two baths, one kitchen, one living room. Three floors, eighteen rooms.",
      "help.faq.3.q": "Where in Zagreb?",
      "help.faq.3.a":
        "Near tram lines and universities, including Novi Zagreb. Exact address stays open until a building is locked.",
      "help.faq.4.q": "Is this short-stay tourism?",
      "help.faq.4.a":
        "No. The base case is student months through the academic year. Short stays are not in the base model or investor materials.",
      "help.faq.5.q": "What is the raise?",
      "help.faq.5.a":
        "€1,000,000 to buy and adapt the first house, with a thin ops cushion. Building from scratch usually costs more.",
      "help.faq.6.q": "When can I move in?",
      "help.faq.6.a":
        "After we buy, adapt, and register a building. Join the list and we will tell you when rooms open.",
    },
  };

  const readStored = () => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === "en" || v === "hr") return v;
    } catch (_) {}
    return "hr";
  };

  let lang = readStored();

  const t = (key) => {
    const pack = dict[lang] || dict.hr;
    return pack[key] || dict.en[key] || key;
  };

  const apply = (next) => {
    if (next === "en" || next === "hr") lang = next;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const value = t(key);
      if (el.tagName === "TITLE") {
        el.textContent = value;
        return;
      }
      el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      if (key) el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll("[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });

    const titleKey = document.body.getAttribute("data-title-key");
    if (titleKey) document.title = t(titleKey);

    window.dispatchEvent(new CustomEvent("telora:lang", { detail: { lang } }));
  };

  const bind = () => {
    document.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang");
        if (next === "en" || next === "hr") apply(next);
      });
    });
  };

  window.TeloraI18n = {
    t,
    apply,
    bind,
    get lang() {
      return lang;
    },
    dict,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bind();
      apply(lang);
    });
  } else {
    bind();
    apply(lang);
  }
})();
