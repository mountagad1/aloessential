/*
 * Text of the aloe vera repotting calculator (src/data/repotting.ts, shown
 * inside the "grow aloe vera in a pot" article) in every locale.
 * Placeholders: {min}, {max}, {compost}, {grit}, {date}.
 */
import type { Locale } from "./locales";
import type { Reason, Shape, Timing } from "../data/repotting";

export interface RepottingUi {
  table: {
    title: string;
    intro: string;
    caption: string;
    current: string;
    newPot: string;
    litres: string;
    grit: string;
  };
  calc: {
    title: string;
    intro: string;
    diameter: string;
    height: string;
    shape: string;
    shapes: Record<Shape, string>;
    reasonsLegend: string;
    reasons: Record<Reason, string>;
    month: string;
    submit: string;
    timings: Record<Timing, string>;
    potLine: string;
    potNote: string;
    volumeLine: string;
    mixLine: string;
    cactusNote: string;
    stepsTitle: string;
    steps: string[];
    offsetSteps: string[];
    watering: string;
    wateringLink: string;
    noscript: string;
  };
  method: { title: string; text: string[]; checked: string };
  /** Path of the watering planner in this locale. */
  wateringPath: string;
}

const fr: RepottingUi = {
  table: {
    title: "Quelle taille de pot pour rempoter un aloe vera, et combien de terre",
    intro: "Pour chaque taille de pot actuel : le diamètre du nouveau pot, la terre à préparer et la part de sable ou de grit du mélange.",
    caption: "Pot rond aussi haut que large. Mélange : moitié terreau universel sans tourbe, moitié sable grossier ou grit (RHS).",
    current: "Pot actuel (diamètre)",
    newPot: "Nouveau pot",
    litres: "Terre à préparer",
    grit: "Dont sable ou grit",
  },
  calc: {
    title: "Calculez le rempotage de votre aloe vera",
    intro: "Mesurez votre pot actuel en travers de l'ouverture : l'outil vous donne la taille du nouveau pot, la quantité de mélange à préparer, et vous dit si c'est le bon moment.",
    diameter: "Diamètre (ou côté) du pot actuel, en cm",
    height: "Hauteur du pot actuel, en cm (facultatif)",
    shape: "Forme du pot",
    shapes: { round: "Rond", square: "Carré" },
    reasonsLegend: "Pourquoi pensez-vous à rempoter ?",
    reasons: {
      roots: "Des racines sortent par le trou du pot",
      tipping: "La plante est trop lourde et bascule",
      oldSoil: "La terre a plus de deux ans",
      offsets: "Je veux séparer des rejets",
    },
    month: "Mois",
    submit: "Calculer",
    timings: {
      now: "C'est la bonne saison : vous pouvez rempoter maintenant.",
      wait: "Attendez le printemps : rempotez entre mars et juillet, quand la plante repart.",
      notNeeded: "Rien n'oblige à rempoter : une plante qui tient dans son pot peut y rester. Renouvelez la terre tous les deux ans environ.",
    },
    potLine: "Nouveau pot : {min} à {max} cm de diamètre.",
    potNote: "Soit 2,5 à 4 cm de terre tout autour de la motte. Pas plus grand : un pot trop grand garde l'humidité et fait pourrir les racines.",
    volumeLine: "Mélange à préparer : {min} à {max} litres au plus, selon le pot choisi (la motte en occupe une partie).",
    mixLine: "Pour {max} litres : {compost} L de terreau universel sans tourbe et {grit} L de sable grossier ou de grit.",
    cactusNote: "Un terreau pour cactus et plantes grasses prêt à l'emploi convient aussi.",
    stepsTitle: "Les étapes",
    steps: [
      "Attendez que la terre soit sèche, puis sortez la plante de son pot.",
      "Retirez la vieille terre qui s'effrite et coupez les racines molles ou noires, s'il y en a.",
      "Mettez un peu de mélange au fond du nouveau pot, percé, puis la plante, au même niveau qu'avant.",
      "Comblez avec le mélange, sans tasser fort.",
      "Attendez quelques jours avant d'arroser, le temps que les petites blessures des racines sèchent.",
    ],
    offsetSteps: [
      "Détachez les rejets encore petits, si possible avec quelques racines.",
      "Rempotez-les seuls dans un petit pot de terreau pour cactus, et attendez quelques jours avant un premier arrosage léger.",
    ],
    watering: "Ensuite, arrosez seulement quand la terre est sèche :",
    wateringLink: "notre planificateur d'arrosage vous donne un rythme",
    noscript: "Le calculateur a besoin de JavaScript. Le tableau ci-dessus donne les mêmes repères pour les tailles de pot courantes.",
  },
  method: {
    title: "Comment fonctionne le calculateur",
    text: [
      "Le nouveau pot laisse 2,5 à 4 cm entre la motte et la paroi, comme le conseille Penn State Extension (1 à 1,5 pouce). L'outil prend le diamètre du pot actuel comme taille de la motte et arrondit au centimètre. L'Université de Floride (UF/IFAS) rappelle de ne pas monter de plus de deux tailles : un pot trop grand garde trop d'humidité.",
      "Le volume est un calcul géométrique : un pot aussi haut que large, dont le fond mesure les trois quarts de l'ouverture, sauf si vous donnez la hauteur. Les pots du commerce varient : prenez ces litres comme un ordre de grandeur.",
      "Le mélange suit la Royal Horticultural Society : terreau universel sans tourbe et 50 % de sable ou de grit. Penn State propose aussi un tiers de terreau, un tiers de sable et un tiers de perlite ou de pouzzolane.",
      "La saison retenue est le printemps et le début de l'été, de mars à juillet en Europe : c'est la période que la RHS donne pour séparer les rejets. Penn State conseille de renouveler la terre tous les deux ans.",
    ],
    checked: "Sources vérifiées le {date}.",
  },
  wateringPath: "/aloe-vera/arrosage/",
};

const en: RepottingUi = {
  table: {
    title: "What size pot to repot an aloe vera into, and how much compost",
    intro: "For each current pot size: the diameter of the new pot, the compost to prepare and how much of the mix is sand or grit.",
    caption: "Round pot as tall as it is wide. Mix: half peat-free multi-purpose compost, half coarse sand or grit (RHS).",
    current: "Current pot (diameter)",
    newPot: "New pot",
    litres: "Compost to prepare",
    grit: "Of which sand or grit",
  },
  calc: {
    title: "Work out how to repot your aloe vera",
    intro: "Measure your current pot across the top: the tool gives you the size of the new pot, how much mix to prepare, and whether now is the right time.",
    diameter: "Diameter (or side) of the current pot, in cm",
    height: "Height of the current pot, in cm (optional)",
    shape: "Pot shape",
    shapes: { round: "Round", square: "Square" },
    reasonsLegend: "Why are you thinking of repotting?",
    reasons: {
      roots: "Roots are growing out of the drainage hole",
      tipping: "The plant is top-heavy and tips over",
      oldSoil: "The compost is more than two years old",
      offsets: "I want to separate offsets",
    },
    month: "Month",
    submit: "Calculate",
    timings: {
      now: "It is the right season: you can repot now.",
      wait: "Wait for spring: repot between March and July, when the plant starts growing again.",
      notNeeded: "There is no need to repot: a plant that still fits its pot can stay there. Refresh the compost about every two years.",
    },
    potLine: "New pot: {min} to {max} cm across.",
    potNote: "That leaves 2.5 to 4 cm of compost all around the root ball. No bigger: a pot that is too big stays wet and rots the roots.",
    volumeLine: "Mix to prepare: {min} to {max} litres at most, depending on the pot you choose (the root ball takes up part of it).",
    mixLine: "For {max} litres: {compost} L of peat-free multi-purpose compost and {grit} L of coarse sand or grit.",
    cactusNote: "Ready-made cactus and succulent compost works too.",
    stepsTitle: "Step by step",
    steps: [
      "Wait until the compost is dry, then take the plant out of its pot.",
      "Remove the old compost that crumbles away and cut off any soft or black roots.",
      "Put a little mix in the bottom of the new pot, which must have drainage holes, then the plant, at the same level as before.",
      "Fill in with the mix without pressing hard.",
      "Wait a few days before watering, so any small root wounds can dry.",
    ],
    offsetSteps: [
      "Detach the offsets while they are still small, with a few roots if possible.",
      "Pot them up on their own in a small pot of cactus compost, and wait a few days before a first light watering.",
    ],
    watering: "After that, water only when the compost is dry:",
    wateringLink: "our watering planner gives you a rhythm",
    noscript: "The calculator needs JavaScript. The table above gives the same figures for common pot sizes.",
  },
  method: {
    title: "How the calculator works",
    text: [
      "The new pot leaves 2.5 to 4 cm between the root ball and the side, as Penn State Extension advises (1 to 1.5 inches). The tool takes the diameter of the current pot as the size of the root ball and rounds to the centimetre. The University of Florida (UF/IFAS) warns against going up more than two pot sizes: too large a pot holds too much moisture.",
      "The volume is geometry: a pot as tall as it is wide, whose base is three quarters of its top, unless you give the height. Pots on sale vary, so take these litres as a guide.",
      "The mix follows the Royal Horticultural Society: peat-free multi-purpose compost with 50% sand or grit. Penn State also suggests one part potting soil, one part sand and one part perlite or lava rock.",
      "The season used is spring and early summer, March to July in Europe: the period the RHS gives for separating offsets. Penn State advises refreshing the compost every two years.",
    ],
    checked: "Sources checked on {date}.",
  },
  wateringPath: "/en/aloe-vera-watering-planner/",
};

const es: RepottingUi = {
  table: {
    title: "Qué tamaño de maceta para trasplantar un aloe vera, y cuánto sustrato",
    intro: "Para cada tamaño de maceta actual: el diámetro de la nueva maceta, el sustrato que hay que preparar y la parte de arena o grava de la mezcla.",
    caption: "Maceta redonda tan alta como ancha. Mezcla: mitad sustrato universal sin turba, mitad arena gruesa o grava fina (RHS).",
    current: "Maceta actual (diámetro)",
    newPot: "Nueva maceta",
    litres: "Sustrato que preparar",
    grit: "De ello, arena o grava",
  },
  calc: {
    title: "Calcula el trasplante de tu aloe vera",
    intro: "Mide tu maceta actual de lado a lado por arriba: la herramienta te da el tamaño de la nueva maceta, cuánta mezcla preparar y si es buen momento.",
    diameter: "Diámetro (o lado) de la maceta actual, en cm",
    height: "Altura de la maceta actual, en cm (opcional)",
    shape: "Forma de la maceta",
    shapes: { round: "Redonda", square: "Cuadrada" },
    reasonsLegend: "¿Por qué piensas en trasplantar?",
    reasons: {
      roots: "Salen raíces por el agujero de la maceta",
      tipping: "La planta pesa demasiado y se vuelca",
      oldSoil: "El sustrato tiene más de dos años",
      offsets: "Quiero separar hijuelos",
    },
    month: "Mes",
    submit: "Calcular",
    timings: {
      now: "Es la estación adecuada: puedes trasplantar ahora.",
      wait: "Espera a la primavera: trasplanta entre marzo y julio, cuando la planta vuelve a crecer.",
      notNeeded: "No hace falta trasplantar: una planta que cabe en su maceta puede quedarse en ella. Renueva el sustrato cada dos años más o menos.",
    },
    potLine: "Nueva maceta: de {min} a {max} cm de diámetro.",
    potNote: "Es decir, de 2,5 a 4 cm de sustrato alrededor del cepellón. No más grande: una maceta demasiado grande retiene la humedad y pudre las raíces.",
    volumeLine: "Mezcla que preparar: de {min} a {max} litros como máximo, según la maceta elegida (el cepellón ocupa una parte).",
    mixLine: "Para {max} litros: {compost} L de sustrato universal sin turba y {grit} L de arena gruesa o grava fina.",
    cactusNote: "Un sustrato para cactus y suculentas ya preparado también sirve.",
    stepsTitle: "Paso a paso",
    steps: [
      "Espera a que el sustrato esté seco y saca la planta de la maceta.",
      "Retira el sustrato viejo que se desmorona y corta las raíces blandas o negras, si las hay.",
      "Pon un poco de mezcla en el fondo de la nueva maceta, con agujeros, y luego la planta, a la misma altura que antes.",
      "Rellena con la mezcla sin apretar mucho.",
      "Espera unos días antes de regar, para que se sequen las pequeñas heridas de las raíces.",
    ],
    offsetSteps: [
      "Separa los hijuelos cuando aún son pequeños, a ser posible con algunas raíces.",
      "Plántalos solos en una maceta pequeña con sustrato para cactus, y espera unos días antes de un primer riego ligero.",
    ],
    watering: "Después, riega solo cuando el sustrato esté seco:",
    wateringLink: "nuestro planificador de riego te da un ritmo",
    noscript: "La calculadora necesita JavaScript. La tabla de arriba da las mismas referencias para los tamaños de maceta habituales.",
  },
  method: {
    title: "Cómo funciona la calculadora",
    text: [
      "La nueva maceta deja de 2,5 a 4 cm entre el cepellón y la pared, como aconseja Penn State Extension (de 1 a 1,5 pulgadas). La herramienta toma el diámetro de la maceta actual como tamaño del cepellón y redondea al centímetro. La Universidad de Florida (UF/IFAS) recuerda que no hay que subir más de dos tamaños: una maceta demasiado grande retiene demasiada humedad.",
      "El volumen es un cálculo geométrico: una maceta tan alta como ancha, cuyo fondo mide tres cuartos de la boca, salvo que indiques la altura. Las macetas del mercado varían: toma estos litros como una referencia.",
      "La mezcla sigue a la Royal Horticultural Society: sustrato universal sin turba con un 50 % de arena o grava. Penn State propone también un tercio de sustrato, un tercio de arena y un tercio de perlita o roca volcánica.",
      "La estación elegida es la primavera y el principio del verano, de marzo a julio en Europa: el periodo que da la RHS para separar hijuelos. Penn State aconseja renovar el sustrato cada dos años.",
    ],
    checked: "Fuentes comprobadas el {date}.",
  },
  wateringPath: "/es/riego-aloe-vera/",
};

const de: RepottingUi = {
  table: {
    title: "Welcher Topf zum Umtopfen einer Aloe vera, und wie viel Erde",
    intro: "Für jede aktuelle Topfgröße: der Durchmesser des neuen Topfes, die vorzubereitende Erde und der Anteil an Sand oder Kies in der Mischung.",
    caption: "Runder Topf, so hoch wie breit. Mischung: zur Hälfte torffreie Universalerde, zur Hälfte grober Sand oder feiner Kies (RHS).",
    current: "Aktueller Topf (Durchmesser)",
    newPot: "Neuer Topf",
    litres: "Vorzubereitende Erde",
    grit: "Davon Sand oder Kies",
  },
  calc: {
    title: "Berechnen Sie das Umtopfen Ihrer Aloe vera",
    intro: "Messen Sie den aktuellen Topf oben quer über die Öffnung: Das Tool nennt Ihnen die Größe des neuen Topfes, die Menge der Mischung und ob jetzt der richtige Zeitpunkt ist.",
    diameter: "Durchmesser (oder Seitenlänge) des aktuellen Topfes in cm",
    height: "Höhe des aktuellen Topfes in cm (optional)",
    shape: "Topfform",
    shapes: { round: "Rund", square: "Eckig" },
    reasonsLegend: "Warum denken Sie ans Umtopfen?",
    reasons: {
      roots: "Wurzeln wachsen aus dem Abzugsloch",
      tipping: "Die Pflanze ist zu schwer und kippt um",
      oldSoil: "Die Erde ist älter als zwei Jahre",
      offsets: "Ich möchte Kindel abtrennen",
    },
    month: "Monat",
    submit: "Berechnen",
    timings: {
      now: "Die Jahreszeit passt: Sie können jetzt umtopfen.",
      wait: "Warten Sie auf das Frühjahr: Topfen Sie zwischen März und Juli um, wenn die Pflanze wieder wächst.",
      notNeeded: "Umtopfen ist nicht nötig: Eine Pflanze, die noch in ihren Topf passt, kann darin bleiben. Erneuern Sie die Erde etwa alle zwei Jahre.",
    },
    potLine: "Neuer Topf: {min} bis {max} cm Durchmesser.",
    potNote: "Das lässt 2,5 bis 4 cm Erde rund um den Wurzelballen. Nicht größer: Ein zu großer Topf bleibt nass und lässt die Wurzeln faulen.",
    volumeLine: "Vorzubereitende Mischung: höchstens {min} bis {max} Liter, je nach gewähltem Topf (der Wurzelballen nimmt einen Teil davon ein).",
    mixLine: "Für {max} Liter: {compost} L torffreie Universalerde und {grit} L groben Sand oder feinen Kies.",
    cactusNote: "Fertige Kakteen- und Sukkulentenerde eignet sich ebenfalls.",
    stepsTitle: "Schritt für Schritt",
    steps: [
      "Warten Sie, bis die Erde trocken ist, und nehmen Sie die Pflanze aus dem Topf.",
      "Entfernen Sie die alte, bröckelnde Erde und schneiden Sie weiche oder schwarze Wurzeln ab, falls vorhanden.",
      "Geben Sie etwas Mischung auf den Boden des neuen Topfes mit Abzugsloch, dann die Pflanze, so tief wie vorher.",
      "Füllen Sie mit der Mischung auf, ohne fest anzudrücken.",
      "Warten Sie einige Tage mit dem Gießen, damit kleine Verletzungen an den Wurzeln abtrocknen.",
    ],
    offsetSteps: [
      "Trennen Sie die Kindel ab, solange sie klein sind, möglichst mit einigen Wurzeln.",
      "Setzen Sie sie einzeln in einen kleinen Topf mit Kakteenerde und warten Sie einige Tage bis zum ersten, sparsamen Gießen.",
    ],
    watering: "Danach nur gießen, wenn die Erde trocken ist:",
    wateringLink: "unser Gießplaner gibt Ihnen einen Rhythmus",
    noscript: "Der Rechner braucht JavaScript. Die Tabelle oben nennt dieselben Werte für gängige Topfgrößen.",
  },
  method: {
    title: "So funktioniert der Rechner",
    text: [
      "Der neue Topf lässt 2,5 bis 4 cm zwischen Wurzelballen und Topfwand, wie Penn State Extension empfiehlt (1 bis 1,5 Zoll). Das Tool nimmt den Durchmesser des aktuellen Topfes als Größe des Wurzelballens und rundet auf den Zentimeter. Die University of Florida (UF/IFAS) rät, höchstens zwei Topfgrößen nach oben zu gehen: Ein zu großer Topf hält zu viel Feuchtigkeit.",
      "Das Volumen ist reine Geometrie: ein Topf, so hoch wie breit, dessen Boden drei Viertel der Öffnung misst, sofern Sie keine Höhe angeben. Handelsübliche Töpfe sind unterschiedlich: Nehmen Sie diese Liter als Richtwert.",
      "Die Mischung folgt der Royal Horticultural Society: torffreie Universalerde mit 50 % Sand oder Kies. Penn State schlägt außerdem je ein Drittel Erde, Sand und Perlite oder Lavagestein vor.",
      "Als Jahreszeit gelten Frühjahr und Frühsommer, in Europa März bis Juli: der Zeitraum, den die RHS für das Abtrennen der Kindel nennt. Penn State empfiehlt, die Erde alle zwei Jahre zu erneuern.",
    ],
    checked: "Quellen geprüft am {date}.",
  },
  wateringPath: "/de/aloe-vera-giessen/",
};

const it: RepottingUi = {
  table: {
    title: "Che vaso scegliere per rinvasare un'aloe vera, e quanto terriccio",
    intro: "Per ogni misura del vaso attuale: il diametro del nuovo vaso, il terriccio da preparare e la parte di sabbia o ghiaia del miscuglio.",
    caption: "Vaso tondo alto quanto largo. Miscuglio: metà terriccio universale senza torba, metà sabbia grossa o ghiaia fine (RHS).",
    current: "Vaso attuale (diametro)",
    newPot: "Nuovo vaso",
    litres: "Terriccio da preparare",
    grit: "Di cui sabbia o ghiaia",
  },
  calc: {
    title: "Calcola il rinvaso della tua aloe vera",
    intro: "Misura il vaso attuale da un bordo all'altro: lo strumento ti dà la misura del nuovo vaso, quanto miscuglio preparare e se è il momento giusto.",
    diameter: "Diametro (o lato) del vaso attuale, in cm",
    height: "Altezza del vaso attuale, in cm (facoltativo)",
    shape: "Forma del vaso",
    shapes: { round: "Tondo", square: "Quadrato" },
    reasonsLegend: "Perché pensi di rinvasare?",
    reasons: {
      roots: "Le radici escono dal foro del vaso",
      tipping: "La pianta è troppo pesante e si ribalta",
      oldSoil: "Il terriccio ha più di due anni",
      offsets: "Voglio separare dei polloni",
    },
    month: "Mese",
    submit: "Calcola",
    timings: {
      now: "È la stagione giusta: puoi rinvasare adesso.",
      wait: "Aspetta la primavera: rinvasa tra marzo e luglio, quando la pianta riprende a crescere.",
      notNeeded: "Non c'è bisogno di rinvasare: una pianta che sta ancora nel suo vaso può restarci. Rinnova il terriccio più o meno ogni due anni.",
    },
    potLine: "Nuovo vaso: da {min} a {max} cm di diametro.",
    potNote: "Cioè da 2,5 a 4 cm di terriccio tutto intorno alla zolla. Non più grande: un vaso troppo grande resta umido e fa marcire le radici.",
    volumeLine: "Miscuglio da preparare: da {min} a {max} litri al massimo, secondo il vaso scelto (la zolla ne occupa una parte).",
    mixLine: "Per {max} litri: {compost} L di terriccio universale senza torba e {grit} L di sabbia grossa o ghiaia fine.",
    cactusNote: "Va bene anche un terriccio per cactus e piante grasse già pronto.",
    stepsTitle: "Passo per passo",
    steps: [
      "Aspetta che il terriccio sia asciutto, poi estrai la pianta dal vaso.",
      "Togli il terriccio vecchio che si sbriciola e taglia le radici molli o nere, se ce ne sono.",
      "Metti un po' di miscuglio sul fondo del nuovo vaso, forato, poi la pianta, alla stessa altezza di prima.",
      "Riempi con il miscuglio senza pressare troppo.",
      "Aspetta qualche giorno prima di annaffiare, il tempo che le piccole ferite delle radici si asciughino.",
    ],
    offsetSteps: [
      "Stacca i polloni quando sono ancora piccoli, se possibile con qualche radice.",
      "Rinvasali da soli in un vasetto di terriccio per cactus e aspetta qualche giorno prima della prima annaffiatura leggera.",
    ],
    watering: "Poi annaffia solo quando il terriccio è asciutto:",
    wateringLink: "il nostro calendario delle annaffiature ti dà un ritmo",
    noscript: "Il calcolatore ha bisogno di JavaScript. La tabella qui sopra dà gli stessi riferimenti per le misure di vaso più comuni.",
  },
  method: {
    title: "Come funziona il calcolatore",
    text: [
      "Il nuovo vaso lascia da 2,5 a 4 cm tra la zolla e la parete, come consiglia Penn State Extension (da 1 a 1,5 pollici). Lo strumento prende il diametro del vaso attuale come misura della zolla e arrotonda al centimetro. L'Università della Florida (UF/IFAS) ricorda di non salire di più di due misure: un vaso troppo grande trattiene troppa umidità.",
      "Il volume è un calcolo geometrico: un vaso alto quanto largo, con il fondo pari a tre quarti dell'apertura, a meno che tu non indichi l'altezza. I vasi in commercio variano: considera questi litri un ordine di grandezza.",
      "Il miscuglio segue la Royal Horticultural Society: terriccio universale senza torba con il 50 % di sabbia o ghiaia. Penn State propone anche un terzo di terriccio, un terzo di sabbia e un terzo di perlite o lapillo vulcanico.",
      "La stagione considerata è la primavera e l'inizio dell'estate, da marzo a luglio in Europa: il periodo che la RHS indica per separare i polloni. Penn State consiglia di rinnovare il terriccio ogni due anni.",
    ],
    checked: "Fonti verificate il {date}.",
  },
  wateringPath: "/it/annaffiare-aloe-vera/",
};

const ptPt: RepottingUi = {
  table: {
    title: "Que tamanho de vaso para mudar um aloe vera, e quanto substrato",
    intro: "Para cada tamanho de vaso atual: o diâmetro do novo vaso, o substrato a preparar e a parte de areia ou gravilha da mistura.",
    caption: "Vaso redondo tão alto como largo. Mistura: metade substrato universal sem turfa, metade areia grossa ou gravilha fina (RHS).",
    current: "Vaso atual (diâmetro)",
    newPot: "Novo vaso",
    litres: "Substrato a preparar",
    grit: "Dos quais areia ou gravilha",
  },
  calc: {
    title: "Calcula a mudança de vaso do teu aloe vera",
    intro: "Mede o vaso atual de um lado ao outro da abertura: a ferramenta dá-te o tamanho do novo vaso, quanta mistura preparar e se é a altura certa.",
    diameter: "Diâmetro (ou lado) do vaso atual, em cm",
    height: "Altura do vaso atual, em cm (opcional)",
    shape: "Forma do vaso",
    shapes: { round: "Redondo", square: "Quadrado" },
    reasonsLegend: "Porque pensas em mudar de vaso?",
    reasons: {
      roots: "Há raízes a sair pelo furo do vaso",
      tipping: "A planta está pesada demais e tomba",
      oldSoil: "O substrato tem mais de dois anos",
      offsets: "Quero separar rebentos",
    },
    month: "Mês",
    submit: "Calcular",
    timings: {
      now: "É a estação certa: podes mudar de vaso agora.",
      wait: "Espera pela primavera: muda de vaso entre março e julho, quando a planta volta a crescer.",
      notNeeded: "Não é preciso mudar de vaso: uma planta que ainda cabe no vaso pode ficar nele. Renova o substrato mais ou menos de dois em dois anos.",
    },
    potLine: "Novo vaso: {min} a {max} cm de diâmetro.",
    potNote: "Ou seja, 2,5 a 4 cm de substrato à volta do torrão. Não maior: um vaso grande demais fica húmido e apodrece as raízes.",
    volumeLine: "Mistura a preparar: {min} a {max} litros no máximo, conforme o vaso escolhido (o torrão ocupa uma parte).",
    mixLine: "Para {max} litros: {compost} L de substrato universal sem turfa e {grit} L de areia grossa ou gravilha fina.",
    cactusNote: "Um substrato para cactos e suculentas já preparado também serve.",
    stepsTitle: "Passo a passo",
    steps: [
      "Espera que o substrato esteja seco e tira a planta do vaso.",
      "Retira o substrato velho que se desfaz e corta as raízes moles ou pretas, se as houver.",
      "Põe um pouco de mistura no fundo do novo vaso, com furos, e depois a planta, à mesma altura de antes.",
      "Enche com a mistura sem calcar com força.",
      "Espera alguns dias antes de regar, para que as pequenas feridas das raízes sequem.",
    ],
    offsetSteps: [
      "Separa os rebentos ainda pequenos, se possível com algumas raízes.",
      "Planta-os sozinhos num vaso pequeno com substrato para cactos e espera alguns dias antes de uma primeira rega leve.",
    ],
    watering: "Depois, rega só quando o substrato estiver seco:",
    wateringLink: "o nosso planeador de rega dá-te um ritmo",
    noscript: "A calculadora precisa de JavaScript. A tabela acima dá as mesmas referências para os tamanhos de vaso habituais.",
  },
  method: {
    title: "Como funciona a calculadora",
    text: [
      "O novo vaso deixa 2,5 a 4 cm entre o torrão e a parede, como aconselha a Penn State Extension (1 a 1,5 polegadas). A ferramenta usa o diâmetro do vaso atual como tamanho do torrão e arredonda ao centímetro. A Universidade da Florida (UF/IFAS) lembra que não se deve subir mais de dois tamanhos: um vaso grande demais retém humidade a mais.",
      "O volume é um cálculo geométrico: um vaso tão alto como largo, cujo fundo mede três quartos da abertura, a não ser que indiques a altura. Os vasos à venda variam: toma estes litros como uma referência.",
      "A mistura segue a Royal Horticultural Society: substrato universal sem turfa com 50 % de areia ou gravilha. A Penn State propõe também um terço de substrato, um terço de areia e um terço de perlite ou pedra vulcânica.",
      "A estação considerada é a primavera e o início do verão, de março a julho na Europa: o período que a RHS indica para separar rebentos. A Penn State aconselha renovar o substrato de dois em dois anos.",
    ],
    checked: "Fontes verificadas em {date}.",
  },
  wateringPath: "/pt-pt/rega-aloe-vera/",
};

const pl: RepottingUi = {
  table: {
    title: "Jaka doniczka do przesadzenia aloesu i ile podłoża",
    intro: "Dla każdego rozmiaru obecnej doniczki: średnica nowej doniczki, ilość podłoża do przygotowania i część piasku lub żwirku w mieszance.",
    caption: "Okrągła doniczka tak wysoka jak szeroka. Mieszanka: w połowie uniwersalna ziemia bez torfu, w połowie gruboziarnisty piasek lub drobny żwirek (RHS).",
    current: "Obecna doniczka (średnica)",
    newPot: "Nowa doniczka",
    litres: "Podłoże do przygotowania",
    grit: "W tym piasek lub żwirek",
  },
  calc: {
    title: "Oblicz przesadzanie swojego aloesu",
    intro: "Zmierz obecną doniczkę w poprzek otworu: narzędzie poda rozmiar nowej doniczki, ilość mieszanki do przygotowania i czy to dobry moment.",
    diameter: "Średnica (lub bok) obecnej doniczki w cm",
    height: "Wysokość obecnej doniczki w cm (opcjonalnie)",
    shape: "Kształt doniczki",
    shapes: { round: "Okrągła", square: "Kwadratowa" },
    reasonsLegend: "Dlaczego myślisz o przesadzeniu?",
    reasons: {
      roots: "Korzenie wychodzą przez otwór w dnie",
      tipping: "Roślina jest za ciężka i się przewraca",
      oldSoil: "Podłoże ma ponad dwa lata",
      offsets: "Chcę oddzielić odrosty",
    },
    month: "Miesiąc",
    submit: "Oblicz",
    timings: {
      now: "To dobra pora roku: możesz przesadzić teraz.",
      wait: "Poczekaj do wiosny: przesadzaj od marca do lipca, gdy roślina znów rośnie.",
      notNeeded: "Nie trzeba przesadzać: roślina, która mieści się w doniczce, może w niej zostać. Wymieniaj podłoże mniej więcej co dwa lata.",
    },
    potLine: "Nowa doniczka: od {min} do {max} cm średnicy.",
    potNote: "Czyli 2,5–4 cm podłoża dookoła bryły korzeniowej. Nie większa: zbyt duża doniczka trzyma wilgoć i korzenie gniją.",
    volumeLine: "Mieszanka do przygotowania: najwyżej od {min} do {max} litrów, zależnie od wybranej doniczki (bryła korzeniowa zajmuje część).",
    mixLine: "Na {max} litrów: {compost} l uniwersalnej ziemi bez torfu i {grit} l gruboziarnistego piasku lub drobnego żwirku.",
    cactusNote: "Gotowe podłoże do kaktusów i sukulentów też się nada.",
    stepsTitle: "Krok po kroku",
    steps: [
      "Poczekaj, aż podłoże będzie suche, i wyjmij roślinę z doniczki.",
      "Usuń starą, kruszącą się ziemię i odetnij miękkie lub czarne korzenie, jeśli są.",
      "Wsyp trochę mieszanki na dno nowej doniczki z otworami, a potem włóż roślinę na tę samą głębokość co wcześniej.",
      "Uzupełnij mieszanką, nie ugniatając mocno.",
      "Odczekaj kilka dni przed podlaniem, aby drobne rany korzeni zdążyły przeschnąć.",
    ],
    offsetSteps: [
      "Oddziel odrosty, póki są małe, najlepiej z kilkoma korzeniami.",
      "Posadź je osobno w małej doniczce z podłożem do kaktusów i odczekaj kilka dni przed pierwszym, lekkim podlaniem.",
    ],
    watering: "Potem podlewaj tylko wtedy, gdy podłoże jest suche:",
    wateringLink: "nasz planer podlewania podpowie Ci rytm",
    noscript: "Kalkulator wymaga JavaScriptu. Tabela powyżej podaje te same wartości dla typowych rozmiarów doniczek.",
  },
  method: {
    title: "Jak działa kalkulator",
    text: [
      "Nowa doniczka zostawia 2,5–4 cm między bryłą korzeniową a ścianką, jak radzi Penn State Extension (1–1,5 cala). Narzędzie przyjmuje średnicę obecnej doniczki jako rozmiar bryły korzeniowej i zaokrągla do centymetra. Uniwersytet Florydy (UF/IFAS) przypomina, by nie zwiększać doniczki o więcej niż dwa rozmiary: zbyt duża zatrzymuje za dużo wilgoci.",
      "Objętość to rachunek geometryczny: doniczka tak wysoka jak szeroka, z dnem równym trzem czwartym otworu, chyba że podasz wysokość. Doniczki w sklepach się różnią: traktuj te litry jako orientacyjne.",
      "Mieszanka idzie za Royal Horticultural Society: uniwersalna ziemia bez torfu z 50% piasku lub żwirku. Penn State proponuje też po jednej trzeciej ziemi, piasku i perlitu lub skały wulkanicznej.",
      "Przyjęta pora roku to wiosna i początek lata, od marca do lipca w Europie: okres, który RHS podaje dla oddzielania odrostów. Penn State radzi wymieniać podłoże co dwa lata.",
    ],
    checked: "Źródła sprawdzone {date}.",
  },
  wateringPath: "/pl/podlewanie-aloesu/",
};

export const REPOTTING_UI: Record<Locale, RepottingUi> = { fr, en, es, de, it, "pt-pt": ptPt, pl };

export const REPOTTING_HEADINGS = {
  table: "repotting-pot-size-table",
  calculator: "repotting-calculator",
  method: "repotting-method",
} as const;
