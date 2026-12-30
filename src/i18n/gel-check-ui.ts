/*
 * Text of the homemade aloe gel checker (src/data/gel-check.ts, shown inside
 * the "using the gel from your own aloe vera plant" article) in every locale.
 * Placeholders: {min} (drain time in minutes).
 */
import type { Locale } from "./locales";
import type { Answers, Level, Question } from "../data/gel-check";

type PerAnswer = { [Q in Question]: Record<Answers[Q], string> };

export interface GelCheckUi {
  table: {
    title: string;
    intro: string;
    caption: string;
    gel: string;
    latex: string;
    rows: { label: string; gel: string; latex: string }[];
  };
  checker: {
    title: string;
    intro: string;
    timer: { title: string; text: string; start: string; reset: string; done: string };
    questions: Record<Question, string>;
    options: PerAnswer;
    submit: string;
    levels: Record<Level, string>;
    verdicts: Record<Level, string>;
    explanations: PerAnswer;
    pets: string;
    noscript: string;
  };
  method: { title: string; text: string[] };
}

const fr: GelCheckUi = {
  table: {
    title: "Gel ou latex : comment les reconnaître dans la feuille",
    intro: "La feuille d'aloe contient deux substances. Voici comment les distinguer, et ce qu'il faut faire de chacune.",
    caption: "D'après l'article et ses sources (NCCIH, CIRC).",
    gel: "Gel",
    latex: "Latex",
    rows: [
      { label: "Où", gel: "Au centre de la feuille", latex: "Juste sous l'écorce verte, il coule quand on coupe" },
      { label: "Aspect", gel: "Transparent et frais", latex: "Liquide jaune et amer" },
      { label: "Ce qu'il contient", gel: "Surtout de l'eau", latex: "De l'aloïne" },
      { label: "Par la bouche", gel: "Non : le gel maison est pour la peau uniquement", latex: "Laxatif puissant : crampes, diarrhée" },
      { label: "Que faire", gel: "Le rincer, puis l'utiliser sur la peau", latex: "Le laisser s'écouler une dizaine de minutes, puis rincer" },
    ],
  },
  checker: {
    title: "Vérifiez votre gel d'aloe maison avant de l'appliquer",
    intro: "Répondez à quelques questions sur votre feuille et votre peau : l'outil vous dit ce qui va, ce qu'il faut faire d'abord, et quand ne pas utiliser le gel.",
    timer: {
      title: "Minuteur d'égouttage du latex",
      text: "Posez la feuille debout, partie coupée vers le bas, dans un verre, puis lancez le minuteur de {min} minutes.",
      start: "Lancer le minuteur",
      reset: "Remettre à zéro",
      done: "C'est fini : rincez la feuille, retirez les bords et l'écorce, puis rincez le gel.",
    },
    questions: {
      use: "Comment voulez-vous utiliser le gel ?",
      skin: "Sur quelle peau ?",
      drained: "Avez-vous laissé couler le latex une dizaine de minutes, puis rincé jusqu'à ne plus voir de jaune ?",
      treated: "La plante a-t-elle reçu des pesticides ?",
      patch: "Avez-vous fait le test au creux du coude (24 heures) ?",
      kept: "Depuis quand le gel est-il préparé ?",
      changed: "Le gel a-t-il changé de couleur, d'odeur ou d'aspect ?",
      pregnant: "Êtes-vous enceinte ou allaitez-vous ?",
    },
    options: {
      use: { skin: "Sur la peau", mouth: "Le boire ou le mettre dans un smoothie" },
      skin: { intact: "Peau saine ou sèche", afterSun: "Après le soleil, peau un peu rouge", broken: "Plaie, cloques, peau qui suinte ou brûlure étendue" },
      drained: { yes: "Oui", no: "Non" },
      treated: { no: "Non", unsure: "Je ne sais pas", yes: "Oui" },
      patch: { clear: "Oui, sans réaction", notYet: "Pas encore", reaction: "Oui, avec rougeur ou démangeaison" },
      kept: { fresh: "Aujourd'hui", fridge: "Quelques jours, au réfrigérateur dans un pot fermé", longer: "Plus longtemps, ou hors du réfrigérateur" },
      changed: { no: "Non", yes: "Oui" },
      pregnant: { no: "Non", yes: "Oui" },
    },
    submit: "Vérifier",
    levels: { good: "Ça va", fix: "À faire d'abord", stop: "Ne pas utiliser" },
    verdicts: {
      good: "D'après vos réponses, vous pouvez appliquer une fine couche de gel sur une peau propre. Arrêtez en cas de rougeur, de démangeaison ou de picotement.",
      fix: "Quelques points à régler avant d'appliquer le gel : voyez les lignes « À faire d'abord ».",
      stop: "Au moins une réponse est une raison de ne pas utiliser ce gel.",
    },
    explanations: {
      use: {
        skin: "C'est le seul usage du gel maison.",
        mouth: "Ne buvez pas le gel maison : les traces de latex ont un effet laxatif puissant, et le CIRC classe l'extrait de feuille entière non décoloré comme « cancérogène possible ». Les boissons du commerce utilisent un gel filtré.",
      },
      skin: {
        intact: "Une fine couche sur une peau propre laisse un film frais, puis sèche sans graisser.",
        afterSun: "Le gel hydrate et apaise : ce sont des effets cosmétiques. Il ne soigne pas une brûlure.",
        broken: "Une plaie, des cloques, une peau qui suinte ou une brûlure étendue demandent un avis médical, pas du gel maison.",
      },
      drained: {
        yes: "Le latex jaune est parti : c'est la précaution principale.",
        no: "Recommencez : laissez la feuille debout une dizaine de minutes pour que le latex s'écoule, puis rincez la feuille et le gel jusqu'à ne plus voir de jaune. Le minuteur ci-dessus compte le temps.",
      },
      treated: {
        no: "Rien à signaler.",
        unsure: "Dans le doute, prenez une feuille d'une plante que vous savez non traitée.",
        yes: "N'utilisez pas le gel d'une plante qui a reçu des pesticides.",
      },
      patch: {
        clear: "Pas d'allergie apparente : vous pouvez l'appliquer.",
        notYet: "Faites d'abord le test : une petite quantité au creux du coude, puis attendez 24 heures. Les allergies à l'aloe existent.",
        reaction: "Une rougeur ou une démangeaison au test signale une réaction : n'utilisez pas le gel.",
      },
      kept: {
        fresh: "Un gel du jour, c'est l'idéal.",
        fridge: "Bien conservé : utilisez-le dans les quelques jours.",
        longer: "Sans conservateur, le gel maison s'abîme vite : jetez-le et préparez-en un nouveau.",
      },
      changed: {
        no: "Rien à signaler.",
        yes: "Un changement de couleur, d'odeur ou d'aspect : jetez le gel.",
      },
      pregnant: {
        no: "Rien à signaler.",
        yes: "Ne prenez pas d'aloe par la bouche. Pour la peau, demandez conseil à votre médecin ou à votre sage-femme si vous avez un doute.",
      },
    },
    pets: "L'aloe vera est toxique pour les chats et les chiens : gardez feuilles et latex hors de portée des animaux et des enfants.",
    noscript: "Le vérificateur a besoin de JavaScript. Les étapes et les précautions de l'article restent valables : latex égoutté, gel rincé, test de 24 heures, usage sur la peau seulement.",
  },
  method: {
    title: "Comment fonctionne le vérificateur",
    text: [
      "Chaque question reprend une étape ou une précaution de l'article, et chaque réponse renvoie ce qu'il en dit. L'outil ne juge pas l'effet du gel sur votre peau : il vérifie que vous l'avez préparé et conservé comme l'article l'explique.",
      "« Ne pas utiliser » couvre les situations où l'article dit de ne pas utiliser le gel ou de consulter : le boire, une peau abîmée, une plante traitée, une réaction au test, un gel trop vieux ou altéré. « À faire d'abord » couvre ce qui se règle avant l'application.",
      "Les sources sont celles de l'article : le NCCIH (National Institutes of Health) pour l'usage et la sécurité, l'ASPCA pour les animaux, et le classement du CIRC cité dans l'article.",
    ],
  },
};

const en: GelCheckUi = {
  table: {
    title: "Gel or latex: how to tell them apart in the leaf",
    intro: "An aloe leaf contains two substances. Here is how to tell them apart, and what to do with each.",
    caption: "Based on the article and its sources (NCCIH, IARC).",
    gel: "Gel",
    latex: "Latex",
    rows: [
      { label: "Where", gel: "In the centre of the leaf", latex: "Just under the green skin; it runs when you cut" },
      { label: "Looks", gel: "Clear and cool", latex: "Yellow, bitter liquid" },
      { label: "Contains", gel: "Mostly water", latex: "Aloin" },
      { label: "By mouth", gel: "No: homemade gel is for the skin only", latex: "Strong laxative: cramps, diarrhoea" },
      { label: "What to do", gel: "Rinse it, then use it on the skin", latex: "Let it drain for about ten minutes, then rinse" },
    ],
  },
  checker: {
    title: "Check your homemade aloe gel before you apply it",
    intro: "Answer a few questions about your leaf and your skin: the tool tells you what is fine, what to do first, and when not to use the gel.",
    timer: {
      title: "Latex drain timer",
      text: "Stand the leaf upright in a glass, cut end down, then start the {min}-minute timer.",
      start: "Start the timer",
      reset: "Reset",
      done: "Done: rinse the leaf, trim the edges and the skin, then rinse the gel.",
    },
    questions: {
      use: "How do you want to use the gel?",
      skin: "On what kind of skin?",
      drained: "Did you let the latex drain for about ten minutes, then rinse until no yellow was left?",
      treated: "Has the plant been sprayed with pesticides?",
      patch: "Have you done the patch test on the inside of your elbow (24 hours)?",
      kept: "When did you prepare the gel?",
      changed: "Has the gel changed colour, smell or appearance?",
      pregnant: "Are you pregnant or breastfeeding?",
    },
    options: {
      use: { skin: "On the skin", mouth: "Drink it or add it to a smoothie" },
      skin: { intact: "Healthy or dry skin", afterSun: "After the sun, skin a little red", broken: "A wound, blisters, oozing skin or a large burn" },
      drained: { yes: "Yes", no: "No" },
      treated: { no: "No", unsure: "I don't know", yes: "Yes" },
      patch: { clear: "Yes, no reaction", notYet: "Not yet", reaction: "Yes, with redness or itching" },
      kept: { fresh: "Today", fridge: "A few days ago, in the fridge in a closed jar", longer: "Longer ago, or out of the fridge" },
      changed: { no: "No", yes: "Yes" },
      pregnant: { no: "No", yes: "Yes" },
    },
    submit: "Check",
    levels: { good: "Fine", fix: "Do this first", stop: "Do not use" },
    verdicts: {
      good: "From your answers, you can apply a thin layer of gel to clean skin. Stop if you notice redness, itching or stinging.",
      fix: "A few things to sort out before applying the gel: see the \"Do this first\" lines.",
      stop: "At least one answer is a reason not to use this gel.",
    },
    explanations: {
      use: {
        skin: "That is the only use for homemade gel.",
        mouth: "Do not drink homemade gel: traces of latex are a strong laxative, and IARC classifies non-decolourised whole-leaf extract as \"possibly carcinogenic\". Shop-bought drinks use filtered gel.",
      },
      skin: {
        intact: "A thin layer on clean skin leaves a cool film, then dries without feeling greasy.",
        afterSun: "The gel moisturises and soothes: these are cosmetic effects. It does not treat a burn.",
        broken: "A wound, blisters, oozing skin or a large burn need medical advice, not homemade gel.",
      },
      drained: {
        yes: "The yellow latex is gone: that is the main precaution.",
        no: "Start again: stand the leaf upright for about ten minutes so the latex drains, then rinse the leaf and the gel until no yellow is left. The timer above counts the time.",
      },
      treated: {
        no: "Nothing to report.",
        unsure: "If in doubt, use a leaf from a plant you know has not been sprayed.",
        yes: "Do not use gel from a plant that has been sprayed with pesticides.",
      },
      patch: {
        clear: "No sign of allergy: you can apply it.",
        notYet: "Do the test first: a small amount on the inside of your elbow, then wait 24 hours. Aloe allergies do happen.",
        reaction: "Redness or itching at the test is a reaction: do not use the gel.",
      },
      kept: {
        fresh: "Gel made today is ideal.",
        fridge: "Well stored: use it within a few days.",
        longer: "Without preservatives, homemade gel goes off quickly: throw it away and make a fresh batch.",
      },
      changed: {
        no: "Nothing to report.",
        yes: "A change of colour, smell or appearance: throw the gel away.",
      },
      pregnant: {
        no: "Nothing to report.",
        yes: "Do not take aloe by mouth. For the skin, ask your doctor or midwife if in doubt.",
      },
    },
    pets: "Aloe vera is toxic to cats and dogs: keep leaves and latex out of reach of pets and children.",
    noscript: "The checker needs JavaScript. The article's steps and precautions still apply: latex drained, gel rinsed, 24-hour patch test, skin use only.",
  },
  method: {
    title: "How the checker works",
    text: [
      "Each question restates a step or a precaution from the article, and each answer gives what the article says about it. The tool does not judge the gel's effect on your skin: it checks that you prepared and stored it as the article explains.",
      "\"Do not use\" covers the cases where the article says not to use the gel or to see a doctor: drinking it, damaged skin, a sprayed plant, a reaction at the test, gel that is too old or has changed. \"Do this first\" covers what can be fixed before applying it.",
      "The sources are the article's: NCCIH (National Institutes of Health) for use and safety, the ASPCA for pets, and the IARC classification cited in the article.",
    ],
  },
};

const es: GelCheckUi = {
  table: {
    title: "Gel o látex: cómo distinguirlos en la hoja",
    intro: "La hoja de aloe contiene dos sustancias. Así se distinguen, y esto es lo que hay que hacer con cada una.",
    caption: "Según el artículo y sus fuentes (NCCIH, IARC).",
    gel: "Gel",
    latex: "Látex",
    rows: [
      { label: "Dónde", gel: "En el centro de la hoja", latex: "Justo bajo la piel verde; sale al cortar" },
      { label: "Aspecto", gel: "Transparente y fresco", latex: "Líquido amarillo y amargo" },
      { label: "Qué contiene", gel: "Sobre todo agua", latex: "Aloína" },
      { label: "Por vía oral", gel: "No: el gel casero es solo para la piel", latex: "Laxante potente: calambres, diarrea" },
      { label: "Qué hacer", gel: "Aclararlo y usarlo en la piel", latex: "Dejarlo escurrir unos diez minutos y aclarar" },
    ],
  },
  checker: {
    title: "Comprueba tu gel de aloe casero antes de aplicarlo",
    intro: "Responde unas preguntas sobre tu hoja y tu piel: la herramienta te dice qué está bien, qué hacer primero y cuándo no usar el gel.",
    timer: {
      title: "Temporizador para escurrir el látex",
      text: "Coloca la hoja de pie en un vaso, con la parte cortada hacia abajo, y pon en marcha el temporizador de {min} minutos.",
      start: "Iniciar el temporizador",
      reset: "Reiniciar",
      done: "Listo: aclara la hoja, quita los bordes y la piel, y aclara el gel.",
    },
    questions: {
      use: "¿Cómo quieres usar el gel?",
      skin: "¿En qué piel?",
      drained: "¿Dejaste escurrir el látex unos diez minutos y aclaraste hasta no ver nada amarillo?",
      treated: "¿La planta ha recibido pesticidas?",
      patch: "¿Has hecho la prueba en la cara interna del codo (24 horas)?",
      kept: "¿Cuándo preparaste el gel?",
      changed: "¿El gel ha cambiado de color, de olor o de aspecto?",
      pregnant: "¿Estás embarazada o das el pecho?",
    },
    options: {
      use: { skin: "En la piel", mouth: "Beberlo o añadirlo a un batido" },
      skin: { intact: "Piel sana o seca", afterSun: "Después del sol, piel algo roja", broken: "Herida, ampollas, piel que supura o quemadura extensa" },
      drained: { yes: "Sí", no: "No" },
      treated: { no: "No", unsure: "No lo sé", yes: "Sí" },
      patch: { clear: "Sí, sin reacción", notYet: "Todavía no", reaction: "Sí, con rojez o picor" },
      kept: { fresh: "Hoy", fridge: "Hace unos días, en la nevera en un tarro cerrado", longer: "Hace más, o fuera de la nevera" },
      changed: { no: "No", yes: "Sí" },
      pregnant: { no: "No", yes: "Sí" },
    },
    submit: "Comprobar",
    levels: { good: "Bien", fix: "Hazlo primero", stop: "No usar" },
    verdicts: {
      good: "Según tus respuestas, puedes aplicar una capa fina de gel sobre la piel limpia. Para si notas rojez, picor o escozor.",
      fix: "Hay cosas que resolver antes de aplicar el gel: mira las líneas «Hazlo primero».",
      stop: "Al menos una respuesta es un motivo para no usar este gel.",
    },
    explanations: {
      use: {
        skin: "Es el único uso del gel casero.",
        mouth: "No bebas el gel casero: los restos de látex tienen un efecto laxante potente, y la IARC clasifica el extracto de hoja entera no decolorado como «posible cancerígeno». Las bebidas comerciales usan gel filtrado.",
      },
      skin: {
        intact: "Una capa fina sobre la piel limpia deja una película fresca y luego se seca sin engrasar.",
        afterSun: "El gel hidrata y calma: son efectos cosméticos. No cura una quemadura.",
        broken: "Una herida, ampollas, una piel que supura o una quemadura extensa necesitan consejo médico, no gel casero.",
      },
      drained: {
        yes: "El látex amarillo se ha ido: es la precaución principal.",
        no: "Vuelve a empezar: deja la hoja de pie unos diez minutos para que escurra el látex, y aclara la hoja y el gel hasta que no quede nada amarillo. El temporizador de arriba cuenta el tiempo.",
      },
      treated: {
        no: "Nada que señalar.",
        unsure: "Ante la duda, usa una hoja de una planta que sepas que no está tratada.",
        yes: "No uses el gel de una planta tratada con pesticidas.",
      },
      patch: {
        clear: "Sin alergia aparente: puedes aplicarlo.",
        notYet: "Haz primero la prueba: una pequeña cantidad en la cara interna del codo, y espera 24 horas. Las alergias al aloe existen.",
        reaction: "Rojez o picor en la prueba indican una reacción: no uses el gel.",
      },
      kept: {
        fresh: "Un gel del día es lo ideal.",
        fridge: "Bien conservado: úsalo en pocos días.",
        longer: "Sin conservantes, el gel casero se estropea rápido: tíralo y prepara uno nuevo.",
      },
      changed: {
        no: "Nada que señalar.",
        yes: "Cambio de color, de olor o de aspecto: tira el gel.",
      },
      pregnant: {
        no: "Nada que señalar.",
        yes: "No tomes aloe por vía oral. Para la piel, pide consejo a tu médico o matrona si tienes dudas.",
      },
    },
    pets: "El aloe vera es tóxico para perros y gatos: mantén las hojas y el látex fuera del alcance de animales y niños.",
    noscript: "El comprobador necesita JavaScript. Los pasos y precauciones del artículo siguen siendo válidos: látex escurrido, gel aclarado, prueba de 24 horas, uso solo en la piel.",
  },
  method: {
    title: "Cómo funciona el comprobador",
    text: [
      "Cada pregunta retoma un paso o una precaución del artículo, y cada respuesta remite a lo que dice. La herramienta no juzga el efecto del gel en tu piel: comprueba que lo has preparado y conservado como explica el artículo.",
      "«No usar» cubre los casos en que el artículo dice no usar el gel o consultar: beberlo, una piel dañada, una planta tratada, una reacción en la prueba, un gel demasiado viejo o alterado. «Hazlo primero» cubre lo que se puede resolver antes de aplicarlo.",
      "Las fuentes son las del artículo: el NCCIH (National Institutes of Health) para el uso y la seguridad, la ASPCA para los animales y la clasificación de la IARC citada en el artículo.",
    ],
  },
};

const de: GelCheckUi = {
  table: {
    title: "Gel oder Blattsaft: so unterscheiden Sie sie im Blatt",
    intro: "Ein Aloe-Blatt enthält zwei Substanzen. So erkennen Sie sie, und so gehen Sie mit beiden um.",
    caption: "Nach dem Artikel und seinen Quellen (NCCIH, IARC).",
    gel: "Gel",
    latex: "Blattsaft",
    rows: [
      { label: "Wo", gel: "In der Mitte des Blattes", latex: "Direkt unter der grünen Blatthaut; läuft beim Schneiden aus" },
      { label: "Aussehen", gel: "Klar und kühl", latex: "Gelbe, bittere Flüssigkeit" },
      { label: "Enthält", gel: "Vor allem Wasser", latex: "Aloin" },
      { label: "Zum Einnehmen", gel: "Nein: selbst gewonnenes Gel ist nur für die Haut", latex: "Starkes Abführmittel: Krämpfe, Durchfall" },
      { label: "Was tun", gel: "Abspülen, dann auf die Haut auftragen", latex: "Etwa zehn Minuten abtropfen lassen, dann abspülen" },
    ],
  },
  checker: {
    title: "Prüfen Sie Ihr selbst gewonnenes Aloe-Gel vor dem Auftragen",
    intro: "Beantworten Sie ein paar Fragen zu Blatt und Haut: Das Tool sagt Ihnen, was passt, was Sie zuerst tun sollten und wann Sie das Gel nicht verwenden.",
    timer: {
      title: "Abtropf-Timer für den Blattsaft",
      text: "Stellen Sie das Blatt mit der Schnittfläche nach unten in ein Glas und starten Sie den {min}-Minuten-Timer.",
      start: "Timer starten",
      reset: "Zurücksetzen",
      done: "Fertig: Blatt abspülen, Ränder und Blatthaut entfernen, dann das Gel abspülen.",
    },
    questions: {
      use: "Wie möchten Sie das Gel verwenden?",
      skin: "Auf welcher Haut?",
      drained: "Haben Sie den Blattsaft etwa zehn Minuten abtropfen lassen und abgespült, bis nichts Gelbes mehr zu sehen war?",
      treated: "Wurde die Pflanze mit Pflanzenschutzmitteln behandelt?",
      patch: "Haben Sie den Test in der Armbeuge gemacht (24 Stunden)?",
      kept: "Wann haben Sie das Gel gewonnen?",
      changed: "Haben sich Farbe, Geruch oder Aussehen des Gels verändert?",
      pregnant: "Sind Sie schwanger oder stillen Sie?",
    },
    options: {
      use: { skin: "Auf der Haut", mouth: "Trinken oder in einen Smoothie geben" },
      skin: { intact: "Gesunde oder trockene Haut", afterSun: "Nach der Sonne, leicht gerötete Haut", broken: "Wunde, Blasen, nässende Haut oder großflächige Verbrennung" },
      drained: { yes: "Ja", no: "Nein" },
      treated: { no: "Nein", unsure: "Weiß ich nicht", yes: "Ja" },
      patch: { clear: "Ja, ohne Reaktion", notYet: "Noch nicht", reaction: "Ja, mit Rötung oder Juckreiz" },
      kept: { fresh: "Heute", fridge: "Vor einigen Tagen, im Kühlschrank in einem verschlossenen Glas", longer: "Länger her, oder nicht im Kühlschrank" },
      changed: { no: "Nein", yes: "Ja" },
      pregnant: { no: "Nein", yes: "Ja" },
    },
    submit: "Prüfen",
    levels: { good: "In Ordnung", fix: "Zuerst erledigen", stop: "Nicht verwenden" },
    verdicts: {
      good: "Nach Ihren Antworten können Sie eine dünne Schicht Gel auf saubere Haut auftragen. Hören Sie bei Rötung, Juckreiz oder Brennen auf.",
      fix: "Vor dem Auftragen ist noch etwas zu erledigen: siehe die Zeilen „Zuerst erledigen“.",
      stop: "Mindestens eine Antwort ist ein Grund, dieses Gel nicht zu verwenden.",
    },
    explanations: {
      use: {
        skin: "Das ist die einzige Verwendung für selbst gewonnenes Gel.",
        mouth: "Trinken Sie selbst gewonnenes Gel nicht: Reste des Blattsafts wirken stark abführend, und die IARC stuft nicht entfärbten Ganzblattextrakt als „möglicherweise krebserregend“ ein. Getränke aus dem Handel enthalten gefiltertes Gel.",
      },
      skin: {
        intact: "Eine dünne Schicht auf sauberer Haut hinterlässt einen kühlen Film und zieht ein, ohne zu fetten.",
        afterSun: "Das Gel spendet Feuchtigkeit und beruhigt: Das sind kosmetische Wirkungen. Es behandelt keine Verbrennung.",
        broken: "Eine Wunde, Blasen, nässende Haut oder eine großflächige Verbrennung gehören in ärztliche Hände, nicht unter selbst gewonnenes Gel.",
      },
      drained: {
        yes: "Der gelbe Blattsaft ist weg: Das ist die wichtigste Vorsichtsmaßnahme.",
        no: "Fangen Sie neu an: Stellen Sie das Blatt etwa zehn Minuten auf, damit der Blattsaft abläuft, und spülen Sie Blatt und Gel ab, bis nichts Gelbes mehr bleibt. Der Timer oben zählt die Zeit.",
      },
      treated: {
        no: "Nichts zu beanstanden.",
        unsure: "Nehmen Sie im Zweifel ein Blatt einer Pflanze, die sicher unbehandelt ist.",
        yes: "Verwenden Sie kein Gel von einer Pflanze, die mit Pflanzenschutzmitteln behandelt wurde.",
      },
      patch: {
        clear: "Keine erkennbare Allergie: Sie können es auftragen.",
        notYet: "Machen Sie zuerst den Test: eine kleine Menge in die Armbeuge, dann 24 Stunden warten. Allergien gegen Aloe kommen vor.",
        reaction: "Rötung oder Juckreiz beim Test zeigen eine Reaktion: Verwenden Sie das Gel nicht.",
      },
      kept: {
        fresh: "Frisch gewonnenes Gel ist ideal.",
        fridge: "Gut aufbewahrt: Verbrauchen Sie es innerhalb weniger Tage.",
        longer: "Ohne Konservierungsmittel verdirbt selbst gewonnenes Gel schnell: Werfen Sie es weg und gewinnen Sie neues.",
      },
      changed: {
        no: "Nichts zu beanstanden.",
        yes: "Farbe, Geruch oder Aussehen verändert: Werfen Sie das Gel weg.",
      },
      pregnant: {
        no: "Nichts zu beanstanden.",
        yes: "Nehmen Sie keine Aloe ein. Für die Haut fragen Sie im Zweifel Ihre Ärztin, Ihren Arzt oder Ihre Hebamme.",
      },
    },
    pets: "Aloe vera ist für Katzen und Hunde giftig: Bewahren Sie Blätter und Blattsaft außerhalb der Reichweite von Tieren und Kindern auf.",
    noscript: "Die Prüfung braucht JavaScript. Die Schritte und Vorsichtsmaßnahmen des Artikels gelten weiter: Blattsaft abtropfen lassen, Gel abspülen, 24-Stunden-Test, nur auf der Haut.",
  },
  method: {
    title: "So funktioniert die Prüfung",
    text: [
      "Jede Frage greift einen Schritt oder eine Vorsichtsmaßnahme des Artikels auf, und jede Antwort gibt wieder, was der Artikel dazu sagt. Das Tool beurteilt nicht die Wirkung des Gels auf Ihre Haut: Es prüft, ob Sie es so gewonnen und aufbewahrt haben, wie der Artikel es erklärt.",
      "„Nicht verwenden“ gilt dort, wo der Artikel vom Gel abrät oder eine ärztliche Abklärung empfiehlt: Trinken, verletzte Haut, eine behandelte Pflanze, eine Reaktion beim Test, zu altes oder verändertes Gel. „Zuerst erledigen“ gilt für das, was sich vor dem Auftragen beheben lässt.",
      "Die Quellen sind die des Artikels: das NCCIH (National Institutes of Health) für Anwendung und Sicherheit, die ASPCA für Haustiere und die im Artikel zitierte Einstufung der IARC.",
    ],
  },
};

const it: GelCheckUi = {
  table: {
    title: "Gel o lattice: come distinguerli nella foglia",
    intro: "La foglia di aloe contiene due sostanze. Ecco come riconoscerle, e cosa fare con ciascuna.",
    caption: "Secondo l'articolo e le sue fonti (NCCIH, IARC).",
    gel: "Gel",
    latex: "Lattice",
    rows: [
      { label: "Dove", gel: "Al centro della foglia", latex: "Appena sotto la buccia verde; cola quando si taglia" },
      { label: "Aspetto", gel: "Trasparente e fresco", latex: "Liquido giallo e amaro" },
      { label: "Cosa contiene", gel: "Soprattutto acqua", latex: "Aloina" },
      { label: "Per bocca", gel: "No: il gel fatto in casa è solo per la pelle", latex: "Lassativo potente: crampi, diarrea" },
      { label: "Cosa fare", gel: "Sciacquarlo, poi usarlo sulla pelle", latex: "Lasciarlo colare una decina di minuti, poi sciacquare" },
    ],
  },
  checker: {
    title: "Controlla il tuo gel di aloe fatto in casa prima di applicarlo",
    intro: "Rispondi a qualche domanda sulla foglia e sulla pelle: lo strumento ti dice cosa va bene, cosa fare prima e quando non usare il gel.",
    timer: {
      title: "Timer per far colare il lattice",
      text: "Metti la foglia in piedi in un bicchiere, con la parte tagliata verso il basso, poi avvia il timer di {min} minuti.",
      start: "Avvia il timer",
      reset: "Azzera",
      done: "Fatto: sciacqua la foglia, togli i bordi e la buccia, poi sciacqua il gel.",
    },
    questions: {
      use: "Come vuoi usare il gel?",
      skin: "Su che pelle?",
      drained: "Hai lasciato colare il lattice una decina di minuti, poi sciacquato finché non si vedeva più giallo?",
      treated: "La pianta è stata trattata con pesticidi?",
      patch: "Hai fatto la prova nell'incavo del gomito (24 ore)?",
      kept: "Quando hai preparato il gel?",
      changed: "Il gel ha cambiato colore, odore o aspetto?",
      pregnant: "Sei incinta o allatti?",
    },
    options: {
      use: { skin: "Sulla pelle", mouth: "Berlo o metterlo in un frullato" },
      skin: { intact: "Pelle sana o secca", afterSun: "Dopo il sole, pelle un po' arrossata", broken: "Ferita, vesciche, pelle che trasuda o ustione estesa" },
      drained: { yes: "Sì", no: "No" },
      treated: { no: "No", unsure: "Non lo so", yes: "Sì" },
      patch: { clear: "Sì, senza reazioni", notYet: "Non ancora", reaction: "Sì, con rossore o prurito" },
      kept: { fresh: "Oggi", fridge: "Qualche giorno fa, in frigorifero in un vasetto chiuso", longer: "Da più tempo, o fuori dal frigorifero" },
      changed: { no: "No", yes: "Sì" },
      pregnant: { no: "No", yes: "Sì" },
    },
    submit: "Controlla",
    levels: { good: "Va bene", fix: "Da fare prima", stop: "Non usare" },
    verdicts: {
      good: "In base alle tue risposte, puoi applicare uno strato sottile di gel sulla pelle pulita. Smetti se compaiono rossore, prurito o bruciore.",
      fix: "Qualche punto da sistemare prima di applicare il gel: guarda le righe «Da fare prima».",
      stop: "Almeno una risposta è un motivo per non usare questo gel.",
    },
    explanations: {
      use: {
        skin: "È l'unico uso del gel fatto in casa.",
        mouth: "Non bere il gel fatto in casa: le tracce di lattice hanno un forte effetto lassativo, e la IARC classifica l'estratto di foglia intera non decolorato come «possibile cancerogeno». Le bevande in commercio usano gel filtrato.",
      },
      skin: {
        intact: "Uno strato sottile sulla pelle pulita lascia una pellicola fresca, poi si asciuga senza ungere.",
        afterSun: "Il gel idrata e lenisce: sono effetti cosmetici. Non cura un'ustione.",
        broken: "Una ferita, vesciche, una pelle che trasuda o un'ustione estesa richiedono un parere medico, non gel fatto in casa.",
      },
      drained: {
        yes: "Il lattice giallo se n'è andato: è la precauzione principale.",
        no: "Ricomincia: lascia la foglia in piedi una decina di minuti perché il lattice coli, poi sciacqua foglia e gel finché non resta più giallo. Il timer qui sopra conta il tempo.",
      },
      treated: {
        no: "Niente da segnalare.",
        unsure: "Nel dubbio, usa una foglia di una pianta che sai non trattata.",
        yes: "Non usare il gel di una pianta trattata con pesticidi.",
      },
      patch: {
        clear: "Nessuna allergia apparente: puoi applicarlo.",
        notYet: "Fai prima la prova: una piccola quantità nell'incavo del gomito, poi aspetta 24 ore. Le allergie all'aloe esistono.",
        reaction: "Rossore o prurito alla prova indicano una reazione: non usare il gel.",
      },
      kept: {
        fresh: "Un gel del giorno è l'ideale.",
        fridge: "Ben conservato: usalo entro pochi giorni.",
        longer: "Senza conservanti, il gel fatto in casa si altera in fretta: buttalo e preparane uno nuovo.",
      },
      changed: {
        no: "Niente da segnalare.",
        yes: "Cambio di colore, odore o aspetto: butta il gel.",
      },
      pregnant: {
        no: "Niente da segnalare.",
        yes: "Non assumere aloe per bocca. Per la pelle, chiedi consiglio al medico o all'ostetrica in caso di dubbio.",
      },
    },
    pets: "L'aloe vera è tossica per cani e gatti: tieni foglie e lattice fuori dalla portata di animali e bambini.",
    noscript: "Il controllo ha bisogno di JavaScript. I passaggi e le precauzioni dell'articolo restano validi: lattice scolato, gel sciacquato, prova di 24 ore, uso solo sulla pelle.",
  },
  method: {
    title: "Come funziona il controllo",
    text: [
      "Ogni domanda riprende un passaggio o una precauzione dell'articolo, e ogni risposta riporta ciò che l'articolo dice. Lo strumento non giudica l'effetto del gel sulla tua pelle: verifica che tu l'abbia preparato e conservato come spiega l'articolo.",
      "«Non usare» copre i casi in cui l'articolo dice di non usare il gel o di consultare un medico: berlo, una pelle danneggiata, una pianta trattata, una reazione alla prova, un gel troppo vecchio o alterato. «Da fare prima» copre ciò che si può sistemare prima dell'applicazione.",
      "Le fonti sono quelle dell'articolo: l'NCCIH (National Institutes of Health) per uso e sicurezza, l'ASPCA per gli animali e la classificazione della IARC citata nell'articolo.",
    ],
  },
};

const ptPt: GelCheckUi = {
  table: {
    title: "Gel ou látex: como distingui-los na folha",
    intro: "A folha de aloe contém duas substâncias. Eis como as distinguir, e o que fazer com cada uma.",
    caption: "Segundo o artigo e as suas fontes (NCCIH, IARC).",
    gel: "Gel",
    latex: "Látex",
    rows: [
      { label: "Onde", gel: "No centro da folha", latex: "Mesmo por baixo da casca verde; escorre quando se corta" },
      { label: "Aspeto", gel: "Transparente e fresco", latex: "Líquido amarelo e amargo" },
      { label: "O que contém", gel: "Sobretudo água", latex: "Aloína" },
      { label: "Por via oral", gel: "Não: o gel caseiro é só para a pele", latex: "Laxante potente: cólicas, diarreia" },
      { label: "O que fazer", gel: "Passá-lo por água e usá-lo na pele", latex: "Deixá-lo escorrer uns dez minutos e passar por água" },
    ],
  },
  checker: {
    title: "Verifica o teu gel de aloe caseiro antes de o aplicar",
    intro: "Responde a algumas perguntas sobre a folha e a pele: a ferramenta diz-te o que está bem, o que fazer primeiro e quando não usar o gel.",
    timer: {
      title: "Temporizador para escorrer o látex",
      text: "Põe a folha de pé num copo, com a parte cortada para baixo, e inicia o temporizador de {min} minutos.",
      start: "Iniciar o temporizador",
      reset: "Repor",
      done: "Pronto: passa a folha por água, retira as margens e a casca e passa o gel por água.",
    },
    questions: {
      use: "Como queres usar o gel?",
      skin: "Em que pele?",
      drained: "Deixaste escorrer o látex uns dez minutos e passaste por água até não se ver amarelo?",
      treated: "A planta foi tratada com pesticidas?",
      patch: "Fizeste o teste na dobra do cotovelo (24 horas)?",
      kept: "Quando preparaste o gel?",
      changed: "O gel mudou de cor, de cheiro ou de aspeto?",
      pregnant: "Estás grávida ou a amamentar?",
    },
    options: {
      use: { skin: "Na pele", mouth: "Bebê-lo ou pô-lo num batido" },
      skin: { intact: "Pele saudável ou seca", afterSun: "Depois do sol, pele um pouco vermelha", broken: "Ferida, bolhas, pele a supurar ou queimadura extensa" },
      drained: { yes: "Sim", no: "Não" },
      treated: { no: "Não", unsure: "Não sei", yes: "Sim" },
      patch: { clear: "Sim, sem reação", notYet: "Ainda não", reaction: "Sim, com vermelhidão ou comichão" },
      kept: { fresh: "Hoje", fridge: "Há alguns dias, no frigorífico num frasco fechado", longer: "Há mais tempo, ou fora do frigorífico" },
      changed: { no: "Não", yes: "Sim" },
      pregnant: { no: "Não", yes: "Sim" },
    },
    submit: "Verificar",
    levels: { good: "Está bem", fix: "Fazer primeiro", stop: "Não usar" },
    verdicts: {
      good: "Pelas tuas respostas, podes aplicar uma camada fina de gel na pele limpa. Para se notares vermelhidão, comichão ou ardor.",
      fix: "Há coisas a resolver antes de aplicar o gel: vê as linhas «Fazer primeiro».",
      stop: "Pelo menos uma resposta é motivo para não usar este gel.",
    },
    explanations: {
      use: {
        skin: "É o único uso do gel caseiro.",
        mouth: "Não bebas o gel caseiro: os vestígios de látex têm um efeito laxante potente, e a IARC classifica o extrato de folha inteira não descolorado como «possivelmente cancerígeno». As bebidas à venda usam gel filtrado.",
      },
      skin: {
        intact: "Uma camada fina na pele limpa deixa uma película fresca e depois seca sem engordurar.",
        afterSun: "O gel hidrata e acalma: são efeitos cosméticos. Não trata uma queimadura.",
        broken: "Uma ferida, bolhas, uma pele a supurar ou uma queimadura extensa precisam de conselho médico, não de gel caseiro.",
      },
      drained: {
        yes: "O látex amarelo saiu: é a precaução principal.",
        no: "Recomeça: deixa a folha de pé uns dez minutos para o látex escorrer e passa a folha e o gel por água até não ficar nada amarelo. O temporizador acima conta o tempo.",
      },
      treated: {
        no: "Nada a assinalar.",
        unsure: "Na dúvida, usa uma folha de uma planta que sabes não ser tratada.",
        yes: "Não uses o gel de uma planta tratada com pesticidas.",
      },
      patch: {
        clear: "Sem alergia aparente: podes aplicá-lo.",
        notYet: "Faz primeiro o teste: uma pequena quantidade na dobra do cotovelo, e espera 24 horas. As alergias ao aloe existem.",
        reaction: "Vermelhidão ou comichão no teste indicam uma reação: não uses o gel.",
      },
      kept: {
        fresh: "Um gel do dia é o ideal.",
        fridge: "Bem conservado: usa-o em poucos dias.",
        longer: "Sem conservantes, o gel caseiro estraga-se depressa: deita-o fora e prepara um novo.",
      },
      changed: {
        no: "Nada a assinalar.",
        yes: "Mudança de cor, de cheiro ou de aspeto: deita o gel fora.",
      },
      pregnant: {
        no: "Nada a assinalar.",
        yes: "Não tomes aloe por via oral. Para a pele, pede conselho ao teu médico ou parteira em caso de dúvida.",
      },
    },
    pets: "O aloe vera é tóxico para cães e gatos: mantém as folhas e o látex fora do alcance de animais e crianças.",
    noscript: "O verificador precisa de JavaScript. Os passos e precauções do artigo continuam válidos: látex escorrido, gel lavado, teste de 24 horas, uso só na pele.",
  },
  method: {
    title: "Como funciona o verificador",
    text: [
      "Cada pergunta retoma um passo ou uma precaução do artigo, e cada resposta remete para o que ele diz. A ferramenta não avalia o efeito do gel na tua pele: verifica se o preparaste e conservaste como o artigo explica.",
      "«Não usar» cobre os casos em que o artigo diz para não usar o gel ou para consultar: bebê-lo, pele danificada, uma planta tratada, uma reação no teste, um gel demasiado velho ou alterado. «Fazer primeiro» cobre o que se resolve antes da aplicação.",
      "As fontes são as do artigo: o NCCIH (National Institutes of Health) para o uso e a segurança, a ASPCA para os animais e a classificação da IARC citada no artigo.",
    ],
  },
};

const pl: GelCheckUi = {
  table: {
    title: "Żel czy lateks: jak je odróżnić w liściu",
    intro: "Liść aloesu zawiera dwie substancje. Oto jak je rozpoznać i co zrobić z każdą z nich.",
    caption: "Na podstawie artykułu i jego źródeł (NCCIH, IARC).",
    gel: "Żel",
    latex: "Lateks",
    rows: [
      { label: "Gdzie", gel: "W środku liścia", latex: "Tuż pod zieloną skórką; wypływa przy cięciu" },
      { label: "Wygląd", gel: "Przezroczysty i chłodny", latex: "Żółty, gorzki płyn" },
      { label: "Co zawiera", gel: "Głównie wodę", latex: "Aloinę" },
      { label: "Doustnie", gel: "Nie: domowy żel jest tylko do skóry", latex: "Silne działanie przeczyszczające: skurcze, biegunka" },
      { label: "Co zrobić", gel: "Opłukać i stosować na skórę", latex: "Odsączyć przez około dziesięć minut, potem opłukać" },
    ],
  },
  checker: {
    title: "Sprawdź domowy żel z aloesu przed nałożeniem",
    intro: "Odpowiedz na kilka pytań o liść i skórę: narzędzie powie Ci, co jest w porządku, co zrobić najpierw i kiedy nie używać żelu.",
    timer: {
      title: "Minutnik do odsączania lateksu",
      text: "Postaw liść w szklance przeciętą stroną w dół i uruchom minutnik na {min} minut.",
      start: "Uruchom minutnik",
      reset: "Wyzeruj",
      done: "Gotowe: opłucz liść, usuń brzegi i skórkę, a potem opłucz żel.",
    },
    questions: {
      use: "Jak chcesz użyć żelu?",
      skin: "Na jaką skórę?",
      drained: "Czy lateks odsączał się przez około dziesięć minut, a potem opłukano wszystko, aż zniknął żółty kolor?",
      treated: "Czy roślina była pryskana pestycydami?",
      patch: "Czy zrobiono test w zgięciu łokcia (24 godziny)?",
      kept: "Kiedy przygotowano żel?",
      changed: "Czy żel zmienił kolor, zapach lub wygląd?",
      pregnant: "Czy jesteś w ciąży lub karmisz piersią?",
    },
    options: {
      use: { skin: "Na skórę", mouth: "Do picia lub do koktajlu" },
      skin: { intact: "Zdrowa lub sucha skóra", afterSun: "Po słońcu, lekko zaczerwieniona skóra", broken: "Rana, pęcherze, sącząca się skóra lub rozległe oparzenie" },
      drained: { yes: "Tak", no: "Nie" },
      treated: { no: "Nie", unsure: "Nie wiem", yes: "Tak" },
      patch: { clear: "Tak, bez reakcji", notYet: "Jeszcze nie", reaction: "Tak, z zaczerwienieniem lub swędzeniem" },
      kept: { fresh: "Dziś", fridge: "Kilka dni temu, w lodówce w zamkniętym słoiczku", longer: "Dawniej albo poza lodówką" },
      changed: { no: "Nie", yes: "Tak" },
      pregnant: { no: "Nie", yes: "Tak" },
    },
    submit: "Sprawdź",
    levels: { good: "W porządku", fix: "Najpierw zrób", stop: "Nie używaj" },
    verdicts: {
      good: "Według Twoich odpowiedzi możesz nałożyć cienką warstwę żelu na czystą skórę. Przerwij, jeśli pojawi się zaczerwienienie, swędzenie lub pieczenie.",
      fix: "Przed nałożeniem żelu trzeba jeszcze coś zrobić: zobacz wiersze „Najpierw zrób”.",
      stop: "Co najmniej jedna odpowiedź jest powodem, by nie używać tego żelu.",
    },
    explanations: {
      use: {
        skin: "To jedyne zastosowanie domowego żelu.",
        mouth: "Nie pij domowego żelu: resztki lateksu działają silnie przeczyszczająco, a IARC klasyfikuje nieodbarwiony ekstrakt z całego liścia jako „możliwie rakotwórczy”. Napoje ze sklepu zawierają filtrowany żel.",
      },
      skin: {
        intact: "Cienka warstwa na czystej skórze zostawia chłodny film, a potem wysycha bez tłustości.",
        afterSun: "Żel nawilża i koi: to działanie kosmetyczne. Nie leczy oparzenia.",
        broken: "Rana, pęcherze, sącząca się skóra lub rozległe oparzenie wymagają porady lekarza, a nie domowego żelu.",
      },
      drained: {
        yes: "Żółty lateks został usunięty: to najważniejsza ostrożność.",
        no: "Zacznij od nowa: postaw liść na około dziesięć minut, by lateks spłynął, a potem opłucz liść i żel, aż nie zostanie nic żółtego. Minutnik powyżej odmierzy czas.",
      },
      treated: {
        no: "Nic do zgłoszenia.",
        unsure: "W razie wątpliwości weź liść z rośliny, o której wiesz, że nie była pryskana.",
        yes: "Nie używaj żelu z rośliny pryskanej pestycydami.",
      },
      patch: {
        clear: "Brak oznak alergii: możesz go nałożyć.",
        notYet: "Najpierw zrób test: odrobina w zgięciu łokcia, potem odczekaj 24 godziny. Alergie na aloes się zdarzają.",
        reaction: "Zaczerwienienie lub swędzenie po teście to reakcja: nie używaj żelu.",
      },
      kept: {
        fresh: "Żel z dzisiaj jest idealny.",
        fridge: "Dobrze przechowywany: zużyj go w ciągu kilku dni.",
        longer: "Bez konserwantów domowy żel szybko się psuje: wyrzuć go i przygotuj nowy.",
      },
      changed: {
        no: "Nic do zgłoszenia.",
        yes: "Zmiana koloru, zapachu lub wyglądu: wyrzuć żel.",
      },
      pregnant: {
        no: "Nic do zgłoszenia.",
        yes: "Nie przyjmuj aloesu doustnie. W sprawie stosowania na skórę w razie wątpliwości zapytaj lekarza lub położną.",
      },
    },
    pets: "Aloes jest toksyczny dla kotów i psów: trzymaj liście i lateks poza zasięgiem zwierząt i dzieci.",
    noscript: "Sprawdzanie wymaga JavaScriptu. Kroki i środki ostrożności z artykułu pozostają aktualne: odsączony lateks, opłukany żel, test 24-godzinny, stosowanie tylko na skórę.",
  },
  method: {
    title: "Jak działa sprawdzanie",
    text: [
      "Każde pytanie powtarza krok lub środek ostrożności z artykułu, a każda odpowiedź podaje, co artykuł o tym mówi. Narzędzie nie ocenia działania żelu na Twoją skórę: sprawdza, czy przygotowano go i przechowywano tak, jak wyjaśnia artykuł.",
      "„Nie używaj” obejmuje sytuacje, w których artykuł odradza żel lub zaleca wizytę u lekarza: picie, uszkodzoną skórę, pryskaną roślinę, reakcję po teście, zbyt stary lub zmieniony żel. „Najpierw zrób” obejmuje to, co da się poprawić przed nałożeniem.",
      "Źródła są te same co w artykule: NCCIH (National Institutes of Health) w sprawie stosowania i bezpieczeństwa, ASPCA w sprawie zwierząt i klasyfikacja IARC cytowana w artykule.",
    ],
  },
};

export const GEL_CHECK_UI: Record<Locale, GelCheckUi> = { fr, en, es, de, it, "pt-pt": ptPt, pl };

export const GEL_CHECK_HEADINGS = {
  table: "aloe-gel-or-latex",
  checker: "check-homemade-aloe-gel",
  method: "aloe-gel-checker-method",
} as const;
