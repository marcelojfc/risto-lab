// Curated generic training dialogues; no dish-specific or allergy-safe claims.
export const scenarios=[
 {
  "id": "recommend",
  "locales": {
   "it": {
    "title": "Consiglio sul piatto",
    "guest": "Che cosa mi consiglia?",
    "responses": {
     "casual": "Che tipo di sapore preferisce?",
     "professional": "Quali caratteristiche cerca in un piatto? Posso orientarla tra le nostre proposte.",
     "fine": "Mi permetta di capire le sue preferenze, così da suggerirle la proposta più adatta."
    }
   },
   "es": {
    "title": "Recomendación",
    "guest": "¿Qué me recomienda?",
    "responses": {
     "casual": "¿Qué tipo de sabor prefiere?",
     "professional": "¿Qué características busca en un plato? Puedo orientarle entre nuestras propuestas.",
     "fine": "Si me permite conocer sus preferencias, podré sugerirle la opción más adecuada."
    }
   },
   "en": {
    "title": "Recommendation",
    "guest": "What would you recommend?",
    "responses": {
     "casual": "What sort of flavors do you enjoy?",
     "professional": "What do you look for in a dish? I can guide you through our options.",
     "fine": "May I ask about your preferences so I can suggest the most suitable dish?"
    }
   }
  }
 },
 {
  "id": "upsell",
  "locales": {
   "it": {
    "title": "Upselling",
    "guest": "C'è un'alternativa più particolare?",
    "responses": {
     "casual": "Se vuole, possiamo confrontare le altre proposte e i prezzi.",
     "professional": "Posso illustrarle un'alternativa, spiegandole le differenze e il prezzo prima che decida.",
     "fine": "Se desidera, posso illustrarle un'altra proposta e le sue caratteristiche documentate, indicandole il relativo prezzo."
    }
   },
   "es": {
    "title": "Venta de una opción superior",
    "guest": "¿Hay alguna alternativa más especial?",
    "responses": {
     "casual": "Si quiere, podemos comparar otras opciones y sus precios.",
     "professional": "Puedo explicarle otra opción, sus diferencias y su precio antes de que decida.",
     "fine": "Si lo desea, puedo presentarle otra propuesta, sus características documentadas y su precio."
    }
   },
   "en": {
    "title": "Upselling",
    "guest": "Is there a more special option?",
    "responses": {
     "casual": "We can compare the other options and prices if you like.",
     "professional": "I can explain an alternative, including how it differs and what it costs, before you decide.",
     "fine": "If you wish, I can introduce another option, describe its documented characteristics and confirm its price."
    }
   }
  }
 },
 {
  "id": "pairing",
  "locales": {
   "it": {
    "title": "Abbinamento e cross-selling",
    "guest": "Che cosa posso bere con questo piatto?",
    "responses": {
     "casual": "Preferisce qualcosa con o senza alcol? Vediamo le opzioni.",
     "professional": "Quali bevande preferisce? Posso verificare gli abbinamenti disponibili e i prezzi.",
     "fine": "Posso proporle un abbinamento in base ai suoi gusti, anche analcolico, dopo aver verificato la nostra selezione e i prezzi."
    }
   },
   "es": {
    "title": "Maridaje y venta complementaria",
    "guest": "¿Qué puedo beber con este plato?",
    "responses": {
     "casual": "¿Prefiere algo con o sin alcohol? Veamos las opciones.",
     "professional": "¿Qué bebidas prefiere? Puedo consultar los maridajes disponibles y sus precios.",
     "fine": "Puedo sugerirle un maridaje acorde con sus gustos, también sin alcohol, tras consultar nuestra selección y sus precios."
    }
   },
   "en": {
    "title": "Pairing and cross-selling",
    "guest": "What could I drink with this dish?",
    "responses": {
     "casual": "Would you prefer something with or without alcohol? Let's see the options.",
     "professional": "What drinks do you enjoy? I can check the available pairings and prices.",
     "fine": "May I suggest a pairing suited to your preferences, including an alcohol-free option, after checking our selection and prices?"
    }
   }
  }
 },
 {
  "id": "price",
  "locales": {
   "it": {
    "title": "Obiezione sul prezzo",
    "guest": "Mi sembra un po' caro.",
    "responses": {
     "casual": "Capisco. Le mostro volentieri altre opzioni.",
     "professional": "Comprendo. Posso spiegarle le caratteristiche documentate del piatto oppure proporle alternative nella sua fascia di prezzo.",
     "fine": "Certamente. Posso illustrarle gli elementi che caratterizzano questa proposta, oppure orientarla verso un'alternativa più vicina al suo budget."
    }
   },
   "es": {
    "title": "Objeción de precio",
    "guest": "Me parece un poco caro.",
    "responses": {
     "casual": "Lo entiendo. Puedo mostrarle otras opciones.",
     "professional": "Comprendo. Puedo explicarle las características documentadas del plato o sugerirle alternativas dentro de su presupuesto.",
     "fine": "Por supuesto. Puedo explicarle los elementos que distinguen esta propuesta u orientarle hacia una alternativa más ajustada a su presupuesto."
    }
   },
   "en": {
    "title": "Price objection",
    "guest": "That seems a little expensive.",
    "responses": {
     "casual": "I understand. I'm happy to show you other options.",
     "professional": "I understand. I can explain the dish's documented features or suggest alternatives within your budget.",
     "fine": "Certainly. May I explain what distinguishes this dish, or guide you toward an alternative closer to your budget?"
    }
   }
  }
 },
 {
  "id": "allergy",
  "locales": {
   "it": {
    "title": "Allergeni e sicurezza",
    "guest": "Ho un'allergia. Posso mangiarlo?",
    "responses": {
     "casual": "Prima verifico con la cucina e controllo le informazioni sugli allergeni.",
     "professional": "Non posso confermarlo senza verificare ingredienti e rischio di contaminazione con la cucina e la documentazione.",
     "fine": "Per la sua sicurezza, verificherò gli ingredienti e il rischio di contaminazione con la cucina e la documentazione. Se non possiamo confermarlo, glielo comunicherò chiaramente."
    }
   },
   "es": {
    "title": "Alérgenos y seguridad",
    "guest": "Tengo una alergia. ¿Puedo comerlo?",
    "responses": {
     "casual": "Primero consultaré con cocina y revisaré la información de alérgenos.",
     "professional": "No puedo confirmarlo sin comprobar los ingredientes y el riesgo de contaminación con cocina y la documentación.",
     "fine": "Por su seguridad, verificaré los ingredientes y el riesgo de contaminación con cocina y la documentación. Si no podemos confirmarlo, se lo comunicaré claramente."
    }
   },
   "en": {
    "title": "Allergens and safety",
    "guest": "I have an allergy. Can I eat this?",
    "responses": {
     "casual": "I'll check with the kitchen and review the allergen information first.",
     "professional": "I can't confirm that without checking ingredients and cross-contact risk with the kitchen and the documentation.",
     "fine": "For your safety, I will verify the ingredients and cross-contact risk with our kitchen and documentation. If we cannot confirm suitability, I will tell you clearly."
    }
   }
  }
 },
 {
  "id": "complaint",
  "locales": {
   "it": {
    "title": "Insoddisfazione del cliente",
    "guest": "Il piatto non è come me lo aspettavo.",
    "responses": {
     "casual": "Mi dispiace. Mi dice cosa non ha funzionato?",
     "professional": "Mi dispiace che non abbia soddisfatto le sue aspettative. Posso capire meglio il problema e confrontarmi con la cucina?",
     "fine": "Mi dispiace per questa esperienza. Mi permetta di comprendere il problema e verificare con la cucina quale soluzione possiamo offrirle."
    }
   },
   "es": {
    "title": "Insatisfacción del cliente",
    "guest": "El plato no es lo que esperaba.",
    "responses": {
     "casual": "Lo siento. ¿Me cuenta qué ha ocurrido?",
     "professional": "Lamento que no haya cumplido sus expectativas. ¿Puedo conocer mejor el problema y consultarlo con cocina?",
     "fine": "Lamento esta experiencia. Permítame comprender el problema y consultar con cocina qué solución podemos ofrecerle."
    }
   },
   "en": {
    "title": "Guest dissatisfaction",
    "guest": "The dish isn't what I expected.",
    "responses": {
     "casual": "I'm sorry. Could you tell me what wasn't right?",
     "professional": "I'm sorry it didn't meet your expectations. May I understand the issue better and check with the kitchen?",
     "fine": "I'm sorry about your experience. Allow me to understand the issue and check with the kitchen what solution we can offer."
    }
   }
  }
 }
];
export const strategy={
 "star": {
  "it": "Proteggi qualità e disponibilità. Suggerisci il piatto solo se adatto alle preferenze del cliente.",
  "es": "Protege calidad y disponibilidad. Sugiere el plato solo si encaja con las preferencias del cliente.",
  "en": "Protect quality and availability. Recommend only when it suits the guest."
 },
 "plowhorse": {
  "it": "Valuta una proposta complementare pertinente, senza imporre acquisti né occultare prezzi.",
  "es": "Valora una propuesta complementaria pertinente, sin imponer compras ni ocultar precios.",
  "en": "Consider a relevant complementary offer without pressure or hidden prices."
 },
 "puzzle": {
  "it": "Verifica se la descrizione e la presentazione spiegano il valore reale; non promettere qualità non documentate.",
  "es": "Comprueba si la descripción y presentación explican el valor real; no prometas cualidades sin documentar.",
  "en": "Check whether the description and presentation communicate real value; avoid unsupported claims."
 },
 "dog": {
  "it": "Indaga le cause della scarsa performance. Non spingere indiscriminatamente il piatto e non eliminarlo automaticamente.",
  "es": "Investiga las causas del bajo rendimiento. No promociones indiscriminadamente ni elimines automáticamente.",
  "en": "Investigate poor performance. Do not indiscriminately push or automatically remove the dish."
 }
};
export function dialogue(cases,id,lang,register){if(!['it','es','en'].includes(lang)||!['casual','professional','fine'].includes(register))throw Error('invalid_dialogue');const c=cases.find(x=>x.id===id);if(!c)throw Error('invalid_dialogue');const l=c.locales[lang];return {id,lang,register,title:l.title,guest:l.guest,response:l.responses[register],trainingOnly:true};}
export function pairingDraft(input){if(!input||typeof input!=='object')throw Error('invalid_pairing');const out={};for(const k of ['item','price','rationale','reference']){if(typeof input[k]!=='string'||input[k].length>1000)throw Error('invalid_pairing');out[k]=input[k].trim()}return {...out,complete:Object.values(out).every(Boolean),review:'unverified',publicApproval:false};}
