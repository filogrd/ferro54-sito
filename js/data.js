/* Ferro 54.0 · dati del catalogo, prezzi, FAQ e decisioni aperte.
   Ogni testo ha la versione { it, en }. I prezzi con tbc:true mostrano il bollino TBC. */
window.F54 = window.F54 || {};

F54.data = {

  // Tipi di casco
  types: [
    { id: 'sci',  name: { it: 'Sci e snowboard', en: 'Ski & snowboard' } },
    { id: 'moto', name: { it: 'Moto', en: 'Motorbike' } },
    { id: 'bici', name: { it: 'Bici e MTB', en: 'Bike & MTB' } },
    { id: 'altro', name: { it: 'Altro (skate, monopattino…)', en: 'Other (skate, scooter…)' } }
  ],

  // Fasce di prezzo. newHelmet = casco nuovo incluso, ownHelmet = sul casco del cliente.
  tiers: [
    { id: 'es', sym: 'Es', n: 1, name: { it: 'Essenziale', en: 'Essential' },
      what: { it: 'Fino a 6 sticker: una banda, un simbolo o una scritta.', en: 'Up to 6 stickers: a stripe, a symbol or some lettering.' },
      newHelmet: 130, ownHelmet: 60, tbcNew: false, tbcOwn: true },
    { id: 'sp', sym: 'Sp', n: 2, name: { it: 'Sponsor', en: 'Sponsor' },
      what: { it: 'Fino a 15 sticker: layout da gara, scritte e loghi su tutti i lati.', en: 'Up to 15 stickers: race layout, lettering and logos on every side.' },
      newHelmet: 165, ownHelmet: 95, tbcNew: true, tbcOwn: true },
    { id: 'fc', sym: 'Fc', n: 3, name: { it: 'Full custom', en: 'Full custom' },
      what: { it: 'Copertura totale e design da zero. Prezzo finale con preventivo dopo il brief.', en: 'Full coverage, designed from scratch. Final price quoted after the brief.' },
      newHelmet: 210, ownHelmet: 140, tbcNew: true, tbcOwn: true, quote: true }
  ],

  extras: {
    extraRound: 25,     // giro di feedback oltre i 2 inclusi
    deposit: 0.3,       // acconto sul su misura
    tbc: true
  },

  // Colori del guscio (caschi nuovi) e degli sticker
  shells: [
    { id: 'bianco', hex: '#F4F1EA', name: { it: 'Bianco opaco', en: 'Matte white' } },
    { id: 'nero',   hex: '#1E1C19', name: { it: 'Nero opaco', en: 'Matte black' } },
    { id: 'crema',  hex: '#E9DFCC', name: { it: 'Crema', en: 'Cream' } },
    { id: 'grigio', hex: '#8E8A84', name: { it: 'Grigio ferro', en: 'Iron grey' } }
  ],
  inks: [
    { id: 'arancio', hex: '#E0561C', name: { it: 'Arancio', en: 'Orange' } },
    { id: 'nero',    hex: '#151311', name: { it: 'Nero', en: 'Black' } },
    { id: 'bianco',  hex: '#FBF8F2', name: { it: 'Bianco', en: 'White' } },
    { id: 'rosso',   hex: '#C8262E', name: { it: 'Rosso', en: 'Red' } },
    { id: 'blu',     hex: '#1F4FD1', name: { it: 'Blu', en: 'Blue' } },
    { id: 'giallo',  hex: '#F2B705', name: { it: 'Giallo', en: 'Yellow' } },
    { id: 'crema',   hex: '#EDE3D1', name: { it: 'Crema', en: 'Cream' } }
  ],
  finishes: [
    { id: 'opaca', name: { it: 'Opaca', en: 'Matte' } },
    { id: 'lucida', name: { it: 'Lucida', en: 'Gloss' } }
  ],
  sizes: ['S 51–55', 'M 55–59', 'L 59–63'],

  // Caschi nuovi: modelli ancora da scegliere
  models: [
    { type: 'sci',  name: { it: 'Casco sci/snowboard, modello TBC', en: 'Ski/snowboard helmet, model TBC' }, cert: 'EN 1077' },
    { type: 'bici', name: { it: 'Casco bici/MTB, modello TBC', en: 'Bike/MTB helmet, model TBC' }, cert: 'EN 1078' },
    { type: 'moto', name: { it: 'Casco moto jet, modello TBC', en: 'Open-face motorbike helmet, model TBC' }, cert: 'ECE 22.06' },
    { type: 'altro', name: { it: 'Casco skate/monopattino, modello TBC', en: 'Skate/scooter helmet, model TBC' }, cert: 'EN 1078' }
  ],

  styles: [
    { id: 'racing', name: { it: 'Racing', en: 'Racing' } },
    { id: 'sponsor', name: { it: 'Sponsor', en: 'Sponsor' } },
    { id: 'vintage', name: { it: 'Vintage', en: 'Vintage' } },
    { id: 'street', name: { it: 'Street', en: 'Street' } },
    { id: 'minimal', name: { it: 'Minimal', en: 'Minimal' } },
    { id: 'party', name: { it: 'Après-ski', en: 'Après-ski' } }
  ],

  // Catalogo grafiche pronte (grafiche originali, nessun marchio di terzi)
  designs: [
    { id: 'pista', sym: 'Pi', n: 1, tier: 'es', style: 'racing', shell: 'bianco', c1: '#E0561C', c2: '#151311', tag: 'new',
      name: { it: 'Pista', en: 'Pista' },
      desc: { it: 'Banda centrale da gara dalla fronte alla nuca e numero sul fianco.', en: 'Race stripe from brow to nape and a number on the side.' } },
    { id: 'podio', sym: 'Po', n: 2, tier: 'sp', style: 'sponsor', shell: 'crema', c1: '#151311', c2: '#E0561C', tag: 'best',
      name: { it: 'Podio', en: 'Podio' },
      desc: { it: 'Layout da sponsor con scritte e badge originali Ferro 54.0, su tutti i lati.', en: 'Sponsor-style layout with original Ferro 54.0 lettering and badges on every side.' } },
    { id: 'rifugio', sym: 'Ri', n: 3, tier: 'es', style: 'vintage', shell: 'nero', c1: '#EDE3D1', c2: '#E0561C',
      name: { it: 'Rifugio', en: 'Rifugio' },
      desc: { it: 'Doppia riga sul bordo e un badge di montagna rotondo.', en: 'Double pinstripe on the rim and a round mountain badge.' } },
    { id: 'scacchi', sym: 'Sc', n: 4, tier: 'sp', style: 'racing', shell: 'bianco', c1: '#151311', c2: '#E0561C',
      name: { it: 'Scacchi', en: 'Scacchi' },
      desc: { it: 'Fascia a scacchi intorno al guscio, come una bandiera a scacchi.', en: 'Checkered band around the shell, like a chequered flag.' } },
    { id: 'fiamma', sym: 'Fi', n: 5, tier: 'sp', style: 'street', shell: 'nero', c1: '#E0561C', c2: '#F2B705',
      name: { it: 'Fiamma', en: 'Fiamma' },
      desc: { it: 'Fiamme a due colori che salgono dal bordo.', en: 'Two-tone flames rising from the rim.' } },
    { id: 'monogramma', sym: 'Mo', n: 6, tier: 'sp', style: 'minimal', shell: 'crema', c1: '#151311', c2: '#E0561C',
      name: { it: 'Monogramma', en: 'Monogramma' },
      desc: { it: 'Trama tono su tono con il monogramma Fe 54 e una fascia piena.', en: 'Tone-on-tone Fe 54 monogram pattern with a solid band.' } },
    { id: 'saetta', sym: 'Sa', n: 7, tier: 'es', style: 'street', shell: 'nero', c1: '#F2B705', c2: '#FBF8F2',
      name: { it: 'Saetta', en: 'Saetta' },
      desc: { it: 'Un fulmine grande con bordo fustellato.', en: 'One big lightning bolt with a die-cut border.' } },
    { id: 'apres', sym: 'Ap', n: 8, tier: 'es', style: 'party', shell: 'bianco', c1: '#151311', c2: '#E0561C', tag: 'new',
      name: { it: 'Après', en: 'Après' },
      desc: { it: 'Scritta Après e una fila di bicchierini, per chi scia fino all’ultima discesa.', en: 'Après lettering and a row of shot glasses, for the last run of the day.' } }
  ],

  // Processo su misura
  process: [
    { id: 'brief', name: { it: 'Brief', en: 'Brief' }, days: { it: '5 minuti', en: '5 minutes' },
      text: { it: 'Ci racconti casco, stile, colori, testi e loghi. Puoi caricare immagini di riferimento.', en: 'Tell us the helmet, style, colours, text and logos. You can upload reference images.' } },
    { id: 'quote', name: { it: 'Preventivo', en: 'Quote' }, days: { it: 'entro 48 ore', en: 'within 48 hours' }, tbc: true,
      text: { it: 'Sentite le idee, ti mandiamo il prezzo degli sticker e la fascia.', en: 'Once we hear your ideas, we send the sticker price and tier.' } },
    { id: 'deposit', name: { it: 'Acconto', en: 'Deposit' }, days: { it: '30% del totale', en: '30% of total' }, tbc: true,
      text: { it: 'Con l’acconto blocchiamo il lavoro e partiamo con il design.', en: 'The deposit books your slot and we start designing.' } },
    { id: 'proposals', name: { it: 'Proposte', en: 'Proposals' }, days: { it: 'entro 5 giorni lavorativi', en: 'within 5 working days' }, tbc: true,
      text: { it: 'Ricevi 2 proposte disegnate sul tuo modello di casco.', en: 'You get 2 proposals drawn on your helmet model.' } },
    { id: 'feedback', name: { it: '2 giri di feedback', en: '2 feedback rounds' }, days: { it: 'inclusi', en: 'included' },
      text: { it: 'Scegli una proposta e chiedi modifiche due volte. Dal terzo giro si paga a parte.', en: 'Pick one proposal and ask for changes twice. A third round is charged separately.' } },
    { id: 'approve', name: { it: 'Approvazione e saldo', en: 'Approval and balance' }, days: { it: 'niente si stampa senza il tuo ok', en: 'nothing prints without your ok' },
      text: { it: 'Approvi il file finale e paghi il saldo.', en: 'You approve the final file and pay the balance.' } },
    { id: 'make', name: { it: 'Stampa e applicazione', en: 'Print and fitting' }, days: { it: '7 giorni lavorativi', en: '7 working days' }, tbc: true,
      text: { it: 'Stampiamo, laminiamo e applichiamo a mano ogni sticker.', en: 'We print, laminate and apply every sticker by hand.' } },
    { id: 'deliver', name: { it: 'Consegna', en: 'Delivery' }, days: { it: 'Italia', en: 'Italy' },
      text: { it: 'Spedizione in tutta Italia o ritiro a mano.', en: 'Shipping across Italy or hand pick-up.' } }
  ],

  faq: [
    { cat: { it: 'Prezzi e ordini', en: 'Prices and orders' }, items: [
      { q: { it: 'Quanto costa un casco personalizzato?', en: 'How much is a custom helmet?' },
        a: { it: 'Si parte da 130 € con il casco nuovo incluso e una grafica Essenziale. Il prezzo sale con il numero e la complessità degli sticker (fasce Sponsor e Full custom). Per il su misura ti mandiamo un preventivo dopo il brief.', en: 'From €130 with a new helmet included and an Essential design. The price goes up with the number and complexity of stickers (Sponsor and Full custom tiers). For custom work we send a quote after the brief.' } },
      { q: { it: 'Posso usare il mio casco?', en: 'Can I use my own helmet?' },
        a: { it: 'Sì. Puoi spedircelo o portarlo a mano. Per ora lavoriamo solo in Italia. Lo controlliamo all’arrivo e ti avvisiamo se ci sono parti dove non si può applicare.', en: 'Yes. Ship it to us or bring it by hand. For now we only work in Italy. We check it on arrival and tell you if any area can’t take stickers.' } },
      { q: { it: 'Quante modifiche posso chiedere?', en: 'How many changes can I ask for?' },
        a: { it: 'Nel su misura ricevi 2 proposte e hai 2 giri di feedback inclusi. Ogni giro in più costa 25 € (TBC).', en: 'Custom orders include 2 proposals and 2 feedback rounds. Each extra round costs €25 (TBC).' } },
      { q: { it: 'Posso mettere loghi di aziende o squadre?', en: 'Can I add company or team logos?' },
        a: { it: 'Sì, se hai il diritto di usarli (la tua azienda, la tua squadra, il tuo nome). Non riproduciamo marchi di terzi senza autorizzazione.', en: 'Yes, if you have the right to use them (your company, your team, your name). We don’t reproduce third-party trademarks without permission.' } }
    ]},
    { cat: { it: 'Tempi e consegna', en: 'Timing and delivery' }, items: [
      { q: { it: 'Quanto ci vuole?', en: 'How long does it take?' },
        a: { it: 'Grafiche pronte: circa 7 giorni lavorativi più la spedizione. Su misura: proposte entro 5 giorni lavorativi dall’acconto, poi 7 giorni lavorativi dall’approvazione finale. Tempi TBC.', en: 'Ready-made designs: about 7 working days plus shipping. Custom: proposals within 5 working days of the deposit, then 7 working days from final approval. Timing TBC.' } },
      { q: { it: 'Dove spedite?', en: 'Where do you ship?' },
        a: { it: 'In tutta Italia. Puoi anche ritirare a mano su appuntamento (città TBC).', en: 'Across Italy. You can also pick up by hand by appointment (city TBC).' } },
      { q: { it: 'Come vi spedisco il mio casco?', en: 'How do I ship my helmet?' },
        a: { it: 'In una scatola rigida con imbottitura tutto intorno, senza accessori (visiera, maschera, action cam). Dentro metti il numero d’ordine. Ti consigliamo una spedizione assicurata.', en: 'In a rigid box padded all around, without accessories (visor, goggles, action cam). Put your order number inside. We recommend insured shipping.' } }
    ]},
    { cat: { it: 'Materiali e sicurezza', en: 'Materials and safety' }, items: [
      { q: { it: 'Che materiali usate?', en: 'What materials do you use?' },
        a: { it: 'Vinile cast, sottile e adatto alle superfici curve, con laminazione protettiva contro graffi e raggi UV. Finitura opaca o lucida. Fornitore TBC.', en: 'Cast vinyl, thin and made for curved surfaces, with a protective laminate against scratches and UV. Matte or gloss finish. Supplier TBC.' } },
      { q: { it: 'Gli sticker compromettono la sicurezza del casco?', en: 'Do stickers affect helmet safety?' },
        a: { it: 'Non copriamo mai etichette di omologazione, prese d’aria o parti mobili e non usiamo solventi. Alcuni produttori sconsigliano gli adesivi: lo verifichiamo modello per modello (verifica tecnica TBC).', en: 'We never cover certification labels, vents or moving parts and we use no solvents. Some manufacturers advise against stickers: we check model by model (technical check TBC).' } },
      { q: { it: 'Si possono togliere?', en: 'Can they be removed?' },
        a: { it: 'Sì, scaldandoli con un phon a temperatura bassa e staccandoli piano. Su alcune vernici possono restare segni.', en: 'Yes, warm them with a hairdryer on low and peel slowly. Some paints may show marks.' } },
      { q: { it: 'Come lo pulisco?', en: 'How do I clean it?' },
        a: { it: 'Acqua tiepida e sapone neutro con un panno morbido. Niente solventi, alcol o idropulitrice.', en: 'Lukewarm water and mild soap with a soft cloth. No solvents, alcohol or pressure washer.' } }
    ]},
    { cat: { it: 'Resi', en: 'Returns' }, items: [
      { q: { it: 'Posso restituire il casco?', en: 'Can I return the helmet?' },
        a: { it: 'I prodotti personalizzati sono esclusi dal diritto di recesso (art. 59 del Codice del Consumo). Se arriva danneggiato o abbiamo sbagliato noi, lo rifacciamo. Testo legale TBC.', en: 'Personalised products are excluded from the right of withdrawal (art. 59 of the Italian Consumer Code). If it arrives damaged or we made a mistake, we redo it. Legal text TBC.' } }
    ]}
  ],

  // Decisioni aperte (pagina Mappa)
  decisions: [
    { area: { it: 'Brand', en: 'Brand' }, text: { it: 'Logo definitivo, palette e font. Ora: logo attuale e colori presi dal logo.', en: 'Final logo, palette and fonts. Now: current logo and colours taken from it.' } },
    { area: { it: 'Caschi nuovi', en: 'New helmets' }, text: { it: 'Modelli e fornitore per ogni tipo, taglie, colori del guscio, costo d’acquisto.', en: 'Models and supplier per type, sizes, shell colours, purchase cost.' } },
    { area: { it: 'Prezzi', en: 'Prices' }, text: { it: 'Confermato: da 130 € con casco nuovo. Da confermare: Sponsor 165 €, Full custom 210 €, prezzi sul casco del cliente, giro extra 25 €. Da decidere: quante modifiche chieste nel brief di una grafica del catalogo sono incluse nel prezzo.', en: 'Confirmed: from €130 with new helmet. To confirm: Sponsor €165, Full custom €210, own-helmet prices, extra round €25. To decide: how many changes requested in the brief for a catalogue design are included in the price.' } },
    { area: { it: 'Su misura', en: 'Custom' }, text: { it: 'Acconto (30%?), numero di proposte iniziali (2?), tempi di risposta e di produzione.', en: 'Deposit (30%?), number of first proposals (2?), response and production times.' } },
    { area: { it: 'Logistica', en: 'Logistics' }, text: { it: 'Corriere e costo spedizione, assicurazione del casco del cliente, città per la consegna a mano.', en: 'Courier and shipping cost, insurance for customer helmets, city for hand delivery.' } },
    { area: { it: 'Contenuti', en: 'Content' }, text: { it: 'Le foto ora sono generate con l’AI (Higgsfield): vanno sostituite con foto reali dei caschi. Poi video teaser, storia del brand, recensioni vere dopo i primi ordini.', en: 'Photos are AI-generated for now (Higgsfield): replace them with real helmet photos. Then teaser video, brand story, real reviews after the first orders.' } },
    { area: { it: 'Legale', en: 'Legal' }, text: { it: 'Dati azienda e P.IVA, condizioni di vendita, privacy e cookie, verifica su marchi di terzi e sicurezza degli adesivi sui caschi.', en: 'Company data and VAT number, terms of sale, privacy and cookies, check on third-party trademarks and sticker safety on helmets.' } },
    { area: { it: 'Piattaforma', en: 'Platform' }, text: { it: 'Shopify (consigliato) per carrello, pagamenti e preventivi; dominio.', en: 'Shopify (recommended) for cart, payments and quotes; domain.' } }
  ]
};
