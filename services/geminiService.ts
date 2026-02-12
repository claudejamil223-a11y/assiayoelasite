
export const poems = [
  {
    title: "L'Éclat d'Assia",
    content: [
      "Dans le silence de l'aube, ton nom résonne,",
      "Comme une douce mélodie que le vent nous donne.",
      "Assia, ton regard est un voyage infini,",
      "Où chaque étincelle efface la mélancolie.",
      "Tu es la perle rare, le trésor précieux,",
      "Qui apporte la terre un petit bout des cieux."
    ]
  },
  {
    title: "Le Jardin Secret",
    content: [
      "Il existe un jardin où les fleurs ne fanent pas,",
      "C'est celui de ton cœur, guidant chacun de tes pas.",
      "Ta douceur est un souffle, ta force est un rempart,",
      "Tu es l'œuvre parfaite, le plus beau des arts.",
      "Assia, sache que ta lumière est sans pareille,",
      "Plus éclatante encore que le plus beau soleil."
    ]
  },
  {
    title: "Étoile du Soir",
    content: [
      "Quand la nuit se déploie et que le monde s'endort,",
      "Tu brilles, Assia, tel un scintillant trésor.",
      "Ta présence est un don, ton sourire une promesse,",
      "Remplissant nos instants de la plus pure tendresse.",
      "Reste telle que tu es, unique et souveraine,",
      "Dans le livre de vie, tu es notre reine."
    ]
  }
];

export const generatePoem = async (name: string): Promise<{ title: string; content: string[] }> => {
  // Simulate a short delay for "magic" effect
  await new Promise(resolve => setTimeout(resolve, 800));
  const randomIndex = Math.floor(Math.random() * poems.length);
  return poems[randomIndex];
};

// Simple browser-native TTS fallback if requested, but kept local
export const playAudioLocal = (text: string) => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.9;
    utterance.pitch = 1.1;
    window.speechSynthesis.speak(utterance);
  }
};
