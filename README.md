# Ferro 54.0 · prototipo del sito

Prototipo cliccabile del sito di **Ferro 54.0**, il brand di caschi personalizzati con sticker.
È in italiano e in inglese e non ha bisogno di build: sono solo HTML, CSS e JavaScript.

Tutto ciò che è ancora da decidere porta il bollino **TBC**. L'elenco completo delle decisioni aperte è nella pagina **Mappa del prototipo** (`#mappa`).

## Pagine

| Pagina | Indirizzo | Cosa contiene |
|---|---|---|
| Home | `#home` | Presentazione, tre strade (casco pronto, il tuo casco, su misura), catalogo, processo, prima/dopo, FAQ |
| Shop | `#shop` | Grafiche pronte con filtri per tipo di casco e stile, caschi nuovi |
| Scheda prodotto | `#p-pista`, `#p-podio`… | Casco nuovo o tuo, tipo, taglia, colori, brief con allegati, prezzo live, carrello |
| Su misura | `#su-misura` | Processo in 8 passi, fasce di prezzo, regole (2 proposte, 2 giri di feedback) |
| Crea il tuo | `#crea` | Configuratore con anteprima live e brief con caricamento file |
| Area cliente (demo) | `#progetto` | Brief del cliente, proposte, giri di feedback, approvazione e saldo |
| Come funziona | `#come-funziona` | Casco nuovo e casco del cliente, spedizione, tempi, cura |
| Lavori | `#lavori` | Portfolio (rendering di esempio) e recensioni |
| FAQ, Chi siamo, Contatti, Legale | `#faq`, `#chi-siamo`, `#contatti`, `#legale` | |
| Carrello, Pagamento | `#carrello`, `#checkout` | Checkout dimostrativo, già predisposto per Shopify |
| Mappa del prototipo | `#mappa` | Decisioni aperte, pagine, piano di lancio, pagamenti |

## Vederlo sul computer

Dalla cartella `sito`:

```bash
python3 -m http.server 8000
```

Poi apri http://localhost:8000 nel browser.

## Pubblicarlo su GitHub Pages

1. Crea un repository su GitHub, per esempio `ferro54-sito`.
2. Carica il contenuto di questa cartella (`index.html` deve stare nella radice del repository).
3. Vai su **Settings → Pages**, scegli **Deploy from a branch**, branch `main`, cartella `/ (root)`.
4. Dopo un minuto il sito è online su `https://<utente>.github.io/ferro54-sito/`.

Con il piano gratuito di GitHub, Pages funziona solo con repository pubblici. Per un repository privato serve un piano a pagamento.
Per far lavorare altre persone sul sito, aggiungile come collaboratori del repository (**Settings → Collaborators**).

## Dove si modifica

| File | Cosa contiene |
|---|---|
| `js/content.js` | Tutti i testi, in italiano e in inglese |
| `js/data.js` | Grafiche del catalogo, fasce di prezzo, colori, taglie, FAQ, decisioni aperte |
| `js/config.js` | Nome del brand, contatti, costi di spedizione, collegamento a Shopify e ai moduli |
| `assets/img/` | Foto dei caschi e delle sezioni (vedi sotto) |
| `js/helmet.js` | Disegni schematici usati solo nelle proposte dell'area cliente (demo) |
| `js/app.js` | Pagine, carrello, configuratore, area cliente |
| `css/style.css` | Colori, font e impaginazione |
| `assets/` | Logo (provvisorio, TBC) |

I colori vengono dal logo: nero ferro `#151311`, crema `#EDE3D1`, arancio `#E0561C`. Il font è Archivo (Google Fonts).

## Pagamenti

Oggi il carrello e il pagamento sono **dimostrativi**: non c'è nessun pagamento reale e sul sito non si inseriscono dati di carta.

Il consiglio è **Shopify** (piano Basic). Secondo una fonte terza di settembre 2026 costa circa 32 € al mese, 24 € con pagamento annuale. Il prezzo va verificato su shopify.com/it.

- Gestisce il checkout sicuro (carte, PayPal, Apple Pay, Google Pay, pagamento a rate), le varianti per tipo di casco e taglia, gli ordini, l'IVA e le spedizioni.
- Per il su misura: dal preventivo si crea un **ordine bozza** e si manda al cliente il link per pagare l'acconto e poi il saldo.
- Il tema Shopify si collega a GitHub, quindi il team continua a lavorare sul codice come adesso.

Per collegare questo prototipo a Shopify, in `js/config.js`:

```js
checkout: {
  provider: 'shopify',
  shopifyDomain: 'ferro54.myshopify.com',
  variants: { 'pista|new|M': 41234567890123 /* … */ }
}
```

Il carrello viene mandato al checkout Shopify con un *cart permalink*. Per passare anche il brief del cliente (le indicazioni scritte) serve la Storefront API di Shopify (`cartCreate` con gli `attributes` sulle righe). Va fatto quando il negozio esiste.

Gli allegati del brief (foto, loghi, spunti) non passano dal carrello: nel prototipo restano solo i nomi dei file. Quando si va online servono un'app Shopify per il caricamento dei file sul prodotto oppure il modulo del brief (vedi sotto) che li riceve insieme alle indicazioni.

Un'alternativa leggera è **Stripe Payment Links**: niente canone, ma niente gestione di ordini e varianti. Va bene solo per incassare acconti e preventivi.

## Moduli (brief e contatti)

GitHub Pages non riceve i moduli. Per raccogliere i brief basta un servizio come Formspree o Tally: si mette il suo indirizzo in `forms.briefEndpoint` e `forms.contactEndpoint` dentro `js/config.js`. Finché sono vuoti, l'invio è simulato.

## Note

- Le grafiche del catalogo sono originali: nessun marchio di terzi. Prima di vendere grafiche con loghi di altri brand serve una verifica legale.
- Le foto in `assets/img/` sono generate con l'AI (Higgsfield) come segnaposto. Per metterci le foto vere basta sostituire i file tenendo gli stessi nomi:
  - `d-<grafica>-<sci|moto|bici>.jpg`: catalogo (formato 5:4, sfondo crema `#EDE3D1`);
  - `hero-<sci|moto|bici>.jpg`: home (sfondo scuro);
  - `casco-<tipo>.jpg`: caschi nuovi senza grafica;
  - `ba-prima.jpg` e `d-fiamma-sci.jpg`: prima/dopo, devono avere la stessa inquadratura;
  - `w-*.jpg`: pagina Lavori;
  - `way-*.jpg`, `lab.jpg`, `box.jpg`: altre sezioni.
