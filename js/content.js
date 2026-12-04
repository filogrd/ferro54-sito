/* Ferro 54.0 · tutti i testi del sito in italiano e inglese.
   Per cambiare un testo modifica qui: ogni voce ha { it, en }. */
window.F54 = window.F54 || {};

F54.copy = {
  ui: {
    proto: { it: 'Prototipo cliccabile: testi, prezzi e foto da confermare.', en: 'Clickable prototype: copy, prices and photos to be confirmed.' },
    protoMap: { it: 'Mappa del prototipo', en: 'Prototype map' },
    tbcTitle: { it: 'Da confermare', en: 'To be confirmed' },
    tbcPrice: { it: 'Prezzo TBC', en: 'Price TBC' },
    from: { it: 'da', en: 'from' },
    addCart: { it: 'Aggiungi al carrello', en: 'Add to cart' },
    added: { it: 'Aggiunto al carrello', en: 'Added to cart' },
    cart: { it: 'Carrello', en: 'Cart' },
    create: { it: 'Crea il tuo', en: 'Create yours' },
    menu: { it: 'Menu', en: 'Menu' },
    sample: { it: 'Contenuto di esempio.', en: 'Sample content.' },
    optional: { it: 'facoltativo', en: 'optional' },
    remove: { it: 'Rimuovi', en: 'Remove' },
    total: { it: 'Totale', en: 'Total' },
    subtotal: { it: 'Subtotale', en: 'Subtotal' },
    shipping: { it: 'Spedizione', en: 'Shipping' },
    free: { it: 'Gratis', en: 'Free' },
    newHelmet: { it: 'casco nuovo incluso', en: 'new helmet included' },
    ownHelmet: { it: 'sul tuo casco', en: 'on your helmet' },
    quote: { it: 'su preventivo', en: 'quoted' },
    newTag: { it: 'Nuova', en: 'New' },
    bestTag: { it: 'Più scelta', en: 'Popular' },
    notConfigured: { it: 'Collegamento non ancora configurato: invio simulato.', en: 'Not connected yet: simulated submission.' },
    fieldError: { it: 'Compila i campi obbligatori.', en: 'Please fill in the required fields.' },
    emailError: { it: 'Controlla l’indirizzo email.', en: 'Please check the email address.' },
    sendError: { it: 'Invio non riuscito. Riprova o scrivici.', en: 'Sending failed. Try again or write to us.' },
    variantsMissing: { it: 'Shopify non ha ancora tutte le varianti collegate: uso il checkout dimostrativo.', en: 'Shopify variants are not all linked yet: using the demo checkout.' },
    proposal: { it: 'Proposta', en: 'Proposal' }
  },

  nav: {
    shop: { it: 'Shop', en: 'Shop' },
    custom: { it: 'Su misura', en: 'Custom' },
    how: { it: 'Come funziona', en: 'How it works' },
    works: { it: 'Lavori', en: 'Work' },
    faq: { it: 'FAQ', en: 'FAQ' },
    about: { it: 'Chi siamo', en: 'About' },
    contact: { it: 'Contatti', en: 'Contact' }
  },

  home: {
    title: { it: 'Caschi personalizzati con sticker, disegnati per te.', en: 'Custom sticker helmets, designed for you.' },
    text: { it: 'Scegli una grafica pronta o raccontaci la tua idea: la disegniamo, la approvi e la applichiamo a mano su un casco nuovo o sul tuo.', en: 'Pick a ready-made design or tell us your idea: we draw it, you approve it, and we apply it by hand on a new helmet or on yours.' },
    cta1: { it: 'Crea il tuo casco', en: 'Create your helmet' },
    cta2: { it: 'Sfoglia le grafiche', en: 'Browse designs' },
    facts: [
      { it: 'Da 130 € con casco nuovo', en: 'From €130 with a new helmet' },
      { it: '2 giri di feedback inclusi', en: '2 feedback rounds included' },
      { it: 'Sci, moto, bici e altro', en: 'Ski, moto, bike and more' }
    ],
    tryLabel: { it: 'Guarda su', en: 'See it on' },
    waysTitle: { it: 'Tre modi per avere il tuo casco', en: 'Three ways to get your helmet' },
    ways: [
      { sym: 'Ca', name: { it: 'Casco pronto', en: 'Ready helmet' }, text: { it: 'Un casco nuovo con una grafica del catalogo. Scegli i colori e scrivici cosa vuoi personalizzare.', en: 'A new helmet with a catalogue design. Pick the colours and tell us what you want to customise.' }, cta: { it: 'Vai allo shop', en: 'Go to shop' }, href: 'shop', price: 'new' },
      { sym: 'Tu', name: { it: 'Il tuo casco', en: 'Your helmet' }, text: { it: 'Ci spedisci o porti il tuo casco e lo rivestiamo con la grafica che scegli.', en: 'Ship or bring us your helmet and we dress it in the design you choose.' }, cta: { it: 'Come funziona', en: 'How it works' }, href: 'come-funziona', price: 'own' },
      { sym: 'Su', name: { it: 'Su misura', en: 'Custom' }, text: { it: 'Ci dai qualche indicazione, ti facciamo le proposte e lo rifiniamo insieme in due giri.', en: 'Give us a few pointers, we send proposals and refine it together in two rounds.' }, cta: { it: 'Scopri il su misura', en: 'Explore custom' }, href: 'su-misura', price: 'quote' }
    ],
    catTitle: { it: 'Grafiche pronte', en: 'Ready-made designs' },
    catText: { it: 'Grafiche originali Ferro 54.0. Ogni grafica si adatta a caschi da sci, moto e bici e si può ricolorare.', en: 'Original Ferro 54.0 designs. Each one fits ski, moto and bike helmets and can be recoloured.' },
    seeAll: { it: 'Vedi tutte le grafiche', en: 'See all designs' },
    howTitle: { it: 'Come funziona', en: 'How it works' },
    howSteps: [
      { name: { it: 'Scegli il casco', en: 'Choose the helmet' }, text: { it: 'Nuovo da noi o il tuo.', en: 'New from us, or yours.' } },
      { name: { it: 'Scegli la grafica', en: 'Choose the design' }, text: { it: 'Dal catalogo o su misura.', en: 'From the catalogue or custom.' } },
      { name: { it: 'Approvi la bozza', en: 'Approve the proof' }, text: { it: 'Niente si stampa senza il tuo ok.', en: 'Nothing prints without your ok.' } },
      { name: { it: 'Lo ricevi pronto', en: 'Get it ready to ride' }, text: { it: 'Spedizione in Italia o a mano.', en: 'Shipped in Italy or by hand.' } }
    ],
    customTitle: { it: 'Su misura: 2 proposte, 2 giri di feedback, poi lo facciamo.', en: 'Custom: 2 proposals, 2 feedback rounds, then we make it.' },
    customText: { it: 'Ci scrivi cosa ti piace e cosa vorresti. Ti mandiamo il preventivo sugli sticker, disegniamo le proposte sul tuo modello di casco e le rifiniamo con te.', en: 'Tell us what you like and what you want. We send a quote for the stickers, draw proposals on your helmet model and refine them with you.' },
    customCta: { it: 'Compila il brief', en: 'Fill in the brief' },
    stats: [
      { n: 'Pr', s: '2', nm: { it: 'proposte', en: 'proposals' } },
      { n: 'Fb', s: '2', nm: { it: 'giri di feedback', en: 'feedback rounds' } },
      { n: 'Ok', s: '0', nm: { it: 'stampe senza il tuo ok', en: 'prints without your ok' } }
    ],
    baTitle: { it: 'Prima e dopo', en: 'Before and after' },
    baText: { it: 'Trascina per vedere lo stesso casco prima e dopo gli sticker.', en: 'Drag to compare the same helmet before and after the stickers.' },
    before: { it: 'Prima', en: 'Before' },
    after: { it: 'Dopo', en: 'After' },
    matTitle: { it: 'Materiali e finiture', en: 'Materials and finishes' },
    mats: [
      { name: { it: 'Vinile cast', en: 'Cast vinyl' }, text: { it: 'Sottile e morbido, segue le curve del guscio senza grinze.', en: 'Thin and supple, it follows the shell’s curves without wrinkles.' } },
      { name: { it: 'Laminazione protettiva', en: 'Protective laminate' }, text: { it: 'Protegge i colori da graffi, neve, sole e lavaggi.', en: 'Protects colours from scratches, snow, sun and washing.' } },
      { name: { it: 'Opaco o lucido', en: 'Matte or gloss' }, text: { it: 'Scegli la finitura su qualsiasi grafica.', en: 'Choose the finish on any design.' } }
    ],
    safety: { it: 'Non copriamo mai etichette di omologazione, prese d’aria o parti mobili.', en: 'We never cover certification labels, vents or moving parts.' },
    faqTitle: { it: 'Domande frequenti', en: 'Frequently asked questions' },
    faqMore: { it: 'Tutte le domande', en: 'All questions' },
    newsTitle: { it: 'Nuove grafiche a ogni stagione', en: 'New designs every season' },
    newsText: { it: 'Una email per ogni uscita, niente altro.', en: 'One email per drop, nothing else.' },
    newsPh: { it: 'La tua email', en: 'Your email' },
    newsCta: { it: 'Iscriviti', en: 'Subscribe' },
    newsDone: { it: 'Iscrizione simulata: il collegamento alla newsletter è TBC.', en: 'Simulated sign-up: newsletter connection is TBC.' }
  },

  shop: {
    title: { it: 'Grafiche pronte', en: 'Ready-made designs' },
    text: { it: 'Scegli una grafica, il tipo di casco e i colori. Prezzo con casco nuovo incluso, oppure applicata sul tuo casco.', en: 'Pick a design, the helmet type and the colours. Price includes a new helmet, or we apply it on yours.' },
    type: { it: 'Tipo di casco', en: 'Helmet type' },
    style: { it: 'Stile', en: 'Style' },
    all: { it: 'Tutti', en: 'All' },
    none: { it: 'Nessuna grafica con questo stile, per ora.', en: 'No designs in this style yet.' },
    customTitle: { it: 'Non trovi quella giusta?', en: 'Not finding the right one?' },
    customText: { it: 'Disegniamo la tua da zero, con due giri di feedback inclusi.', en: 'We design yours from scratch, with two feedback rounds included.' },
    customCta: { it: 'Vai al su misura', en: 'Go custom' },
    modelsTitle: { it: 'I caschi nuovi', en: 'Our new helmets' },
    modelsText: { it: 'Caschi omologati scelti per tenere il prezzo basso. Modelli in definizione.', en: 'Certified helmets chosen to keep the price low. Models being selected.' },
    cert: { it: 'Omologazione', en: 'Certification' }
  },

  product: {
    helmet: { it: 'Casco', en: 'Helmet' },
    newH: { it: 'Casco nuovo', en: 'New helmet' },
    newHText: { it: 'Lo forniamo noi, già brandizzato.', en: 'We supply it, already branded.' },
    ownH: { it: 'Il mio casco', en: 'My helmet' },
    ownHText: { it: 'Me lo spedisci o lo porti tu.', en: 'You ship it or bring it.' },
    type: { it: 'Tipo di casco', en: 'Helmet type' },
    size: { it: 'Taglia', en: 'Size' },
    shell: { it: 'Colore del casco', en: 'Helmet colour' },
    c1: { it: 'Colore principale degli sticker', en: 'Main sticker colour' },
    c2: { it: 'Colore secondario', en: 'Second colour' },
    finish: { it: 'Finitura', en: 'Finish' },
    brief: { it: 'Cosa vuoi personalizzare?', en: 'What would you like to customise?' },
    briefHelp: { it: 'Raccontaci cosa vuoi cambiare o aggiungere alla grafica. Partiamo da qui per preparare la bozza che approvi prima della stampa.', en: 'Tell us what you’d like to change or add to the design. We start from this to prepare the proof you approve before printing.' },
    briefPh: { it: 'Es. una scritta sul retro, il logo della tua squadra, il fulmine più piccolo, niente arancio sul davanti…', en: 'E.g. lettering on the back, your team logo, a smaller bolt, no orange at the front…' },
    briefTag: { it: 'Indicazioni', en: 'Notes' },
    inspo: { it: 'Allega spunti', en: 'Attach inspiration' },
    inspoNote: { it: 'Foto, screenshot, disegni o loghi da cui prendere spunto. Solo loghi che hai il diritto di usare.', en: 'Photos, screenshots, sketches or logos to take inspiration from. Only logos you have the right to use.' },
    delivery: { it: 'Come ci dai il casco', en: 'How you get us the helmet' },
    ship: { it: 'Lo spedisco', en: 'I’ll ship it' },
    hand: { it: 'Lo porto a mano', en: 'I’ll bring it' },
    qty: { it: 'Quantità', en: 'Quantity' },
    total: { it: 'Totale', en: 'Total' },
    notes: [
      { it: 'Pronto in circa 7 giorni lavorativi (TBC), più la spedizione.', en: 'Ready in about 7 working days (TBC), plus shipping.' },
      { it: 'Vinile cast con laminazione protettiva, applicato a mano.', en: 'Cast vinyl with protective laminate, applied by hand.' },
      { it: 'Prodotto personalizzato: escluso dal diritto di recesso.', en: 'Personalised product: no right of withdrawal.' }
    ],
    preview: { it: 'Foto di esempio nei colori standard. La bozza con le tue scelte la ricevi prima della stampa.', en: 'Sample photo in the standard colours. You get a proof with your choices before printing.' },
    mine: { it: 'Le tue scelte', en: 'Your choices' },
    std: { it: 'Colori come in foto', en: 'Colours as shown' },
    related: { it: 'Altre grafiche', en: 'More designs' },
    notFound: { it: 'Grafica non trovata.', en: 'Design not found.' }
  },

  custom: {
    title: { it: 'Su misura', en: 'Custom' },
    text: { it: 'Un casco che esiste solo per te. Tu ci dai le indicazioni, noi facciamo le proposte e lo rifiniamo insieme.', en: 'A helmet that exists only for you. You give us pointers, we make proposals and refine them with you.' },
    cta: { it: 'Compila il brief', en: 'Fill in the brief' },
    processTitle: { it: 'Il processo, dal brief alla consegna', en: 'The process, from brief to delivery' },
    tiersTitle: { it: 'Fasce di prezzo', en: 'Price tiers' },
    tiersText: { it: 'Il prezzo dipende da quanti sticker e quanto sono complessi. La fascia esatta la confermiamo nel preventivo, dopo aver sentito le tue idee.', en: 'The price depends on how many stickers and how complex they are. We confirm the exact tier in the quote, after hearing your ideas.' },
    toggleNew: { it: 'Con casco nuovo', en: 'With new helmet' },
    toggleOwn: { it: 'Sul mio casco', en: 'On my helmet' },
    rulesTitle: { it: 'Regole chiare', en: 'Clear rules' },
    rules: [
      { it: '2 proposte iniziali e 2 giri di feedback inclusi.', en: '2 first proposals and 2 feedback rounds included.' },
      { it: 'Ogni giro in più: 25 € (TBC).', en: 'Each extra round: €25 (TBC).' },
      { it: 'Acconto del 30% per iniziare il design, saldo all’approvazione (TBC).', en: '30% deposit to start the design, balance on approval (TBC).' },
      { it: 'I tempi di produzione partono dall’approvazione finale.', en: 'Production time starts from final approval.' },
      { it: 'Loghi solo se hai il diritto di usarli.', en: 'Logos only if you have the right to use them.' }
    ],
    demo: { it: 'Guarda come si segue un progetto', en: 'See how a project is tracked' }
  },

  crea: {
    title: { it: 'Crea il tuo casco', en: 'Create your helmet' },
    text: { it: 'Quattro scelte e hai il tuo casco. Per il su misura bastano 5 minuti di brief.', en: 'Four choices and you have your helmet. For custom, the brief takes 5 minutes.' },
    s1: { it: 'Che casco?', en: 'Which helmet?' },
    blank: { it: 'Si parte da un casco liscio: la grafica la disegniamo noi.', en: 'We start from a plain helmet and design the graphics for you.' },
    s2: { it: 'Che tipo di casco?', en: 'What kind of helmet?' },
    s3: { it: 'Che grafica?', en: 'Which design?' },
    catalog: { it: 'Dal catalogo', en: 'From the catalogue' },
    catalogText: { it: 'Scegli una grafica pronta e ricolorala.', en: 'Pick a ready-made design and recolour it.' },
    customOpt: { it: 'Su misura', en: 'Custom' },
    customText: { it: 'La disegniamo da zero con te.', en: 'We design it from scratch with you.' },
    s4c: { it: 'Colori e dettagli', en: 'Colours and details' },
    s4b: { it: 'Il tuo brief', en: 'Your brief' },
    style: { it: 'Stile (anche più di uno)', en: 'Style (pick any)' },
    colors: { it: 'Colori che vorresti', en: 'Colours you’d like' },
    words: { it: 'Testi da inserire', en: 'Text to include' },
    wordsPh: { it: 'Es. una frase, il nome della squadra o del club, una data', en: 'E.g. a phrase, your team or club name, a date' },
    idea: { it: 'Raccontaci l’idea', en: 'Tell us the idea' },
    ideaPh: { it: 'Cosa ti piace, a cosa ti ispiri, dove lo userai', en: 'What you like, what inspires you, where you’ll use it' },
    avoid: { it: 'Cosa non vuoi', en: 'What you don’t want' },
    avoidPh: { it: 'Es. niente fiamme, niente nero', en: 'E.g. no flames, no black' },
    logos: { it: 'Loghi da inserire', en: 'Logos to include' },
    logosNote: { it: 'Vettoriale (SVG, PDF, AI) o PNG grande. Solo loghi che hai il diritto di usare.', en: 'Vector (SVG, PDF, AI) or large PNG. Only logos you have the right to use.' },
    refs: { it: 'Spunti e riferimenti', en: 'Inspiration and references' },
    refsNote: { it: 'Caschi, grafiche, foto, screenshot o disegni che ti piacciono: tutto ciò da cui possiamo prendere spunto.', en: 'Helmets, graphics, photos, screenshots or sketches you like: anything we can take inspiration from.' },
    attached: { it: 'File allegati', en: 'Attached files' },
    photo: { it: 'Foto del tuo casco', en: 'Photos of your helmet' },
    photoNote: { it: 'Lati, fronte e retro, con l’etichetta interna (marca e modello).', en: 'Sides, front and back, plus the inside label (brand and model).' },
    brandModel: { it: 'Marca e modello del tuo casco', en: 'Your helmet’s brand and model' },
    tier: { it: 'Quanta grafica immagini?', en: 'How much graphics do you picture?' },
    deadline: { it: 'Entro quando ti serve', en: 'When do you need it' },
    s5: { it: 'Consegna', en: 'Delivery' },
    s6: { it: 'I tuoi contatti', en: 'Your details' },
    fname: { it: 'Nome e cognome', en: 'Full name' },
    email: { it: 'Email', en: 'Email' },
    phone: { it: 'Telefono', en: 'Phone' },
    privacy: { it: 'Ho letto l’informativa privacy (TBC) e accetto di essere ricontattato.', en: 'I have read the privacy notice (TBC) and agree to be contacted.' },
    summary: { it: 'Riepilogo', en: 'Summary' },
    estimate: { it: 'Stima', en: 'Estimate' },
    estimateNote: { it: 'Prezzo finale nel preventivo, dopo il brief.', en: 'Final price in the quote, after the brief.' },
    send: { it: 'Invia il brief e richiedi il preventivo', en: 'Send the brief and request a quote' },
    sentTitle: { it: 'Brief ricevuto', en: 'Brief received' },
    sentText: { it: 'Ti rispondiamo con il preventivo entro 48 ore (TBC). Intanto puoi vedere come seguirai il progetto.', en: 'We’ll reply with a quote within 48 hours (TBC). Meanwhile, see how you’ll follow the project.' },
    newBrief: { it: 'Nuovo brief', en: 'New brief' },
    files: { it: 'file', en: 'files' }
  },

  how: {
    title: { it: 'Come funziona', en: 'How it works' },
    text: { it: 'Due strade: un casco nuovo già brandizzato, oppure il tuo casco rivestito da noi. La grafica può essere dal catalogo o su misura.', en: 'Two routes: a new helmet already branded, or your own helmet dressed by us. The design can come from the catalogue or be custom.' },
    newTitle: { it: 'Casco nuovo', en: 'New helmet' },
    newSteps: [
      { it: 'Scegli grafica, tipo di casco, taglia e colori.', en: 'Choose design, helmet type, size and colours.' },
      { it: 'Paghi online. Per il su misura prima arriva il preventivo.', en: 'Pay online. For custom, the quote comes first.' },
      { it: 'Applichiamo gli sticker a mano e controlliamo ogni bordo.', en: 'We apply the stickers by hand and check every edge.' },
      { it: 'Lo spediamo in tutta Italia o lo ritiri a mano.', en: 'We ship it across Italy or you pick it up.' }
    ],
    ownTitle: { it: 'Il tuo casco', en: 'Your helmet' },
    ownSteps: [
      { it: 'Scegli la grafica e ordina, o mandaci il brief.', en: 'Choose the design and order, or send us the brief.' },
      { it: 'Ci spedisci il casco o lo porti su appuntamento.', en: 'Ship us the helmet or bring it by appointment.' },
      { it: 'Lo puliamo, controlliamo le superfici e applichiamo la grafica.', en: 'We clean it, check the surfaces and apply the design.' },
      { it: 'Te lo rispediamo o lo ritiri tu.', en: 'We ship it back or you pick it up.' }
    ],
    shipTitle: { it: 'Come spedirci il casco', en: 'How to ship us your helmet' },
    shipList: [
      { it: 'Scatola rigida, imbottitura su tutti i lati.', en: 'Rigid box, padding on every side.' },
      { it: 'Togli visiera, maschera, luci e action cam.', en: 'Remove visor, goggles, lights and action cam.' },
      { it: 'Metti dentro un foglio con nome e numero d’ordine.', en: 'Put a note inside with your name and order number.' },
      { it: 'Usa una spedizione tracciata e assicurata.', en: 'Use tracked, insured shipping.' },
      { it: 'Indirizzo di spedizione: TBC.', en: 'Shipping address: TBC.' }
    ],
    handTitle: { it: 'Consegna a mano', en: 'Hand delivery' },
    handText: { it: 'Su appuntamento, città TBC. Porti il casco, lo ritiri pronto.', en: 'By appointment, city TBC. Drop off the helmet, pick it up ready.' },
    timesTitle: { it: 'Tempi indicativi', en: 'Typical timing' },
    times: [
      { what: { it: 'Grafica pronta su casco nuovo', en: 'Ready design on new helmet' }, days: { it: '7 giorni lavorativi', en: '7 working days' } },
      { what: { it: 'Grafica pronta sul tuo casco', en: 'Ready design on your helmet' }, days: { it: '7 giorni lavorativi dall’arrivo', en: '7 working days from arrival' } },
      { what: { it: 'Proposte su misura', en: 'Custom proposals' }, days: { it: '5 giorni lavorativi dall’acconto', en: '5 working days from deposit' } },
      { what: { it: 'Produzione su misura', en: 'Custom production' }, days: { it: '7 giorni lavorativi dall’approvazione', en: '7 working days from approval' } },
      { what: { it: 'Spedizione in Italia', en: 'Shipping in Italy' }, days: { it: '1–3 giorni lavorativi', en: '1–3 working days' } }
    ],
    careTitle: { it: 'Cura del casco', en: 'Helmet care' },
    care: { it: 'Acqua tiepida, sapone neutro e un panno morbido. Niente solventi, alcol o idropulitrice. Lascia asciugare lontano da fonti di calore.', en: 'Lukewarm water, mild soap and a soft cloth. No solvents, alcohol or pressure washer. Let it dry away from heat.' }
  },

  works: {
    title: { it: 'Lavori', en: 'Work' },
    text: { it: 'I caschi che abbiamo fatto. Per ora rendering di esempio, da sostituire con le foto dei primi caschi.', en: 'Helmets we’ve made. Sample renders for now, to be replaced with photos of the first helmets.' },
    gridNote: { it: 'Immagini di esempio generate con l’AI, da sostituire con le foto dei vostri lavori.', en: 'AI-generated sample images, to be replaced with photos of real work.' },
    reviewsTitle: { it: 'Recensioni', en: 'Reviews' },
    reviewsEmpty: { it: 'Le recensioni verificate arriveranno con i primi ordini. Qui andrà il widget di recensioni (es. Google o Shopify).', en: 'Verified reviews will come with the first orders. A review widget (e.g. Google or Shopify) goes here.' }
  },

  faq: {
    title: { it: 'Domande frequenti', en: 'Frequently asked questions' },
    text: { it: 'Non trovi la risposta? Scrivici.', en: 'Can’t find the answer? Write to us.' }
  },

  about: {
    title: { it: 'Chi siamo', en: 'About' },
    p1: { it: 'Ferro 54.0 personalizza caschi con sticker disegnati e applicati a mano. Un casco nuovo già brandizzato o il tuo casco, con una grafica dal catalogo o fatta per te.', en: 'Ferro 54.0 customises helmets with stickers designed and applied by hand. A new helmet already branded, or your own, with a catalogue design or one made for you.' },
    p2: { it: 'La storia del brand e del nome è da scrivere.', en: 'The brand story and the story of the name are still to be written.' },
    lab: { it: 'Il laboratorio: plotter, vinili e caschi pronti. Immagine di esempio generata con l’AI.', en: 'The workshop: plotter, vinyl and finished helmets. AI-generated sample image.' },
    values: [
      { sym: 'Ma', name: { it: 'Fatto a mano', en: 'Handmade' }, text: { it: 'Ogni sticker è applicato e rifinito a mano.', en: 'Every sticker is applied and finished by hand.' } },
      { sym: 'Tu', name: { it: 'Con te', en: 'With you' }, text: { it: 'Proposte e giri di feedback finché ti convince.', en: 'Proposals and feedback rounds until it’s right.' } },
      { sym: 'Pr', name: { it: 'Prezzo giusto', en: 'Fair price' }, text: { it: 'Caschi semplici e omologati, per partire da 130 €.', en: 'Simple certified helmets, starting at €130.' } }
    ]
  },

  contact: {
    title: { it: 'Contatti', en: 'Contact' },
    text: { it: 'Per domande, consegne a mano e progetti per squadre o aziende.', en: 'For questions, hand deliveries and projects for teams or companies.' },
    topic: { it: 'Argomento', en: 'Topic' },
    topics: [
      { it: 'Domanda su un ordine', en: 'Question about an order' },
      { it: 'Su misura', en: 'Custom' },
      { it: 'Squadre e aziende', en: 'Teams and companies' },
      { it: 'Altro', en: 'Other' }
    ],
    message: { it: 'Messaggio', en: 'Message' },
    send: { it: 'Invia messaggio', en: 'Send message' },
    sent: { it: 'Messaggio simulato: il collegamento del modulo è TBC.', en: 'Simulated message: form connection is TBC.' },
    reach: { it: 'Dove trovarci', en: 'Where to find us' },
    area: { it: 'Lavoriamo in tutta Italia.', en: 'We work across Italy.' },
    unset: { it: 'da definire', en: 'to be defined' }
  },

  cart: {
    title: { it: 'Carrello', en: 'Cart' },
    empty: { it: 'Il carrello è vuoto.', en: 'Your cart is empty.' },
    goShop: { it: 'Vai allo shop', en: 'Go to shop' },
    delivery: { it: 'Consegna del casco finito', en: 'Delivery of the finished helmet' },
    ship: { it: 'Spedizione in Italia', en: 'Shipping in Italy' },
    hand: { it: 'Ritiro a mano', en: 'Hand pick-up' },
    toCheckout: { it: 'Vai al pagamento', en: 'Go to checkout' },
    keep: { it: 'Continua lo shopping', en: 'Keep shopping' }
  },

  checkout: {
    title: { it: 'Pagamento', en: 'Checkout' },
    mock: { it: 'Checkout dimostrativo: nessun pagamento reale. Al lancio questo passaggio sarà il checkout sicuro di Shopify.', en: 'Demo checkout: no real payment. At launch this step becomes Shopify’s secure checkout.' },
    contact: { it: 'Contatti', en: 'Contact' },
    address: { it: 'Indirizzo di spedizione', en: 'Shipping address' },
    street: { it: 'Via e numero', en: 'Street and number' },
    zip: { it: 'CAP', en: 'Postcode' },
    city: { it: 'Città', en: 'City' },
    prov: { it: 'Provincia', en: 'Province' },
    pickup: { it: 'Ritiro a mano: ti scriviamo per fissare l’appuntamento.', en: 'Hand pick-up: we’ll write to book an appointment.' },
    pay: { it: 'Metodo di pagamento', en: 'Payment method' },
    methods: [
      { it: 'Carta di credito o debito', en: 'Credit or debit card' },
      { it: 'PayPal', en: 'PayPal' },
      { it: 'Apple Pay / Google Pay', en: 'Apple Pay / Google Pay' },
      { it: 'In 3 rate (es. Klarna)', en: 'In 3 instalments (e.g. Klarna)' }
    ],
    payNote: { it: 'I dati di pagamento si inseriscono solo sul checkout sicuro del provider, mai su questo sito.', en: 'Payment details are entered only on the provider’s secure checkout, never on this site.' },
    terms: { it: 'Accetto le condizioni di vendita (TBC). So che i prodotti personalizzati non si possono restituire.', en: 'I accept the terms of sale (TBC). I know personalised products can’t be returned.' },
    payBtn: { it: 'Paga', en: 'Pay' },
    order: { it: 'Il tuo ordine', en: 'Your order' }
  },

  order: {
    title: { it: 'Ordine confermato', en: 'Order confirmed' },
    text: { it: 'Grazie. Ordine di prova registrato solo in questa pagina.', en: 'Thank you. Test order recorded on this page only.' },
    number: { it: 'Numero ordine', en: 'Order number' },
    nextTitle: { it: 'Cosa succede adesso', en: 'What happens next' },
    nextNew: { it: 'Prepariamo il casco e ti scriviamo quando parte.', en: 'We prepare the helmet and email you when it ships.' },
    nextOwn: { it: 'Ti mandiamo le istruzioni per spedirci o portarci il tuo casco.', en: 'We send instructions to ship or bring us your helmet.' },
    home: { it: 'Torna alla home', en: 'Back to home' }
  },

  project: {
    title: { it: 'Il tuo progetto', en: 'Your project' },
    sample: { it: 'Area cliente dimostrativa con un progetto di esempio. Mostra come funzionano proposte e giri di feedback.', en: 'Demo customer area with a sample project. Shows how proposals and feedback rounds work.' },
    code: { it: 'Progetto', en: 'Project' },
    briefTitle: { it: 'Il tuo brief', en: 'Your brief' },
    briefSent: { it: 'Inviato il', en: 'Sent on' },
    briefNote: { it: 'Il brief resta qui per tutto il progetto: è il riferimento per le proposte e per i giri di feedback.', en: 'The brief stays here for the whole project: it is the reference for the proposals and the feedback rounds.' },
    brief: {
      idea: { it: 'Casco per la squadra del mio sci club. Layout da gara stile sponsor, ma pulito. Mi piacciono le scritte grandi e un po’ anni ’80.', en: 'Helmet for my ski club team. Race-style sponsor layout, but clean. I like big, slightly 80s lettering.' },
      styles: ['racing', 'sponsor'],
      colors: ['#E0561C', '#151311', '#EDE3D1'],
      words: { it: 'SCI CLUB ALTA QUOTA sul fianco, il logo del club sul retro', en: 'SCI CLUB ALTA QUOTA on the side, club logo on the back' },
      avoid: { it: 'Niente fiamme, niente glitter', en: 'No flames, no glitter' },
      files: ['logo-sciclub.svg', 'spunto-casco-anni80.jpg', 'screenshot-grafica.png']
    },
    stages: [
      { it: 'Brief', en: 'Brief' }, { it: 'Preventivo', en: 'Quote' }, { it: 'Acconto', en: 'Deposit' },
      { it: 'Proposte', en: 'Proposals' }, { it: 'Feedback', en: 'Feedback' }, { it: 'Approvazione', en: 'Approval' },
      { it: 'Produzione', en: 'Production' }, { it: 'Consegna', en: 'Delivery' }
    ],
    pick: { it: 'Scegli la proposta da sviluppare', en: 'Choose the proposal to develop' },
    version: { it: 'Versione', en: 'Version' },
    rounds: { it: 'Giri di feedback usati', en: 'Feedback rounds used' },
    fbLabel: { it: 'Cosa vuoi cambiare?', en: 'What would you like to change?' },
    fbPh: { it: 'Es. scritta più grande, rosso più acceso, togli la banda sul retro', en: 'E.g. bigger lettering, brighter red, drop the rear stripe' },
    sendFb: { it: 'Invia feedback', en: 'Send feedback' },
    approve: { it: 'Approvo questa versione', en: 'I approve this version' },
    out: { it: 'Hai usato i 2 giri inclusi. Un giro in più costa 25 € (TBC).', en: 'You’ve used the 2 included rounds. An extra round costs €25 (TBC).' },
    extra: { it: 'Aggiungi un giro extra', en: 'Add an extra round' },
    approved: { it: 'Approvato. Paga il saldo e partiamo con stampa e applicazione.', en: 'Approved. Pay the balance and we start printing and fitting.' },
    payBalance: { it: 'Paga il saldo', en: 'Pay the balance' },
    paid: { it: 'Saldo simulato. Il casco è in produzione.', en: 'Simulated payment. The helmet is in production.' },
    history: { it: 'Storico', en: 'History' },
    reset: { it: 'Ricomincia la demo', en: 'Restart demo' },
    fbEmpty: { it: 'Scrivi cosa cambiare prima di inviare.', en: 'Write what to change before sending.' }
  },

  legal: {
    title: { it: 'Informazioni legali', en: 'Legal information' },
    text: { it: 'Schema delle pagine legali da far redigere a un consulente prima del lancio.', en: 'Outline of the legal pages, to be drafted by an adviser before launch.' },
    sections: [
      { title: { it: 'Condizioni di vendita', en: 'Terms of sale' }, points: [
        { it: 'Dati dell’azienda: ragione sociale, sede, P.IVA, contatti (TBC).', en: 'Company data: name, address, VAT number, contacts (TBC).' },
        { it: 'Prezzi IVA inclusa, acconto e saldo per il su misura.', en: 'Prices incl. VAT, deposit and balance for custom work.' },
        { it: 'Esclusione del recesso per beni personalizzati (art. 59 Codice del Consumo).', en: 'No withdrawal for personalised goods (art. 59 Italian Consumer Code).' },
        { it: 'Garanzia legale di conformità e cosa fare se il casco arriva danneggiato.', en: 'Legal guarantee of conformity and what to do if the helmet arrives damaged.' }
      ]},
      { title: { it: 'Caschi dei clienti', en: 'Customer helmets' }, points: [
        { it: 'Responsabilità durante spedizione e lavorazione del casco del cliente.', en: 'Liability while shipping and working on the customer’s helmet.' },
        { it: 'Nessuna modifica a etichette di omologazione o parti strutturali.', en: 'No changes to certification labels or structural parts.' },
        { it: 'Loghi: il cliente garantisce di averne i diritti.', en: 'Logos: the customer warrants they hold the rights.' }
      ]},
      { title: { it: 'Privacy', en: 'Privacy' }, points: [
        { it: 'Dati raccolti da brief, ordini e contatti, finalità e conservazione (GDPR).', en: 'Data collected from briefs, orders and contacts, purposes and retention (GDPR).' },
        { it: 'Uso delle foto dei caschi dei clienti sui social solo con consenso.', en: 'Customer helmet photos on social media only with consent.' }
      ]},
      { title: { it: 'Cookie', en: 'Cookies' }, points: [
        { it: 'Banner con rifiuto facile e solo cookie tecnici di default.', en: 'Banner with easy reject and only technical cookies by default.' }
      ]}
    ]
  },

  map: {
    title: { it: 'Mappa del prototipo', en: 'Prototype map' },
    text: { it: 'Tutte le pagine, le decisioni ancora aperte e il piano per arrivare online.', en: 'Every page, the open decisions and the plan to go live.' },
    pagesTitle: { it: 'Pagine', en: 'Pages' },
    pages: [
      { r: 'home', name: { it: 'Home', en: 'Home' }, d: { it: 'Presentazione, tre strade, catalogo, processo, prima/dopo, FAQ.', en: 'Intro, three routes, catalogue, process, before/after, FAQ.' } },
      { r: 'shop', name: { it: 'Shop', en: 'Shop' }, d: { it: 'Catalogo con filtri per tipo di casco e stile.', en: 'Catalogue filtered by helmet type and style.' } },
      { r: 'p-pista', name: { it: 'Scheda prodotto', en: 'Product page' }, d: { it: 'Opzioni casco, colori, brief con allegati, prezzo live, carrello.', en: 'Helmet options, colours, brief with attachments, live price, cart.' } },
      { r: 'su-misura', name: { it: 'Su misura', en: 'Custom' }, d: { it: 'Processo, fasce di prezzo e regole.', en: 'Process, price tiers and rules.' } },
      { r: 'crea', name: { it: 'Crea il tuo (configuratore e brief)', en: 'Create yours (configurator and brief)' }, d: { it: 'Percorso guidato con anteprima live, brief e caricamento file.', en: 'Guided flow with live preview, brief and file upload.' } },
      { r: 'progetto', name: { it: 'Area cliente (demo)', en: 'Customer area (demo)' }, d: { it: 'Proposte, 2 giri di feedback, approvazione e saldo.', en: 'Proposals, 2 feedback rounds, approval and balance.' } },
      { r: 'come-funziona', name: { it: 'Come funziona', en: 'How it works' }, d: { it: 'Casco nuovo e casco del cliente, spedizione, tempi, cura.', en: 'New and customer helmet, shipping, timing, care.' } },
      { r: 'lavori', name: { it: 'Lavori', en: 'Work' }, d: { it: 'Portfolio e recensioni (da riempire).', en: 'Portfolio and reviews (to fill).' } },
      { r: 'faq', name: { it: 'FAQ', en: 'FAQ' }, d: { it: 'Prezzi, tempi, materiali, sicurezza, resi.', en: 'Prices, timing, materials, safety, returns.' } },
      { r: 'chi-siamo', name: { it: 'Chi siamo', en: 'About' }, d: { it: 'Storia del brand (da scrivere).', en: 'Brand story (to write).' } },
      { r: 'contatti', name: { it: 'Contatti', en: 'Contact' }, d: { it: 'Modulo e canali.', en: 'Form and channels.' } },
      { r: 'carrello', name: { it: 'Carrello', en: 'Cart' }, d: { it: 'Riepilogo, consegna, totale.', en: 'Summary, delivery, total.' } },
      { r: 'checkout', name: { it: 'Pagamento', en: 'Checkout' }, d: { it: 'Checkout dimostrativo, pronto per Shopify.', en: 'Demo checkout, ready for Shopify.' } },
      { r: 'legale', name: { it: 'Legale', en: 'Legal' }, d: { it: 'Schema di condizioni, privacy e cookie.', en: 'Outline of terms, privacy and cookies.' } }
    ],
    decisionsTitle: { it: 'Decisioni aperte (TBC)', en: 'Open decisions (TBC)' },
    roadTitle: { it: 'Da prototipo a sito online', en: 'From prototype to live site' },
    road: [
      { name: { it: 'Prototipo', en: 'Prototype' }, text: { it: 'Questo sito, su GitHub Pages, per lavorarci in team.', en: 'This site, on GitHub Pages, for the team to work on.' }, now: true },
      { name: { it: 'Contenuti veri', en: 'Real content' }, text: { it: 'Logo, foto, modelli dei caschi, prezzi e testi legali confermati.', en: 'Logo, photos, helmet models, prices and legal copy confirmed.' } },
      { name: { it: 'Negozio online', en: 'Online store' }, text: { it: 'Shopify con questo design, pagamenti attivi e dominio.', en: 'Shopify with this design, live payments and domain.' } }
    ],
    payTitle: { it: 'Pagamenti: cosa consiglio', en: 'Payments: what I recommend' },
    pay: [
      { it: 'Shopify, piano Basic: circa 32 € al mese, 24 € con pagamento annuale (fonte terza, settembre 2026, da verificare su shopify.com/it).', en: 'Shopify Basic plan: about €32 a month, €24 billed yearly (third-party source, September 2026, check shopify.com/it).' },
      { it: 'Gestisce checkout sicuro (carte, PayPal, Apple Pay, Google Pay, rate), varianti per tipo e taglia, ordini, IVA e spedizioni.', en: 'It handles secure checkout (cards, PayPal, Apple Pay, Google Pay, instalments), variants by type and size, orders, VAT and shipping.' },
      { it: 'Per il su misura: dal preventivo crei un ordine bozza e mandi al cliente il link per pagare acconto e saldo.', en: 'For custom work: turn the quote into a draft order and send the customer a link to pay deposit and balance.' },
      { it: 'Il tema Shopify si collega a GitHub, quindi il team continua a lavorare sul codice come ora.', en: 'The Shopify theme connects to GitHub, so the team keeps working on code as now.' },
      { it: 'Alternativa leggera: Stripe Payment Links sul sito statico. Niente canone, ma niente gestione di ordini e varianti: va bene solo per acconti e preventivi.', en: 'Lightweight alternative: Stripe Payment Links on the static site. No monthly fee, but no order or variant management: fine only for deposits and quotes.' }
    ],
    editTitle: { it: 'Dove si modifica', en: 'Where to edit' },
    edit: [
      { f: 'js/content.js', it: 'Tutti i testi, italiano e inglese.', en: 'All copy, Italian and English.' },
      { f: 'js/data.js', it: 'Grafiche, prezzi, colori, taglie, FAQ, decisioni aperte.', en: 'Designs, prices, colours, sizes, FAQ, open decisions.' },
      { f: 'js/config.js', it: 'Nome, contatti, spedizione, collegamento Shopify e moduli.', en: 'Name, contacts, shipping, Shopify and form connections.' },
      { f: 'assets/img/', it: 'Foto dei caschi (ora generate con l’AI, da sostituire con foto vere, stessi nomi file).', en: 'Helmet photos (AI-generated for now, replace with real photos using the same file names).' },
      { f: 'js/helmet.js', it: 'Disegni schematici usati nelle proposte dell’area cliente.', en: 'Schematic drawings used in the client-area proposals.' },
      { f: 'css/style.css', it: 'Colori, font e layout.', en: 'Colours, fonts and layout.' }
    ]
  },

  footer: {
    text: { it: 'Caschi personalizzati con sticker, applicati a mano in Italia.', en: 'Custom sticker helmets, applied by hand in Italy.' },
    shop: { it: 'Shop', en: 'Shop' },
    info: { it: 'Info', en: 'Info' },
    legal: { it: 'Legale', en: 'Legal' },
    vat: { it: 'P.IVA TBC', en: 'VAT no. TBC' },
    pay: { it: 'Pagamenti sicuri al lancio: carte, PayPal, Apple Pay, Google Pay.', en: 'Secure payments at launch: cards, PayPal, Apple Pay, Google Pay.' }
  }
};
