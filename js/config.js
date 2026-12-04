/* Ferro 54.0 · configurazione del prototipo
   Qui si cambiano nome, contatti, spedizione e collegamenti a pagamento e moduli.
   Tutto ciò che vale null o '' viene mostrato come "TBC" nel sito. */
window.F54 = window.F54 || {};

F54.config = {
  brand: {
    name: 'Ferro 54.0',
    logo: 'assets/logo.png',
    logoTbc: true            // logo da rifare
  },

  contact: {
    email: '',               // es. 'ciao@ferro54.it'
    instagram: '',           // es. '@ferro54'
    whatsapp: '',            // es. '+39 ...'
    handDeliveryCity: ''     // città per la consegna a mano del casco
  },

  // Spedizione (solo Italia per ora). Valori in euro, TBC.
  shipping: {
    italy: 9.9,              // spedizione casco finito
    ownHelmetReturn: 9.9,    // rispedizione del casco del cliente
    hand: 0,                 // consegna/ritiro a mano
    tbc: true
  },

  // Pagamento. 'mock' = checkout dimostrativo, nessun pagamento reale.
  // 'shopify' = invia il carrello al checkout Shopify tramite cart permalink.
  checkout: {
    provider: 'mock',
    shopifyDomain: '',       // es. 'ferro54.myshopify.com'
    // Mappa prodotto → ID variante Shopify. Chiave: designId|new/own|taglia
    variants: {
      // 'pista|new|M': 41234567890123
    }
  },

  // Moduli (brief e contatti). Vuoto = invio simulato.
  // Su GitHub Pages si può usare un servizio come Formspree o Tally.
  forms: {
    briefEndpoint: '',
    contactEndpoint: ''
  }
};
