/*
 * Text of the joint supplement ingredient checker
 * (src/data/joint-supplements.ts, shown inside the joint health article) in
 * every locale. The authorised claims are described in plain words, not
 * quoted: the exact wording is in the register linked from the method.
 * Placeholders: {pct}, {n}, {date}, {list}.
 */
import type { Locale } from "./locales";
import type { Ingredient, Status, Target } from "../data/joint-supplements";

export interface JointSupplementsUi {
  table: {
    title: string;
    intro: string;
    caption: string;
    ingredient: string;
    status: string;
    detail: string;
  };
  names: Record<string, string>;
  statuses: Record<Status, string>;
  targets: Record<Target, string>;
  /** Status details: authorised (lists the targets), rejected (by source), plant. */
  details: {
    authorised: string;
    efsa: string;
    register: string;
    plants: string;
  };
  cautions: Record<NonNullable<Ingredient["caution"]>, string>;
  checker: {
    title: string;
    intro: string;
    legend: string;
    amountsLegend: string;
    amountHint: string;
    submit: string;
    allowed: string;
    none: string;
    below: string;
    noClaim: string;
    nrv: string;
    advice: string;
    noscript: string;
  };
  method: { title: string; text: string[]; checked: string; registerLink: string };
  /** Note on national lists of plant effects (Italy only), shown under the table. */
  plantsNote?: string;
}

const fr: JointSupplementsUi = {
  table: {
    title: "Compléments pour les articulations : ce que chaque ingrédient a le droit d'annoncer",
    intro:
      "Les ingrédients les plus courants des compléments « articulations », et ce que la réglementation européenne permet d'en dire sur les articulations, les os ou les muscles.",
    caption: "Statut au regard du règlement (UE) n° 432/2012 et des avis de l'EFSA. Libellés officiels exacts : voir le registre cité plus bas.",
    ingredient: "Ingrédient",
    status: "Statut",
    detail: "Ce que l'étiquette peut dire",
  },
  names: {
    vitaminC: "Vitamine C",
    vitaminD: "Vitamine D",
    calcium: "Calcium",
    magnesium: "Magnésium",
    manganese: "Manganèse",
    copper: "Cuivre",
    zinc: "Zinc",
    vitaminK: "Vitamine K",
    glucosamine: "Glucosamine",
    chondroitin: "Chondroïtine",
    msm: "MSM (méthylsulfonylméthane)",
    hyaluronic: "Acide hyaluronique",
    collagen: "Collagène (hydrolysé)",
    omega3: "Oméga-3 (huile de poisson)",
    krill: "Huile de krill",
    greenLippedMussel: "Moule verte (Perna canaliculus)",
    curcumin: "Curcumine (curcuma)",
    boswellia: "Boswellia",
    devilsClaw: "Harpagophytum (griffe du diable)",
    ginger: "Gingembre",
  },
  statuses: { authorised: "Allégation autorisée", rejected: "Allégation refusée", plant: "Aucune allégation évaluée" },
  targets: {
    cartilage: "le fonctionnement normal des cartilages (par la formation de collagène)",
    bones: "le maintien d'une ossature normale",
    muscles: "une fonction musculaire normale",
    connective: "les tissus conjonctifs",
  },
  details: {
    authorised: "Peut contribuer à {list}, s'il est présent en quantité suffisante.",
    efsa: "L'EFSA conclut qu'aucun lien de cause à effet n'est établi avec le maintien d'articulations normales.",
    register: "Les allégations « articulations » proposées ont été refusées après évaluation.",
    plants: "Pas d'allégation autorisée : les allégations sur les plantes sont pour la plupart « en attente » au niveau européen.",
  },
  cautions: {
    shellfish: "Allergie aux crustacés ou aux mollusques : vérifiez l'origine.",
    anticoagulants: "Traitement anticoagulant : demandez l'avis de votre médecin ou pharmacien.",
    shellfishAnticoagulants: "Souvent issue de crustacés : prudence en cas d'allergie, et demandez l'avis de votre médecin ou pharmacien si vous prenez un anticoagulant.",
  },
  checker: {
    title: "Vérifiez la composition de votre complément",
    intro:
      "Cochez les ingrédients de l'étiquette et, pour les vitamines et minéraux, indiquez la quantité par dose journalière : l'outil vous dit ce que le produit peut légalement promettre, et ce qui ne repose sur aucune allégation autorisée.",
    legend: "Ingrédients présents sur l'étiquette",
    amountsLegend: "Quantité par dose journalière (vitamines et minéraux cochés)",
    amountHint: "Référence (VNR) : {n}",
    submit: "Vérifier",
    allowed: "Ce produit peut annoncer qu'il contribue à : {list}.",
    none: "Aucun ingrédient coché n'atteint la quantité qui permet une allégation : une promesse pour les articulations n'a pas de base autorisée.",
    below: "En dessous de 15 % de la VNR par dose (ou quantité non indiquée), pas d'allégation possible : {list}.",
    noClaim: "Sans allégation autorisée pour les articulations : {list}. Un bienfait annoncé pour ces ingrédients n'a pas été validé.",
    nrv: "{name} : {pct} % de la VNR par dose.",
    advice: "Une douleur articulaire qui dure, un gonflement ou une raideur matinale de plus d'une demi-heure méritent un avis médical, avant tout complément.",
    noscript: "Le vérificateur a besoin de JavaScript ; le tableau ci-dessus reste lisible.",
  },
  method: {
    title: "D'où viennent ces statuts",
    text: [
      "Allégations autorisées : liste du règlement (UE) n° 432/2012, vérifiée dans le registre officiel publié par le gouvernement britannique, qui reprend sans changement les allégations autorisées par l'UE avant 2021. Allégations refusées : avis de l'EFSA sur la glucosamine et la chondroïtine, l'acide hyaluronique, le MSM et le collagène hydrolysé, et décisions de refus du même registre.",
      "Une allégation sur une vitamine ou un minéral suppose que le produit en soit au moins une « source » : en pratique, pour un complément, 15 % de la valeur nutritionnelle de référence (VNR, règlement (UE) n° 1169/2011) par dose journalière.",
      "Cet outil dit ce qu'une étiquette a le droit d'annoncer. Il ne juge pas l'effet d'un produit et ne remplace pas un avis médical.",
    ],
    checked: "Statuts vérifiés le {date}.",
    registerLink: "Registre des allégations nutritionnelles et de santé (version britannique, en anglais)",
  },
};

const en: JointSupplementsUi = {
  table: {
    title: "Supplements for mobility: what each ingredient is allowed to claim",
    intro:
      "The most common ingredients in joint and mobility supplements, and what EU and UK rules let a label say about joints, bones or muscles.",
    caption: "Status under Regulation (EU) No 432/2012, retained in Great Britain, and EFSA opinions. Exact official wording: see the register linked below.",
    ingredient: "Ingredient",
    status: "Status",
    detail: "What the label may say",
  },
  names: {
    vitaminC: "Vitamin C",
    vitaminD: "Vitamin D",
    calcium: "Calcium",
    magnesium: "Magnesium",
    manganese: "Manganese",
    copper: "Copper",
    zinc: "Zinc",
    vitaminK: "Vitamin K",
    glucosamine: "Glucosamine",
    chondroitin: "Chondroitin",
    msm: "MSM (methylsulfonylmethane)",
    hyaluronic: "Hyaluronic acid",
    collagen: "Collagen (hydrolysed)",
    omega3: "Omega-3 (fish oil)",
    krill: "Krill oil",
    greenLippedMussel: "Green-lipped mussel (Perna canaliculus)",
    curcumin: "Curcumin (turmeric)",
    boswellia: "Boswellia",
    devilsClaw: "Devil's claw (Harpagophytum)",
    ginger: "Ginger",
  },
  statuses: { authorised: "Authorised claim", rejected: "Claim rejected", plant: "No assessed claim" },
  targets: {
    cartilage: "the normal function of cartilage (through collagen formation)",
    bones: "the maintenance of normal bones",
    muscles: "normal muscle function",
    connective: "connective tissues",
  },
  details: {
    authorised: "May contribute to {list}, if present in a sufficient amount.",
    efsa: "EFSA concluded that a cause and effect relationship with the maintenance of normal joints has not been established.",
    register: "The joint claims put forward were rejected after assessment.",
    plants: "No authorised claim: most claims on plants are \"on hold\" at EU level.",
  },
  cautions: {
    shellfish: "Allergic to shellfish or molluscs: check the source.",
    anticoagulants: "On anticoagulants: ask your GP or pharmacist.",
    shellfishAnticoagulants: "Often made from shellfish: take care if you are allergic, and ask your GP or pharmacist if you take anticoagulants.",
  },
  checker: {
    title: "Check what your joint supplement can claim",
    intro:
      "Tick the ingredients on the label and, for vitamins and minerals, enter the amount per daily dose: the tool tells you what the product may lawfully promise, and what rests on no authorised claim.",
    legend: "Ingredients on the label",
    amountsLegend: "Amount per daily dose (ticked vitamins and minerals)",
    amountHint: "Reference (NRV): {n}",
    submit: "Check",
    allowed: "This product may say it contributes to: {list}.",
    none: "No ticked ingredient reaches the amount needed for a claim: a promise about joints has no authorised basis.",
    below: "Below 15% of the NRV per dose (or amount not given), no claim is possible: {list}.",
    noClaim: "No authorised joint claim: {list}. A benefit promised for these ingredients has not been approved.",
    nrv: "{name}: {pct}% of the NRV per dose.",
    advice: "Joint pain that lasts, swelling or morning stiffness of more than half an hour deserve a GP's opinion before any supplement.",
    noscript: "The checker needs JavaScript; the table above stays readable.",
  },
  method: {
    title: "Where these statuses come from",
    text: [
      "Authorised claims: the list in Regulation (EU) No 432/2012, checked in the official Great Britain register, which retains unchanged the claims the EU authorised before 2021. Rejected claims: EFSA opinions on glucosamine and chondroitin, hyaluronic acid, MSM and collagen hydrolysate, and the non-authorisation decisions in the same register.",
      "A claim for a vitamin or mineral requires the product to be at least a \"source\" of it: in practice, for a supplement, 15% of the nutrient reference value (NRV, Regulation (EU) No 1169/2011) per daily dose.",
      "This tool says what a label is allowed to claim. It does not judge whether a product works and does not replace medical advice.",
    ],
    checked: "Statuses checked on {date}.",
    registerLink: "Great Britain nutrition and health claims register",
  },
};

const es: JointSupplementsUi = {
  table: {
    title: "Suplementos para las articulaciones: lo que cada ingrediente puede declarar",
    intro:
      "Los ingredientes más habituales de los complementos para las articulaciones, y lo que la normativa europea permite decir de ellos sobre articulaciones, huesos o músculos.",
    caption: "Estado según el Reglamento (UE) n.º 432/2012 y los dictámenes de la EFSA. Redacción oficial exacta: ver el registro citado más abajo.",
    ingredient: "Ingrediente",
    status: "Estado",
    detail: "Lo que puede decir la etiqueta",
  },
  names: {
    vitaminC: "Vitamina C",
    vitaminD: "Vitamina D",
    calcium: "Calcio",
    magnesium: "Magnesio",
    manganese: "Manganeso",
    copper: "Cobre",
    zinc: "Zinc",
    vitaminK: "Vitamina K",
    glucosamine: "Glucosamina",
    chondroitin: "Condroitina",
    msm: "MSM (metilsulfonilmetano)",
    hyaluronic: "Ácido hialurónico",
    collagen: "Colágeno (hidrolizado)",
    omega3: "Omega-3 (aceite de pescado)",
    krill: "Aceite de krill",
    greenLippedMussel: "Mejillón de labio verde (Perna canaliculus)",
    curcumin: "Curcumina (cúrcuma)",
    boswellia: "Boswellia",
    devilsClaw: "Harpagofito (garra del diablo)",
    ginger: "Jengibre",
  },
  statuses: { authorised: "Declaración autorizada", rejected: "Declaración rechazada", plant: "Ninguna declaración evaluada" },
  targets: {
    cartilage: "el funcionamiento normal de los cartílagos (mediante la formación de colágeno)",
    bones: "el mantenimiento de los huesos en condiciones normales",
    muscles: "el funcionamiento normal de los músculos",
    connective: "los tejidos conjuntivos",
  },
  details: {
    authorised: "Puede contribuir a {list}, si está presente en cantidad suficiente.",
    efsa: "La EFSA concluyó que no se ha establecido una relación de causa y efecto con el mantenimiento de articulaciones normales.",
    register: "Las declaraciones sobre articulaciones propuestas se rechazaron tras su evaluación.",
    plants: "Ninguna declaración autorizada: la mayoría de las declaraciones sobre plantas están «en espera» a nivel europeo.",
  },
  cautions: {
    shellfish: "Alergia al marisco o a los moluscos: comprueba el origen.",
    anticoagulants: "Tratamiento anticoagulante: consulta a tu médico o farmacéutico.",
    shellfishAnticoagulants: "Suele obtenerse del marisco: precaución si tienes alergia, y consulta a tu médico o farmacéutico si tomas un anticoagulante.",
  },
  checker: {
    title: "Comprueba lo que puede declarar tu suplemento",
    intro:
      "Marca los ingredientes de la etiqueta y, para las vitaminas y minerales, indica la cantidad por dosis diaria: la herramienta te dice lo que el producto puede prometer legalmente y lo que no se apoya en ninguna declaración autorizada.",
    legend: "Ingredientes de la etiqueta",
    amountsLegend: "Cantidad por dosis diaria (vitaminas y minerales marcados)",
    amountHint: "Referencia (VRN): {n}",
    submit: "Comprobar",
    allowed: "Este producto puede declarar que contribuye a: {list}.",
    none: "Ningún ingrediente marcado alcanza la cantidad que permite una declaración: una promesa sobre las articulaciones no tiene base autorizada.",
    below: "Por debajo del 15 % del VRN por dosis (o cantidad no indicada), no es posible ninguna declaración: {list}.",
    noClaim: "Sin declaración autorizada para las articulaciones: {list}. Un beneficio prometido para estos ingredientes no está validado.",
    nrv: "{name}: {pct} % del VRN por dosis.",
    advice: "Un dolor articular que dura, una hinchazón o una rigidez matinal de más de media hora merecen una consulta médica antes que cualquier suplemento.",
    noscript: "El comprobador necesita JavaScript; la tabla de arriba sigue siendo legible.",
  },
  method: {
    title: "De dónde salen estos estados",
    text: [
      "Declaraciones autorizadas: lista del Reglamento (UE) n.º 432/2012, comprobada en el registro oficial publicado por el Gobierno británico, que conserva sin cambios las declaraciones autorizadas por la UE antes de 2021. Declaraciones rechazadas: dictámenes de la EFSA sobre la glucosamina y la condroitina, el ácido hialurónico, el MSM y el colágeno hidrolizado, y decisiones de rechazo del mismo registro.",
      "Una declaración sobre una vitamina o un mineral exige que el producto sea al menos «fuente» de él: en la práctica, para un complemento, el 15 % del valor de referencia de nutrientes (VRN, Reglamento (UE) n.º 1169/2011) por dosis diaria.",
      "Esta herramienta dice lo que una etiqueta puede declarar. No juzga si un producto funciona ni sustituye un consejo médico.",
    ],
    checked: "Estados comprobados el {date}.",
    registerLink: "Registro de declaraciones nutricionales y de propiedades saludables (versión británica, en inglés)",
  },
};

const de: JointSupplementsUi = {
  table: {
    title: "Nahrungsergänzung für die Gelenke: was jede Zutat versprechen darf",
    intro:
      "Die häufigsten Zutaten in Gelenkpräparaten und was die EU-Vorschriften über Gelenke, Knochen oder Muskeln zu sagen erlauben.",
    caption: "Status nach Verordnung (EU) Nr. 432/2012 und EFSA-Gutachten. Genauer amtlicher Wortlaut: siehe das unten verlinkte Register.",
    ingredient: "Zutat",
    status: "Status",
    detail: "Was auf dem Etikett stehen darf",
  },
  names: {
    vitaminC: "Vitamin C",
    vitaminD: "Vitamin D",
    calcium: "Calcium",
    magnesium: "Magnesium",
    manganese: "Mangan",
    copper: "Kupfer",
    zinc: "Zink",
    vitaminK: "Vitamin K",
    glucosamine: "Glucosamin",
    chondroitin: "Chondroitin",
    msm: "MSM (Methylsulfonylmethan)",
    hyaluronic: "Hyaluronsäure",
    collagen: "Kollagen (hydrolysiert)",
    omega3: "Omega-3 (Fischöl)",
    krill: "Krillöl",
    greenLippedMussel: "Grünlippmuschel (Perna canaliculus)",
    curcumin: "Curcumin (Kurkuma)",
    boswellia: "Weihrauch (Boswellia)",
    devilsClaw: "Teufelskralle (Harpagophytum)",
    ginger: "Ingwer",
  },
  statuses: { authorised: "Zugelassene Angabe", rejected: "Angabe abgelehnt", plant: "Keine bewertete Angabe" },
  targets: {
    cartilage: "einer normalen Funktion der Knorpel (über die Kollagenbildung)",
    bones: "der Erhaltung normaler Knochen",
    muscles: "einer normalen Muskelfunktion",
    connective: "normalem Bindegewebe",
  },
  details: {
    authorised: "Kann beitragen zu {list}, wenn in ausreichender Menge enthalten.",
    efsa: "Die EFSA kam zu dem Schluss, dass ein Ursache-Wirkungs-Zusammenhang mit der Erhaltung normaler Gelenke nicht nachgewiesen ist.",
    register: "Die beantragten Angaben zu den Gelenken wurden nach Prüfung abgelehnt.",
    plants: "Keine zugelassene Angabe: Angaben zu Pflanzen sind auf EU-Ebene größtenteils „on hold“.",
  },
  cautions: {
    shellfish: "Allergie gegen Krebs- oder Weichtiere: Herkunft prüfen.",
    anticoagulants: "Bei Gerinnungshemmern: Ärztin, Arzt oder Apotheke fragen.",
    shellfishAnticoagulants: "Oft aus Schalentieren gewonnen: Vorsicht bei Allergie, und fragen Sie bei Einnahme von Gerinnungshemmern Ihre Ärztin, Ihren Arzt oder in der Apotheke.",
  },
  checker: {
    title: "Prüfen Sie, was Ihr Gelenkpräparat versprechen darf",
    intro:
      "Kreuzen Sie die Zutaten auf dem Etikett an und geben Sie bei Vitaminen und Mineralstoffen die Menge pro Tagesdosis ein: Das Tool zeigt, was das Produkt rechtlich versprechen darf und was auf keiner zugelassenen Angabe beruht.",
    legend: "Zutaten auf dem Etikett",
    amountsLegend: "Menge pro Tagesdosis (angekreuzte Vitamine und Mineralstoffe)",
    amountHint: "Referenzwert (NRV): {n}",
    submit: "Prüfen",
    allowed: "Dieses Produkt darf angeben, dass es beiträgt zu: {list}.",
    none: "Keine angekreuzte Zutat erreicht die Menge, die eine Angabe erlaubt: Ein Gelenkversprechen hat keine zugelassene Grundlage.",
    below: "Unter 15 % des NRV pro Dosis (oder Menge nicht angegeben) ist keine Angabe möglich: {list}.",
    noClaim: "Ohne zugelassene Gelenkangabe: {list}. Ein für diese Zutaten versprochener Nutzen ist nicht anerkannt.",
    nrv: "{name}: {pct} % des NRV pro Dosis.",
    advice: "Anhaltende Gelenkschmerzen, Schwellungen oder Morgensteifigkeit von mehr als einer halben Stunde gehören ärztlich abgeklärt, vor jedem Präparat.",
    noscript: "Die Prüfung benötigt JavaScript; die Tabelle oben bleibt lesbar.",
  },
  method: {
    title: "Woher diese Einstufungen stammen",
    text: [
      "Zugelassene Angaben: Liste der Verordnung (EU) Nr. 432/2012, überprüft im amtlichen Register der britischen Regierung, das die vor 2021 in der EU zugelassenen Angaben unverändert übernimmt. Abgelehnte Angaben: EFSA-Gutachten zu Glucosamin und Chondroitin, Hyaluronsäure, MSM und Kollagenhydrolysat sowie die Ablehnungen im selben Register.",
      "Eine Angabe zu einem Vitamin oder Mineralstoff setzt voraus, dass das Produkt mindestens eine „Quelle“ dafür ist: bei einem Nahrungsergänzungsmittel in der Praxis 15 % des Nährstoffbezugswerts (NRV, Verordnung (EU) Nr. 1169/2011) pro Tagesdosis.",
      "Dieses Tool sagt, was ein Etikett versprechen darf. Es beurteilt nicht, ob ein Produkt wirkt, und ersetzt keinen ärztlichen Rat.",
    ],
    checked: "Einstufungen geprüft am {date}.",
    registerLink: "Register der nährwert- und gesundheitsbezogenen Angaben (britische Fassung, englisch)",
  },
};

const it: JointSupplementsUi = {
  table: {
    title: "Integratori per le articolazioni: cosa può vantare ogni ingrediente",
    intro:
      "Gli ingredienti più comuni degli integratori per le articolazioni, e cosa la normativa europea permette di dire su articolazioni, ossa o muscoli.",
    caption: "Stato secondo il regolamento (UE) n. 432/2012 e i pareri dell'EFSA. Formulazione ufficiale esatta: vedi il registro citato più in basso.",
    ingredient: "Ingrediente",
    status: "Stato",
    detail: "Cosa può dire l'etichetta",
  },
  names: {
    vitaminC: "Vitamina C",
    vitaminD: "Vitamina D",
    calcium: "Calcio",
    magnesium: "Magnesio",
    manganese: "Manganese",
    copper: "Rame",
    zinc: "Zinco",
    vitaminK: "Vitamina K",
    glucosamine: "Glucosamina",
    chondroitin: "Condroitina",
    msm: "MSM (metilsulfonilmetano)",
    hyaluronic: "Acido ialuronico",
    collagen: "Collagene (idrolizzato)",
    omega3: "Omega-3 (olio di pesce)",
    krill: "Olio di krill",
    greenLippedMussel: "Cozza verde (Perna canaliculus)",
    curcumin: "Curcumina (curcuma)",
    boswellia: "Boswellia",
    devilsClaw: "Artiglio del diavolo (Harpagophytum)",
    ginger: "Zenzero",
  },
  statuses: { authorised: "Indicazione autorizzata", rejected: "Indicazione respinta", plant: "Nessuna indicazione valutata" },
  targets: {
    cartilage: "la normale funzione delle cartilagini (tramite la formazione del collagene)",
    bones: "il mantenimento di ossa normali",
    muscles: "la normale funzione muscolare",
    connective: "i tessuti connettivi",
  },
  details: {
    authorised: "Può contribuire a {list}, se presente in quantità sufficiente.",
    efsa: "L'EFSA ha concluso che non è stato stabilito un rapporto di causa ed effetto con il mantenimento di articolazioni normali.",
    register: "Le indicazioni sulle articolazioni proposte sono state respinte dopo la valutazione.",
    plants: "Nessuna indicazione autorizzata a livello europeo: le indicazioni sulle piante sono per lo più «in sospeso».",
  },
  cautions: {
    shellfish: "Allergia a crostacei o molluschi: controlla l'origine.",
    anticoagulants: "In terapia anticoagulante: chiedi al medico o al farmacista.",
    shellfishAnticoagulants: "Spesso ricavata dai crostacei: prudenza in caso di allergia, e chiedi al medico o al farmacista se prendi anticoagulanti.",
  },
  checker: {
    title: "Controlla cosa può vantare il tuo integratore",
    intro:
      "Spunta gli ingredienti dell'etichetta e, per vitamine e minerali, inserisci la quantità per dose giornaliera: lo strumento ti dice cosa il prodotto può promettere per legge e cosa non poggia su alcuna indicazione autorizzata.",
    legend: "Ingredienti in etichetta",
    amountsLegend: "Quantità per dose giornaliera (vitamine e minerali spuntati)",
    amountHint: "Riferimento (VNR): {n}",
    submit: "Controlla",
    allowed: "Questo prodotto può dichiarare di contribuire a: {list}.",
    none: "Nessun ingrediente spuntato raggiunge la quantità che consente un'indicazione: una promessa sulle articolazioni non ha basi autorizzate a livello europeo.",
    below: "Sotto il 15% del VNR per dose (o quantità non indicata) non è possibile alcuna indicazione: {list}.",
    noClaim: "Senza indicazione autorizzata a livello europeo per le articolazioni: {list}.",
    nrv: "{name}: {pct}% del VNR per dose.",
    advice: "Un dolore articolare che dura, un gonfiore o una rigidità mattutina di oltre mezz'ora meritano un parere medico, prima di qualsiasi integratore.",
    noscript: "Lo strumento richiede JavaScript; la tabella qui sopra resta leggibile.",
  },
  method: {
    title: "Da dove vengono questi stati",
    text: [
      "Indicazioni autorizzate: elenco del regolamento (UE) n. 432/2012, verificato nel registro ufficiale pubblicato dal governo britannico, che riprende senza modifiche le indicazioni autorizzate dall'UE prima del 2021. Indicazioni respinte: pareri dell'EFSA su glucosamina e condroitina, acido ialuronico, MSM e collagene idrolizzato, e decisioni di rifiuto dello stesso registro.",
      "Un'indicazione su una vitamina o un minerale richiede che il prodotto ne sia almeno una «fonte»: in pratica, per un integratore, il 15% del valore nutritivo di riferimento (VNR, regolamento (UE) n. 1169/2011) per dose giornaliera.",
      "Questo strumento dice cosa un'etichetta può vantare. Non giudica se un prodotto funziona e non sostituisce un parere medico.",
    ],
    checked: "Stati verificati il {date}.",
    registerLink: "Registro delle indicazioni nutrizionali e sulla salute (versione britannica, in inglese)",
  },
  plantsNote:
    "In Italia, per alcune piante come la boswellia e l'artiglio del diavolo, l'elenco del Ministero della Salute ammette in etichetta l'effetto fisiologico «funzionalità articolare», in attesa delle decisioni europee: una dicitura nazionale, non un'indicazione valutata dall'EFSA.",
};

const ptPt: JointSupplementsUi = {
  table: {
    title: "Suplementos para as articulações: o que cada ingrediente pode alegar",
    intro:
      "Os ingredientes mais comuns dos suplementos para as articulações, e o que a regulamentação europeia permite dizer sobre articulações, ossos ou músculos.",
    caption: "Estado segundo o Regulamento (UE) n.º 432/2012 e os pareceres da EFSA. Redação oficial exata: ver o registo citado mais abaixo.",
    ingredient: "Ingrediente",
    status: "Estado",
    detail: "O que o rótulo pode dizer",
  },
  names: {
    vitaminC: "Vitamina C",
    vitaminD: "Vitamina D",
    calcium: "Cálcio",
    magnesium: "Magnésio",
    manganese: "Manganês",
    copper: "Cobre",
    zinc: "Zinco",
    vitaminK: "Vitamina K",
    glucosamine: "Glucosamina",
    chondroitin: "Condroitina",
    msm: "MSM (metilsulfonilmetano)",
    hyaluronic: "Ácido hialurónico",
    collagen: "Colagénio (hidrolisado)",
    omega3: "Ómega-3 (óleo de peixe)",
    krill: "Óleo de krill",
    greenLippedMussel: "Mexilhão-de-lábio-verde (Perna canaliculus)",
    curcumin: "Curcumina (curcuma)",
    boswellia: "Boswellia",
    devilsClaw: "Garra-do-diabo (Harpagophytum)",
    ginger: "Gengibre",
  },
  statuses: { authorised: "Alegação autorizada", rejected: "Alegação recusada", plant: "Nenhuma alegação avaliada" },
  targets: {
    cartilage: "o funcionamento normal das cartilagens (através da formação de colagénio)",
    bones: "a manutenção de ossos normais",
    muscles: "o funcionamento normal dos músculos",
    connective: "os tecidos conjuntivos",
  },
  details: {
    authorised: "Pode contribuir para {list}, se estiver presente em quantidade suficiente.",
    efsa: "A EFSA concluiu que não foi estabelecida uma relação de causa e efeito com a manutenção de articulações normais.",
    register: "As alegações sobre articulações propostas foram recusadas após avaliação.",
    plants: "Nenhuma alegação autorizada: a maioria das alegações sobre plantas está «em espera» a nível europeu.",
  },
  cautions: {
    shellfish: "Alergia a crustáceos ou moluscos: verifique a origem.",
    anticoagulants: "Tratamento anticoagulante: pergunte ao seu médico ou farmacêutico.",
    shellfishAnticoagulants: "Muitas vezes obtida de marisco: cuidado se tiver alergia, e pergunte ao seu médico ou farmacêutico se tomar um anticoagulante.",
  },
  checker: {
    title: "Verifique o que o seu suplemento pode alegar",
    intro:
      "Assinale os ingredientes do rótulo e, para as vitaminas e minerais, indique a quantidade por dose diária: a ferramenta diz-lhe o que o produto pode prometer legalmente e o que não assenta em nenhuma alegação autorizada.",
    legend: "Ingredientes do rótulo",
    amountsLegend: "Quantidade por dose diária (vitaminas e minerais assinalados)",
    amountHint: "Referência (VRN): {n}",
    submit: "Verificar",
    allowed: "Este produto pode alegar que contribui para: {list}.",
    none: "Nenhum ingrediente assinalado atinge a quantidade que permite uma alegação: uma promessa sobre as articulações não tem base autorizada.",
    below: "Abaixo de 15 % do VRN por dose (ou quantidade não indicada), não é possível nenhuma alegação: {list}.",
    noClaim: "Sem alegação autorizada para as articulações: {list}. Um benefício prometido para estes ingredientes não foi validado.",
    nrv: "{name}: {pct} % do VRN por dose.",
    advice: "Uma dor articular que dura, um inchaço ou uma rigidez matinal de mais de meia hora merecem uma consulta médica antes de qualquer suplemento.",
    noscript: "A ferramenta precisa de JavaScript; a tabela acima continua legível.",
  },
  method: {
    title: "De onde vêm estes estados",
    text: [
      "Alegações autorizadas: lista do Regulamento (UE) n.º 432/2012, verificada no registo oficial publicado pelo Governo britânico, que mantém sem alterações as alegações autorizadas pela UE antes de 2021. Alegações recusadas: pareceres da EFSA sobre a glucosamina e a condroitina, o ácido hialurónico, o MSM e o colagénio hidrolisado, e decisões de recusa do mesmo registo.",
      "Uma alegação sobre uma vitamina ou um mineral exige que o produto seja pelo menos «fonte» dele: na prática, para um suplemento, 15 % do valor de referência do nutriente (VRN, Regulamento (UE) n.º 1169/2011) por dose diária.",
      "Esta ferramenta diz o que um rótulo pode alegar. Não avalia se um produto funciona nem substitui o conselho médico.",
    ],
    checked: "Estados verificados em {date}.",
    registerLink: "Registo de alegações nutricionais e de saúde (versão britânica, em inglês)",
  },
};

const pl: JointSupplementsUi = {
  table: {
    title: "Suplementy na stawy: co wolno obiecywać każdemu składnikowi",
    intro:
      "Najczęstsze składniki suplementów na stawy i to, co przepisy UE pozwalają o nich mówić w odniesieniu do stawów, kości lub mięśni.",
    caption: "Status według rozporządzenia (UE) nr 432/2012 i opinii EFSA. Dokładne brzmienie urzędowe: zob. rejestr podany niżej.",
    ingredient: "Składnik",
    status: "Status",
    detail: "Co może podać etykieta",
  },
  names: {
    vitaminC: "Witamina C",
    vitaminD: "Witamina D",
    calcium: "Wapń",
    magnesium: "Magnez",
    manganese: "Mangan",
    copper: "Miedź",
    zinc: "Cynk",
    vitaminK: "Witamina K",
    glucosamine: "Glukozamina",
    chondroitin: "Chondroityna",
    msm: "MSM (metylosulfonylometan)",
    hyaluronic: "Kwas hialuronowy",
    collagen: "Kolagen (hydrolizowany)",
    omega3: "Omega-3 (olej rybi)",
    krill: "Olej z kryla",
    greenLippedMussel: "Małż zielonowargowy (Perna canaliculus)",
    curcumin: "Kurkumina (kurkuma)",
    boswellia: "Kadzidłowiec (Boswellia)",
    devilsClaw: "Czarci pazur (Harpagophytum)",
    ginger: "Imbir",
  },
  statuses: { authorised: "Dopuszczone oświadczenie", rejected: "Oświadczenie odrzucone", plant: "Brak ocenionego oświadczenia" },
  targets: {
    cartilage: "prawidłowego funkcjonowania chrząstki (przez tworzenie kolagenu)",
    bones: "utrzymania zdrowych kości",
    muscles: "prawidłowego funkcjonowania mięśni",
    connective: "tkanki łącznej",
  },
  details: {
    authorised: "Może pomagać w zakresie: {list}, jeśli jest w wystarczającej ilości.",
    efsa: "EFSA stwierdził, że nie wykazano związku przyczynowo-skutkowego z utrzymaniem prawidłowych stawów.",
    register: "Proponowane oświadczenia dotyczące stawów odrzucono po ocenie.",
    plants: "Brak dopuszczonego oświadczenia: oświadczenia dotyczące roślin są w UE w większości „zawieszone”.",
  },
  cautions: {
    shellfish: "Alergia na skorupiaki lub mięczaki: sprawdź pochodzenie.",
    anticoagulants: "Leczenie przeciwzakrzepowe: zapytaj lekarza lub farmaceutę.",
    shellfishAnticoagulants: "Często pozyskiwana ze skorupiaków: ostrożnie przy alergii, a przy lekach przeciwzakrzepowych zapytaj lekarza lub farmaceutę.",
  },
  checker: {
    title: "Sprawdź, co może obiecywać twój suplement",
    intro:
      "Zaznacz składniki z etykiety, a dla witamin i składników mineralnych wpisz ilość w dziennej porcji: narzędzie powie, co produkt może zgodnie z prawem obiecywać, a co nie opiera się na żadnym dopuszczonym oświadczeniu.",
    legend: "Składniki na etykiecie",
    amountsLegend: "Ilość w dziennej porcji (zaznaczone witaminy i składniki mineralne)",
    amountHint: "Wartość referencyjna (RWS): {n}",
    submit: "Sprawdź",
    allowed: "Ten produkt może podawać, że pomaga w zakresie: {list}.",
    none: "Żaden zaznaczony składnik nie osiąga ilości pozwalającej na oświadczenie: obietnica dotycząca stawów nie ma dopuszczonej podstawy.",
    below: "Poniżej 15% RWS w porcji (lub bez podanej ilości) oświadczenie nie jest możliwe: {list}.",
    noClaim: "Bez dopuszczonego oświadczenia dotyczącego stawów: {list}. Obiecana korzyść tych składników nie została zatwierdzona.",
    nrv: "{name}: {pct}% RWS w porcji.",
    advice: "Utrzymujący się ból stawów, obrzęk lub poranna sztywność trwająca ponad pół godziny wymagają porady lekarza, zanim sięgniesz po suplement.",
    noscript: "Narzędzie wymaga JavaScriptu; tabela powyżej pozostaje czytelna.",
  },
  method: {
    title: "Skąd pochodzą te statusy",
    text: [
      "Dopuszczone oświadczenia: wykaz z rozporządzenia (UE) nr 432/2012, sprawdzony w urzędowym rejestrze rządu brytyjskiego, który bez zmian przejmuje oświadczenia dopuszczone w UE przed 2021 r. Odrzucone oświadczenia: opinie EFSA w sprawie glukozaminy i chondroityny, kwasu hialuronowego, MSM i hydrolizatu kolagenu oraz decyzje odmowne z tego samego rejestru.",
      "Oświadczenie o witaminie lub składniku mineralnym wymaga, by produkt był co najmniej jego „źródłem”: w praktyce, w suplemencie, 15% referencyjnej wartości spożycia (RWS, rozporządzenie (UE) nr 1169/2011) w dziennej porcji.",
      "To narzędzie mówi, co etykieta może obiecywać. Nie ocenia skuteczności produktu i nie zastępuje porady lekarskiej.",
    ],
    checked: "Statusy sprawdzone {date}.",
    registerLink: "Rejestr oświadczeń żywieniowych i zdrowotnych (wersja brytyjska, po angielsku)",
  },
};

export const JOINT_SUPPLEMENTS_UI: Record<Locale, JointSupplementsUi> = { fr, en, es, de, it, "pt-pt": ptPt, pl };

/** Ids of the tool's h2 headings, also listed in the article's table of contents. */
export const JOINT_SUPPLEMENTS_HEADINGS = {
  table: "joint-supplement-ingredients",
  checker: "check-a-joint-supplement",
  method: "joint-supplement-method",
} as const;

/** Official sources listed under the method. */
export const JOINT_SUPPLEMENTS_SOURCES = [
  {
    title: "Great Britain nutrition and health claims (NHC) register",
    url: "https://www.gov.uk/government/publications/great-britain-nutrition-and-health-claims-nhc-register",
  },
  { title: "Regulation (EU) No 432/2012: list of permitted health claims", url: "https://eur-lex.europa.eu/eli/reg/2012/432/oj" },
  { title: "EFSA Journal 2009;7(9):1264 — glucosamine, alone or with chondroitin, and joints", url: "https://doi.org/10.2903/j.efsa.2009.1264" },
  { title: "EFSA Journal 2009;7(9):1266 — hyaluronic acid and joints", url: "https://doi.org/10.2903/j.efsa.2009.1266" },
  { title: "EFSA Journal 2009;7(9):1268 — MSM and joints", url: "https://doi.org/10.2903/j.efsa.2009.1268" },
  { title: "EFSA Journal 2011;9(7):2291 — collagen hydrolysate and joints", url: "https://doi.org/10.2903/j.efsa.2011.2291" },
  { title: "Regulation (EU) No 1169/2011, annex XIII: nutrient reference values", url: "https://eur-lex.europa.eu/eli/reg/2011/1169/oj" },
] as const;
