/*
 * Text of the water-rich fruit and vegetable lists and the "water on your
 * plate" counter (src/data/plate-water.ts, shown inside the "water-rich foods"
 * article) in every locale. Profile names, column headings and the Ciqual
 * credit come from src/i18n/water-ui.ts.
 * Placeholders: {n}, {ml}, {min}, {max}, {profile}.
 */
import type { Locale } from "./locales";
import type { Band } from "../data/plate-water";

export interface PlateWaterUi {
  fruits: { title: string; intro: string };
  vegetables: { title: string; intro: string };
  counter: {
    title: string;
    intro: string;
    food: string;
    portions: string;
    add: string;
    remove: string;
    groups: { fruits: string; vegetables: string; other: string };
    profile: string;
    submit: string;
    total: string;
    range: string;
    bands: Record<Band, string>;
    drinks: string;
    calculatorLink: string;
    noscript: string;
  };
  method: { title: string; text: string[] };
}

const fr: PlateWaterUi = {
  fruits: { title: "Les fruits les plus riches en eau", intro: "Les {n} fruits de notre table qui contiennent au moins 80 g d'eau pour 100 g, du plus riche au moins riche." },
  vegetables: { title: "Les légumes les plus riches en eau", intro: "Les {n} légumes les plus hydratants de notre table, crus ou cuits, avec au moins 80 g d'eau pour 100 g." },
  counter: {
    title: "Combien d'eau apporte votre assiette ?",
    intro: "Choisissez les fruits, légumes, soupes ou laitages de votre journée et le nombre de portions : l'outil additionne l'eau qu'ils apportent et la compare à la part que les aliments couvrent d'habitude.",
    food: "Aliment",
    portions: "Portions",
    add: "Ajouter un aliment",
    remove: "Retirer",
    groups: { fruits: "Fruits", vegetables: "Légumes", other: "Soupes et laitages" },
    profile: "Pour",
    submit: "Calculer",
    total: "Votre sélection apporte environ {ml} ml d'eau.",
    range: "{profile} : l'EFSA compte que les aliments apportent 20 à 30 % de l'eau de la journée, soit {min} à {max} ml.",
    bands: {
      below: "C'est moins que la part habituelle des aliments : les autres repas en apporteront aussi, et les boissons font le reste.",
      within: "C'est dans la part habituelle des aliments.",
      above: "C'est plus que la part habituelle des aliments : une bonne nouvelle, mais les boissons restent nécessaires.",
    },
    drinks: "Les aliments complètent l'hydratation, ils ne la remplacent pas : buvez régulièrement au cours de la journée.",
    calculatorLink: "Combien boire en tout ? Voir le calculateur d'eau par jour",
    noscript: "Le compteur a besoin de JavaScript. Les tableaux ci-dessus donnent l'eau apportée par une portion de chaque fruit et légume.",
  },
  method: {
    title: "D'où viennent ces chiffres",
    text: [
      "Les teneurs en eau viennent de la table Ciqual 2025 de l'Anses, pour 100 g d'aliment. Les portions sont une estimation de notre équipe ; un gramme d'eau fait environ un millilitre.",
      "La part des aliments vient de l'EFSA, qui a supposé que les aliments apportent 20 à 30 % de l'eau totale ; une analyse d'enquêtes françaises et britanniques a confirmé cet ordre de grandeur. Ce sont des repères pour une température et une activité modérées, pas une prescription.",
    ],
  },
};

const en: PlateWaterUi = {
  fruits: { title: "The fruits richest in water", intro: "The {n} fruits in our table with at least 80 g of water per 100 g, from the richest down." },
  vegetables: { title: "The vegetables richest in water", intro: "The {n} most hydrating vegetables in our table, raw or cooked, with at least 80 g of water per 100 g." },
  counter: {
    title: "How much water is on your plate?",
    intro: "Choose the fruit, vegetables, soups or dairy of your day and the number of portions: the tool adds up the water they supply and compares it with the share food usually covers.",
    food: "Food",
    portions: "Portions",
    add: "Add a food",
    remove: "Remove",
    groups: { fruits: "Fruit", vegetables: "Vegetables", other: "Soups and dairy" },
    profile: "For",
    submit: "Calculate",
    total: "Your selection supplies about {ml} ml of water.",
    range: "{profile}: EFSA counts on food supplying 20 to 30% of the day's water, that is {min} to {max} ml.",
    bands: {
      below: "That is less than food's usual share: your other meals will add some, and drinks do the rest.",
      within: "That is within food's usual share.",
      above: "That is more than food's usual share: good news, but you still need to drink.",
    },
    drinks: "Food adds to hydration; it does not replace it: drink regularly through the day.",
    calculatorLink: "How much to drink in all? See the water-per-day calculator",
    noscript: "The counter needs JavaScript. The tables above give the water in one portion of each fruit and vegetable.",
  },
  method: {
    title: "Where these figures come from",
    text: [
      "Water contents come from the Anses Ciqual 2025 table, per 100 g of food. Portions are our team's estimate; one gram of water is about one millilitre.",
      "Food's share comes from EFSA, which assumed food supplies 20 to 30% of total water; an analysis of French and UK surveys confirmed that order of magnitude. These are reference values for moderate temperature and activity, not a prescription.",
    ],
  },
};

const es: PlateWaterUi = {
  fruits: { title: "Las frutas con más agua", intro: "Las {n} frutas de nuestra tabla con al menos 80 g de agua por 100 g, de la más rica a la menos rica." },
  vegetables: { title: "Las verduras con más agua", intro: "Las {n} verduras más hidratantes de nuestra tabla, crudas o cocidas, con al menos 80 g de agua por 100 g." },
  counter: {
    title: "¿Cuánta agua aporta tu plato?",
    intro: "Elige las frutas, verduras, sopas o lácteos de tu día y el número de porciones: la herramienta suma el agua que aportan y la compara con la parte que suelen cubrir los alimentos.",
    food: "Alimento",
    portions: "Porciones",
    add: "Añadir un alimento",
    remove: "Quitar",
    groups: { fruits: "Frutas", vegetables: "Verduras", other: "Sopas y lácteos" },
    profile: "Para",
    submit: "Calcular",
    total: "Tu selección aporta unos {ml} ml de agua.",
    range: "{profile}: la EFSA cuenta con que los alimentos aporten del 20 al 30 % del agua del día, es decir, de {min} a {max} ml.",
    bands: {
      below: "Es menos que la parte habitual de los alimentos: las demás comidas aportarán más, y las bebidas hacen el resto.",
      within: "Está dentro de la parte habitual de los alimentos.",
      above: "Es más que la parte habitual de los alimentos: buena noticia, pero sigue siendo necesario beber.",
    },
    drinks: "Los alimentos completan la hidratación, no la sustituyen: bebe con regularidad a lo largo del día.",
    calculatorLink: "¿Cuánto beber en total? Ver la calculadora de agua al día",
    noscript: "El contador necesita JavaScript. Las tablas de arriba dan el agua de una porción de cada fruta y verdura.",
  },
  method: {
    title: "De dónde salen estas cifras",
    text: [
      "El contenido de agua procede de la tabla Ciqual 2025 de la Anses, por 100 g de alimento. Las porciones son una estimación de nuestro equipo; un gramo de agua equivale aproximadamente a un mililitro.",
      "La parte de los alimentos procede de la EFSA, que supuso que los alimentos aportan del 20 al 30 % del agua total; un análisis de encuestas francesas y británicas confirmó ese orden de magnitud. Son referencias para temperatura y actividad moderadas, no una prescripción.",
    ],
  },
};

const de: PlateWaterUi = {
  fruits: { title: "Die wasserreichsten Obstsorten", intro: "Die {n} Obstsorten unserer Tabelle mit mindestens 80 g Wasser pro 100 g, von der wasserreichsten an." },
  vegetables: { title: "Die wasserreichsten Gemüse", intro: "Die {n} wasserreichsten Gemüse unserer Tabelle, roh oder gegart, mit mindestens 80 g Wasser pro 100 g." },
  counter: {
    title: "Wie viel Wasser liegt auf Ihrem Teller?",
    intro: "Wählen Sie Obst, Gemüse, Suppen oder Milchprodukte Ihres Tages und die Zahl der Portionen: Das Tool addiert das enthaltene Wasser und vergleicht es mit dem Anteil, den Lebensmittel üblicherweise decken.",
    food: "Lebensmittel",
    portions: "Portionen",
    add: "Lebensmittel hinzufügen",
    remove: "Entfernen",
    groups: { fruits: "Obst", vegetables: "Gemüse", other: "Suppen und Milchprodukte" },
    profile: "Für",
    submit: "Berechnen",
    total: "Ihre Auswahl liefert etwa {ml} ml Wasser.",
    range: "{profile}: Die EFSA rechnet damit, dass Lebensmittel 20 bis 30 % des Tageswassers liefern, also {min} bis {max} ml.",
    bands: {
      below: "Das ist weniger als der übliche Anteil der Lebensmittel: Die anderen Mahlzeiten tragen noch bei, Getränke liefern den Rest.",
      within: "Das liegt im üblichen Anteil der Lebensmittel.",
      above: "Das ist mehr als der übliche Anteil der Lebensmittel: erfreulich, aber Trinken bleibt nötig.",
    },
    drinks: "Lebensmittel ergänzen die Flüssigkeitszufuhr, sie ersetzen sie nicht: Trinken Sie regelmäßig über den Tag verteilt.",
    calculatorLink: "Wie viel insgesamt trinken? Zum Rechner für die tägliche Wassermenge",
    noscript: "Der Zähler braucht JavaScript. Die Tabellen oben nennen das Wasser in einer Portion jedes Obstes und Gemüses.",
  },
  method: {
    title: "Woher die Zahlen stammen",
    text: [
      "Die Wassergehalte stammen aus der Ciqual-Tabelle 2025 der Anses, pro 100 g Lebensmittel. Die Portionen sind eine Schätzung unseres Teams; ein Gramm Wasser entspricht etwa einem Milliliter.",
      "Der Anteil der Lebensmittel stammt von der EFSA, die annahm, dass Lebensmittel 20 bis 30 % des Gesamtwassers liefern; eine Auswertung französischer und britischer Erhebungen bestätigte diese Größenordnung. Es sind Richtwerte bei mäßiger Temperatur und Aktivität, keine Verordnung.",
    ],
  },
};

const it: PlateWaterUi = {
  fruits: { title: "La frutta più ricca di acqua", intro: "I {n} frutti della nostra tabella con almeno 80 g di acqua per 100 g, dal più ricco al meno ricco." },
  vegetables: { title: "Le verdure più ricche di acqua", intro: "Le {n} verdure più idratanti della nostra tabella, crude o cotte, con almeno 80 g di acqua per 100 g." },
  counter: {
    title: "Quanta acqua c'è nel tuo piatto?",
    intro: "Scegli frutta, verdura, zuppe o latticini della tua giornata e il numero di porzioni: lo strumento somma l'acqua che apportano e la confronta con la parte che di solito coprono gli alimenti.",
    food: "Alimento",
    portions: "Porzioni",
    add: "Aggiungi un alimento",
    remove: "Togli",
    groups: { fruits: "Frutta", vegetables: "Verdura", other: "Zuppe e latticini" },
    profile: "Per",
    submit: "Calcola",
    total: "La tua selezione apporta circa {ml} ml di acqua.",
    range: "{profile}: l'EFSA conta che gli alimenti apportino dal 20 al 30 % dell'acqua della giornata, cioè da {min} a {max} ml.",
    bands: {
      below: "È meno della parte abituale degli alimenti: gli altri pasti ne aggiungeranno, e le bevande fanno il resto.",
      within: "Rientra nella parte abituale degli alimenti.",
      above: "È più della parte abituale degli alimenti: una buona notizia, ma bere resta necessario.",
    },
    drinks: "Gli alimenti completano l'idratazione, non la sostituiscono: bevi regolarmente durante la giornata.",
    calculatorLink: "Quanto bere in tutto? Vedi il calcolatore dell'acqua al giorno",
    noscript: "Il contatore ha bisogno di JavaScript. Le tabelle qui sopra indicano l'acqua di una porzione di ogni frutto e verdura.",
  },
  method: {
    title: "Da dove vengono questi numeri",
    text: [
      "Il contenuto d'acqua viene dalla tabella Ciqual 2025 dell'Anses, per 100 g di alimento. Le porzioni sono una stima del nostro team; un grammo d'acqua corrisponde a circa un millilitro.",
      "La parte degli alimenti viene dall'EFSA, che ha ipotizzato che gli alimenti apportino dal 20 al 30 % dell'acqua totale; un'analisi di indagini francesi e britanniche ha confermato quest'ordine di grandezza. Sono riferimenti per temperatura e attività moderate, non una prescrizione.",
    ],
  },
};

const ptPt: PlateWaterUi = {
  fruits: { title: "As frutas mais ricas em água", intro: "As {n} frutas da nossa tabela com pelo menos 80 g de água por 100 g, da mais rica para a menos rica." },
  vegetables: { title: "Os legumes mais ricos em água", intro: "Os {n} legumes mais hidratantes da nossa tabela, crus ou cozidos, com pelo menos 80 g de água por 100 g." },
  counter: {
    title: "Quanta água tem o teu prato?",
    intro: "Escolhe as frutas, legumes, sopas ou laticínios do teu dia e o número de porções: a ferramenta soma a água que fornecem e compara-a com a parte que os alimentos costumam cobrir.",
    food: "Alimento",
    portions: "Porções",
    add: "Adicionar um alimento",
    remove: "Retirar",
    groups: { fruits: "Frutas", vegetables: "Legumes", other: "Sopas e laticínios" },
    profile: "Para",
    submit: "Calcular",
    total: "A tua seleção fornece cerca de {ml} ml de água.",
    range: "{profile}: a EFSA conta que os alimentos forneçam 20 a 30 % da água do dia, ou seja, {min} a {max} ml.",
    bands: {
      below: "É menos do que a parte habitual dos alimentos: as outras refeições vão acrescentar, e as bebidas fazem o resto.",
      within: "Está dentro da parte habitual dos alimentos.",
      above: "É mais do que a parte habitual dos alimentos: boa notícia, mas continua a ser preciso beber.",
    },
    drinks: "Os alimentos completam a hidratação, não a substituem: bebe com regularidade ao longo do dia.",
    calculatorLink: "Quanto beber no total? Ver a calculadora de água por dia",
    noscript: "O contador precisa de JavaScript. As tabelas acima indicam a água de uma porção de cada fruta e legume.",
  },
  method: {
    title: "De onde vêm estes números",
    text: [
      "O teor de água vem da tabela Ciqual 2025 da Anses, por 100 g de alimento. As porções são uma estimativa da nossa equipa; um grama de água corresponde a cerca de um mililitro.",
      "A parte dos alimentos vem da EFSA, que assumiu que os alimentos fornecem 20 a 30 % da água total; uma análise de inquéritos franceses e britânicos confirmou essa ordem de grandeza. São referências para temperatura e atividade moderadas, não uma prescrição.",
    ],
  },
};

const pl: PlateWaterUi = {
  fruits: { title: "Owoce najbogatsze w wodę", intro: "{n} owoców z naszej tabeli zawierających co najmniej 80 g wody na 100 g, od najbogatszego." },
  vegetables: { title: "Warzywa najbogatsze w wodę", intro: "{n} najbardziej nawadniających warzyw z naszej tabeli, surowych lub gotowanych, z co najmniej 80 g wody na 100 g." },
  counter: {
    title: "Ile wody jest na Twoim talerzu?",
    intro: "Wybierz owoce, warzywa, zupy lub nabiał ze swojego dnia i liczbę porcji: narzędzie zsumuje wodę, którą dostarczają, i porówna ją z częścią, którą zwykle pokrywa żywność.",
    food: "Produkt",
    portions: "Porcje",
    add: "Dodaj produkt",
    remove: "Usuń",
    groups: { fruits: "Owoce", vegetables: "Warzywa", other: "Zupy i nabiał" },
    profile: "Dla",
    submit: "Oblicz",
    total: "Twój wybór dostarcza około {ml} ml wody.",
    range: "{profile}: EFSA zakłada, że żywność dostarcza 20–30% wody w ciągu dnia, czyli od {min} do {max} ml.",
    bands: {
      below: "To mniej niż zwykła część z żywności: inne posiłki jeszcze coś dodadzą, a resztę dostarczą napoje.",
      within: "To mieści się w zwykłej części z żywności.",
      above: "To więcej niż zwykła część z żywności: dobra wiadomość, ale picie nadal jest potrzebne.",
    },
    drinks: "Żywność uzupełnia nawodnienie, ale go nie zastępuje: pij regularnie w ciągu dnia.",
    calculatorLink: "Ile pić w sumie? Zobacz kalkulator wody na dzień",
    noscript: "Licznik wymaga JavaScriptu. Tabele powyżej podają wodę w jednej porcji każdego owocu i warzywa.",
  },
  method: {
    title: "Skąd pochodzą te liczby",
    text: [
      "Zawartość wody pochodzi z tabeli Ciqual 2025 agencji Anses, na 100 g produktu. Porcje to szacunek naszego zespołu; gram wody to około mililitr.",
      "Część z żywności pochodzi od EFSA, która przyjęła, że żywność dostarcza 20–30% całkowitej wody; analiza badań francuskich i brytyjskich potwierdziła ten rząd wielkości. To wartości orientacyjne przy umiarkowanej temperaturze i aktywności, a nie zalecenie.",
    ],
  },
};

export const PLATE_WATER_UI: Record<Locale, PlateWaterUi> = { fr, en, es, de, it, "pt-pt": ptPt, pl };

export const PLATE_WATER_HEADINGS = {
  fruits: "fruits-richest-in-water",
  vegetables: "vegetables-richest-in-water",
  counter: "water-on-your-plate",
  method: "plate-water-method",
} as const;
