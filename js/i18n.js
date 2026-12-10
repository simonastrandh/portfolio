// Språkbyte (engelska / svenska)
//
// Engelska är originalspråket och ligger direkt i index.html. Här finns bara de svenska översättningarna.
// Element med data-i18n="nyckel" byter innehåll (HTML), och data-i18n-attr="attribut:nyckel" byter
// attribut (alt, placeholder, aria-label). De engelska texterna läses från sidan när den laddas, så det
// finns bara en källa för dem. Valet sparas i webbläsaren och används nästa gång man kommer tillbaka.
//
// main.js använder window.I18N för det som skrivs av JavaScript (felmeddelanden, ordbytet i rubriken).

(function () {
  // ---- Svenska texter för sidan (nyckel -> HTML) ----
  const SV = {
    "nav.label": "Huvudmeny",
    "nav.home": "Tillbaka till toppen",
    "nav.homepage": "Startsida",
    "nav.projects": "Projekt",
    "nav.about": "Om mig",
    "nav.contact": "Kontakt",

    "hero.title": "Design för",
    "word.0": "alla",
    "hero.lead": "UX- / UI-designer i Göteborg.",
    "hero.projects": "Se projekt",
    "talk": "Hör av dig",
    "badge.alt": "ID-kort: Simon Strandh, UX- / UI-designer",

    "rail.label": "Projekt",
    "rail.eyebrow": "Utvalda arbeten",
    "rail.title": 'Se mina <span class="rail__accent">senaste arbeten.</span>',
    "rail.counter.project": "Projekt ",
    "rail.counter.of": " av ",
    "rail.prev": "Föregående projekt",
    "rail.next": "Nästa projekt",
    "rail.scroller": "Projekt, använd piltangenterna för att bläddra",

    "tag.website": "Webbplats",
    "tag.app": "App",
    "tag.concept": "Koncept",
    "tag.internship": "Praktik",
    "card.more": "Läs mer",

    "card1.alt": "Bar Alkovs webbplats på en laptopskärm",
    "card1.date": "Maj 2026",
    "card1.text": "En restaurangupplevelse handlar om så mycket mer än bara mat och dryck. Hur kan man fånga en känsla och en atmosfär på en webbplats?",
    "card2.alt": "Två telefoner som visar Track Your Trip-notisen på låsskärmen, med buslinje, nästa hållplats och förloppsindikator",
    "card2.date": "Apr 2026",
    "card2.text": "Hur många hållplatser är det kvar tills du ska av bussen eller spårvagnen? Vad gör du om du inte ser fordonets destinationsskylt, eller om den inte fungerar?",
    "card3.alt": "En skärm och en Mac Studio som visar en Customer Connect-bild om fleet management, med logotyperna för Volvo, Renault, Mack och Prevost",
    "card3.date": "Aug – okt 2026",
    "card3.text": "Ett designsystem ger en hel plattform ett gemensamt visuellt språk. Hur bygger man ett responsivt system i Figma som skalar från mobil till dator och håller sig konsekvent på varje sida?",
    "card4.alt": "Ekopeaks webbplats på en laptopskärm, med rubriken Ekonomi och redovisning",
    "card4.date": "Okt 2026",
    "card4.text": "En tvåspråkig webbplats för en redovisningsbyrå. Hur ser man till att en ny kund, svensk- eller engelsktalande, förstår vad byrån gör och hur man når den på några sekunder?",

    "about.portrait": "Porträtt av Simon Strandh",
    "about.tag": "UX- / UI-designer · Göteborg, Sverige",
    "about.quote": "”Min kärlek till design sträcker sig till nästan allt omkring mig, från vintagekläder till bildesign. Jag inspireras ständigt av saker som balanserar stark estetik med genuin karaktär.”",
    "about.eyebrow": "Om mig",
    "about.title": 'Design som <span class="about__accent">känns bra att använda.</span>',
    "about.lead": "Jag är Simon, UX- / UI-designer i Göteborg. Jag gillar att förvandla abstrakta problem och ofärdiga idéer till något som människor faktiskt kan se, klicka på och använda.",
    "about.fact1": "UX- / UI-designer",
    "about.fact2": "Göteborg, Sverige",

    "story1.h": "Varför UX?",
    "story1.p1": "Mitt intresse för design har funnits så länge jag kan minnas. Jag har en särskild förkärlek för vintage och second hand, oavsett om det gäller kläder eller inredning. För mig är ett par jeans så mycket mer än bara ett klädesplagg. De bär på en historia och en särskild känsla.",
    "story1.p2": "Det är just kombinationen av estetik och min drivkraft att skapa verkligt värde som gjorde UX-design till ett självklart val för mig.",
    "story1.p3": "Precis som en tröja ska vara både snygg att se på och skön att ha på sig, tror jag att en digital produkt måste vara både visuellt tilltalande och enkel att använda.",
    "story2.h": "Mina styrkor",
    "story2.p1": "Mina största styrkor är min tekniska nyfikenhet och mina starka sociala färdigheter. Jag är en lösningsorienterad görare. När jag ställs inför en utmaning som jag inte vet hur jag ska lösa än tar jag initiativ till att lära mig de verktyg eller metoder som behövs.",
    "story2.p2": "Jag trivs i samarbetsinriktade miljöer och ser mig själv som en jordnära teamspelare utan ego som bidrar till en positiv teamkultur.",
    "story2.p3": "Tekniskt är jag mycket drivd och tycker verkligen om att arbeta i verktyg som Figma. Jag motiveras av att förvandla teoretiska idéer och abstrakta problem till konkreta, visuella lösningar.",

    "now.title": "Just nu",
    "now.updated": "Uppdaterad oktober 2026",
    "now1.label": "Studerar",
    "now1.meta": "Pågår",
    "now1.title": "UX-designer på IT-Högskolan i Göteborg",
    "now1.text": "Jag går fortfarande i skolan, lär mig yrket och bygger min portfolio samtidigt.",
    "now2.label": "Praktik",
    "now2.meta": "Aug – okt 2026",
    "now2.text": "Bygger ett responsivt designsystem i Figma.",

    "contact.title": 'Låt oss bygga något <span class="contact__accent">tillsammans.</span>',
    "contact.text": "Har du ett projekt i åtanke, eller vill du bara säga hej? Skicka ett meddelande så återkommer jag så snart jag kan.",
    "contact.send": "Skicka ett meddelande",
    "contact.newtab": "(öppnas i en ny flik)",
    "contact.email": "E-post",
    "contact.phone": "Telefon",
    "copy.email.label": "Kopiera e-postadress",
    "copy.phone.label": "Kopiera telefonnummer",
    "footer": "© 2026 Simon Strandh · UX- / UI-designer i Göteborg, Sverige",

    "modal.close": "Stäng",
    "modal.closeButton": "Stäng",
    "form.lead": "Berätta lite om vad du har i åtanke, så återkommer jag så snart jag kan.",
    "form.name": "Namn",
    "form.company": 'Företag <span class="field__optional">(valfritt)</span>',
    "form.topic": "Vad gäller det?",
    "topic.project": "Projekt",
    "topic.job": "Jobbmöjlighet",
    "topic.hi": "Bara säga hej",
    "form.message": "Meddelande",
    "ph.name": "Anna Svensson",
    "ph.email": "anna@exempel.se",
    "ph.company": "Företaget AB",
    "ph.message": "Hej Simon! Vi letar efter en designer till vår nya webbplats och skulle gärna höra hur du jobbar.",
    "form.note": "Ditt meddelande går direkt till min inkorg. Jag använder bara dina uppgifter för att svara.",
    "form.send": "Skicka meddelande",
    "done.title": "Meddelandet är skickat",
    "done.text": "Tack! Jag har fått ditt meddelande och återkommer så snart jag kan.",

    // Projektsidor
    "alkov.pagetitle": "Bar Alkov – Simon Strandh",
    "alkov.metadesc": "Bar Alkov: en webbplats för en bar och restaurang. Ett projekt av Simon Strandh, UX- / UI-designer i Göteborg.",
    "project.back": "Alla projekt",
    "project.factsLabel": "Projektfakta",
    "fact.role": "Roll",
    "fact.time": "Tidsperiod",
    "fact.tools": "Verktyg",
    "fact.team": "Team",
    "alkov.role": "UX/UI-designer & Art Director",
    "alkov.tools": "Figma, Claude",
    "alkov.understand1": "Jag har varit med från start och hjälpte ägarna att måla om och renovera baren. Bar Alkov drivs av två 22-åriga vänner som startar sin första restaurang. De har jobbat på restaurang och på en vingård hela sina yrkesliv, och de tycker helt enkelt att olika viner är roligt.",
    "alkov.understand2": "Det som får stället att sticka ut är servicen. De ser verkligen varenda gäst, och många av gästerna har blivit stammisar. Efter ett tag har stället, tillsammans med musiken i lokalen, fått en tydlig vibe.",
    "alkov.understand3": "Jag utgick från en identitet som redan fanns. En grafisk designer hade gjort loggan, färgerna och de handmålade illustrationerna åt ägarna, så mitt jobb var att göra den världen till en hemsida.",
    "alkov.photo1": "Gäster som äter tillsammans vid ett bord på Bar Alkov",
    "alkov.photo2": "En tallrik havskräfta på en stålbänk",
    "alkov.photo3": "En kock som anrättar små rätter i köket",
    "alkov.photoCaption": "Ögonblick inifrån Bar Alkov.",
    "alkov.explore1": "Jag pratade med ägarna om vad som var viktigast för deras gäster och bidrog med egna idéer. Två saker stack ut. Öppettiderna på Google stämmer inte alltid och alla litar inte på dem, så de måste synas på hemsidan. Många besöker dessutom sidan bara för att se menyn. Därför finns två knappar i heron som tar en direkt till menyn eller öppettiderna.",
    "alkov.explore2": "Jag hade redan gjort en version i Framer, som blev deras första sida. Den blev snygg till en början, men jag upptäckte fyra problem.",
    "alkov.explore.l1": "<strong>Det beiga</strong> var för ljust och såg nästan lite billigt ut.",
    "alkov.explore.l2": "<strong>Typsnittet i skrivmaskinsstil</strong> fungerade inte. De ojämna, mekaniska bokstäverna är tröttsamma att läsa i längre texter och kändes mer som ett gimmick än en varm bistro.",
    "alkov.explore.l3": "<strong>Jag var inlåst i Framer</strong>, kunde inte exportera någon kod, och restaurangen måste fortsätta betala för att sidan ska finnas.",
    "alkov.explore.l4": "<strong>Bordsbokning skedde via mejl.</strong> Mejlen försvann bland andra mejl och följde ingen struktur.",
    "alkov.explore3": "Därför byggde jag om sidan från grunden i kod med Claude, med nya färger, nya typsnitt och roligare animationer, som vinflaskan. Bordsbokningen är nu ett formulär där gästen väljer antal personer, datum och tid. Det skickas automatiskt till restaurangens mejl, alltid med samma upplägg, så att bokningarna sticker ut i inkorgen. Restaurangen slipper betala för en separat bokningstjänst.",
    "alkov.explore4": "Att göra om sidan blev ett extra steg, eftersom jag redan hade den i Framer. Men Framer-versionen var inte förgäves. Den gav mig goda insikter om var problemen fanns och vad som kunde utvecklas.",
    "alkov.design1": "Jag ville att sidan skulle kännas som lokalen. Den skulle vara varm, mörk och personlig. Det här är de viktigaste besluten.",
    "alkov.design.l1": "<strong>Färger.</strong> En mörk kolgrå bakgrund med vinröda accenter och mjuk kräm till texten. Mot det mörka känns krämen varm i stället för blek.",
    "alkov.design.l2": "<strong>Typsnitt.</strong> Fraunces, en varm serif, till rubriker och text, och Inter till knapparna. Det har mer karaktär än skrivmaskinstypsnittet och är lättare att läsa.",
    "alkov.design.l3": "<strong>Illustration och rörelse.</strong> Den handmålade vinflaskan följer med när man scrollar och hälls upp i en vinröd våg. Den binder ihop sektionerna och gör scrollandet till en del av upplevelsen.",
    "alkov.design.l4": "<strong>Bilder.</strong> Riktiga gäster och rätter i polaroid-liknande ramar, och ett mörkt foto i heron. Det ger en varm, lite analog känsla.",
    "alkov.design.l5": "<strong>Bokning.</strong> Tre korta steg i stället för ett långt formulär, så att det går snabbt för gästen och restaurangen får det den behöver.",
    "alkov.design.l6": "<strong>Ton.</strong> Korta, vänliga texter som ”En bistro av två vänner – för vänner”, så att sidan låter som ägarna.",
    "alkov.result1": "Resultatet är en sida där gästerna hittar det de behöver på några sekunder. Öppettider, meny och bordsbokning ligger ett klick bort, och informationen är tydlig och lätt att hitta.",
    "alkov.result2": "Vinflaskans animation blev mer än en detalj. Gäster har berättat för ägarna att de pratar om den, visar den för vänner och tänker på den efteråt. Den gör hemsidan till en del av kvällen, och till något man minns.",
    "alkov.videoAlt": "Bar Alkovs hemsida som scrollas, med vinflaskan som hälls upp i en vinröd våg",
    "alkov.videoCaption": "Scrollanimationen, där vinflaskan hälls upp i den vinröda vågen.",
    "alkov.learned1": "Bar Alkov var mitt första projekt där jag använde Claude för att bygga en hemsida. Det lärde mig att jobba med AI som ett verktyg, och inte som en ersättning för mitt eget tänkande.",
    "alkov.learned2": "Idéerna, konceptet och designen är mina. Jag använde Claude för att göra dem till kod, vilket gjorde det snabbare och enklare att komma från idé till en fungerande sida. Jag använde den inte för att få idéer, eller för att bygga något på egen hand utan en tanke bakom.",
    "alkov.learned.l1": "<strong>Börja med en tydlig idé.</strong> Ju tydligare min design och mina instruktioner var, desto bättre blev resultatet.",
    "alkov.learned.l2": "<strong>Behåll kontrollen.</strong> Jag bestämmer vad som är rätt, granskar det jag får tillbaka och ändrar det som inte känns rätt.",
    "alkov.learned.l3": "<strong>Använd AI för tempot.</strong> Det gör att jag kan lägga mer av min tid på idéerna och detaljerna som gör skillnad.",
    "tyt.challenge": "Track Your Trip är ett koncept som bara finns som en design i Figma. Jag har inte byggt appen. Idén är en pågående resa som följer med på låsskärmen, så att du alltid ser nästa hållplats och hur många hållplatser det är kvar.",
    "tyt.understand1": "Det här var ett problem jag själv hade märkt, och som vänner och människor i min närhet också klagat på.",
    "tyt.understand2": "Problemet var att Västtrafiks nuvarande app saknar ett effektivt sätt att följa en pågående resa i realtid. Det består av tre delar.",
    "tyt.understand.l1": "<strong>Man hittar resan i appen</strong>, men så fort man stänger den måste man söka upp resan på nytt.",
    "tyt.understand.l2": "<strong>På en spårvagn eller buss</strong> ser man nästa hållplats på fordonets destinationsskylt, men inte hur många hållplatser det är kvar på just sin resa.",
    "tyt.understand.l3": "<strong>Skyltarna</strong> är ibland sönder eller går av andra skäl inte att se.",
    "tyt.modesLabel": "Appens färger i ljust och mörkt läge",
    "tyt.lightAlt": "Reseaviseringen på låsskärmen i ljust läge",
    "tyt.darkAlt": "Reseaviseringen på låsskärmen i mörkt läge",
    "tyt.light": "Ljust läge",
    "tyt.dark": "Mörkt läge",
    "tyt.modesCaption": "Konceptets färger i ljust och mörkt läge.",
    "tyt.bg": "Bakgrund",
    "tyt.text": "Text",
    "tyt.secondary": "Sekundär text",
    "tyt.lines": "Linjer",
    "tyt.understand3": "Att se var bussen är live är redan en funktion i appen. Backenden finns alltså redan, vilket gör det enkelt att lägga till funktionen.",
    "tyt.understand4": "Jag följde Västtrafiks befintliga designspråk och färger, så att konceptet känns som en naturlig del av appen. Det här är färgerna jag använde.",
    "tyt.role": "UX-designer",
    "tyt.tools": "Figma",
    "tyt.explore1": "En notis är liten, så varje rad måste förtjäna sin plats. Jag gjorde ett enkelt A/B-test med vänner och klasskamrater. De fick se två versioner bredvid varandra, rösta på sin favorit och berätta varför om de ville.",
    "tyt.abLabel": "De två notisvarianterna",
    "tyt.abAltA": "Variant A: 17 min, 9 hållplatser, 4 kvar, med ett förloppsstreck från 19:05 till 19:22",
    "tyt.abAltB": "Variant B: nästa hållplats Chalmers Tvärgata, 4 hållplatser kvar, med ett förloppsstreck från 19:05 till 19:22",
    "tyt.abA": "Variant A",
    "tyt.abB": "Variant B, vald",
    "tyt.explore.l1": "<strong>Variant A</strong> visade total restid, antal hållplatser och hållplatser kvar.",
    "tyt.explore.l2": "<strong>Variant B</strong> visade nästa hållplats och hållplatser kvar. Den fick flest röster.",
    "tyt.explore.l3": "<strong>Resenärer vill främst veta var de ska av</strong> och hur många hållplatser som är kvar, så att de kan göra sig redo.",
    "tyt.explore.l4": "<strong>Restiden</strong> går att räkna ut från tiderna under strecket, och det totala antalet hållplatser spelade ingen roll.",
    "tyt.explore2": "Därför prioriterade jag nästa hållplats och tog bort den totala restiden.",
    "tyt.explore3": "Det var lätt att följa Västtrafiks designspråk, eftersom de har designresurser online med färger, ikoner och regler för hur de får användas.",
    "tyt.explore4": "Med mer tid hade jag också designat hur en sparad eller pågående resa ser ut inne i appen, inte bara som en notis.",
    "tyt.videoAlt": "Skärminspelning av konceptet Track Your Trip: en resa sparas och följs sedan på låsskärmen",
    "tyt.videoCaption": "Konceptet i användning, där en resa sparas och följs sedan på låsskärmen.",
    "tyt.design1": "En notis måste förstås direkt, så jag höll designen nära det resenärer redan känner till. Alla designval är tagna direkt från hur Västtrafiks app ser ut idag. Det här är huvudpunkterna.",
    "tyt.design.l1": "<strong>Typsnitt, färger, linjemärke och symboler</strong> kommer från Västtrafiks app.",
    "tyt.design.l2": "<strong>Förloppsstrecket och dess prickar</strong> följer stilen på resans linje i appen.",
    "tyt.design.l3": "<strong>Det finns en ljus och en mörk variant</strong>, beroende på vad din enhet använder.",
    "tyt.design.l4": "<strong>Det jag bestämde</strong> var vad som ska visas och i vilken ordning, utifrån A/B-testet.",
    "tyt.pairLabel": "Den slutliga notisen i ljust och mörkt läge",
    "tyt.finalLightAlt": "Den slutliga notisen i ljust läge: linje 61 Heden, nästa hållplats Chalmers Tvärgata, 4 hållplatser kvar",
    "tyt.finalDarkAlt": "Den slutliga notisen i mörkt läge: linje 61 Heden, nästa hållplats Chalmers Tvärgata, 4 hållplatser kvar",
    "tyt.result1": "Konceptet löser problemet genom att du kan hålla koll på din pågående resa utan att behöva leta upp den på nytt i appen, eller komma ihåg vilken tid du klev på bussen för att hitta just din resa. Med den här designen kan du spara en resa och följa den i realtid.",
    "tyt.result2": "Nästa steg är att designa hur en sparad eller pågående resa ser ut inne i appen, inte bara som en notis.",
    "tyt.learned.l1": "<strong>Att arbeta i ett befintligt designspråk.</strong> Med Västtrafiks färger, typsnitt och symboler kändes konceptet som en del av appen, och jag fick göra bra val inom en uppsättning regler i stället för att hitta på allt själv.",
    "tyt.learned.l2": "<strong>Att prioritera när utrymmet är litet.</strong> I en notis måste varje rad förtjäna sin plats. A/B-testet visade mig vad som är viktigast, nämligen var man ska av och hur många hållplatser som är kvar.",
    "eko.role": "UI- / UX-designer",
    "eko.wcag": "WCAG-anpassad",
    "eko.challenge1": "Ekopeak är en byrå som hjälper till med bokföring, lönehantering, bokslut och deklaration. De har 20 års erfarenhet och arbetar för svenska företag.",
    "eko.challenge2": "Webbplatsen skulle göra det tydligt direkt, så att alla kan ta till sig informationen, och göra det enkelt för en ny kund att ta kontakt.",
    "eko.understand1": "Tre saker stack ut när jag lärde känna byrån och dess kunder.",
    "eko.understand.l1": "<strong>Ingen prislista.</strong> Deras tidigare sida hade en, men varje kund har olika behov, så listan blev aldrig rättvisande och fick anpassas efter varje kund. Ekopeak ville därför inte ha kvar den.",
    "eko.understand.l2": "<strong>Två språk.</strong> Ekopeak har både engelsktalande och svensktalande kunder, så det var viktigt att sidan går att läsa på båda.",
    "eko.understand.l3": "<strong>Lätt att ta kontakt.</strong> Förutom att visa vilka tjänster de erbjuder skulle sidan göra det enkelt att kontakta dem.",
    "eko.understand2": "Byrån hade sedan tidigare haft kontakt med en designer, som gav dem en logga och färger att använda till sin sida. Jag använde dessa. Den blå primärfärgen används till knappar och en något mörkare blå till text, på en ljus bakgrund.",
    "eko.brandLabel": "Ekopeaks identitet",
    "eko.logoAlt": "Ekopeak Billdal ABs logga",
    "eko.brandCaption": "Logga och färger från byråns designer.",
    "eko.explore1": "Jag utgick från byråns befintliga sida och gjorde den mer modern och lättläst. Det här var huvuddelarna.",
    "eko.explore.l1": "<strong>Text på bild.</strong> Den gamla sidan hade text ovanpå bilder som var svår att läsa på grund av låg kontrast.",
    "eko.explore.l2": "<strong>Kort.</strong> Fyra kort bredvid varandra gjorde texten i dem svår att läsa, och de stack inte ut så mycket.",
    "eko.explore.l3": "<strong>Bokning.</strong> Jag ville göra det enkelt att boka ett inledande möte, så jag skapade ett formulär där man anger sitt namn och företag för att boka ett rådgivningsmöte.",
    "eko.explore2": "Jag arbetade också med text på bild i min version och ändrade färger mycket för att den skulle vara lätt att läsa mot bakgrunden. Det gav mig motivation att fokusera på tillgänglighet i det här projektet. All text har tydlig kontrast mot sin bakgrund.",
    "eko.explore3": "Jag började också med något jag inte gjort så mycket tidigare, nämligen att lära mig hur man tar sig fram på en sida med bara tangentbordet eller en skärmläsare. Jag anpassade sidan så att den går att navigera i en logisk ordning med enbart tangentbord.",
    "eko.compareLabel": "Tjänstekorten på den gamla och den nya sidan",
    "eko.oldSite": "Gamla sidan",
    "eko.newSite": "Nya sidan",
    "eko.oldAlt": "Den gamla sidan: fyra tjänstekort bredvid varandra, med ett foto och centrerad grå text i varje",
    "eko.newAlt": "Den nya sidan: fyra tjänstekort i ett rutnät på två gånger två, med ikoner, rubriker och korta listor",
    "eko.design1": "Jag behöll det byrån ville säga men ändrade hur det visas, så att det är lugnt, tydligt och lättläst.",
    "eko.design.l1": "<strong>Kontrast.</strong> Mörkt marinblå rubrik och blå underrubrik på ljus bakgrund, i stället för text på ett rörigt foto.",
    "eko.design.l2": "<strong>En lugnare bild.</strong> En blå glasbyggnad ligger bakom texten utan att konkurrera med den.",
    "eko.design.l3": "<strong>Tydliga val.</strong> Två knappar på sidan och en i menyn för att boka en fri rådgivning.",
    "eko.design.l4": "<strong>Förtroende direkt.</strong> Tre korta punkter under bilden, bland annat 20 års erfarenhet.",
    "eko.heroLabel": "Startsidan på den gamla och den nya sidan",
    "eko.heroOldAlt": "Den gamla startsidan: mörk text och kontaktuppgifter över ett foto av en laptop på ett skrivbord",
    "eko.heroNewAlt": "Den nya startsidan: rubrik och två knappar över en blå glasbyggnad, med meny och tre förtroendepunkter",
    "eko.result1": "Resultatet är en modern sida som är lätt att läsa och lätt att ta sig fram på, med tydlig kontrast och en logisk ordning för den som bara använder tangentbord eller skärmläsare.",
    "eko.result2": "En besökare kan se byråns tjänster, förstå hur det går till att bli kund och boka en fri rådgivning med ett kort formulär.",
    "eko.videoAlt": "Ekopeaks nya hemsida på en laptopskärm",
    "eko.videoCaption": "Ekopeaks nya hemsida på en laptop.",
    "eko.learned1": "Jag lärde mig att se till att en sida går att tabba sig igenom, och att testa den med en skärmläsare. Jag använde den som är inbyggd i min Mac. Jag hade aldrig använt en skärmläsare tidigare och brukar sällan tabba mig igenom en sida, så det här var en god insikt.",
    "eko.learned2": "I framtiden vill jag gärna sitta ner med någon som har ett synfel eller liknande och använder en skärmläsare varje dag. Jag vill se hur de faktiskt använder den och prata om de problem de ofta stöter på.",
    "vol.role": "UX-designer",
    "vol.tools": "Figma, Zeroheight, Adobe Customer Journey Analytics",
    "vol.team": "Designsystemteamet",
    "vol.internship1": "Jag gjorde min praktik på Digital Services inom Volvo Group, där jag arbetade med Customer Connect som en del av designsystemteamet.",
    "vol.work1": "Min huvuduppgift var att göra det enkelt för en design att vara responsiv i Figma, utifrån de breakpoints som redan fanns.",
    "vol.work2": "Breakpoints ska inte bara synas på webben. Man ska också kunna växla mellan dem i sin egen Figma-design.",
    "vol.work3": "Jag hjälpte också till att uppdatera komponenter i vårt komponentbibliotek, och jag skapade plugins för att fixa buggar i Figma eller göra andra delar av arbetet enklare.",
    "vol.how1": "Jag satt med på alla teamets möten, och vi jobbade i sprintar.",
    "vol.ch.l2": "<strong>Ett stort bolag.</strong> Det fanns många interna system och termer jag inte kände till. Jag kom in i det relativt snabbt, och kollegor bekräftade att man får låta det ta tid och att man lär sig med tiden.",
    "vol.ch.l3": "<strong>Nya verktyg.</strong> Jag hade inte jobbat med slots i Figma tidigare, och jag hade aldrig använt Adobe Customer Journey Analytics, ett verktyg för att läsa av kunddata.",
    "vol.ch.l4": "<strong>Att ta reda på saker.</strong> Jag tog reda på saker själv, först och främst genom att fråga. När det inte fanns någon att fråga läste jag på om allt möjligt, bland annat interna dokumentationer.",
    "vol.le.l1": "<strong>Lita på dig själv.</strong> Det här var min första upplevelse av arbetslivet, och jag upptäckte snabbt att jag kunde mer än jag trodde. Kollegor och handledare bekräftade det tidigt.",
    "vol.le.l2": "<strong>Låt det ta tid.</strong> Man behöver inte kunna allt på en gång, och man lär sig med tiden.",
    "vol.le.l5": "<strong>Att jobba internationellt.</strong> Att arbeta på ett så internationellt företag, och att nästan bara prata engelska på jobbet, var nytt för mig och jag lärde mig mycket av det.",
    "vol.le.l3": "<strong>Arbetet är cirkulärt.</strong> I UX har arbetet aldrig riktigt ett slut. Mina användare var andra UX-designers som behövde ett bra sätt att ändra sin design för att se den på olika enheter. Varje gång jag kände mig färdig och testade fick jag nya insikter från användare om hur man kan förbättra något.",
    "vol.le.l4": "<strong>Testa på användare.</strong> Bara för att jag själv tycker något är logiskt betyder det inte att användarna gör det. Det är okej att designa efter en egen tes, men om man märker att den inte fungerar är det viktigt att släppa idén och lyssna på vad användaren faktiskt söker.",
    "vol.pagetitle": "Volvo Group – Simon Strandh",
    "vol.metadesc": "Volvo Group: en praktik där jag byggde ett responsivt designsystem i Figma. Av Simon Strandh, UX- / UI-designer i Göteborg.",
    "vol.h.internship": "Praktiken",
    "vol.h.work": "Det här jobbade jag med",
    "vol.h.challenges": "Utmaningar",
    "vol.hint.internship": "Skriv 2–3 meningar om praktiken. Var var den, vilket team kom du till och vad var målet för din period?",
    "vol.hint.work": "Beskriv vad du faktiskt gjorde. Vilka delar av designsystemet byggde du och vad var din roll? Kolla först vad du får visa.",
    "cg.pagetitle": "Common Ground – Simon Strandh",
    "cg.metadesc": "Common Ground: ett konceptuellt varumärkesprojekt för en arkitektbyrå. Av Simon Strandh, UX- / UI-designer i Göteborg.",
    "card5.alt": "En betongkub med Common Grounds symbol gjuten som relief, på alvarmarken på Gotland",
    "card5.date": "Nov 2026",
    "card5.text": "Common Ground ritar inte bara hus, de ritar möten. Hur ger man en arkitektbyrå en identitet som är lika tydlig och lika hållbar som husen den bygger?",
    "tag.branding": "Branding",
    "cg.role": "Varumärkesdesigner",
    "cg.tools": "Illustrator",
    "cg.ch1": "Common Ground är en påhittad arkitektbyrå i Stockholm med 25 medarbetare. De ritar hållbara kontor och offentliga byggnader i ärliga, lokala material. Det här är ett konceptprojekt.",
    "cg.ch2": "Problemet är inte kvaliteten, det är synligheten. Med byråns egna ord, “våra byggnader sticker ut, inte vårt brand”.",
    "cg.ch3": "Uppdraget blev därför att ge Common Ground en identitet som är lika tydlig och lika hållbar som husen de bygger.",
    "cg.u1": "Jag började med briefen och med vem byrån konkurrerar med.",
    "cg.u.l1": "<strong>Briefen.</strong> Jag skrev tio frågor om byrån. Eftersom hela projektet är ett koncept och byrån inte finns på riktigt svarade jag själv på dem, för att få en tydlig bild av vilka de är och vart vi ska sikta.",
    "cg.u.l2": "<strong>Tre ord.</strong> Jag tog själv fram tre ord som beskriver bolaget, modig, långlivad och gemenskap. I branding-processen fungerade de som ett filter för varje beslut, så att jag hela tiden gick åt rätt håll.",
    "cg.u.l3": "<strong>Konkurrenterna.</strong> White, Skälsö, Tengbom, Kjellander Sjöberg och Snøhetta. Skälsö Arkitekter, en gotländsk studio med rå och platsnära arkitektur, ligger närmast i uttryck. Det största problemet är inte en annan byrå utan ett vanligt sätt att bygga, totalentreprenader där arkitekten väljs på pris och ingen frågar dem som ska använda huset.",
    "cg.u.l4": "<strong>Platsen.</strong> Hela projektet är inspirerat av Bungenäs på Gotland, ett gammalt kalkbrott och militärområde som har blivit en plats att leva på. Det är rått, kargt och tidlöst, och ett bevis på att man kan bygga vidare på det som redan finns.",
    "cg.e1": "Jag började brett och slutade med att leta efter en enda form som säger både arkitektur och möten. Hela processen finns i videon längre ner.",
    "cg.e.l1": "<strong>Berg.</strong> Bergsformer och bergslinjer. En idé jag hade svårt att släppa, med många fina former men som aldrig blev helt 100 %. Många skisser kändes mer som friluftsmärken än en arkitektbyrå.",
    "cg.e.l2": "<strong>Bokstäver.</strong> Jag försökte lägga in C:et och G:et i bland annat bergsformer och runt varandra. Många kändes som byggfirmor, men jag började komma närmare rätt riktning. Till slut hittade jag en logga byggd av bokstäverna, mer om den längre ner.",
    "cg.e.l3": "<strong>För abstrakt eller för generiskt.</strong> Vissa märken sa ingenting och vissa kunde vara vem som helst. Jag behövde en logotyp som sa både arkitektbyrå och vad för sorts byrå de är.",
    "cg.processLabel": "Sex skisser från processen",
    "cg.p1": "En skiss med anteckningen “för abstrakt?”",
    "cg.p2": "Ett berg med anteckningen “för generiskt?”",
    "cg.p3": "Ett berg med ett C och ett G",
    "cg.p4": "Ett hus med fönster i tunna linjer",
    "cg.p5": "C och G i perspektiv med anteckningen “blir en kub?”",
    "cg.p6": "Kuben vriden 13 grader",
    "cg.processCaption": "Stillbilder ur processvideon, från första skisserna till kuben.",
    "cg.d1": "Kuben med C och G blev symbolen.",
    "cg.d.l1": "<strong>Kuben.</strong> En volym, en byggnad och en stadig grund att stå på.",
    "cg.d.l2": "<strong>Hörnet.</strong> Där två väggar och två former möts.",
    "cg.d.l3": "<strong>C + G.</strong> På framsidan har vi ett C, för Common. Som i rätt vinkel fortsätter runt hörnet och sluter sig till spetsen av ett G, för Ground.",
    "cg.d2": "Två ord blir en form och två väggar blir ett möte. Det är sloganen “Vi ritar inte bara hus, vi ritar möten” i en symbol.",
    "cg.logosLabel": "Common Grounds logotyp i sina versioner",
    "cg.logosAlt": "Common Grounds logotyp i sina versioner. Den primära logotypen i mörkbrunt på kalksten, den negativa logotypen i kalksten på mörkbrunt, och symbolen på Östersjöblått och på betonggrått.",
    "cg.logosCaption": "Den primära logotypen, den negativa versionen och symbolen ensam.",
    "cg.d3": "Färgerna kommer från Bungenäs. De är inspirerade av materialet i området. Bland annat kalksten, betong, Östersjön och tall. Det ger en lugn grund med en mörk struktur och intressanta accentfärger.",
    "cg.c1": "Kalksten",
    "cg.c1r": "Bakgrund",
    "cg.c2": "Betong",
    "cg.c2r": "Huvudfärg, ytor",
    "cg.c3": "Tjärat trä",
    "cg.c3r": "Text och logotyp",
    "cg.c4": "Silvrat trä",
    "cg.c4r": "Linjer, stödtext",
    "cg.c5": "Rost",
    "cg.c5r": "Accent, värme",
    "cg.c6": "Östersjön",
    "cg.c6r": "Accent, data",
    "cg.c7": "Havsdis",
    "cg.c7r": "Lugna ytor",
    "cg.c8": "Tall",
    "cg.c8r": "Accent, natur",
    "cg.coloursLabel": "Common Grounds färger",
    "cg.d4": "Typografin hänger ihop på samma sätt, med en familj i två bredder och två stödjande typsnitt.",
    "cg.f1.name": "Archivo Expanded",
    "cg.f1.sample": "COMMON GROUND",
    "cg.f1.desc": "Logotyp och korta rubriker i versaler. Bred och låg, som en liggande volym.",
    "cg.f1.spec": "24–48 pt / 32–64 px · radavstånd 100 % · +5 %",
    "cg.f2.name": "Archivo",
    "cg.f2.sample": "Vi ritar möten.",
    "cg.f2.desc": "Rubriker. Samma familj som logotypen, i normal bredd.",
    "cg.f2.spec": "H1 36 pt / 48 px · H2 20 pt / 28 px · radavstånd 105 %",
    "cg.f3.name": "IBM Plex Mono",
    "cg.f3.sample": "128 kg CO₂e/m² · BYGGT 2027",
    "cg.f3.desc": "Etiketter, mått och öppen klimatdata, som anteckningar på en ritning.",
    "cg.f3.spec": "8–9 pt / 12–14 px · radavstånd 130 % · +4 %",
    "cg.f4.name": "Inter",
    "cg.f4.sample": "Varje byggnad börjar i marken den står på.",
    "cg.f4.desc": "Brödtext och längre texter.",
    "cg.f4.spec": "10 pt / 16–18 px · radavstånd 150 % · 0 %",
    "cg.typeLabel": "Common Grounds typsnitt",
    "cg.d5": "Alla tre är Google Fonts och open source, så de är fria att använda och lätta för byrån att ta över.",
    "cg.r1": "Resultatet är Common Ground, en symbol och en identitet som visar vad byrån står för. Videon visar vägen från de första skisserna till den färdiga logotypen.",
    "cg.r2": "Identiteten är gjord för att användas, inte bara för att hänga på väggen. Samma symbol finns i betong, glas, papper, metall och silikon.",
    "cg.videoLabel": "Processvideon, från första skiss till färdig logotyp",
    "cg.videoCaption": "Från första skiss till färdig logotyp. Sätt på ljudet.",
    "cg.h.use": "I bruk",
    "cg.use.cube": "En betongkub på alvarmarken på Gotland, med symbolen gjuten som relief",
    "cg.use.glass": "Byråns entré med symbolen frostad i glasdörren",
    "cg.use.concrete": "Entrén med namnet på glaset och symbolen gjuten i betong bredvid dörren",
    "cg.use.cover": "Omslaget till magasinet “Platser vi delar”, med logotypen på ett foto av en bunker på Bungenäs",
    "cg.use.spread": "Ett uppslag i magasinet, med symbolen som en stor kontur bakom texten",
    "cg.useCaption": "Symbolen i sin mest bokstavliga form, gjuten i betong, och i magasinet där varje projekt får en egen röst men en gemensam signatur.",
    "cg.h.keep": "Saker man behåller",
    "cg.keep.pens": "Två pennor där loggan går över kanten",
    "cg.keep.helmet": "En blå hjälm för byggplatsen med symbolen fram",
    "cg.keep.holder": "En pennhållare i betong med symbolen gjuten i",
    "cg.keep.seed": "En frökub med vildblommor från Gotland, kallad “Plantera en plats”",
    "cg.keep.ice": "En isbitsform och isbitar med symbolen",
    "cg.keep.tape": "Ett måttband där bandet kommer ut ur loggan",
    "cg.keepCaption": "Det man delar ut i stället för ett visitkort. Samma symbol i metall, betong, papper och silikon, och saker man faktiskt behåller.",
    "cg.h.digital": "Digitalt",
    "cg.cursorLabel": "Kuben vrids mot muspekaren",
    "cg.cursorCaption": "Ett digitalt koncept där kuben följer muspekaren och vrids mot den, som en byggnad man går runt. Den skulle kunna leva på byråns startsida.",
    "cg.l.l1": "<strong>Testa allt.</strong> Får man en idé är det viktigt att få ut den ur huvudet och prova den.",
    "cg.l.l2": "<strong>Spara varje idé.</strong> Även om den inte är 100 % bra kan en liten del av den ofta bli något att bygga vidare på.",
    "cg.l.l5": "<strong>Våga släppa en idé.</strong> Gå vidare i stället för att köra fast på en idé bara för att man själv gillar den, särskilt om den inte passar varumärket.",
    "cg.l.l3": "<strong>Låt briefen styra.</strong> När varje val går att koppla tillbaka till briefen är det lättare att förklara och försvara.",
    "cg.l.l4": "<strong>En symbol, många former.</strong> En enkel, stark form fungerar i betong, glas, papper och på skärm, så identiteten blir använd och inte bara visad.",
    "eko.pagetitle": "Ekopeak AB – Simon Strandh",
    "eko.metadesc": "Ekopeak AB: en tvåspråkig webbplats för en redovisningsbyrå. Ett projekt av Simon Strandh, UX- / UI-designer i Göteborg.",
    "eko.hint.challenge": "Skriv 2–3 meningar om bakgrunden: vem är Ekopeak, vem är webbplatsen till för och vilket problem ville du lösa?",
    "eko.step1.hint": "Vad tog du reda på om byrån och dess kunder? Möten, den befintliga sidan, konkurrenter, referenser?",
    "eko.hint.result": "Visa den färdiga webbplatsen. Vad gör den för nya kunder, och för byrån?",
    "tyt.pagetitle": "Track Your Trip – Simon Strandh",
    "tyt.metadesc": "Track Your Trip: ett appkoncept som visar hur många hållplatser som är kvar på bussen eller spårvagnen. Ett projekt av Simon Strandh, UX- / UI-designer i Göteborg.",
    "tyt.hint.challenge": "Skriv 2–3 meningar om bakgrunden: vem är appen till för och vilket problem ville du lösa?",
    "tyt.step1.hint": "Vad tog du reda på om resenärerna och deras resor? Intervjuer, observationer, referenser?",
    "tyt.hint.result": "Visa den färdiga designen. Vad gör den för resenären?",
    "alkov.bookingAlt": "Det nya bokningsformuläret på Bar Alkovs hemsida, steg 1 av 3: antal gäster och datum",
    "alkov.bookingCaption": "Det nya bokningsformuläret i tre steg, med sällskap och datum, tid och uppgifter.",
    "alkov.brandLabel": "Bar Alkovs identitet",
    "alkov.logoAlt": "Bar Alkovs logga",
    "alkov.colours": "Färger",
    "alkov.brandCaption": "Logga, färger och handmålade illustrationer av ägarnas grafiska designer.",
    "alkov.challenge1": "Bar Alkov är en bistro på Järntorget i Göteborg, som drivs av två vänner, Alvin och Moritz. Sedan den öppnade våren 2026 har den blivit en varm och avslappnad mötesplats med god mat, bra vin och en skara stamgäster. Utmaningen var att göra en hemsida som fångar den stämningen, så att stamgästerna känner igen sig och nya gäster känner sig välkomna redan innan de går in genom dörren.",
    "alkov.challenge2": "Jag ville att sidan skulle kännas som en kväll på Alkov, inte som en lista med öppettider. Jag designade den i Figma med en varm, mörk stämning, ett djupt vinrött, handritade illustrationer, bilder på riktiga gäster och en vänlig ton i texterna. Det praktiska, menyn, öppettiderna och bordsbokningen, ligger alltid ett klick bort.",
    "alkov.team": "Själv",
    "hint.role": "Lägg till din roll",
    "hint.tools": "Lägg till verktygen du använde",
    "hint.team": "Själv eller i grupp?",
    "case.challenge": "Utmaningen",
    "case.process": "Processen",
    "case.result": "Resultatet",
    "case.learned": "Det här lärde jag mig",
    "hint.challenge": "Skriv 2–3 meningar om bakgrunden: vem är Bar Alkov, vem är webbplatsen till för och vilket problem ville du lösa?",
    "step1.title": "Förstå",
    "step2.title": "Utforska",
    "step3.title": "Designa",
    "step1.hint": "Vad tog du reda på om stället och gästerna? Intervjuer, besök, referenser, en moodboard?",
    "step2.hint": "Skisser, wireframes och idéer. Vad provade du, och vad slängde du?",
    "step3.hint": "De viktigaste besluten: färger, typsnitt, bilder, struktur. Varför ser det ut och känns det som det gör?",
    "figure.add": "Lägg till bild",
    "hint.result": "Visa den färdiga webbplatsen. Vad gör den för gästerna, och för baren?",
    "hint.learned": "Några ärliga meningar med dina egna ord: vad fungerade, vad skulle du göra annorlunda och vad tar du med dig?",
    "next.title": "Vill du se mer?",
    "next.projects": "Fler projekt",
  };

  // ---- Texter som skrivs av JavaScript ----
  const UI = {
    en: {
      title: "Simon Strandh – UI / UX designer",
      description: "Portfolio of Simon Strandh, UX / UI Designer in Gothenburg, Sweden.",
      langLabel: "EN, switch language to Swedish",
      langChanged: "Language changed to English.",
      words: ["everyone", "empathy", "connection", "impact"],
      errName: "Please tell me your name.",
      errEmail: "Please enter a valid email address.",
      errMessage: "Please write a message.",
      sending: "Sending…",
      send: "Send message",
      notConnected: "The form isn't connected yet, so your message wasn't sent.",
      failed: "Something went wrong and your message wasn't sent.",
      network: "I couldn't reach the server, so your message wasn't sent.",
      alsoEmail: " You can also email me directly at ",
      sentTitle: "Message sent",
      sentText: "Thanks, {first}! Your message is on its way to my inbox. I'll reply to {email} as soon as I can.",
      copied: "Copied",
      copyFailed: "Press Ctrl/Cmd + C",
      copiedEmail: "Email address copied",
      copiedPhone: "Phone number copied",
    },
    sv: {
      title: "Simon Strandh – UX- / UI-designer",
      description: "Portfolio för Simon Strandh, UX- / UI-designer i Göteborg.",
      langLabel: "SV, byt språk till engelska",
      langChanged: "Språket är ändrat till svenska.",
      words: ["alla", "människor", "vardagen", "dig"],
      errName: "Berätta vad du heter.",
      errEmail: "Fyll i en giltig e-postadress.",
      errMessage: "Skriv ett meddelande.",
      sending: "Skickar…",
      send: "Skicka meddelande",
      notConnected: "Formuläret är inte kopplat än, så ditt meddelande skickades inte.",
      failed: "Något gick fel och ditt meddelande skickades inte.",
      network: "Jag kunde inte nå servern, så ditt meddelande skickades inte.",
      alsoEmail: " Du kan också mejla mig direkt på ",
      sentTitle: "Meddelandet är skickat",
      sentText: "Tack, {first}! Ditt meddelande är på väg till min inkorg. Jag svarar till {email} så snart jag kan.",
      copied: "Kopierat",
      copyFailed: "Tryck Ctrl/Cmd + C",
      copiedEmail: "E-postadressen kopierades",
      copiedPhone: "Telefonnumret kopierades",
    },
  };

  // ---- De engelska texterna läses från sidan ----
  const EN = {};
  const EN_ATTR = {};
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.dataset.i18n;
    if (!(key in EN)) EN[key] = el.innerHTML;
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
    el.dataset.i18nAttr.split(";").forEach(function (pair) {
      const parts = pair.split(":");
      const attr = parts[0].trim();
      const key = parts[1].trim();
      if (!(key in EN_ATTR)) EN_ATTR[key] = el.getAttribute(attr);
    });
  });

  const metaDescription = document.querySelector('meta[name="description"]');
  const langLabel = document.getElementById("lang-label");
  const langToggle = document.getElementById("lang-toggle");
  const status = document.querySelector("[data-lang-status]");
  let lang = "en";

  function apply(next, announce) {
    lang = next;
    const dict = next === "sv" ? SV : EN;
    const attrDict = next === "sv" ? SV : EN_ATTR;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.dataset.i18n;
      el.innerHTML = key in dict ? dict[key] : EN[key];
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        const parts = pair.split(":");
        const key = parts[1].trim();
        el.setAttribute(parts[0].trim(), key in attrDict ? attrDict[key] : EN_ATTR[key]);
      });
    });

    document.documentElement.lang = next;
    // Startsidan använder UI-texterna. Projektsidor har egna (data-i18n på <title> och <meta>) och styr dem själva.
    if (!document.querySelector("title[data-i18n]")) document.title = UI[next].title;
    if (metaDescription && !metaDescription.hasAttribute("data-i18n-attr")) metaDescription.setAttribute("content", UI[next].description);
    if (langLabel) langLabel.textContent = next.toUpperCase();
    if (langToggle) langToggle.setAttribute("aria-label", UI[next].langLabel);
    try { sessionStorage.setItem("lang", next); } catch (e) {}

    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: next } }));

    // Skärmläsare får veta att språket har bytts
    if (announce && status) {
      status.textContent = "";
      setTimeout(function () { status.textContent = UI[next].langChanged; }, 50);
    }
  }

  window.I18N = {
    get lang() { return lang; },
    // Text som skrivs av JavaScript: t("sentText", { first: "Anna" })
    t: function (key, vars) {
      let text = UI[lang][key];
      if (text === undefined) text = UI.en[key];
      if (vars && typeof text === "string") {
        Object.keys(vars).forEach(function (name) { text = text.split("{" + name + "}").join(vars[name]); });
      }
      return text;
    },
    words: function () { return UI[lang].words.slice(); },
  };

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      apply(lang === "en" ? "sv" : "en", true);
    });
  }

  // Engelska är standard varje gång man kommer in på sidan. Ett val av svenska gäller bara under det här besöket
  // (sessionStorage), så att det följer med mellan sidorna men inte sparas till nästa gång. Ett gammalt sparat val rensas.
  try { localStorage.removeItem("lang"); } catch (e) {}
  let saved = null;
  try { saved = sessionStorage.getItem("lang"); } catch (e) {}
  if (saved === "sv") apply("sv", false);
})();
