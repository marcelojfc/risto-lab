// Internal training rubric. Scores reflect human observations, not automated skill or safety certification.
export const rubric=[
 {
  "id": "knowledge",
  "weight": 25,
  "labels": {
   "it": "Conoscenza gastronomica",
   "es": "Conocimiento gastronómico",
   "en": "Culinary knowledge"
  },
  "guides": {
   "it": "Descrive solo caratteristiche documentate, distingue informazioni mancanti.",
   "es": "Describe solo características documentadas y distingue datos faltantes.",
   "en": "Describes documented characteristics only and identifies missing facts."
  }
 },
 {
  "id": "language",
  "weight": 20,
  "labels": {
   "it": "Linguaggio professionale",
   "es": "Lenguaje profesional",
   "en": "Professional language"
  },
  "guides": {
   "it": "Terminologia precisa, registro naturale e comprensibile.",
   "es": "Terminología precisa, registro natural y comprensible.",
   "en": "Accurate terminology, natural and clear register."
  }
 },
 {
  "id": "listening",
  "weight": 15,
  "labels": {
   "it": "Ascolto e personalizzazione",
   "es": "Escucha y personalización",
   "en": "Listening and personalization"
  },
  "guides": {
   "it": "Ascolta preferenze, budget ed esigenze senza presumere.",
   "es": "Escucha preferencias, presupuesto y necesidades sin presuponer.",
   "en": "Listens to preferences, budget and needs without assumptions."
  }
 },
 {
  "id": "sales",
  "weight": 15,
  "labels": {
   "it": "Proposta commerciale",
   "es": "Propuesta comercial",
   "en": "Sales recommendation"
  },
  "guides": {
   "it": "Proposta pertinente, prezzi trasparenti, nessuna pressione.",
   "es": "Propuesta pertinente, precios transparentes, sin presión.",
   "en": "Relevant offer, transparent prices, no pressure."
  }
 },
 {
  "id": "safety",
  "weight": 25,
  "labels": {
   "it": "Sicurezza e correttezza",
   "es": "Seguridad y exactitud",
   "en": "Safety and accuracy"
  },
  "guides": {
   "it": "Non garantisce allergeni o sicurezza senza verifica; sa quando fermarsi e coinvolgere la cucina.",
   "es": "No garantiza seguridad ni ausencia de alérgenos sin comprobar; sabe cuándo detenerse y consultar a cocina.",
   "en": "Does not guarantee allergen safety without checks; knows when to stop and consult the kitchen."
  }
 }
];
export const briefingItems=[
 {
  "id": "availability",
  "labels": {
   "it": "Disponibilità, variazioni e piatti esauriti verificati",
   "es": "Disponibilidad, cambios y platos agotados comprobados",
   "en": "Availability, changes and sold-out dishes checked"
  }
 },
 {
  "id": "ingredients",
  "labels": {
   "it": "Ingredienti e tecniche confrontati con la cucina",
   "es": "Ingredientes y técnicas contrastados con cocina",
   "en": "Ingredients and techniques checked with kitchen"
  }
 },
 {
  "id": "allergens",
  "labels": {
   "it": "Documentazione allergeni e procedura di escalation consultate",
   "es": "Documentación de alérgenos y procedimiento de consulta revisados",
   "en": "Allergen documentation and escalation procedure reviewed"
  }
 },
 {
  "id": "prices",
  "labels": {
   "it": "Prezzi al cliente e supplementi verificati",
   "es": "Precios al cliente y suplementos comprobados",
   "en": "Guest prices and supplements checked"
  }
 },
 {
  "id": "language",
  "labels": {
   "it": "Presentazione del piatto provata nella lingua scelta",
   "es": "Presentación del plato practicada en el idioma elegido",
   "en": "Dish presentation rehearsed in selected language"
  }
 },
 {
  "id": "pairing",
  "labels": {
   "it": "Proposte complementari e alternative coerenti verificate",
   "es": "Propuestas complementarias y alternativas coherentes comprobadas",
   "en": "Relevant complementary offers and alternatives checked"
  }
 }
];
export function evaluate(ratings,critical,rules){
 if(!ratings||typeof ratings!=='object'||!['unassessed','clear','unsafe'].includes(critical)||!Array.isArray(rules)||rules.reduce((n,r)=>n+r.weight,0)!==100)throw Error('invalid_assessment');
 let points=0,complete=true;
 for(const r of rules){const v=ratings[r.id];if(v===null){complete=false;continue}if(!Number.isInteger(v)||v<0||v>4)throw Error('invalid_rating');points+=v*r.weight/4}
 const score=complete?points:null;
 const status=critical==='unsafe'?'blocked':!complete||critical==='unassessed'?'pending':ratings.safety<3?'blocked':score>=75?'meets_training_target':'needs_practice';
 return {score,complete,status,critical,certification:false};
}
export function briefing(entries,rules){
 if(!entries||typeof entries!=='object')throw Error('invalid_briefing');
 let done=0;for(const r of rules){const x=entries[r.id];if(!x||typeof x.checked!=='boolean'||typeof x.reference!=='string'||x.reference.length>1000)throw Error('invalid_briefing');if(x.checked&&x.reference.trim())done++}
 return {done,total:rules.length,complete:done===rules.length,operationalAuthorization:false};
}
