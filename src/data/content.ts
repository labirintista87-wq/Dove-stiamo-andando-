export type ThemeCategory =
  | 'Spazio e universo'
  | 'Natura ed evoluzione'
  | 'AI e robotica'
  | 'Scienza e scoperte'
  | 'Tecnologia e innovazione';

export interface CategoryStyle {
  hex: string;
  darkTextHex: string;
  ivoryTextHex: string;
  description: string;
  shortLabel: string;
}

export const CATEGORY_ORDER: ThemeCategory[] = [
  'Spazio e universo',
  'Natura ed evoluzione',
  'AI e robotica',
  'Scienza e scoperte',
  'Tecnologia e innovazione',
];

export const CATEGORY_CONFIG: Record<ThemeCategory, CategoryStyle> = {
  'Spazio e universo': {
    hex: '#477DBB',
    darkTextHex: '#73A4DC',
    ivoryTextHex: '#2B5B94',
    description:
      'Orbite terrestri, osservatori nello spazio profondo e nuove visioni del cosmo.',
    shortLabel: 'Spazio',
  },
  'Natura ed evoluzione': {
    hex: '#35966A',
    darkTextHex: '#59BC8E',
    ivoryTextHex: '#226E4C',
    description:
      'Ecosistemi che si adattano, bioacustica dei boschi e architetture biologiche.',
    shortLabel: 'Natura',
  },
  'AI e robotica': {
    hex: '#27AEB4',
    darkTextHex: '#4FCAD0',
    ivoryTextHex: '#187B80',
    description:
      'Macchine delicate, modelli leggeri e il lato silenzioso dell’intelligenza artificiale.',
    shortLabel: 'AI e robotica',
  },
  'Scienza e scoperte': {
    hex: '#A276BE',
    darkTextHex: '#BE98D6',
    ivoryTextHex: '#71478C',
    description:
      'Strumenti di misura, fisica della vita e domande aperte dai laboratori.',
    shortLabel: 'Scienza',
  },
  'Tecnologia e innovazione': {
    hex: '#C49A53',
    darkTextHex: '#DAB574',
    ivoryTextHex: '#8C6627',
    description:
      'Materiali abbondanti, calcolo ottico e infrastrutture leggere per il pianeta.',
    shortLabel: 'Tecnologia',
  },
};

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  pullQuote?: string;
}

export interface ReaderThought {
  id: string;
  author: string;
  city?: string;
  date: string;
  text: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  theme: ThemeCategory;
  date: string;
  readingTime: string;
  featured?: boolean;
  image?: string;
  imageCaption: string;
  plateVariant?: 'edge-ai' | 'battery-salt';
  author: string;
  excerpt: string;
  sections: ArticleSection[];
  openQuestion: {
    question: string;
    context: string;
    starterResponses: ReaderThought[];
  };
}

export interface QuickNote {
  id: string;
  number: string;
  theme: ThemeCategory;
  date: string;
  title: string;
  summary: string;
  detail: string;
  sourceLabel: string;
}

export const SITE_META = {
  title: 'Dove stiamo andando',
  subtitle: "Tra le meraviglie della natura e le frontiere dell'innovazione.",
  intro:
    'Un taccuino editoriale per osservare con lucidità e meraviglia ciò che sta cambiando tra scienza, natura, spazio e tecnologia.',
  heroImage: '/src/assets/images/hero_earth_horizon_space_1796927925018.jpg',
  heroImageAlt:
    'Orizzonte terrestre illuminato da un’aurora verde smeraldo osservato dallo spazio vicino a un telescopio orbitale',
};

export const ARTICLES: Article[] = [
  {
    id: 'piante-luce-sensori',
    slug: 'piante-luce-sensori',
    title: 'Le piante che rispondono alla luce: cosa misurano davvero i nuovi sensori botanici',
    subtitle:
      'In una serra sperimentale, piccoli obiettivi ottici osservano la fluorescenza delle foglie prima ancora che un occhio umano noti la sete.',
    theme: 'Scienza e scoperte',
    date: '4 dicembre 2026',
    readingTime: '6 min di lettura',
    featured: true,
    image: '/src/assets/images/hero_ferns_optics_1796754255730.jpg',
    imageCaption:
      'Fig. 1 — Banco di prova ottico con fronde di felce e sensore multispettrale passivo alla luce naturale del mattino.',
    author: 'Chiara Ferri',
    excerpt:
      'Invece di infilare sonde nel terreno ovunque, alcuni gruppi di ricerca stanno imparando a leggere i segnali luminosi impercettibili emessi dalle foglie stesse.',
    sections: [
      {
        paragraphs: [
          'Quando pensiamo al monitoraggio delle colture o dei boschi, immaginiamo quasi sempre una rete fitta di cavi, batterie e sonde piantate nella terra. Eppure le piante comunicano già molto prima che il suolo si asciughi del tutto, e lo fanno modificando il modo in cui restituiscono la luce solare.',
          'Durante una mattina passata in una serra di ricerca botanica, ho visto un piccolo cubo di alluminio spazzolato puntato verso una fila di felci. Non toccava nulla, non emetteva raggi visibili: si limitava a registrare minuscole variazioni nella fluorescenza della clorofilla, un segnale debolissimo che rivela quando la fotosintesi inizia a faticare.',
        ],
      },
      {
        heading: 'Leggere lo stress prima che diventi visibile',
        paragraphs: [
          'Quando una foglia riceve troppa luce rispetto all’acqua disponibile, dissipa l’energia in eccesso sotto forma di calore e di una lieve emissione luminosa nel vicino infrarosso. Per l’occhio umano la pianta appare ancora verde e vitale; per un sensore calibrato, invece, sta già chiedendo tregua.',
          'La novità degli ultimi anni non è tanto l’ottica in sé, quanto la miniaturizzazione e il basso costo di questi rilevatori. Quello che dieci anni fa richiedeva un carrello da laboratorio oggi sta nel palmo di una mano e lavora con la sola energia di un piccolo pannello fotovoltaico.',
        ],
        pullQuote:
          'Non stiamo insegnando alle piante a parlare una lingua digitale: stiamo piuttosto costruendo lenti abbastanza pazienti da ascoltare la loro.',
      },
      {
        heading: 'Meno acqua sprecata, più attenzione ai ritmi naturali',
        paragraphs: [
          'La conseguenza più concreta non ha nulla di fantascientifico: in diversi frutteti sperimentali, irrigare soltanto quando il segnale ottico delle foglie segnala un reale affaticamento ha ridotto il consumo d’acqua quasi di un terzo, senza perdere vigore nei raccolti.',
          'Resta un equilibrio delicato da custodire. Avere dati continui può renderci più rispettosi delle soglie biologiche, oppure spingerci a trattare ogni organismo come una macchina da ottimizzare. La differenza non la fa il sensore sul banco, ma la domanda con cui lo guardiamo.',
        ],
      },
    ],
    openQuestion: {
      question:
        'Se potessimo leggere in tempo reale i segnali di benessere delle piante nei parchi cittadini o negli orti, cambierebbe il nostro modo di prenderci cura del verde quotidiano?',
      context:
        'Spazio aperto a riflessioni pratiche, esperienze di giardinaggio o dubbi sul rapporto tra misurazione e cura.',
      starterResponses: [
        {
          id: 'r1',
          author: 'Lorenzo M.',
          city: 'Bologna',
          date: '5 dicembre 2026',
          text: 'Nel nostro orto condiviso ci accorgiamo spesso tardi dei colpi di calore estivi. Un segnale semplice, anche non invadente, aiuterebbe a non sprecare acqua nei giorni sbagliati.',
        },
        {
          id: 'r2',
          author: 'Elena V.',
          city: 'Trento',
          date: '6 dicembre 2026',
          text: 'Mi piace l’idea di osservare senza toccare. L’importante è che questi strumenti restino leggibili anche da chi non fa ricerca, senza trasformare un prato in una sala controllo.',
        },
      ],
    },
  },
  {
    id: 'tatto-robotica-delicatezza',
    slug: 'tatto-robotica-delicatezza',
    title: 'Insegnare il tatto alle macchine: perché la prossima sfida della robotica è la delicatezza',
    subtitle:
      'Per decenni abbiamo costruito bracci meccanici forti e veloci. Oggi i laboratori lavorano su polpastrelli morbidi capaci di sfiorare un sasso o un frutto maturo.',
    theme: 'AI e robotica',
    date: '28 novembre 2026',
    readingTime: '5 min di lettura',
    image: '/src/assets/images/article_robot_stone_1796754255564.jpg',
    imageCaption:
      'Fig. 2 — Prototipo di mano articolata con rivestimento elastomerico tattile accanto a materiali naturali di riferimento.',
    author: 'Chiara Ferri',
    excerpt:
      'Sollevare un telaio d’acciaio è facile per un robot industriale; raccogliere una fragola o sostenere una persona senza stringere troppo resta sorprendentemente difficile.',
    sections: [
      {
        paragraphs: [
          'C’è un paradosso noto a chiunque costruisca macchine: un calcolatore può battere un campione a scacchi o tradurre un saggio in pochi secondi, eppure una mano meccanica può ancora andare in difficoltà davanti a un oggetto semplice appoggiato su un tavolo di legno.',
          'Il motivo è che per noi il tatto è così silenzioso e continuo da sembrare scontato. Quando prendiamo un sasso liscio dal greto di un fiume o un bicchiere sottile, migliaia di recettori nella pelle adattano la presa in millisecondi, molto prima che ci pensiamo coscientemente.',
        ],
      },
      {
        heading: 'Dall’acciaio rigido alle pelli sensibili',
        paragraphs: [
          'La nuova generazione di mani robotiche sta abbandonando l’idea che tutto si risolva con la forza e la precisione matematica dei motori. Nei laboratori di robotica morbida si usano gel conduttivi, micro-camere interne che osservano la deformazione di una membrana in silicone e filati tessili che reagiscono allo sfregamento.',
          'Invece di calcolare in anticipo ogni coordinata, la macchina inizia a sentire lo scivolamento. Se un oggetto sta per sfuggire, corregge leggermente la pressione; se cede sotto le dita, si ferma.',
        ],
        pullQuote:
          'La vera maturità di una tecnologia non si vede da quanta forza sa esercitare, ma da quanta delicatezza riesce a imparare.',
      },
      {
        heading: 'Dove serve davvero questa attenzione',
        paragraphs: [
          'Lontano dalle copertine sensazionalistiche sui robot umanoidi tuttofare, la delicatezza serve in ambiti molto concreti: protesi di nuova generazione che restituiscono una sensazione di contatto a chi le indossa, manipolazione agricola senza ammaccature e piccoli aiuti domestici per chi ha ridotta mobilità.',
          'Guardare una mano in ceramica e alluminio posarsi accanto a un ciuffo di muschio senza schiacciarlo lascia una sensazione strana e rassicurante: ci ricorda che la tecnica, quando vuole, sa imitare la misura della natura.',
        ],
      },
    ],
    openQuestion: {
      question:
        'In quale gesto quotidiano preferiresti che una macchina imparasse la delicatezza, e dove invece vorresti che restasse sempre una mano umana?',
      context:
        'Tra assistenza, lavoro manuale, artigianato e cura: qual è il confine che ti sembra più sano?',
      starterResponses: [
        {
          id: 'r3',
          author: 'Marco P.',
          city: 'Torino',
          date: '29 novembre 2026',
          text: 'Nelle protesi e nel sollevamento di carichi fragili in ospedale la delicatezza meccanica è una benedizione. Nell’artigianato e in cucina, invece, l’imperfezione della mano umana è parte del senso stesso del gesto.',
        },
      ],
    },
  },
  {
    id: 'bioacustica-boschi',
    slug: 'bioacustica-boschi',
    title: 'Ascoltare un bosco prima che cambi: i microfoni silenziosi della bioacustica',
    subtitle:
      'Montati sulla corteccia dei faggi, piccoli registratori autonomi stanno creando una memoria sonora degli ecosistemi europei.',
    theme: 'Natura ed evoluzione',
    date: '19 novembre 2026',
    readingTime: '7 min di lettura',
    image: '/src/assets/images/article_forest_acoustic_1796754256429.jpg',
    imageCaption:
      'Fig. 3 — Rilevatore bioacustico mimetizzato sulla corteccia di un faggio durante le rilevazioni all’alba.',
    author: 'Chiara Ferri',
    excerpt:
      'Prima che una specie scompaia da una valle, cambia il paesaggio sonoro del bosco. Ascoltare con continuità permette ai biologi di accorgersene in tempo.',
    sections: [
      {
        paragraphs: [
          'All’alba, prima che il vento si alzi tra le cime, una faggeta sembra quasi immobile. In realtà è attraversata da un intreccio fittissimo di frequenze: richiami territoriali, fruscii d’ali, insetti sotto la corteccia, anfibi vicino ai torrenti.',
          'Fino a pochi anni fa, censire la biodiversità di un bosco significava mandare squadre di ricercatori per poche settimane l’anno, sperando che il meteo collaborasse. Oggi, piccoli moduli opachi agganciati ai tronchi registrano per mesi interi, consumando pochissima energia.',
        ],
      },
      {
        heading: 'L’orecchio paziente che distingue il rumore dal canto',
        paragraphs: [
          'Il problema di avere migliaia di ore di audio è sempre stato uno: chi ha il tempo di ascoltarle tutte? Qui entra in gioco una forma molto discreta di apprendimento automatico, addestrata dai ricercatori per riconoscere spettrogrammi specifici e separare il passaggio di un aereo lontano dal canto di un picchio nero.',
          'Non sostituisce l’orecchio esperto del naturalista sul campo, ma gli consegna una mappa precisa delle ore in cui vale la pena fermarsi ad ascoltare.',
        ],
        pullQuote:
          'Un ecosistema raramente collassa in silenzio: cambia ritmo molto prima, se impariamo a restare in ascolto.',
      },
      {
        heading: 'Cosa ci restituisce questa memoria sonora',
        paragraphs: [
          'Negli archivi raccolti sugli Appennini e nelle Alpi orientali emergono già indizi preziosi: alcuni uccelli migratori anticipano l’arrivo di quasi due settimane rispetto agli anni Ottanta, mentre le pause di silenzio pomeridiano si allungano nelle estati più secche.',
          'La tecnologia migliore, in questi casi, è quella che sparisce tra il muschio e lascia il protagonismo al bosco.',
        ],
      },
    ],
    openQuestion: {
      question:
        'Qual è il suono naturale intorno a casa tua che ti sembra cambiato di più negli ultimi dieci anni — o che non senti quasi più?',
      context:
        'Rondini, rane d’estate, cicale, pioggia diversa: i ricordi sonori raccontano i territori meglio di molte statistiche.',
      starterResponses: [
        {
          id: 'r4',
          author: 'Silvia R.',
          city: 'Padova',
          date: '21 novembre 2026',
          text: 'Ricordo le sere di giugno piene di grilli anche ai margini della città. Oggi si sentono quasi solo dopo temporali forti, e in zone molto più isolate.',
        },
      ],
    },
  },
  {
    id: 'calcolo-ottico-luce',
    slug: 'calcolo-ottico-luce',
    title: 'Vetro, prismi e calcolo ottico: quando la luce consuma meno energia dei chip',
    subtitle:
      'Mentre i data center cercano sempre più elettricità, una parte della ricerca torna alle leggi elementari dell’ottica per fare calcoli con i fotoni.',
    theme: 'Tecnologia e innovazione',
    date: '11 novembre 2026',
    readingTime: '6 min di lettura',
    image: '/src/assets/images/article_science_prism_1796754257618.jpg',
    imageCaption:
      'Fig. 4 — Studio sulla rifrazione e sulla dispersione ottica su pietra di travertino con vetreria da laboratorio.',
    author: 'Chiara Ferri',
    excerpt:
      'I processori tradizionali spostano elettroni e generano calore. Usare impulsi di luce attraverso guide d’onda microscopiche potrebbe alleggerire il peso energetico del calcolo.',
    sections: [
      {
        paragraphs: [
          'Ogni volta che chiediamo qualcosa a un modello digitale, dietro la semplicità dello schermo milioni di interruttori al silicio si aprono e si chiudono, trasformando una frazione di energia elettrica in calore da smaltire.',
          'Per questo una branca silenziosa della fisica applicata sta guardando con rinnovato interesse a un’idea elegante: far viaggiare i segnali sotto forma di luce dentro minuscoli circuiti in nitruro di silicio o vetro speciale.',
        ],
      },
      {
        heading: 'La fisica che fa parte del lavoro gratis',
        paragraphs: [
          'Quando due fasci di luce si incrociano attraverso una lente o una serie di prismi microfabbricati, interferiscono tra loro secondo leggi geometriche istantanee. In pratica eseguono operazioni matematiche — come le moltiplicazioni di matrici alla base delle reti neurali — quasi senza scaldare il materiale.',
          'Non sostituiranno i nostri computer portatili domani mattina: la luce è difficile da "immagazzinare" come memoria ferma. Ma per alcune fasi di calcolo ripetitivo, la collaborazione tra elettroni e fotoni promette di tagliare drasticamente i consumi.',
        ],
        pullQuote:
          'A volte il passo avanti più moderno nasce dal tornare a guardare un fascio di luce che attraversa un pezzo di vetro.',
      },
    ],
    openQuestion: {
      question:
        'Quanto pensi al costo energetico reale (acqua, elettricità, calore) quando usi strumenti digitali o di IA nella vita di tutti i giorni?',
      context:
        'Capire la materia dietro il "cloud" aiuta a usarlo con più consapevolezza e meno sprechi.',
      starterResponses: [],
    },
  },
  {
    id: 'architetture-micelio',
    slug: 'architetture-micelio',
    title: 'Architetture lente del sottosuolo: cosa impariamo dai filamenti di micelio',
    subtitle:
      'Pannelli isolanti, imballaggi leggeri e strutture porose coltivate a temperatura ambiente partendo da scarti agricoli e reti fungine.',
    theme: 'Natura ed evoluzione',
    date: '2 novembre 2026',
    readingTime: '5 min di lettura',
    image: '/src/assets/images/article_mycelium_material_1796754256484.jpg',
    imageCaption:
      'Fig. 5 — Campioni di micelio essiccato e reticoli in cellulosa su carta di lino archivistico.',
    author: 'Chiara Ferri',
    excerpt:
      'Invece di estrudere plastiche ad alte temperature, piccoli laboratori di design biologico coltivano materiali leggeri lasciando crescere la trama naturale dei funghi.',
    sections: [
      {
        paragraphs: [
          'Sul tavolo di lavoro sembrano spugne leggere o lastre di sughero pallido. Eppure questi campioni non sono stati fusi in uno stampo rovente né sintetizzati dal petrolio: sono cresciuti in una settimana dentro cassette umide, nutrendosi di lolla di riso e segatura di faggio.',
          'Il micelio — la parte vegetativa e sotterranea dei funghi — forma una rete tridimensionale di filamenti microscopici chiamati ife. Avvolgendo gli scarti vegetali, li lega naturalmente in una struttura porosa resistente alla compressione e capace di isolare dal suono e dal freddo.',
        ],
      },
      {
        heading: 'Coltivare invece di fabbricare',
        paragraphs: [
          'Quando il materiale raggiunge la densità desiderata, un passaggio in forno a bassa temperatura ne ferma la crescita e lo rende stabile, asciutto e sicuro. Alla fine del suo ciclo d’uso, non lascia microplastiche: può tornare nel compost.',
          'Certo, non risolve ogni bisogno industriale — non ci costruiremo ponti né scocche impermeabili da sole — ma per imballaggi protettivi, pannelli acustici interni e arredi temporanei rappresenta un cambio di mentalità già praticabile.',
        ],
        pullQuote:
          'La natura non costruisce mai con la forza bruta del calore estremo: lavora per assemblaggi pazienti a temperatura ambiente.',
      },
    ],
    openQuestion: {
      question:
        'Accetteresti in casa oggetti di design o imballaggi "coltivati" con superfici irregolari al posto della plastica perfettamente liscia?',
      context:
        'Cambiare materiali significa spesso anche riabituare l’occhio a piccole imperfezioni organiche.',
      starterResponses: [
        {
          id: 'r5',
          author: 'Davide L.',
          city: 'Milano',
          date: '4 novembre 2026',
          text: 'Assolutamente sì, soprattutto per gli imballaggi che buttiamo dopo cinque minuti. La perfezione lucida del polistirolo è un lusso che paghiamo per decenni.',
        },
      ],
    },
  },
  {
    id: 'piccoli-modelli-locali',
    slug: 'piccoli-modelli-locali',
    title: 'Piccoli modelli fuori dalla rete: l’intelligenza artificiale che vive su un sensore di campagna',
    subtitle:
      'Non tutta l’IA punta a modelli giganteschi nei data center. Una ricerca più discreta prova a far stare il riconoscimento essenziale dentro microchip minuscoli.',
    theme: 'AI e robotica',
    date: '22 ottobre 2026',
    readingTime: '6 min di lettura',
    plateVariant: 'edge-ai',
    imageCaption:
      'Tavola 6 — Schema concettuale: elaborazione locale sul nodo di campo rispetto alla trasmissione continua verso il cloud.',
    author: 'Chiara Ferri',
    excerpt:
      'Ridurre i modelli invece di ingigantirli: così un piccolo dispositivo alimentato a batteria può riconoscere un’anomalia o un evento naturale senza inviare dati in rete.',
    sections: [
      {
        paragraphs: [
          'Nel dibattito pubblico sembra esistere un’unica direzione per l’intelligenza artificiale: server sempre più grandi, miliardi di parametri in più, connessioni continue verso grandi centri dati lontani.',
          'Ma chi lavora sul campo — in un rifugio alpino, su una boa marina o in un laboratorio agricolo dove il segnale cellulare arriva a tratti — ha il problema opposto: servono sistemi piccolissimi, sobri, capaci di funzionare con pochi milliwatt e senza inviare continui flussi video o audio su internet.',
        ],
      },
      {
        heading: 'L’arte ingegneristica della sottrazione',
        paragraphs: [
          'Questa disciplina, spesso chiamata Edge AI o TinyML, funziona come una potatura accurata. Un modello impara prima in laboratorio e poi viene compresso, quantizzato e ridotto all’osso finché non entra nella memoria di un microcontrollore grande quanto un’unghia.',
          'Il risultato non sa scrivere poesie né conversare su tutto, ma sa fare una cosa sola con grande affidabilità: capire se la vibrazione di una pompa idrica sta cambiando tono, oppure se un rumore notturno appartiene a un passaggio faunistico protetto.',
        ],
        pullQuote:
          'C’è una forma di intelligenza tecnica che non cerca di stupire tutti, ma di bastare a se stessa nel posto giusto.',
      },
      {
        heading: 'Più privacy, meno consumo',
        paragraphs: [
          'Elaborare i dati esattamente dove nascono porta un vantaggio collaterale prezioso: quasi nulla viene registrato e spedito altrove. Il sensore scarta il flusso grezzo millisecondo dopo millisecondo e annota soltanto l’evento utile.',
          'Forse il futuro più interessante dell’IA non sarà quello che parla sempre con noi, ma quello così leggero e rispettoso da farci dimenticare che c’è.',
        ],
      },
    ],
    openQuestion: {
      question:
        'Ti senti più tranquillo all’idea di tecnologie che lavorano localmente sul dispositivo, senza inviare dati a server remoti?',
      context:
        'La scelta tra potenza centralizzata e sobrietà locale riguarda sia i consumi sia la nostra riservatezza.',
      starterResponses: [],
    },
  },
  {
    id: 'batterie-sodio-chimica-comune',
    slug: 'batterie-sodio-chimica-comune',
    title: 'Batterie al sodio e chimica abbondante: accumulare energia con elementi comuni',
    subtitle:
      'Mentre per le auto si cerca la massima densità, per le reti elettriche di quartiere prendono piede accumulatori fatti con sale, ferro e carbonio.',
    theme: 'Tecnologia e innovazione',
    date: '14 ottobre 2026',
    readingTime: '5 min di lettura',
    plateVariant: 'battery-salt',
    imageCaption:
      'Tavola 7 — Confronto concettuale tra ioni di sodio in elettroliti a base comune e architetture ad alta densità.',
    author: 'Chiara Ferri',
    excerpt:
      'Non tutte le batterie devono viaggiare su ruote. Negli impianti fissi conta soprattutto la durata, la sicurezza termica e la facilità di reperire i materiali.',
    sections: [
      {
        paragraphs: [
          'Quando si parla di batterie, il pensiero corre subito al litio, al peso dei pacchi sotto le automobili e alle miniere lontane. Eppure una parte crescente del fabbisogno energetico riguarda oggetti che non si muovono mai: armadi di accumulo accanto ai campi fotovoltaici o nei locali tecnici delle comunità energetiche.',
          'Dove il peso non è un vincolo stringente, la chimica cambia obiettivo. Invece di inseguire ogni grammo di compattezza, i ricercatori tornano a guardare elementi banalissimi e diffusi sulla crosta terrestre, primo fra tutti il sodio.',
        ],
      },
      {
        heading: 'La rivincita dei materiali semplici',
        paragraphs: [
          'Gli ioni di sodio sono più grandi e pesanti di quelli di litio, quindi non entreranno facilmente in uno smartphone sottile. Ma in un impianto stazionario hanno qualità preziose: tollerano bene le basse temperature, riducono il rischio di surriscaldamento e possono essere spediti e riciclati con procedure più lineari.',
          'Alcuni impianti sperimentali europei stanno già affiancando moduli al sodio alle tradizionali cabine elettriche per assorbire i picchi di produzione del mezzogiorno e restituirli la sera.',
        ],
        pullQuote:
          'Spesso l’innovazione più solida non consiste nello scoprire un materiale raro, ma nell’imparare a usare meglio quelli che abbiamo sotto gli occhi.',
      },
    ],
    openQuestion: {
      question:
        'Preferiresti soluzioni tecnologiche un po’ più ingombranti ma costruite con materiali comuni e facili da riciclare, rispetto a dispositivi miniaturizzati e complessi?',
      context:
        'Il compromesso tra compattezza estrema e semplicità dei materiali attraversa ormai quasi tutta l’industria.',
      starterResponses: [
        {
          id: 'r6',
          author: 'Andrea G.',
          city: 'Parma',
          date: '16 ottobre 2026',
          text: 'Per gli elettrodomestici e tutto ciò che sta fermo in casa o in cantina sceglierei senza dubbio la semplicità e la riparabilità rispetto a qualche centimetro risparmiato.',
        },
      ],
    },
  },
];

export const QUICK_NOTES: QuickNote[] = [
  {
    id: 'n1',
    number: '01',
    theme: 'Natura ed evoluzione',
    date: '7 dic 2026',
    title: 'Luci calde lungo i fiumi per salvare le falene notturne',
    summary:
      'Diversi comuni europei stanno sostituendo i lampioni bianchi ad alta componente blu lungo i parchi fluviali con luci ambrate schermate verso il basso.',
    detail:
      'Le prime rilevazioni mostrano un calo netto dello smarrimento degli impollinatori notturni, senza ridurre la sicurezza visiva per chi cammina o pedala lungo gli argini.',
    sourceLabel: 'Appunto di campo · Illuminazione urbana ed ecologia notturna',
  },
  {
    id: 'n2',
    number: '02',
    theme: 'AI e robotica',
    date: '3 dic 2026',
    title: 'Perché i robot su ruote stanno battendo i bipedi nei magazzini ospedalieri',
    summary:
      'Nonostante il fascino dei prototipi umanoidi, nelle corsie ospedaliere continuano a vincere piattaforme basse, silenziose e prevedibili su ruote.',
    detail:
      'Consumano un quarto dell’energia, non rischiano di perdere l’equilibrio in corridoi affollati e trasmettono più calma a pazienti e personale sanitario.',
    sourceLabel: 'Osservazione tecnica · Ergonomia degli ambienti di cura',
  },
  {
    id: 'n3',
    number: '03',
    theme: 'Scienza e scoperte',
    date: '25 nov 2026',
    title: 'Un atlante aperto per le radici che trattengono meglio la siccità',
    summary:
      'Un consorzio di agronomi ha pubblicato mappe ad alta risoluzione della crescita radicale di vecchie varietà di grano e legumi mediterranei.',
    detail:
      'Le varietà più antiche scendono più in profondità invece di restare in superficie, offrendo spunti preziosi per affrontare estati lunghe senza aumentare l’irrigazione.',
    sourceLabel: 'Nota di lettura · Agronomia e biodiversità agricola',
  },
  {
    id: 'n4',
    number: '04',
    theme: 'AI e robotica',
    date: '16 nov 2026',
    title: 'Traduttori automatici per lingue locali a rischio: servono parlanti, non solo dati',
    summary:
      'I progetti più riusciti di trascrizione vocale per dialetti e lingue minoritarie nascono quando le comunità guidano direttamente le registrazioni.',
    detail:
      'Senza il contesto culturale di chi parla la lingua ogni giorno, gli algoritmi appiattiscono espressioni, ironia e nomi botanici locali.',
    sourceLabel: 'Riflessione · Linguaggio e archivi comunitari',
  },
  {
    id: 'n5',
    number: '05',
    theme: 'Natura ed evoluzione',
    date: '9 nov 2026',
    title: 'Il ritorno silenzioso delle zone umide ai margini delle città',
    summary:
      'Piccole casse di espansione rinaturalizzate stanno sostituendo canali in cemento: trattengono le piogge improvvise e riportano aironi e libellule in pochi mesi.',
    detail:
      'Un promemoria chiaro di come le infrastrutture verdi costino spesso meno della manutenzione continua delle opere rigide.',
    sourceLabel: 'Appunto di viaggio · Idrologia urbana',
  },
];

export const ABOUT_CONTENT = {
  curatorName: 'Chiara Ferri',
  curatorRole: 'Curatrice del taccuino, giornalista scientifica e ricercatrice indipendente',
  image: '/src/assets/images/about_writer_desk_1796754257532.jpg',
  imageCaption:
    'La scrivania dove prendono forma le note del taccuino, tra quaderni di campo, campioni botanici e articoli scientifici.',
  intro:
    'Scrivo di scienza, tecnologia e ambiente da dodici anni, con una convinzione cresciuta nel tempo: quasi mai la realtà assomiglia ai titoli urlati dell’una o dell’altra fazione.',
  story: [
    '“Dove stiamo andando” nasce come un portale aperto per chi prova curiosità davanti ai cambiamenti del nostro tempo — dall’esplorazione spaziale all’intelligenza artificiale, dalla robotica alla fisica dei materiali fino alla vita dei boschi — ma è stanco di sentirne parlare solo in termini di catastrofe imminente o di miracolo immediato.',
    'Ogni articolo parte quasi sempre da una domanda piccola e concreta: cosa sta facendo davvero questo gruppo di ricerca? Quanto consuma questa tecnologia fuori dai comunicati stampa? Come cambia la vita di chi lavora con un bosco, una serra o una protesi?',
  ],
  principles: [
    {
      index: '01',
      title: 'Osservazione diretta prima dei comunicati',
      description:
        'Quando è possibile, visito i laboratori, parlo con chi progetta i prototipi o cammino sul campo con naturalisti e agronomi. Vedere gli strumenti dal vivo ridimensiona sempre le esagerazioni.',
    },
    {
      index: '02',
      title: 'Fonti primarie e proporzioni reali',
      description:
        'Ogni nota si appoggia a studi pubblicati, rapporti tecnici o dati verificabili, distinguendo con chiarezza ciò che funziona oggi in laboratorio da ciò che è ancora un’ipotesi lontana.',
    },
    {
      index: '03',
      title: 'Scrittura lenta e domande aperte',
      description:
        'Non cerco di convincere nessuno con una tesi preconfezionata. Ogni testo si chiude con una domanda ai lettori, perché orientarsi nel cambiamento è un lavoro collettivo.',
    },
  ],
};
