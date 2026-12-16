/**
 * Dáta pre kalendár "Dnes v rocku".
 *
 * Každá udalosť je jeden objekt v poli EVENTS nižšie:
 *
 *   {
 *     month: 7,                 // mesiac udalosti, 1 - 12
 *     day: 25,                  // deň v mesiaci, 1 - 31
 *     year: 1980,               // rok, v ktorom sa udalosť stala
 *     type: "album",            // typ udalosti, jeden z kľúčov v EVENT_TYPES nižšie (určuje skupinu a ikonu)
 *     title: "AC/DC",           // nepovinné: krátky nadpis (kapela, osoba, album...)
 *     text: "Vyšiel album Back in Black."   // popis udalosti
 *   },
 *
 * Poradie udalostí nie je dôležité, kalendár ich zoradí podľa roku.
 * Medzi objektmi nezabudni na čiarku. Pri jednom dni môže byť udalostí viac.
 * Dni, ku ktorým tu nie je žiadna udalosť, zostanú v kalendári bez bodky.
 *
 * Údaje (hlavne dátumy) si pred pridaním over, napr. na Wikipédii alebo na stránke kapely.
 */

// Typy udalostí: kľúč (používa sa v EVENTS) -> nadpis skupiny a ikona.
// Udalosti jedného dňa sa v kalendári zoskupia podľa typu a skupiny idú v tomto poradí.
// Môžeš pridať aj vlastné typy, napr. festival: { label: "Festivaly", icon: "🎪" }.
export const EVENT_TYPES = {
    narodenie: { label: "Narodenia", icon: "🎂" },
    umrtie: { label: "Úmrtia", icon: "✝" },
    album: { label: "Albumy", icon: "💿" },
    skladba: { label: "Skladby", icon: "🎵" },
    koncert: { label: "Koncerty", icon: "🎤" },
    ine: { label: "Zaujímavosti", icon: "✨" }
};

export default [
    // { month: 1, day: 1, year: 1970, type: "ine", title: "Názov", text: "Popis udalosti." },

    // december
    { month: 12, day: 2, year: 2023, type: "koncert", title: "KISS", text: "Skupina Kiss ukončila po päťdesiatich rokoch kariéry rozlúčkové turné End of the Road posledným koncertom v newyorskej Madison Square Garden. Po koncerte predstavili svojich digitálnych avatarov." },
    { month: 12, day: 3, year: 1948, type: "narodenie", title: "Ozzy Osbourne", text: "Narodil sa Ozzy Osbourne, spevák skupiny Black Sabbath, ktorá patrí medzi priekopníkov heavy metalu. Neskôr mal úspešnú sólovú kariéru a získal prezývku Princ temnoty. Zomrel 22. júla 2025." },
    { month: 12, day: 3, year: 1965, type: "album", title: "The Beatles", text: "Vo Veľkej Británii vyšiel šiesty štúdiový album The Beatles Rubber Soul. Obsahuje skladby ako Norwegian Wood, Michelle alebo In My Life a kritici ho považujú za zlom, v ktorom kapela prešla od jednoduchého popu k vyspelejšiemu skladaniu." },
    { month: 12, day: 4, year: 1971, type: "ine", title: "Deep Purple", text: "Počas koncertu Franka Zappu v kasíne vo švajčiarskom Montreux vystrelil jeden z fanúšikov zo svetlice do stropu a budova zhorela. Deep Purple, ktorí tam chceli nahrávať album Machine Head, dym nad Ženevským jazerom opísali v skladbe Smoke on the Water, ktorej úvodný riff patrí k najslávnejším gitarovým riffom všetkých čias." },
    { month: 12, day: 6, year: 1968, type: "album", title: "The Rolling Stones", text: "Vyšiel album Beggars Banquet od The Rolling Stones. Po psychedelickom predchodcovi sa kapela vrátila ku koreňom v bluese a rocku a na albume sú skladby Sympathy for the Devil a Street Fighting Man. Jeho vydanie sa o niekoľko mesiacov oddialilo kvôli sporu o pôvodný obal." },
    { month: 12, day: 7, year: 1948, type: "narodenie", title: "Pavol Hammel", text: "Narodil sa Pavol Hammel, slovenský spevák, gitarista a skladateľ. Je zakladateľom a lídrom skupiny Prúdy a patrí medzi najvýraznejšie osobnosti slovenskej rockovej scény." },
    { month: 12, day: 8, year: 1976, type: "album", title: "Eagles", text: "Vyšiel piaty štúdiový album skupiny Eagles Hotel California. Bol to ich prvý album s gitaristom Joeom Walshom a titulná skladba získala cenu Grammy za nahrávku roka. Album sa stalo jedným z najpredávanejších albumov všetkých čias." },
    { month: 12, day: 8, year: 1980, type: "umrtie", title: "John Lennon", text: "Spoluzakladateľa skupiny The Beatles Johna Lennona zastrelili pred jeho bytovým domom v New Yorku, mal 40 rokov. Stalo sa to krátko po vydaní jeho albumu Double Fantasy, ktorým sa po päťročnej pauze vrátil k hudbe." },
    { month: 12, day: 10, year: 1976, type: "album", title: "Queen", text: "Vo Veľkej Británii vyšiel piaty štúdiový album skupiny Queen A Day at the Races. Nadväzuje na úspešný album A Night at the Opera a obsahuje skladbu Somebody to Love, ktorá sa stala jedným z ich najväčších hitov." },
    { month: 12, day: 10, year: 2007, type: "koncert", title: "Led Zeppelin", text: "Preživší členovia Led Zeppelin sa spojili s Jasonom Bonhamom, synom zosnulého bubeníka Johna Bonhama, a odohrali pamätný koncert v londýnskej O2 Arene na počesť Ahmeta Erteguna, spoluzakladateľa vydavateľstva Atlantic Records. O lístky sa uchádzalo vyše 20 miliónov ľudí, čo je svetový rekord v záujme o lístky na koncert. Bol ich posledným spoločným koncertom" },
    { month: 12, day: 14, year: 1973, type: "narodenie", title: "Peter Hrivňák (Kuko)", text: "Narodil sa Peter Hrivňák, známy ako Kuko, spevák a spoluzakladateľ slovenskej kapely Horkýže Slíže. Kapelu založil v roku 1992 v Nitre s Máriom Sabom a dnes patrí medzi najobľúbenejšie rockové kapely na Slovensku aj v Česku." },
    { month: 12, day: 20, year: 1945, type: "narodenie", title: "Peter Criss", text: "Narodil sa Peter Criss, pôvodný bubeník skupiny Kiss. S kapelou hral od jej vzniku v roku 1973 a spieval aj jej baladu Beth, ktorá sa stala jej prvým veľkým hitom v USA." },
    { month: 12, day: 23, year: 1964, type: "narodenie", title: "Eddie Vedder", text: "Narodil sa Eddie Vedder, spevák skupiny Pearl Jam. Skupina s ním vydala v roku 1991 debutový album Ten, ktorý z nej urobil jednu z ikon grungeovej scény. Vedder nahral aj hudbu k filmu Into the Wild." },
    { month: 12, day: 26, year: 1963, type: "narodenie", title: "Lars Ulrich", text: "Narodil sa Lars Ulrich, dánsky bubeník a spoluzakladateľ skupiny Metallica. Kapelu založil v roku 1981 v Los Angeles s Jamesom Hetfieldom a stala sa jednou z najúspešnejších metalových skupín vôbec." },
    { month: 12, day: 28, year: 2015, type: "umrtie", title: "Lemmy Kilmister", text: "Zomrel Lemmy Kilmister, zakladateľ, basgitarista a spevák skupiny Motörhead, štyri dni po svojich 70. narodeninách. Skupina je známa najmä skladbou Ace of Spades z roku 1980 a Lemmy bol symbolom rýchleho a hlasného rocku." },
    { month: 12, day: 31, year: 1952, type: "ine", title: "Chuck Berry", text: "Klavirista Johnnie Johnson si na Silvestra najal 26-ročného Chucka Berryho ako náhradného gitaristu na poslednú chvíľu. Berry však ešte ďalšie roky pracoval cez deň ako kaderník a po večeroch hral po kluboch, kým sa nestal hviezdou, ktorú dnes nazývame otcom rock 'n' rollu." },
    { month: 12, day: 31, year: 1973, type: "koncert", title: "AC/DC", text: "Austrálska hardrocková kapela AC/DC odohrala svoj úplne prvý koncert na Silvestra v klube Chequers v Sydney. Z kapely, ktorú založili bratia Malcolm a Angus Youngovci, sa neskôr stali jedni z najúspešnejších rockových umelcov na svete." },
    { month: 12, day: 31, year: 1973, type: "koncert", title: "Journey", text: "Americká rocková kapela Journey mala svoj debut na Silvestra v sále Winterland Ballroom v San Franciscu. Neskôr sa preslávila hitmi ako Don't Stop Believin'." },
    { month: 12, day: 31, year: 2015, type: "koncert", title: "Mötley Crüe", text: "Glam-metalové ikony Mötley Crüe odohrali v Los Angeles svoj údajne posledný koncert a podpísali zmluvu, že už nikdy nebudú koncertovať. Napriek tomu sa vrátili a v roku 2022 vyrazili na štadiónové turné." },
];
