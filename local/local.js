/* Profito Local: private-on-device search-link builder and opt-in email drafts. */
(() => {
  'use strict';
  const words = {
    en: {
      navHome:'Home',navMeasure:'Photo Measure',navExplore:'Explore local',language:'Language',browserTranslateTip:'Need another language? Use your browser’s Translate page feature.',
      eyebrow:'Community discovery · public beta',headline:'Find what matters near you.',
      lead:'Local tradespeople, makers, independent shops, farm shops and neighbourhood initiatives. Search real places using an established map — and help shape what Profito builds next.',
      badgeFree:'Free to explore',badgeOpen:'No account needed',badgePrivate:'No hidden tracking',
      searchLabel:'Search existing places',searchTitle:'What are you looking for?',
      searchIntro:'Choose a category and area. Your search opens on Google Maps. Profito does not pretend to own or rank the results.',
      categoryLabel:'Category',areaLabel:'Town or neighbourhood',keywordLabel:'Anything specific? (optional)',
      keywordPlaceholder:'e.g. tomatoes, carpenter, bakery',
      catTrades:'Builders & trades',catFarm:'Farm shops & growers',catProduce:'Fresh local produce',
      catShops:'Independent shops & makers',catRepair:'Repairs & reuse',catCommunity:'Community organisations',catMarkets:'Local markets',
      searchButton:'Prepare Google Maps search',mapsButton:'Open results on Google Maps',
      searchHint:'Enter an area; the search stays in your browser until you open Google Maps.',
      searchReady:'Search is ready. Select the link to open Google Maps.',searchInvalid:'Enter a town or neighbourhood (at least two characters).',
      searchPrivacy:"Your area and keywords are not saved or sent to Profito. Google receives the query only after you follow its link, under Google's terms and privacy policy. Results are provided by Google, not verified by Profito.",
      participateLabel:'Build a useful local network',
      joinTitle:'Want your business to be considered for a future directory?',
      joinIntro:'Are you a local craftsperson, farmer, producer, independent shop or community organiser? Tell us what people should be able to find. We are collecting ideas, not operating a live member directory yet.',
      businessLabel:'Public business or group name',businessTypeLabel:'What do you offer?',publicAreaLabel:'Public service area (not your home address)',
      businessPlaceholder:'Business or group',publicAreaPlaceholder:'Brentford / West London',
      permission:'I own this business or have permission to suggest its public details.',
      suggestButton:'Prepare an email suggestion',suggestReady:'Email draft requested. Please review and send it in your mail app; nothing has been submitted by Profito.',
      suggestInvalid:'Complete the name, public area and permission checkbox.',
      suggestPrivacy:'Nothing is sent or stored automatically. Your email app opens a draft that you must send yourself. Do not include private home addresses, passwords or financial details. Sending a suggestion does not create an account or guarantee a listing. We use any email you send to review and respond to your suggestion; request deletion or correction at profito.systems@gmail.com.',
      emailDirect:'Or email Profito directly',aboutTitle:'One local network, built with residents',
      aboutText:'This is a free discovery preview, not a marketplace for purchases, bookings or payments. Business profiles, verified owner submissions and moderated listings are being considered. Tell us what works and what is missing using the feedback button.',
      safety:'Please check businesses independently before buying or hiring. Food sales may require applicable registrations and allergen information; Profito is not taking orders or listing unverified sellers.',
      footerText:'Local people, useful tools, practical ideas.'
    },
    pl: {
      navHome:'Strona główna',navMeasure:'Miarka',navExplore:'Lokalnie',language:'Język',browserTranslateTip:'Potrzebujesz innego języka? Użyj funkcji tłumaczenia strony w przeglądarce.',
      eyebrow:'Lokalne wyszukiwanie · wersja testowa',headline:'Znajdź to, czego potrzebujesz w okolicy.',
      lead:'Fachowcy, rękodzielnicy, niezależne sklepy, gospodarstwa, lokalne produkty i inicjatywy. Szukaj istniejących miejsc na sprawdzonej mapie i wpływaj na dalszy rozwój Profito.',
      badgeFree:'Bez opłat',badgeOpen:'Bez zakładania konta',badgePrivate:'Bez ukrytego śledzenia',
      searchLabel:'Wyszukaj istniejące miejsca',searchTitle:'Czego szukasz?',
      searchIntro:'Wybierz kategorię i okolicę. Wyniki otwierają się w Google Maps. Profito nie tworzy własnych ocen ani fikcyjnej listy firm.',
      categoryLabel:'Kategoria',areaLabel:'Miasto lub okolica',keywordLabel:'Czego dokładnie? (opcjonalnie)',
      keywordPlaceholder:'np. pomidory, stolarz, piekarnia',
      catTrades:'Budowlanka i fachowcy',catFarm:'Gospodarstwa i sklepy farmerskie',catProduce:'Świeże lokalne produkty',
      catShops:'Małe sklepy i rękodzieło',catRepair:'Naprawy i ponowne użycie',catCommunity:'Organizacje społeczne',catMarkets:'Lokalne targowiska',
      searchButton:'Przygotuj wyszukiwanie na mapie',mapsButton:'Otwórz wyniki w Google Maps',
      searchHint:'Podaj okolicę. Profito nie wysyła zapytania do Google, dopóki nie otworzysz linku.',
      searchReady:'Wyszukiwanie gotowe. Kliknij link, aby otworzyć Google Maps.',searchInvalid:'Podaj miejscowość lub okolicę (co najmniej dwa znaki).',
      searchPrivacy:'Okolica i słowa kluczowe nie są zapisywane ani wysyłane do Profito. Google otrzyma zapytanie dopiero po otwarciu linku — zgodnie z własnymi zasadami. Wyniki pochodzą z Google, nie są weryfikowane przez Profito.',
      participateLabel:'Budujemy przydatną lokalną społeczność',
      joinTitle:'Chcesz zaproponować swoją firmę do przyszłego katalogu?',
      joinIntro:'Jesteś fachowcem, rolnikiem, wytwórcą, prowadzisz sklep lub lokalną inicjatywę? Powiedz nam, jak ludzie powinni móc Cię znaleźć. Zbieramy pomysły — katalog z kontami użytkowników jeszcze nie działa.',
      businessLabel:'Publiczna nazwa firmy lub grupy',businessTypeLabel:'Co oferujesz?',publicAreaLabel:'Obszar działania (bez adresu domowego)',
      businessPlaceholder:'Firma lub grupa',publicAreaPlaceholder:'Brentford / zachodni Londyn',
      permission:'Jestem właścicielem tej firmy lub mam zgodę na zgłoszenie jej publicznych danych.',
      suggestButton:'Przygotuj e-mail ze zgłoszeniem',suggestReady:'Poproszono o otwarcie szkicu. Sprawdź i wyślij go samodzielnie w poczcie; Profito niczego automatycznie nie przesłało.',
      suggestInvalid:'Podaj nazwę, publiczną okolicę i zaznacz potwierdzenie upoważnienia.',
      suggestPrivacy:'Formularz nie zapisuje ani nie wysyła danych automatycznie. Otwiera szkic wiadomości, który samodzielnie wysyłasz. Nie podawaj prywatnego adresu domu, haseł ani danych finansowych. Zgłoszenie nie zakłada konta ani nie gwarantuje wpisu. Wiadomości używamy do rozpatrzenia zgłoszenia i odpowiedzi; o usunięcie lub poprawienie danych możesz poprosić pod adresem profito.systems@gmail.com.',
      emailDirect:'Lub napisz bezpośrednio do Profito',aboutTitle:'Jedna lokalna społeczność, tworzona z mieszkańcami',
      aboutText:'To bezpłatne wyszukiwanie testowe, nie platforma zakupów, rezerwacji ani płatności. Rozważamy weryfikowane zgłoszenia właścicieli i moderowany katalog. Zgłaszaj pomysły lub błędy przez przycisk opinii.',
      safety:'Samodzielnie sprawdzaj firmy przed zakupem lub zatrudnieniem. Sprzedaż żywności może wymagać rejestracji i informacji o alergenach. Profito nie przyjmuje zamówień ani nie publikuje niezweryfikowanych sprzedawców.',
      footerText:'Ludzie z okolicy, przydatne narzędzia, praktyczne pomysły.'
    },
    de: {
      "navHome": "Startseite",
      "navMeasure": "Fotomessung",
      "navExplore": "Lokal entdecken",
      "language": "Sprache",
      "browserTranslateTip": "Eine andere Sprache? Verwenden Sie die Übersetzungsfunktion Ihres Browsers.",
      "eyebrow": "Lokale Entdeckung · öffentliche Beta",
      "headline": "Finden Sie, was Sie in Ihrer Nähe brauchen.",
      "lead": "Lokale Handwerker, Hersteller, unabhängige Läden, Hofläden und Nachbarschaftsinitiativen. Suchen Sie echte Orte auf einer etablierten Karte und gestalten Sie die weitere Entwicklung von Profito mit.",
      "badgeFree": "Kostenlos entdecken",
      "badgeOpen": "Kein Konto erforderlich",
      "badgePrivate": "Keine versteckte Nachverfolgung",
      "searchLabel": "Bestehende Orte suchen",
      "searchTitle": "Was suchen Sie?",
      "searchIntro": "Wählen Sie eine Kategorie und einen Ort. Die Suche öffnet Google Maps. Profito betreibt oder bewertet die Suchergebnisse nicht.",
      "categoryLabel": "Kategorie",
      "areaLabel": "Ort oder Stadtteil",
      "keywordLabel": "Etwas Bestimmtes? (optional)",
      "keywordPlaceholder": "z. B. Tomaten, Tischler, Bäckerei",
      "catTrades": "Bau und Handwerk",
      "catFarm": "Hofläden und Erzeuger",
      "catProduce": "Frische lokale Produkte",
      "catShops": "Unabhängige Läden und Handwerk",
      "catRepair": "Reparatur und Wiederverwendung",
      "catCommunity": "Gemeinnützige Organisationen",
      "catMarkets": "Lokale Märkte",
      "searchButton": "Google-Maps-Suche vorbereiten",
      "mapsButton": "Ergebnisse in Google Maps öffnen",
      "searchHint": "Geben Sie einen Ort ein. Die Suche bleibt im Browser, bis Sie Google Maps öffnen.",
      "searchReady": "Die Suche ist bereit. Öffnen Sie den Link zu Google Maps.",
      "searchInvalid": "Geben Sie einen Ort oder Stadtteil mit mindestens zwei Zeichen ein.",
      "searchPrivacy": "Ort und Suchbegriffe werden weder gespeichert noch an Profito gesendet. Google erhält die Anfrage erst beim Öffnen des Links, gemäß seinen Nutzungsbedingungen und Datenschutzregeln. Die Ergebnisse stammen von Google und werden nicht von Profito geprüft.",
      "participateLabel": "Ein nützliches lokales Netzwerk aufbauen",
      "joinTitle": "Soll Ihr Betrieb für ein künftiges Verzeichnis berücksichtigt werden?",
      "joinIntro": "Sind Sie Handwerker, Landwirt, Hersteller, Ladeninhaber oder organisieren Sie eine lokale Initiative? Teilen Sie uns mit, was Menschen finden sollen. Wir sammeln Ideen; ein Mitgliederverzeichnis ist noch nicht in Betrieb.",
      "businessLabel": "Öffentlicher Name des Betriebs oder der Gruppe",
      "businessTypeLabel": "Was bieten Sie an?",
      "publicAreaLabel": "Öffentliches Tätigkeitsgebiet (keine Privatadresse)",
      "businessPlaceholder": "Betrieb oder Gruppe",
      "publicAreaPlaceholder": "Brentford / West London",
      "permission": "Ich bin Inhaber dieses Betriebs oder darf seine öffentlichen Angaben vorschlagen.",
      "suggestButton": "E-Mail-Vorschlag vorbereiten",
      "suggestReady": "Ein E-Mail-Entwurf wurde angefordert. Prüfen und versenden Sie ihn selbst in Ihrer Mail-App; Profito hat nichts übermittelt.",
      "suggestInvalid": "Geben Sie den Namen und das öffentliche Gebiet an und bestätigen Sie die Berechtigung.",
      "suggestPrivacy": "Nichts wird automatisch gesendet oder gespeichert. Ihre Mail-App öffnet einen Entwurf, den Sie selbst versenden. Keine privaten Wohnadressen, Passwörter oder Finanzdaten angeben. Ein Vorschlag erstellt kein Konto und garantiert keinen Eintrag. Wir verwenden Ihre E-Mail zur Prüfung und Antwort; Löschung oder Berichtigung können Sie unter profito.systems@gmail.com verlangen.",
      "emailDirect": "Oder direkt an Profito schreiben",
      "aboutTitle": "Ein lokales Netzwerk mit den Menschen vor Ort",
      "aboutText": "Diese kostenlose Vorschau dient der Entdeckung, nicht Käufen, Buchungen oder Zahlungen. Unternehmensprofile, geprüfte Eigentümervorschläge und moderierte Einträge werden erwogen. Nutzen Sie die Feedback-Funktion für Ideen und Fehler.",
      "safety": "Prüfen Sie Betriebe eigenständig vor einem Kauf oder Auftrag. Lebensmittelverkauf kann Registrierungen und Allergeninformationen erfordern; Profito nimmt keine Bestellungen an und listet keine ungeprüften Verkäufer.",
      "footerText": "Menschen vor Ort, nützliche Werkzeuge, praktische Ideen."
    },
    fr: {
      "navHome": "Accueil",
      "navMeasure": "Mesure photo",
      "navExplore": "Découvrir à proximité",
      "language": "Langue",
      "browserTranslateTip": "Besoin d’une autre langue ? Utilisez la fonction de traduction de votre navigateur.",
      "eyebrow": "Découverte locale · bêta publique",
      "headline": "Trouvez ce qui compte près de chez vous.",
      "lead": "Artisans, producteurs, commerces indépendants, magasins à la ferme et initiatives de quartier. Recherchez des lieux réels sur une carte existante et participez à l’évolution de Profito.",
      "badgeFree": "Découverte gratuite",
      "badgeOpen": "Aucun compte nécessaire",
      "badgePrivate": "Aucun suivi caché",
      "searchLabel": "Rechercher des lieux existants",
      "searchTitle": "Que recherchez-vous ?",
      "searchIntro": "Choisissez une catégorie et une zone. La recherche s’ouvre dans Google Maps. Profito ne possède ni ne classe les résultats.",
      "categoryLabel": "Catégorie",
      "areaLabel": "Ville ou quartier",
      "keywordLabel": "Une précision ? (facultatif)",
      "keywordPlaceholder": "ex. tomates, menuisier, boulangerie",
      "catTrades": "Bâtiment et artisans",
      "catFarm": "Magasins à la ferme et producteurs",
      "catProduce": "Produits frais locaux",
      "catShops": "Commerces indépendants et créateurs",
      "catRepair": "Réparation et réemploi",
      "catCommunity": "Associations locales",
      "catMarkets": "Marchés locaux",
      "searchButton": "Préparer la recherche Google Maps",
      "mapsButton": "Ouvrir les résultats dans Google Maps",
      "searchHint": "Indiquez une zone ; la recherche reste dans votre navigateur jusqu’à l’ouverture de Google Maps.",
      "searchReady": "La recherche est prête. Ouvrez le lien Google Maps.",
      "searchInvalid": "Indiquez une ville ou un quartier (au moins deux caractères).",
      "searchPrivacy": "Votre zone et vos mots-clés ne sont ni enregistrés ni envoyés à Profito. Google reçoit la requête uniquement lorsque vous ouvrez son lien, selon ses conditions et sa politique de confidentialité. Les résultats viennent de Google et ne sont pas vérifiés par Profito.",
      "participateLabel": "Construire un réseau local utile",
      "joinTitle": "Souhaitez-vous proposer votre activité pour un futur annuaire ?",
      "joinIntro": "Vous êtes artisan, agriculteur, producteur, commerçant indépendant ou responsable d’une initiative locale ? Dites-nous ce que les habitants devraient pouvoir trouver. Nous recueillons des idées ; aucun annuaire de membres n’est encore en service.",
      "businessLabel": "Nom public de l’entreprise ou du groupe",
      "businessTypeLabel": "Que proposez-vous ?",
      "publicAreaLabel": "Zone d’activité publique (pas votre adresse personnelle)",
      "businessPlaceholder": "Entreprise ou groupe",
      "publicAreaPlaceholder": "Brentford / ouest de Londres",
      "permission": "Je suis propriétaire de cette activité ou autorisé à proposer ses informations publiques.",
      "suggestButton": "Préparer une suggestion par e-mail",
      "suggestReady": "Brouillon demandé. Vérifiez-le et envoyez-le vous-même dans votre messagerie ; Profito n’a rien transmis.",
      "suggestInvalid": "Renseignez le nom, la zone publique et la case d’autorisation.",
      "suggestPrivacy": "Rien n’est envoyé ni enregistré automatiquement. Votre messagerie ouvre un brouillon à envoyer vous-même. N’incluez ni adresse personnelle, ni mot de passe, ni données financières. Une suggestion ne crée pas de compte et ne garantit pas une inscription. Nous utilisons votre message pour l’examiner et y répondre ; demandez sa suppression ou correction à profito.systems@gmail.com.",
      "emailDirect": "Ou écrire directement à Profito",
      "aboutTitle": "Un réseau local construit avec les habitants",
      "aboutText": "Cet aperçu gratuit sert à découvrir des lieux, pas à acheter, réserver ou payer. Des profils professionnels, des propositions vérifiées et un annuaire modéré sont envisagés. Signalez vos idées ou problèmes via le bouton de retour.",
      "safety": "Vérifiez les entreprises indépendamment avant tout achat ou engagement. La vente alimentaire peut nécessiter des enregistrements et des informations sur les allergènes ; Profito ne prend pas de commandes et ne référence pas de vendeurs non vérifiés.",
      "footerText": "Des gens du quartier, des outils utiles, des idées pratiques."
    },
    es: {
      "navHome": "Inicio",
      "navMeasure": "Medición por foto",
      "navExplore": "Explorar cerca de ti",
      "language": "Idioma",
      "browserTranslateTip": "¿Necesitas otro idioma? Usa la función de traducción de tu navegador.",
      "eyebrow": "Descubrimiento local · beta pública",
      "headline": "Encuentra lo que necesitas cerca de ti.",
      "lead": "Profesionales, artesanos, comercios independientes, tiendas de granja e iniciativas de barrio. Busca lugares reales en un mapa existente y ayuda a definir el futuro de Profito.",
      "badgeFree": "Exploración gratuita",
      "badgeOpen": "Sin necesidad de cuenta",
      "badgePrivate": "Sin seguimiento oculto",
      "searchLabel": "Buscar lugares existentes",
      "searchTitle": "¿Qué buscas?",
      "searchIntro": "Elige una categoría y una zona. La búsqueda se abre en Google Maps. Profito no posee ni clasifica los resultados.",
      "categoryLabel": "Categoría",
      "areaLabel": "Ciudad o barrio",
      "keywordLabel": "¿Algo concreto? (opcional)",
      "keywordPlaceholder": "p. ej. tomates, carpintero, panadería",
      "catTrades": "Construcción y profesionales",
      "catFarm": "Tiendas de granja y productores",
      "catProduce": "Productos frescos locales",
      "catShops": "Comercios independientes y artesanos",
      "catRepair": "Reparación y reutilización",
      "catCommunity": "Organizaciones comunitarias",
      "catMarkets": "Mercados locales",
      "searchButton": "Preparar búsqueda en Google Maps",
      "mapsButton": "Abrir resultados en Google Maps",
      "searchHint": "Introduce una zona; la búsqueda permanece en tu navegador hasta abrir Google Maps.",
      "searchReady": "La búsqueda está lista. Abre el enlace de Google Maps.",
      "searchInvalid": "Introduce una ciudad o barrio de al menos dos caracteres.",
      "searchPrivacy": "Tu zona y palabras clave no se guardan ni se envían a Profito. Google recibe la consulta solo cuando abres su enlace, según sus condiciones y política de privacidad. Los resultados proceden de Google y Profito no los verifica.",
      "participateLabel": "Crear una red local útil",
      "joinTitle": "¿Quieres proponer tu negocio para un futuro directorio?",
      "joinIntro": "¿Eres artesano, agricultor, productor, comerciante independiente u organizador local? Cuéntanos qué deberían poder encontrar los vecinos. Recogemos ideas; aún no hay un directorio de miembros activo.",
      "businessLabel": "Nombre público del negocio o grupo",
      "businessTypeLabel": "¿Qué ofreces?",
      "publicAreaLabel": "Zona pública de servicio (no tu domicilio)",
      "businessPlaceholder": "Negocio o grupo",
      "publicAreaPlaceholder": "Brentford / oeste de Londres",
      "permission": "Soy titular de este negocio o tengo permiso para proponer sus datos públicos.",
      "suggestButton": "Preparar sugerencia por correo electrónico",
      "suggestReady": "Se ha solicitado un borrador. Revísalo y envíalo tú mismo desde tu correo; Profito no ha enviado nada.",
      "suggestInvalid": "Completa el nombre, la zona pública y la casilla de autorización.",
      "suggestPrivacy": "Nada se envía ni se guarda automáticamente. Tu aplicación de correo abre un borrador que debes enviar tú. No incluyas domicilios privados, contraseñas ni datos financieros. La sugerencia no crea una cuenta ni garantiza una publicación. Usamos tu correo para revisar y responder; solicita su eliminación o corrección en profito.systems@gmail.com.",
      "emailDirect": "O escribe directamente a Profito",
      "aboutTitle": "Una red local creada con los vecinos",
      "aboutText": "Esta vista previa gratuita sirve para descubrir lugares, no para comprar, reservar ni pagar. Se están considerando perfiles profesionales, propuestas verificadas y un directorio moderado. Usa el botón de comentarios para compartir ideas o errores.",
      "safety": "Comprueba los negocios por tu cuenta antes de comprar o contratar. La venta de alimentos puede exigir registros e información sobre alérgenos; Profito no acepta pedidos ni publica vendedores no verificados.",
      "footerText": "Gente local, herramientas útiles, ideas prácticas."
    }
  };
  const queries = {
    trades:'builders tradespeople',farm:'farm shop local growers',produce:'local fresh produce',
    shops:'independent shops artisans',repair:'repair services reuse',
    community:'community organisations',markets:'local market'
  };
  const $ = (id) => document.getElementById(id);
  const supportedLanguage = (value) => { const code = String(value || '').toLowerCase().split('-')[0]; return Object.hasOwn(words, code) ? code : null; };
  let lang = (navigator.languages || [navigator.language]).map(supportedLanguage).find(Boolean) || 'en';
  const parameters = new URLSearchParams(location.search);
  const requested = parameters.get('lang');
  const countries = {GB:'United Kingdom',PL:'Poland',DE:'Germany',FR:'France',ES:'Spain'};
  const areas = {GB:'Brentford',PL:'Warszawa',DE:'Berlin',FR:'Paris',ES:'Madrid'};
  const countryLabels = {en:'Country',pl:'Kraj',de:'Land',fr:'Pays',es:'País'};
  const zones = { 'Europe/London':'GB','Europe/Warsaw':'PL','Europe/Berlin':'DE','Europe/Busingen':'DE','Europe/Paris':'FR','Europe/Madrid':'ES','Atlantic/Canary':'ES' };
  const requestedCountry = parameters.get('country');
  const browserCountry = String(navigator.language || '').split('-').pop().toUpperCase();
  let zoneCountry;
  try { zoneCountry = zones[Intl.DateTimeFormat().resolvedOptions().timeZone]; } catch (error) { /* locale fallback */ }
  let country = Object.hasOwn(countries, requestedCountry) ? requestedCountry : zoneCountry || (Object.hasOwn(countries, browserCountry) ? browserCountry : 'GB');
  $('localArea').value = areas[country];
  if (supportedLanguage(requested)) lang = supportedLanguage(requested);
  const searchStatus = $('localSearchStatus');
  const suggestStatus = $('localSuggestStatus');
  const mapLink = $('localMapsLink');
  function translate() {
    document.documentElement.lang = lang;
    document.title = 'Profito Local — ' + words[lang].headline;
    $('localLanguage').value = lang;
    $('localCountryLabel').textContent = countryLabels[lang];
    document.querySelector('.local-header .logo').setAttribute('aria-label', 'Profito Systems · ' + words[lang].navHome);
    document.querySelector('.local-header nav').setAttribute('aria-label', words[lang].navExplore);
    $('localArea').placeholder = areas[country];
    $('localBusinessArea').placeholder = areas[country];
    $('localCountry').value = country;
    let displayNames;
    try { displayNames = new Intl.DisplayNames([lang], {type:'region'}); } catch (error) { /* English names remain available */ }
    for (const option of $('localCountry').options) option.textContent = displayNames ? displayNames.of(option.value) : countries[option.value];
    const suggestions = {GB:['Brentford','Ealing','Hounslow','Isleworth','Chiswick','Hanwell','Perivale','Hayes'],PL:['Warszawa','Kraków','Wrocław','Poznań'],DE:['Berlin','Hamburg','München','Köln'],FR:['Paris','Lyon','Marseille','Lille'],ES:['Madrid','Barcelona','Valencia','Sevilla']};
    $('localAreas').replaceChildren(...suggestions[country].map(value => { const option = document.createElement('option'); option.value = value; return option; }));
    for (const element of document.querySelectorAll('[data-t]')) {
      const text = words[lang][element.dataset.t];
      if (typeof text === 'string') element.textContent = text;
    }
    for (const input of document.querySelectorAll('[data-t-placeholder]')) {
      if (input.id !== 'localBusinessArea') input.placeholder = words[lang][input.dataset.tPlaceholder];
    }
    if (mapLink.hidden) searchStatus.textContent = words[lang].searchHint;
    else searchStatus.textContent = words[lang].searchReady;
    if (suggestStatus.dataset.state === 'ready') suggestStatus.textContent = words[lang].suggestReady;
    $('localLanguage').setAttribute('aria-label', words[lang].language);
    const query = '?lang=' + encodeURIComponent(lang) + '&country=' + encodeURIComponent(country);
    for (const link of document.querySelectorAll('a[href^="../"]')) {
      if (link.getAttribute('href').startsWith('../miarka/')) link.href = '../miarka/' + query;
      else if (/^\.\.\/(?:\?|$)/.test(link.getAttribute('href'))) link.href = '../' + query;
    }
  }
  $('localLanguage').addEventListener('change', (event) => {
    lang = supportedLanguage(event.target.value) || 'en';
    translate();
  });
  $('localCountry').addEventListener('change', (event) => {
    if (!Object.hasOwn(countries, event.target.value)) return;
    const oldArea = areas[country];
    country = event.target.value;
    if (!$('localArea').value.trim() || $('localArea').value === oldArea) $('localArea').value = areas[country];
    mapLink.hidden = true; mapLink.removeAttribute('href');
    translate();
  });
  for (const id of ['localArea','localKeyword','localCategory']) {
    $(id).addEventListener('input', () => {
      mapLink.hidden = true;
      mapLink.removeAttribute('href');
      searchStatus.textContent = words[lang].searchHint;
    });
  }
  $('localSearchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const area = $('localArea').value.trim().replace(/\s+/g,' ');
    const keyword = $('localKeyword').value.trim().replace(/\s+/g,' ');
    const category = $('localCategory').value;
    if (area.length < 2 || area.length > 70 || keyword.length > 70 || !Object.hasOwn(queries,category)) {
      mapLink.hidden = true;
      searchStatus.textContent = words[lang].searchInvalid;
      return;
    }
    const categoryKey = 'cat' + ({trades:'Trades',farm:'Farm',produce:'Produce',shops:'Shops',repair:'Repair',community:'Community',markets:'Markets'})[category];
    const query = [lang === 'en' ? queries[category] : words[lang][categoryKey],keyword,area,countries[country]].filter(Boolean).join(' ');
    mapLink.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
    mapLink.hidden = false;
    searchStatus.textContent = words[lang].searchReady;
  });
  $('localSuggestForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = $('localBusinessName').value.trim().replace(/\s+/g,' ');
    const area = $('localBusinessArea').value.trim().replace(/\s+/g,' ');
    const category = $('localBusinessType').value;
    if (name.length < 2 || area.length < 2 || !Object.hasOwn(queries,category) || !$('localAuthorised').checked) {
      suggestStatus.textContent = words[lang].suggestInvalid;
      return;
    }
    const subject = 'Profito Local — suggested future directory listing';
    const body = [
      'Public business/group: '+name,
      'Category: '+words.en['cat'+({trades:'Trades',farm:'Farm',produce:'Produce',shops:'Shops',repair:'Repair',community:'Community',markets:'Markets'})[category]],
      'Public service area: '+area,
      'Country: '+countries[country],
      'Owner/authorised representative: yes',
      'Please review this suggestion. No account or listing has been created.',
      'Please reply if any other public details are needed.'
    ].join('\n');
    suggestStatus.dataset.state = 'ready';
    suggestStatus.textContent = words[lang].suggestReady;
    location.href = 'mailto:profito.systems@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  translate();
})();
