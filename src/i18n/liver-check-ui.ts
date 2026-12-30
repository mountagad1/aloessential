/*
 * Text of the liver and digestion supplement label checker
 * (src/data/liver-check.ts, shown inside the "digestion, liver, detox"
 * article) in every locale.
 * Placeholders: {name}, {min}, {unit}, {date}.
 */
import type { Locale } from "./locales";
import type { Level, Status, Word } from "../data/liver-check";

type IngredientId = "choline" | "vitaminB6" | "molybdenum" | "calcium" | "charcoal" | "lactulose" | "bacteria" | "milkThistle" | "artichoke" | "otherPlants";

export interface LiverCheckUi {
  table: {
    title: string;
    intro: string;
    caption: string;
    ingredient: string;
    status: string;
    claim: string;
    condition: string;
    statuses: Record<Status, string>;
    rows: Record<IngredientId, { name: string; claim: string; condition: string }>;
  };
  checker: {
    title: string;
    intro: string;
    ingredientsLegend: string;
    amount: string;
    wordsLegend: string;
    words: Record<Word, string>;
    submit: string;
    empty: string;
    levels: Record<Level, string>;
    verdicts: Record<Level, string>;
    notes: { enough: string; tooLittle: string; noAmount: string; bacteria: string; onHold: string };
    wordNotes: Record<Word, string>;
    reminder: string;
    noscript: string;
  };
  method: { title: string; text: string[]; checked: string };
}

const fr: LiverCheckUi = {
  table: {
    title: "Compléments pour le foie et la digestion : ce que chaque ingrédient peut promettre",
    intro: "Pour les ingrédients les plus courants des compléments « foie », « digestion » ou « détox » : la promesse autorisée en Europe, et la quantité qu'il faut pour l'afficher.",
    caption: "Allégations du règlement (UE) n° 432/2012. Dose journalière d'un complément alimentaire.",
    ingredient: "Ingrédient",
    status: "Statut",
    claim: "Ce que l'étiquette peut dire",
    condition: "À condition d'apporter",
    statuses: { authorised: "Allégation autorisée", none: "Aucune allégation autorisée" },
    rows: {
      choline: { name: "Choline", claim: "Contribue au maintien d'une fonction hépatique normale ; au métabolisme normal des lipides ; au métabolisme normal de l'homocystéine", condition: "Au moins 82,5 mg par portion" },
      vitaminB6: { name: "Vitamine B6", claim: "Contribue à la synthèse normale de la cystéine", condition: "Au moins 0,21 mg (15 % de la VNR)" },
      molybdenum: { name: "Molybdène", claim: "Contribue au métabolisme normal des acides aminés soufrés", condition: "Au moins 7,5 µg (15 % de la VNR)" },
      calcium: { name: "Calcium", claim: "Contribue au fonctionnement normal des enzymes digestives", condition: "Au moins 120 mg (15 % de la VNR)" },
      charcoal: { name: "Charbon actif", claim: "Contribue à réduire l'excès de flatulences après le repas", condition: "1 g par portion : 1 g au moins 30 minutes avant et 1 g juste après le repas" },
      lactulose: { name: "Lactulose", claim: "Contribue à accélérer le transit intestinal", condition: "10 g en une seule portion par jour" },
      bacteria: { name: "Bactéries lactiques et bifidobactéries (« probiotiques »)", claim: "Aucune : l'EFSA a jugé les dossiers insuffisants, et le mot « probiotique » est lui-même une allégation", condition: "—" },
      milkThistle: { name: "Chardon-Marie (silymarine)", claim: "Aucune : allégation « en attente » au niveau européen", condition: "—" },
      artichoke: { name: "Artichaut", claim: "Aucune : allégation « en attente » au niveau européen", condition: "—" },
      otherPlants: { name: "Autres plantes (radis noir, pissenlit, desmodium, curcuma…)", claim: "Aucune allégation autorisée pour le foie", condition: "—" },
    },
  },
  checker: {
    title: "Vérifiez l'étiquette d'un complément « foie » ou « digestion »",
    intro: "Cochez les ingrédients de la formule et indiquez leur quantité par dose journalière, puis les mots que vous voyez sur l'emballage : l'outil vous dit quelles promesses sont autorisées.",
    ingredientsLegend: "Ingrédients de la formule",
    amount: "Quantité par dose journalière ({unit})",
    wordsLegend: "Mots ou promesses sur l'emballage",
    words: {
      detox: "« Détox », « drainant », « purifiant », « nettoie le foie »",
      probiotic: "« Probiotique » ou « rééquilibre la flore »",
      plantLiver: "Un bienfait pour le foie attribué à une plante",
      fastResults: "Des résultats promis en quelques jours",
      disease: "Prévenir, soigner ou guérir une maladie",
    },
    submit: "Vérifier l'étiquette",
    empty: "Cochez au moins un ingrédient ou un mot.",
    levels: { good: "Autorisé", check: "À vérifier", stop: "Non autorisé" },
    verdicts: {
      good: "Les promesses que vous avez relevées sont autorisées pour ces ingrédients, aux doses indiquées.",
      check: "Certaines promesses ne reposent sur aucune allégation autorisée : voyez les lignes « À vérifier ».",
      stop: "Au moins une promesse n'est pas autorisée, ou la dose est trop faible pour l'afficher.",
    },
    notes: {
      enough: "{name} : la dose suffit (au moins {min} {unit}) pour afficher l'allégation autorisée.",
      tooLittle: "{name} : il faut au moins {min} {unit} par dose journalière pour afficher l'allégation. En dessous, la promesse n'est pas autorisée.",
      noAmount: "{name} : regardez la quantité par dose journalière dans le tableau nutritionnel. L'allégation demande au moins {min} {unit}.",
      bacteria: "{name} : aucune allégation de santé n'est autorisée. Préférez les marques qui donnent le nom complet de chaque souche et sa quantité en UFC.",
      onHold: "{name} : les bienfaits annoncés ne sont pas des allégations autorisées. N'achetez pas pour cette promesse.",
    },
    wordNotes: {
      detox: "« Détox », « drainant » ou « purifiant » ne figurent pas parmi les allégations autorisées : le foie et les reins assurent déjà l'élimination.",
      probiotic: "La Commission européenne considère le mot « probiotique » comme une allégation de santé implicite, et aucune n'est autorisée pour ces bactéries.",
      plantLiver: "Les allégations des plantes pour le foie sont toujours « en attente » : aucune n'a été autorisée.",
      fastResults: "Méfiez-vous des promesses de résultats en quelques jours : aucune allégation autorisée ne promet de délai.",
      disease: "Promettre de prévenir, soigner ou guérir une maladie est interdit pour tout aliment, compléments compris.",
    },
    reminder: "Même en vente libre, certaines plantes et certains compléments peuvent fatiguer le foie à forte dose : respectez les doses et signalez ce que vous prenez à votre médecin ou à votre pharmacien.",
    noscript: "Le vérificateur a besoin de JavaScript. Le tableau ci-dessus donne, pour chaque ingrédient, la promesse autorisée et la quantité qu'il faut.",
  },
  method: {
    title: "Comment fonctionne le vérificateur",
    text: [
      "Les allégations et leurs conditions viennent du registre britannique des allégations nutritionnelles et de santé (version du 19 mai 2026), qui reprend sans changement la liste européenne du règlement (UE) n° 432/2012. Les libellés sont traduits de l'anglais du registre ; la version officielle dans votre langue est au registre de l'Union européenne.",
      "Pour une vitamine ou un minéral, l'allégation demande au moins une « source », soit 15 % de la valeur nutritionnelle de référence (VNR) par dose journalière : 0,21 mg de vitamine B6, 7,5 µg de molybdène, 120 mg de calcium. La choline, le charbon actif et le lactulose ont leur propre quantité minimale.",
      "Les bactéries lactiques et les plantes n'ont aucune allégation autorisée : l'EFSA a rejeté les dossiers des bactéries, et ceux des plantes sont « en attente ». L'interdiction de promettre de prévenir, soigner ou guérir une maladie vient du règlement (UE) n° 1169/2011, article 7.",
      "L'outil vérifie ce que l'étiquette a le droit de promettre. Il ne dit pas si un produit vous convient, ni s'il est efficace.",
    ],
    checked: "Allégations vérifiées le {date}.",
  },
};

const en: LiverCheckUi = {
  table: {
    title: "Liver and digestion supplements: what each ingredient may claim",
    intro: "For the most common ingredients of \"liver\", \"digestion\" or \"detox\" supplements: the claim authorised in Europe, and the amount needed to make it.",
    caption: "Claims of Regulation (EU) No 432/2012. Daily dose of a food supplement.",
    ingredient: "Ingredient",
    status: "Status",
    claim: "What the label may say",
    condition: "Provided it supplies",
    statuses: { authorised: "Authorised claim", none: "No authorised claim" },
    rows: {
      choline: { name: "Choline", claim: "Contributes to the maintenance of normal liver function; to normal lipid metabolism; to normal homocysteine metabolism", condition: "At least 82.5 mg per portion" },
      vitaminB6: { name: "Vitamin B6", claim: "Contributes to normal cysteine synthesis", condition: "At least 0.21 mg (15% of the NRV)" },
      molybdenum: { name: "Molybdenum", claim: "Contributes to normal sulphur amino acid metabolism", condition: "At least 7.5 µg (15% of the NRV)" },
      calcium: { name: "Calcium", claim: "Contributes to the normal function of digestive enzymes", condition: "At least 120 mg (15% of the NRV)" },
      charcoal: { name: "Activated charcoal", claim: "Contributes to reducing excessive flatulence after eating", condition: "1 g per portion: 1 g at least 30 minutes before and 1 g shortly after the meal" },
      lactulose: { name: "Lactulose", claim: "Contributes to an acceleration of intestinal transit", condition: "10 g in a single portion a day" },
      bacteria: { name: "Lactic acid bacteria and bifidobacteria (\"probiotics\")", claim: "None: EFSA found the dossiers insufficient, and the word \"probiotic\" is itself a claim", condition: "—" },
      milkThistle: { name: "Milk thistle (silymarin)", claim: "None: claim \"on hold\" at EU level", condition: "—" },
      artichoke: { name: "Artichoke", claim: "None: claim \"on hold\" at EU level", condition: "—" },
      otherPlants: { name: "Other plants (black radish, dandelion, desmodium, turmeric…)", claim: "No authorised liver claim", condition: "—" },
    },
  },
  checker: {
    title: "Check the label of a \"liver\" or \"digestion\" supplement",
    intro: "Tick the ingredients in the formula and enter their amount per daily dose, then the words you see on the pack: the tool tells you which promises are authorised.",
    ingredientsLegend: "Ingredients in the formula",
    amount: "Amount per daily dose ({unit})",
    wordsLegend: "Words or promises on the pack",
    words: {
      detox: "\"Detox\", \"draining\", \"purifying\", \"cleanses the liver\"",
      probiotic: "\"Probiotic\" or \"rebalances the gut flora\"",
      plantLiver: "A liver benefit attributed to a plant",
      fastResults: "Results promised within a few days",
      disease: "Preventing, treating or curing a disease",
    },
    submit: "Check the label",
    empty: "Tick at least one ingredient or one word.",
    levels: { good: "Authorised", check: "Check", stop: "Not authorised" },
    verdicts: {
      good: "The promises you noted are authorised for these ingredients, at the amounts given.",
      check: "Some promises rest on no authorised claim: see the \"Check\" lines.",
      stop: "At least one promise is not authorised, or the amount is too low to make it.",
    },
    notes: {
      enough: "{name}: the amount is enough (at least {min} {unit}) to make the authorised claim.",
      tooLittle: "{name}: the claim needs at least {min} {unit} per daily dose. Below that, the promise is not authorised.",
      noAmount: "{name}: look for the amount per daily dose in the nutrition table. The claim needs at least {min} {unit}.",
      bacteria: "{name}: no health claim is authorised. Prefer brands that give the full name of each strain and its amount in CFU.",
      onHold: "{name}: the benefits announced are not authorised claims. Do not buy for that promise.",
    },
    wordNotes: {
      detox: "\"Detox\", \"draining\" or \"purifying\" are not among the authorised claims: the liver and kidneys already do the clearing.",
      probiotic: "The European Commission treats the word \"probiotic\" as an implied health claim, and none is authorised for these bacteria.",
      plantLiver: "Liver claims for plants are still \"on hold\": none has been authorised.",
      fastResults: "Be wary of results promised within a few days: no authorised claim promises a timescale.",
      disease: "Promising to prevent, treat or cure a disease is forbidden for any food, supplements included.",
    },
    reminder: "Even over the counter, some plants and supplements can strain the liver at high doses: stick to the doses and tell your doctor or pharmacist what you take.",
    noscript: "The checker needs JavaScript. The table above gives, for each ingredient, the authorised claim and the amount it needs.",
  },
  method: {
    title: "How the checker works",
    text: [
      "The claims and their conditions come from the Great Britain nutrition and health claims register (version of 19 May 2026), which retains the EU list of Regulation (EU) No 432/2012 unchanged. The official wording in other EU languages is in the European Union register.",
      "For a vitamin or a mineral, the claim needs at least a \"source\", that is 15% of the nutrient reference value (NRV) per daily dose: 0.21 mg of vitamin B6, 7.5 µg of molybdenum, 120 mg of calcium. Choline, activated charcoal and lactulose have their own minimum amounts.",
      "Lactic acid bacteria and plants have no authorised claim: EFSA rejected the bacteria dossiers, and the plant dossiers are \"on hold\". The ban on promising to prevent, treat or cure a disease comes from Regulation (EU) No 1169/2011, article 7.",
      "The tool checks what the label is allowed to promise. It does not say whether a product suits you, or whether it works.",
    ],
    checked: "Claims checked on {date}.",
  },
};

const es: LiverCheckUi = {
  table: {
    title: "Complementos para el hígado y la digestión: lo que puede prometer cada ingrediente",
    intro: "Para los ingredientes más habituales de los complementos «hígado», «digestión» o «detox»: la declaración autorizada en Europa y la cantidad necesaria para mostrarla.",
    caption: "Declaraciones del Reglamento (UE) n.º 432/2012. Dosis diaria de un complemento alimenticio.",
    ingredient: "Ingrediente",
    status: "Estado",
    claim: "Lo que puede decir la etiqueta",
    condition: "Siempre que aporte",
    statuses: { authorised: "Declaración autorizada", none: "Ninguna declaración autorizada" },
    rows: {
      choline: { name: "Colina", claim: "Contribuye al mantenimiento de la función hepática normal; al metabolismo normal de los lípidos; al metabolismo normal de la homocisteína", condition: "Al menos 82,5 mg por porción" },
      vitaminB6: { name: "Vitamina B6", claim: "Contribuye a la síntesis normal de la cisteína", condition: "Al menos 0,21 mg (15 % del VRN)" },
      molybdenum: { name: "Molibdeno", claim: "Contribuye al metabolismo normal de los aminoácidos azufrados", condition: "Al menos 7,5 µg (15 % del VRN)" },
      calcium: { name: "Calcio", claim: "Contribuye al funcionamiento normal de las enzimas digestivas", condition: "Al menos 120 mg (15 % del VRN)" },
      charcoal: { name: "Carbón activo", claim: "Contribuye a reducir la flatulencia excesiva después de comer", condition: "1 g por porción: 1 g al menos 30 minutos antes y 1 g poco después de la comida" },
      lactulose: { name: "Lactulosa", claim: "Contribuye a acelerar el tránsito intestinal", condition: "10 g en una sola porción al día" },
      bacteria: { name: "Bacterias lácticas y bifidobacterias («probióticos»)", claim: "Ninguna: la EFSA consideró insuficientes los expedientes, y la palabra «probiótico» ya es una declaración", condition: "—" },
      milkThistle: { name: "Cardo mariano (silimarina)", claim: "Ninguna: declaración «en espera» a nivel europeo", condition: "—" },
      artichoke: { name: "Alcachofa", claim: "Ninguna: declaración «en espera» a nivel europeo", condition: "—" },
      otherPlants: { name: "Otras plantas (rábano negro, diente de león, desmodium, cúrcuma…)", claim: "Ninguna declaración autorizada para el hígado", condition: "—" },
    },
  },
  checker: {
    title: "Comprueba la etiqueta de un complemento «hígado» o «digestión»",
    intro: "Marca los ingredientes de la fórmula e indica su cantidad por dosis diaria, y después las palabras que ves en el envase: la herramienta te dice qué promesas están autorizadas.",
    ingredientsLegend: "Ingredientes de la fórmula",
    amount: "Cantidad por dosis diaria ({unit})",
    wordsLegend: "Palabras o promesas en el envase",
    words: {
      detox: "«Detox», «drenante», «depurativo», «limpia el hígado»",
      probiotic: "«Probiótico» o «reequilibra la flora»",
      plantLiver: "Un beneficio para el hígado atribuido a una planta",
      fastResults: "Resultados prometidos en pocos días",
      disease: "Prevenir, tratar o curar una enfermedad",
    },
    submit: "Comprobar la etiqueta",
    empty: "Marca al menos un ingrediente o una palabra.",
    levels: { good: "Autorizado", check: "Comprobar", stop: "No autorizado" },
    verdicts: {
      good: "Las promesas que has anotado están autorizadas para estos ingredientes, en las cantidades indicadas.",
      check: "Algunas promesas no se basan en ninguna declaración autorizada: mira las líneas «Comprobar».",
      stop: "Al menos una promesa no está autorizada, o la cantidad es demasiado baja para mostrarla.",
    },
    notes: {
      enough: "{name}: la cantidad basta (al menos {min} {unit}) para mostrar la declaración autorizada.",
      tooLittle: "{name}: la declaración necesita al menos {min} {unit} por dosis diaria. Por debajo, la promesa no está autorizada.",
      noAmount: "{name}: busca la cantidad por dosis diaria en la tabla nutricional. La declaración necesita al menos {min} {unit}.",
      bacteria: "{name}: no hay ninguna declaración de salud autorizada. Prefiere las marcas que indican el nombre completo de cada cepa y su cantidad en UFC.",
      onHold: "{name}: los beneficios anunciados no son declaraciones autorizadas. No compres por esa promesa.",
    },
    wordNotes: {
      detox: "«Detox», «drenante» o «depurativo» no figuran entre las declaraciones autorizadas: el hígado y los riñones ya se encargan de la eliminación.",
      probiotic: "La Comisión Europea considera la palabra «probiótico» una declaración de salud implícita, y ninguna está autorizada para estas bacterias.",
      plantLiver: "Las declaraciones de las plantas para el hígado siguen «en espera»: ninguna se ha autorizado.",
      fastResults: "Desconfía de los resultados prometidos en pocos días: ninguna declaración autorizada promete un plazo.",
      disease: "Prometer prevenir, tratar o curar una enfermedad está prohibido para cualquier alimento, complementos incluidos.",
    },
    reminder: "Aunque se vendan sin receta, algunas plantas y complementos pueden sobrecargar el hígado en dosis altas: respeta las dosis y dile a tu médico o farmacéutico lo que tomas.",
    noscript: "El comprobador necesita JavaScript. La tabla de arriba da, para cada ingrediente, la declaración autorizada y la cantidad necesaria.",
  },
  method: {
    title: "Cómo funciona el comprobador",
    text: [
      "Las declaraciones y sus condiciones proceden del registro británico de declaraciones nutricionales y de propiedades saludables (versión del 19 de mayo de 2026), que mantiene sin cambios la lista europea del Reglamento (UE) n.º 432/2012. Los textos están traducidos del inglés del registro; la versión oficial en español está en el registro de la Unión Europea.",
      "Para una vitamina o un mineral, la declaración exige al menos una «fuente», es decir, el 15 % del valor de referencia de nutrientes (VRN) por dosis diaria: 0,21 mg de vitamina B6, 7,5 µg de molibdeno, 120 mg de calcio. La colina, el carbón activo y la lactulosa tienen su propia cantidad mínima.",
      "Las bacterias lácticas y las plantas no tienen ninguna declaración autorizada: la EFSA rechazó los expedientes de las bacterias, y los de las plantas están «en espera». La prohibición de prometer prevenir, tratar o curar una enfermedad procede del Reglamento (UE) n.º 1169/2011, artículo 7.",
      "La herramienta comprueba lo que la etiqueta tiene derecho a prometer. No dice si un producto te conviene ni si funciona.",
    ],
    checked: "Declaraciones comprobadas el {date}.",
  },
};

const de: LiverCheckUi = {
  table: {
    title: "Nahrungsergänzung für Leber und Verdauung: was jede Zutat versprechen darf",
    intro: "Für die häufigsten Zutaten von Präparaten für „Leber“, „Verdauung“ oder „Detox“: die in Europa zugelassene Angabe und die Menge, die sie voraussetzt.",
    caption: "Angaben der Verordnung (EU) Nr. 432/2012. Tagesdosis eines Nahrungsergänzungsmittels.",
    ingredient: "Zutat",
    status: "Status",
    claim: "Was auf dem Etikett stehen darf",
    condition: "Sofern enthalten",
    statuses: { authorised: "Zugelassene Angabe", none: "Keine zugelassene Angabe" },
    rows: {
      choline: { name: "Cholin", claim: "Trägt zur Erhaltung einer normalen Leberfunktion bei; zu einem normalen Fettstoffwechsel; zu einem normalen Homocystein-Stoffwechsel", condition: "Mindestens 82,5 mg pro Portion" },
      vitaminB6: { name: "Vitamin B6", claim: "Trägt zu einer normalen Cystein-Synthese bei", condition: "Mindestens 0,21 mg (15 % des NRV)" },
      molybdenum: { name: "Molybdän", claim: "Trägt zu einem normalen Stoffwechsel schwefelhaltiger Aminosäuren bei", condition: "Mindestens 7,5 µg (15 % des NRV)" },
      calcium: { name: "Calcium", claim: "Trägt zu einer normalen Funktion von Verdauungsenzymen bei", condition: "Mindestens 120 mg (15 % des NRV)" },
      charcoal: { name: "Aktivkohle", claim: "Trägt zur Verringerung übermäßiger Blähungen nach dem Essen bei", condition: "1 g pro Portion: 1 g mindestens 30 Minuten vor und 1 g kurz nach der Mahlzeit" },
      lactulose: { name: "Lactulose", claim: "Trägt zu einer Beschleunigung der Darmpassage bei", condition: "10 g in einer einzigen Portion pro Tag" },
      bacteria: { name: "Milchsäurebakterien und Bifidobakterien („Probiotika“)", claim: "Keine: Die EFSA hielt die Unterlagen für unzureichend, und das Wort „probiotisch“ ist selbst eine Angabe", condition: "—" },
      milkThistle: { name: "Mariendistel (Silymarin)", claim: "Keine: Angabe auf EU-Ebene „zurückgestellt“", condition: "—" },
      artichoke: { name: "Artischocke", claim: "Keine: Angabe auf EU-Ebene „zurückgestellt“", condition: "—" },
      otherPlants: { name: "Andere Pflanzen (schwarzer Rettich, Löwenzahn, Desmodium, Kurkuma …)", claim: "Keine zugelassene Angabe zur Leber", condition: "—" },
    },
  },
  checker: {
    title: "Prüfen Sie das Etikett eines Präparats für „Leber“ oder „Verdauung“",
    intro: "Kreuzen Sie die Zutaten der Rezeptur an und geben Sie ihre Menge pro Tagesdosis ein, dann die Wörter auf der Packung: Das Tool sagt Ihnen, welche Versprechen zugelassen sind.",
    ingredientsLegend: "Zutaten der Rezeptur",
    amount: "Menge pro Tagesdosis ({unit})",
    wordsLegend: "Wörter oder Versprechen auf der Packung",
    words: {
      detox: "„Detox“, „entwässernd“, „reinigend“, „reinigt die Leber“",
      probiotic: "„Probiotisch“ oder „bringt die Darmflora ins Gleichgewicht“",
      plantLiver: "Ein Nutzen für die Leber, der einer Pflanze zugeschrieben wird",
      fastResults: "Ergebnisse in wenigen Tagen versprochen",
      disease: "Einer Krankheit vorbeugen, sie behandeln oder heilen",
    },
    submit: "Etikett prüfen",
    empty: "Kreuzen Sie mindestens eine Zutat oder ein Wort an.",
    levels: { good: "Zugelassen", check: "Prüfen", stop: "Nicht zugelassen" },
    verdicts: {
      good: "Die notierten Versprechen sind für diese Zutaten in den angegebenen Mengen zugelassen.",
      check: "Manche Versprechen beruhen auf keiner zugelassenen Angabe: siehe die Zeilen „Prüfen“.",
      stop: "Mindestens ein Versprechen ist nicht zugelassen, oder die Menge reicht dafür nicht aus.",
    },
    notes: {
      enough: "{name}: Die Menge reicht (mindestens {min} {unit}) für die zugelassene Angabe.",
      tooLittle: "{name}: Die Angabe setzt mindestens {min} {unit} pro Tagesdosis voraus. Darunter ist das Versprechen nicht zugelassen.",
      noAmount: "{name}: Suchen Sie die Menge pro Tagesdosis in der Nährwerttabelle. Die Angabe setzt mindestens {min} {unit} voraus.",
      bacteria: "{name}: Keine gesundheitsbezogene Angabe ist zugelassen. Bevorzugen Sie Marken, die den vollen Namen jedes Stammes und seine Menge in KBE angeben.",
      onHold: "{name}: Die angekündigten Wirkungen sind keine zugelassenen Angaben. Kaufen Sie nicht wegen dieses Versprechens.",
    },
    wordNotes: {
      detox: "„Detox“, „entwässernd“ oder „reinigend“ gehören nicht zu den zugelassenen Angaben: Leber und Nieren übernehmen die Ausscheidung bereits.",
      probiotic: "Die Europäische Kommission sieht das Wort „probiotisch“ als indirekte gesundheitsbezogene Angabe, und für diese Bakterien ist keine zugelassen.",
      plantLiver: "Angaben zu Pflanzen für die Leber sind weiterhin „zurückgestellt“: Keine wurde zugelassen.",
      fastResults: "Seien Sie bei Ergebnissen in wenigen Tagen skeptisch: Keine zugelassene Angabe verspricht eine Frist.",
      disease: "Zu versprechen, einer Krankheit vorzubeugen, sie zu behandeln oder zu heilen, ist für alle Lebensmittel verboten, auch für Nahrungsergänzungsmittel.",
    },
    reminder: "Auch rezeptfrei können manche Pflanzen und Präparate die Leber in hoher Dosis belasten: Halten Sie die Dosierung ein und sagen Sie Ihrer Ärztin, Ihrem Arzt oder in der Apotheke, was Sie einnehmen.",
    noscript: "Die Prüfung braucht JavaScript. Die Tabelle oben nennt für jede Zutat die zugelassene Angabe und die nötige Menge.",
  },
  method: {
    title: "So funktioniert die Prüfung",
    text: [
      "Die Angaben und ihre Bedingungen stammen aus dem britischen Register nährwert- und gesundheitsbezogener Angaben (Stand 19. Mai 2026), das die EU-Liste der Verordnung (EU) Nr. 432/2012 unverändert übernimmt. Die Texte sind aus dem Englischen des Registers übersetzt; der amtliche deutsche Wortlaut steht im Register der Europäischen Union.",
      "Für ein Vitamin oder einen Mineralstoff setzt die Angabe mindestens eine „Quelle“ voraus, also 15 % des Nährstoffbezugswerts (NRV) pro Tagesdosis: 0,21 mg Vitamin B6, 7,5 µg Molybdän, 120 mg Calcium. Cholin, Aktivkohle und Lactulose haben eigene Mindestmengen.",
      "Milchsäurebakterien und Pflanzen haben keine zugelassene Angabe: Die EFSA hat die Unterlagen zu den Bakterien abgelehnt, die zu den Pflanzen sind „zurückgestellt“. Das Verbot, Krankheiten vorzubeugen, sie zu behandeln oder zu heilen, steht in der Verordnung (EU) Nr. 1169/2011, Artikel 7.",
      "Das Tool prüft, was das Etikett versprechen darf. Es sagt nicht, ob ein Produkt zu Ihnen passt oder ob es wirkt.",
    ],
    checked: "Angaben geprüft am {date}.",
  },
};

const it: LiverCheckUi = {
  table: {
    title: "Integratori per fegato e digestione: cosa può promettere ogni ingrediente",
    intro: "Per gli ingredienti più comuni degli integratori «fegato», «digestione» o «detox»: l'indicazione autorizzata in Europa e la quantità necessaria per riportarla.",
    caption: "Indicazioni del regolamento (UE) n. 432/2012. Dose giornaliera di un integratore alimentare.",
    ingredient: "Ingrediente",
    status: "Stato",
    claim: "Cosa può dire l'etichetta",
    condition: "A condizione che apporti",
    statuses: { authorised: "Indicazione autorizzata", none: "Nessuna indicazione autorizzata" },
    rows: {
      choline: { name: "Colina", claim: "Contribuisce al mantenimento della normale funzione epatica; al normale metabolismo dei lipidi; al normale metabolismo dell'omocisteina", condition: "Almeno 82,5 mg per porzione" },
      vitaminB6: { name: "Vitamina B6", claim: "Contribuisce alla normale sintesi della cisteina", condition: "Almeno 0,21 mg (15 % del VNR)" },
      molybdenum: { name: "Molibdeno", claim: "Contribuisce al normale metabolismo degli aminoacidi solforati", condition: "Almeno 7,5 µg (15 % del VNR)" },
      calcium: { name: "Calcio", claim: "Contribuisce alla normale funzione degli enzimi digestivi", condition: "Almeno 120 mg (15 % del VNR)" },
      charcoal: { name: "Carbone attivo", claim: "Contribuisce a ridurre l'eccessiva flatulenza dopo i pasti", condition: "1 g per porzione: 1 g almeno 30 minuti prima e 1 g subito dopo il pasto" },
      lactulose: { name: "Lattulosio", claim: "Contribuisce ad accelerare il transito intestinale", condition: "10 g in un'unica porzione al giorno" },
      bacteria: { name: "Batteri lattici e bifidobatteri («probiotici»)", claim: "Nessuna: l'EFSA ha giudicato insufficienti i dossier, e la parola «probiotico» è già un'indicazione", condition: "—" },
      milkThistle: { name: "Cardo mariano (silimarina)", claim: "Nessuna: indicazione «in sospeso» a livello europeo", condition: "—" },
      artichoke: { name: "Carciofo", claim: "Nessuna: indicazione «in sospeso» a livello europeo", condition: "—" },
      otherPlants: { name: "Altre piante (rafano nero, tarassaco, desmodium, curcuma…)", claim: "Nessuna indicazione autorizzata per il fegato", condition: "—" },
    },
  },
  checker: {
    title: "Controlla l'etichetta di un integratore «fegato» o «digestione»",
    intro: "Spunta gli ingredienti della formula e indica la loro quantità per dose giornaliera, poi le parole che vedi sulla confezione: lo strumento ti dice quali promesse sono autorizzate.",
    ingredientsLegend: "Ingredienti della formula",
    amount: "Quantità per dose giornaliera ({unit})",
    wordsLegend: "Parole o promesse sulla confezione",
    words: {
      detox: "«Detox», «drenante», «depurativo», «pulisce il fegato»",
      probiotic: "«Probiotico» o «riequilibra la flora»",
      plantLiver: "Un beneficio per il fegato attribuito a una pianta",
      fastResults: "Risultati promessi in pochi giorni",
      disease: "Prevenire, curare o guarire una malattia",
    },
    submit: "Controlla l'etichetta",
    empty: "Spunta almeno un ingrediente o una parola.",
    levels: { good: "Autorizzato", check: "Da verificare", stop: "Non autorizzato" },
    verdicts: {
      good: "Le promesse che hai annotato sono autorizzate per questi ingredienti, alle quantità indicate.",
      check: "Alcune promesse non si basano su alcuna indicazione autorizzata: guarda le righe «Da verificare».",
      stop: "Almeno una promessa non è autorizzata, oppure la quantità è troppo bassa per riportarla.",
    },
    notes: {
      enough: "{name}: la quantità basta (almeno {min} {unit}) per riportare l'indicazione autorizzata.",
      tooLittle: "{name}: l'indicazione richiede almeno {min} {unit} per dose giornaliera. Sotto, la promessa non è autorizzata.",
      noAmount: "{name}: cerca la quantità per dose giornaliera nella tabella nutrizionale. L'indicazione richiede almeno {min} {unit}.",
      bacteria: "{name}: nessuna indicazione sulla salute è autorizzata. Preferisci i marchi che riportano il nome completo di ogni ceppo e la sua quantità in UFC.",
      onHold: "{name}: i benefici annunciati non sono indicazioni autorizzate. Non comprare per questa promessa.",
    },
    wordNotes: {
      detox: "«Detox», «drenante» o «depurativo» non figurano tra le indicazioni autorizzate: fegato e reni provvedono già all'eliminazione.",
      probiotic: "La Commissione europea considera la parola «probiotico» un'indicazione sulla salute implicita, e per questi batteri non ne è autorizzata nessuna.",
      plantLiver: "Le indicazioni delle piante per il fegato sono ancora «in sospeso»: nessuna è stata autorizzata.",
      fastResults: "Diffida dei risultati promessi in pochi giorni: nessuna indicazione autorizzata promette tempi.",
      disease: "Promettere di prevenire, curare o guarire una malattia è vietato per qualsiasi alimento, integratori compresi.",
    },
    reminder: "Anche senza ricetta, alcune piante e alcuni integratori possono affaticare il fegato a dosi elevate: rispetta le dosi e di' al medico o al farmacista che cosa prendi.",
    noscript: "Il controllo ha bisogno di JavaScript. La tabella qui sopra riporta, per ogni ingrediente, l'indicazione autorizzata e la quantità necessaria.",
  },
  method: {
    title: "Come funziona il controllo",
    text: [
      "Le indicazioni e le loro condizioni provengono dal registro britannico delle indicazioni nutrizionali e sulla salute (versione del 19 maggio 2026), che riprende invariato l'elenco europeo del regolamento (UE) n. 432/2012. I testi sono tradotti dall'inglese del registro; la versione ufficiale in italiano è nel registro dell'Unione europea.",
      "Per una vitamina o un minerale, l'indicazione richiede almeno una «fonte», cioè il 15 % del valore nutritivo di riferimento (VNR) per dose giornaliera: 0,21 mg di vitamina B6, 7,5 µg di molibdeno, 120 mg di calcio. Colina, carbone attivo e lattulosio hanno una propria quantità minima.",
      "Batteri lattici e piante non hanno alcuna indicazione autorizzata: l'EFSA ha respinto i dossier sui batteri, e quelli sulle piante sono «in sospeso». Il divieto di promettere di prevenire, curare o guarire una malattia viene dal regolamento (UE) n. 1169/2011, articolo 7.",
      "Lo strumento verifica ciò che l'etichetta ha il diritto di promettere. Non dice se un prodotto fa per te, né se funziona.",
    ],
    checked: "Indicazioni verificate il {date}.",
  },
};

const ptPt: LiverCheckUi = {
  table: {
    title: "Suplementos para o fígado e a digestão: o que cada ingrediente pode prometer",
    intro: "Para os ingredientes mais comuns dos suplementos «fígado», «digestão» ou «detox»: a alegação autorizada na Europa e a quantidade necessária para a apresentar.",
    caption: "Alegações do Regulamento (UE) n.º 432/2012. Dose diária de um suplemento alimentar.",
    ingredient: "Ingrediente",
    status: "Estado",
    claim: "O que o rótulo pode dizer",
    condition: "Desde que forneça",
    statuses: { authorised: "Alegação autorizada", none: "Nenhuma alegação autorizada" },
    rows: {
      choline: { name: "Colina", claim: "Contribui para a manutenção da função hepática normal; para o metabolismo normal dos lípidos; para o metabolismo normal da homocisteína", condition: "Pelo menos 82,5 mg por porção" },
      vitaminB6: { name: "Vitamina B6", claim: "Contribui para a síntese normal da cisteína", condition: "Pelo menos 0,21 mg (15 % do VRN)" },
      molybdenum: { name: "Molibdénio", claim: "Contribui para o metabolismo normal dos aminoácidos sulfurados", condition: "Pelo menos 7,5 µg (15 % do VRN)" },
      calcium: { name: "Cálcio", claim: "Contribui para o funcionamento normal das enzimas digestivas", condition: "Pelo menos 120 mg (15 % do VRN)" },
      charcoal: { name: "Carvão ativado", claim: "Contribui para reduzir a flatulência excessiva após as refeições", condition: "1 g por porção: 1 g pelo menos 30 minutos antes e 1 g logo depois da refeição" },
      lactulose: { name: "Lactulose", claim: "Contribui para acelerar o trânsito intestinal", condition: "10 g numa única porção por dia" },
      bacteria: { name: "Bactérias láticas e bifidobactérias («probióticos»)", claim: "Nenhuma: a EFSA considerou os processos insuficientes, e a palavra «probiótico» já é uma alegação", condition: "—" },
      milkThistle: { name: "Cardo-mariano (silimarina)", claim: "Nenhuma: alegação «em espera» a nível europeu", condition: "—" },
      artichoke: { name: "Alcachofra", claim: "Nenhuma: alegação «em espera» a nível europeu", condition: "—" },
      otherPlants: { name: "Outras plantas (rábano-preto, dente-de-leão, desmódio, curcuma…)", claim: "Nenhuma alegação autorizada para o fígado", condition: "—" },
    },
  },
  checker: {
    title: "Verifica o rótulo de um suplemento «fígado» ou «digestão»",
    intro: "Assinala os ingredientes da fórmula e indica a sua quantidade por dose diária, depois as palavras que vês na embalagem: a ferramenta diz-te que promessas estão autorizadas.",
    ingredientsLegend: "Ingredientes da fórmula",
    amount: "Quantidade por dose diária ({unit})",
    wordsLegend: "Palavras ou promessas na embalagem",
    words: {
      detox: "«Detox», «drenante», «depurativo», «limpa o fígado»",
      probiotic: "«Probiótico» ou «reequilibra a flora»",
      plantLiver: "Um benefício para o fígado atribuído a uma planta",
      fastResults: "Resultados prometidos em poucos dias",
      disease: "Prevenir, tratar ou curar uma doença",
    },
    submit: "Verificar o rótulo",
    empty: "Assinala pelo menos um ingrediente ou uma palavra.",
    levels: { good: "Autorizado", check: "A verificar", stop: "Não autorizado" },
    verdicts: {
      good: "As promessas que anotaste estão autorizadas para estes ingredientes, nas quantidades indicadas.",
      check: "Algumas promessas não assentam em nenhuma alegação autorizada: vê as linhas «A verificar».",
      stop: "Pelo menos uma promessa não está autorizada, ou a quantidade é baixa demais para a apresentar.",
    },
    notes: {
      enough: "{name}: a quantidade chega (pelo menos {min} {unit}) para apresentar a alegação autorizada.",
      tooLittle: "{name}: a alegação exige pelo menos {min} {unit} por dose diária. Abaixo disso, a promessa não está autorizada.",
      noAmount: "{name}: procura a quantidade por dose diária na tabela nutricional. A alegação exige pelo menos {min} {unit}.",
      bacteria: "{name}: nenhuma alegação de saúde está autorizada. Prefere as marcas que indicam o nome completo de cada estirpe e a sua quantidade em UFC.",
      onHold: "{name}: os benefícios anunciados não são alegações autorizadas. Não compres por essa promessa.",
    },
    wordNotes: {
      detox: "«Detox», «drenante» ou «depurativo» não constam das alegações autorizadas: o fígado e os rins já tratam da eliminação.",
      probiotic: "A Comissão Europeia considera a palavra «probiótico» uma alegação de saúde implícita, e nenhuma está autorizada para estas bactérias.",
      plantLiver: "As alegações das plantas para o fígado continuam «em espera»: nenhuma foi autorizada.",
      fastResults: "Desconfia de resultados prometidos em poucos dias: nenhuma alegação autorizada promete prazos.",
      disease: "Prometer prevenir, tratar ou curar uma doença é proibido para qualquer alimento, suplementos incluídos.",
    },
    reminder: "Mesmo sem receita, algumas plantas e suplementos podem sobrecarregar o fígado em doses altas: respeita as doses e diz ao teu médico ou farmacêutico o que tomas.",
    noscript: "O verificador precisa de JavaScript. A tabela acima indica, para cada ingrediente, a alegação autorizada e a quantidade necessária.",
  },
  method: {
    title: "Como funciona o verificador",
    text: [
      "As alegações e as suas condições vêm do registo britânico de alegações nutricionais e de saúde (versão de 19 de maio de 2026), que mantém sem alterações a lista europeia do Regulamento (UE) n.º 432/2012. Os textos são traduzidos do inglês do registo; a versão oficial em português está no registo da União Europeia.",
      "Para uma vitamina ou um mineral, a alegação exige pelo menos uma «fonte», ou seja, 15 % do valor de referência do nutriente (VRN) por dose diária: 0,21 mg de vitamina B6, 7,5 µg de molibdénio, 120 mg de cálcio. A colina, o carvão ativado e a lactulose têm a sua própria quantidade mínima.",
      "As bactérias láticas e as plantas não têm nenhuma alegação autorizada: a EFSA rejeitou os processos das bactérias, e os das plantas estão «em espera». A proibição de prometer prevenir, tratar ou curar uma doença vem do Regulamento (UE) n.º 1169/2011, artigo 7.º.",
      "A ferramenta verifica o que o rótulo tem o direito de prometer. Não diz se um produto te convém nem se funciona.",
    ],
    checked: "Alegações verificadas em {date}.",
  },
};

const pl: LiverCheckUi = {
  table: {
    title: "Suplementy na wątrobę i trawienie: co może obiecywać każdy składnik",
    intro: "Dla najczęstszych składników suplementów „na wątrobę”, „na trawienie” czy „detoks”: oświadczenie dozwolone w Europie i ilość potrzebna, by je umieścić.",
    caption: "Oświadczenia z rozporządzenia (UE) nr 432/2012. Dzienna porcja suplementu diety.",
    ingredient: "Składnik",
    status: "Status",
    claim: "Co może być na etykiecie",
    condition: "Pod warunkiem, że dostarcza",
    statuses: { authorised: "Dozwolone oświadczenie", none: "Brak dozwolonego oświadczenia" },
    rows: {
      choline: { name: "Cholina", claim: "Pomaga w utrzymaniu prawidłowego funkcjonowania wątroby; w prawidłowym metabolizmie lipidów; w prawidłowym metabolizmie homocysteiny", condition: "Co najmniej 82,5 mg w porcji" },
      vitaminB6: { name: "Witamina B6", claim: "Pomaga w prawidłowej syntezie cysteiny", condition: "Co najmniej 0,21 mg (15% RWS)" },
      molybdenum: { name: "Molibden", claim: "Pomaga w prawidłowym metabolizmie aminokwasów siarkowych", condition: "Co najmniej 7,5 µg (15% RWS)" },
      calcium: { name: "Wapń", claim: "Pomaga w prawidłowym funkcjonowaniu enzymów trawiennych", condition: "Co najmniej 120 mg (15% RWS)" },
      charcoal: { name: "Węgiel aktywny", claim: "Pomaga zmniejszyć nadmierne wzdęcia po jedzeniu", condition: "1 g w porcji: 1 g co najmniej 30 minut przed posiłkiem i 1 g tuż po nim" },
      lactulose: { name: "Laktuloza", claim: "Pomaga przyspieszyć pasaż jelitowy", condition: "10 g w jednej porcji dziennie" },
      bacteria: { name: "Bakterie kwasu mlekowego i bifidobakterie („probiotyki”)", claim: "Brak: EFSA uznała dokumentację za niewystarczającą, a samo słowo „probiotyk” jest oświadczeniem", condition: "—" },
      milkThistle: { name: "Ostropest plamisty (sylimaryna)", claim: "Brak: oświadczenie „zawieszone” na poziomie UE", condition: "—" },
      artichoke: { name: "Karczoch", claim: "Brak: oświadczenie „zawieszone” na poziomie UE", condition: "—" },
      otherPlants: { name: "Inne rośliny (czarna rzodkiew, mniszek, desmodium, kurkuma…)", claim: "Brak dozwolonego oświadczenia dotyczącego wątroby", condition: "—" },
    },
  },
  checker: {
    title: "Sprawdź etykietę suplementu „na wątrobę” lub „na trawienie”",
    intro: "Zaznacz składniki receptury i wpisz ich ilość w dziennej porcji, a potem słowa, które widzisz na opakowaniu: narzędzie powie Ci, które obietnice są dozwolone.",
    ingredientsLegend: "Składniki receptury",
    amount: "Ilość w dziennej porcji ({unit})",
    wordsLegend: "Słowa lub obietnice na opakowaniu",
    words: {
      detox: "„Detoks”, „drenujący”, „oczyszczający”, „oczyszcza wątrobę”",
      probiotic: "„Probiotyk” lub „przywraca równowagę flory”",
      plantLiver: "Korzyść dla wątroby przypisana roślinie",
      fastResults: "Efekty obiecane w ciągu kilku dni",
      disease: "Zapobieganie chorobie, jej leczenie lub wyleczenie",
    },
    submit: "Sprawdź etykietę",
    empty: "Zaznacz co najmniej jeden składnik lub jedno słowo.",
    levels: { good: "Dozwolone", check: "Do sprawdzenia", stop: "Niedozwolone" },
    verdicts: {
      good: "Zanotowane obietnice są dozwolone dla tych składników w podanych ilościach.",
      check: "Niektóre obietnice nie opierają się na żadnym dozwolonym oświadczeniu: zobacz wiersze „Do sprawdzenia”.",
      stop: "Co najmniej jedna obietnica jest niedozwolona albo ilość jest za mała, by ją umieścić.",
    },
    notes: {
      enough: "{name}: ilość wystarcza (co najmniej {min} {unit}), by umieścić dozwolone oświadczenie.",
      tooLittle: "{name}: oświadczenie wymaga co najmniej {min} {unit} w dziennej porcji. Poniżej tej ilości obietnica jest niedozwolona.",
      noAmount: "{name}: poszukaj ilości w dziennej porcji w tabeli wartości odżywczej. Oświadczenie wymaga co najmniej {min} {unit}.",
      bacteria: "{name}: żadne oświadczenie zdrowotne nie jest dozwolone. Wybieraj marki, które podają pełną nazwę każdego szczepu i jego ilość w JTK.",
      onHold: "{name}: zapowiadane korzyści nie są dozwolonymi oświadczeniami. Nie kupuj z powodu tej obietnicy.",
    },
    wordNotes: {
      detox: "„Detoks”, „drenujący” czy „oczyszczający” nie należą do dozwolonych oświadczeń: wątroba i nerki same zajmują się usuwaniem.",
      probiotic: "Komisja Europejska uznaje słowo „probiotyk” za dorozumiane oświadczenie zdrowotne, a dla tych bakterii żadne nie jest dozwolone.",
      plantLiver: "Oświadczenia dotyczące roślin na wątrobę wciąż są „zawieszone”: żadne nie zostało dopuszczone.",
      fastResults: "Uważaj na efekty obiecane w ciągu kilku dni: żadne dozwolone oświadczenie nie obiecuje terminu.",
      disease: "Obiecywanie zapobiegania chorobie, jej leczenia lub wyleczenia jest zakazane dla każdej żywności, także suplementów.",
    },
    reminder: "Nawet bez recepty niektóre rośliny i suplementy mogą w dużych dawkach obciążać wątrobę: trzymaj się dawek i mów lekarzowi lub farmaceucie, co przyjmujesz.",
    noscript: "Sprawdzanie wymaga JavaScriptu. Tabela powyżej podaje dla każdego składnika dozwolone oświadczenie i potrzebną ilość.",
  },
  method: {
    title: "Jak działa sprawdzanie",
    text: [
      "Oświadczenia i ich warunki pochodzą z brytyjskiego rejestru oświadczeń żywieniowych i zdrowotnych (wersja z 19 maja 2026 r.), który bez zmian przejmuje unijną listę z rozporządzenia (UE) nr 432/2012. Teksty są przetłumaczone z angielskiego rejestru; oficjalna polska wersja znajduje się w rejestrze Unii Europejskiej.",
      "Dla witaminy lub składnika mineralnego oświadczenie wymaga co najmniej „źródła”, czyli 15% referencyjnej wartości spożycia (RWS) w dziennej porcji: 0,21 mg witaminy B6, 7,5 µg molibdenu, 120 mg wapnia. Cholina, węgiel aktywny i laktuloza mają własne minimalne ilości.",
      "Bakterie kwasu mlekowego i rośliny nie mają żadnego dozwolonego oświadczenia: EFSA odrzuciła dokumentację dotyczącą bakterii, a ta dotycząca roślin jest „zawieszona”. Zakaz obiecywania zapobiegania chorobie, jej leczenia lub wyleczenia wynika z rozporządzenia (UE) nr 1169/2011, art. 7.",
      "Narzędzie sprawdza, co etykieta ma prawo obiecywać. Nie mówi, czy produkt jest dla Ciebie odpowiedni ani czy działa.",
    ],
    checked: "Oświadczenia sprawdzone {date}.",
  },
};

export const LIVER_CHECK_UI: Record<Locale, LiverCheckUi> = { fr, en, es, de, it, "pt-pt": ptPt, pl };

export const LIVER_CHECK_HEADINGS = {
  table: "liver-supplement-ingredients",
  checker: "check-a-liver-supplement-label",
  method: "liver-checker-method",
} as const;
