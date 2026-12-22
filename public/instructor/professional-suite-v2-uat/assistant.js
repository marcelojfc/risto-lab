/* RISTO-LAB Professional Suite 2.0 — "Chiedi al tuo ristorante".
 * A local question engine over the active restaurant's data. Everything runs in this
 * browser: no network request, no AI service, no data leaves the device.
 * It reads the Suite's own state (s, catalog, calculate, recipeCalc, dishAllergy) and
 * reuses its formulas, so every number matches what the modules show.
 * Allergens: it never states that a dish is free of an allergen; it reports the review
 * status and sends the user to the Allergeni module.
 */
(function () {
  'use strict';
  const L = () => ['it', 'es', 'en'].indexOf(lang) < 0 ? 0 : ['it', 'es', 'en'].indexOf(lang);
  const W = {
    askPh: ['Chiedi o cerca un piatto', 'Pregunta o busca un plato', 'Ask or find a dish'],
    askLabel: ['Chiedi al tuo ristorante o cerca un piatto', 'Pregunta a tu restaurante o busca un plato', 'Ask your restaurant or find a dish'],
    askTitle: ['Chiedi al tuo ristorante', 'Pregunta a tu restaurante', 'Ask your restaurant'],
    askIntro: ['Fai una domanda sui tuoi piatti: rispondo con i numeri di questa attività.', 'Haz una pregunta sobre tus platos: respondo con los números de esta actividad.', 'Ask about your dishes: I answer with this restaurant’s numbers.'],
    askLocal: ['Calcolato nel tuo browser sui dati di questa attività. Nessun dato esce dal dispositivo. Verifica le decisioni con un professionista.', 'Calculado en tu navegador con los datos de esta actividad. Ningún dato sale del dispositivo. Verifica las decisiones con un profesional.', 'Calculated in your browser from this restaurant’s data. No data leaves the device. Check decisions with a professional.'],
    askExample: ['Stai usando i dati di esempio di Bistro Ave.', 'Estás usando los datos de ejemplo de Bistro Ave.', 'You are using the Bistro Ave example data.'],
    askSend: ['Chiedi', 'Preguntar', 'Ask'],
    askOpenDish: ['Apri', 'Abrir', 'Open'],
    askAsk: ['Chiedi', 'Pregunta', 'Ask'],
    askTry: ['Prova a chiedere', 'Prueba a preguntar', 'Try asking'],
    askMore: ['Altre domande', 'Otras preguntas', 'More questions'],
    askWhy: ['Perché', 'Por qué', 'Why'],
    q1: ['Quale piatto mi fa guadagnare di più?', '¿Qué plato me hace ganar más?', 'Which dish earns me the most?'],
    q2: ['Cosa devo fare questa settimana?', '¿Qué debo hacer esta semana?', 'What should I do this week?'],
    q3: ['Qual è il mio food cost?', '¿Cuál es mi food cost?', 'What is my food cost?'],
    q4: ['A che prezzo devo vendere la {d} per avere il 30% di food cost?', '¿A qué precio debo vender {d} para tener un 30% de food cost?', 'What price should {d} be for a 30% food cost?'],
    q5: ['Se {p} aumenta del 10%, cosa succede?', 'Si {p} sube un 10%, ¿qué pasa?', 'If {p} goes up 10%, what happens?'],
    q6: ['Quali piatti perdono soldi?', '¿Qué platos pierden dinero?', 'Which dishes lose money?'],
    q7: ['Qual è il piatto più venduto?', '¿Cuál es el plato más vendido?', 'What is the best-selling dish?'],
    q8: ['Cosa manca da completare?', '¿Qué falta por completar?', 'What is still missing?'],
    q9: ['Gli allergeni della {d} sono verificati?', '¿Están verificados los alérgenos de {d}?', 'Are the allergens of {d} verified?'],
    notUnderstood: ['Non ho capito la domanda. Prova con una di queste, oppure scrivi il nome di un piatto.', 'No he entendido la pregunta. Prueba con una de estas o escribe el nombre de un plato.', 'I did not understand. Try one of these, or type a dish name.'],
    noData: ['Mancano ancora dei dati per questo calcolo', 'Aún faltan datos para este cálculo', 'Some data is still missing for this calculation'],
    noDataText: ['Completa le vendite del periodo (porzioni, prezzo netto e costo di ogni piatto) e poi richiedi.', 'Completa las ventas del periodo (raciones, precio neto y coste de cada plato) y vuelve a preguntar.', 'Complete the period’s sales (portions, net price and cost of each dish) and ask again.'],
    noDishes: ['Questa attività non ha ancora piatti.', 'Esta actividad aún no tiene platos.', 'This restaurant has no dishes yet.'],
    whichDish: ['Di quale piatto? Scrivi anche il nome, per esempio: {q}', '¿De qué plato? Escribe también el nombre, por ejemplo: {q}', 'Which dish? Include its name, for example: {q}'],
    whichProduct: ['Di quale prodotto? Scrivi il nome come nel registro prodotti, per esempio: {q}', '¿Qué producto? Escribe el nombre como en el registro de productos, por ejemplo: {q}', 'Which product? Use its name from the product list, for example: {q}'],
    bestTitle: ['Il piatto che ti fa guadagnare di più', 'El plato que más te hace ganar', 'The dish that earns you the most'],
    bestText: ['{d} porta {v} di margine dopo gli ingredienti nel periodo: {n} porzioni × {m} a porzione.', '{d} aporta {v} de margen tras ingredientes en el periodo: {n} raciones × {m} por ración.', '{d} brings {v} of contribution after ingredients in the period: {n} portions × {m} each.'],
    bestUnit: ['Per singola porzione il margine più alto è {d}: {m}.', 'Por ración, el margen más alto es {d}: {m}.', 'Per portion, the highest margin is {d}: {m}.'],
    worstTitle: ['I piatti che guadagnano meno', 'Los platos que menos ganan', 'The dishes that earn the least'],
    lossTitle: ['Piatti che perdono soldi', 'Platos que pierden dinero', 'Dishes that lose money'],
    noLoss: ['Nessun piatto ha un prezzo sotto il costo degli ingredienti. Il margine più basso è {d}: {m} a porzione.', 'Ningún plato tiene un precio por debajo del coste de ingredientes. El margen más bajo es {d}: {m} por ración.', 'No dish is priced below its ingredient cost. The lowest margin is {d}: {m} per portion.'],
    lossText: ['{d}: prezzo {p}, ingredienti {c}. Ogni porzione perde {m}.', '{d}: precio {p}, ingredientes {c}. Cada ración pierde {m}.', '{d}: price {p}, ingredients {c}. Each portion loses {m}.'],
    soldTitle: ['Il piatto più venduto', 'El plato más vendido', 'The best-selling dish'],
    soldLeastTitle: ['Il piatto meno venduto', 'El plato menos vendido', 'The least-sold dish'],
    soldText: ['{d}: {n} porzioni, il {s} del totale.', '{d}: {n} raciones, el {s} del total.', '{d}: {n} portions, {s} of the total.'],
    foodTitle: ['Il tuo food cost', 'Tu food cost', 'Your food cost'],
    foodText: ['Nel periodo il food cost è {f}: su {r} di vendite nette, gli ingredienti costano {c}. L’obiettivo impostato è {t}.', 'En el periodo el food cost es {f}: sobre {r} de ventas netas, los ingredientes cuestan {c}. El objetivo fijado es {t}.', 'In the period food cost is {f}: on {r} of net sales, ingredients cost {c}. Your target is {t}.'],
    foodOver: ['Sei {x} punti sopra l’obiettivo. I piatti che pesano di più: {l}.', 'Estás {x} puntos por encima del objetivo. Los platos que más pesan: {l}.', 'You are {x} points above target. The dishes weighing most: {l}.'],
    foodUnder: ['Sei {x} punti sotto l’obiettivo.', 'Estás {x} puntos por debajo del objetivo.', 'You are {x} points below target.'],
    dishFoodTitle: ['Food cost di {d}', 'Food cost de {d}', 'Food cost of {d}'],
    dishFoodText: ['{d} costa {c} di ingredienti e si vende a {p} netti: food cost {f} (obiettivo {t}).', '{d} cuesta {c} de ingredientes y se vende a {p} netos: food cost {f} (objetivo {t}).', '{d} costs {c} in ingredients and sells at {p} net: food cost {f} (target {t}).'],
    priceTitle: ['Prezzo per {d}', 'Precio para {d}', 'Price for {d}'],
    priceText: ['Per avere un food cost del {t}, {d} va venduta almeno a {p} netti ({g} con IVA al {v}).', 'Para un food cost del {t}, {d} debe venderse al menos a {p} netos ({g} con IVA del {v}).', 'For a {t} food cost, {d} should sell for at least {p} net ({g} including {v} VAT).'],
    priceNow: ['Oggi è a {p}: {diff}.', 'Hoy está a {p}: {diff}.', 'Today it is {p}: {diff}.'],
    priceUp: ['servono {x} in più', 'faltan {x}', '{x} more is needed'],
    priceOk: ['il prezzo attuale basta già', 'el precio actual ya basta', 'the current price is already enough'],
    priceBad: ['Indica una percentuale tra 1% e 99%.', 'Indica un porcentaje entre 1% y 99%.', 'Give a percentage between 1% and 99%.'],
    noCost: ['{d} non ha ancora un costo ingredienti completo: collega ricetta e prodotti.', '{d} aún no tiene un coste de ingredientes completo: vincula receta y productos.', '{d} has no complete ingredient cost yet: link its recipe and products.'],
    impactTitle: ['Se {p} cambia del {x}', 'Si {p} cambia un {x}', 'If {p} changes by {x}'],
    impactText: ['{p} entra in {n} piatti. Il costo ingredienti del periodo passerebbe da {a} a {b} ({d}); il food cost da {f1} a {f2}.', '{p} entra en {n} platos. El coste de ingredientes del periodo pasaría de {a} a {b} ({d}); el food cost de {f1} a {f2}.', '{p} is used in {n} dishes. Period ingredient cost would go from {a} to {b} ({d}); food cost from {f1} to {f2}.'],
    impactNone: ['{p} non è collegato a nessuna ricetta, quindi i piatti non cambiano.', '{p} no está vinculado a ninguna receta, así que los platos no cambian.', '{p} is not linked to any recipe, so dishes do not change.'],
    impactNoPrice: ['{p} non ha ancora prezzo o confezione: completa il prodotto per simulare.', '{p} aún no tiene precio o envase: completa el producto para simular.', '{p} has no price or pack size yet: complete it to simulate.'],
    impactDish: ['{d}: da {a} a {b} a porzione, food cost {f}', '{d}: de {a} a {b} por ración, food cost {f}', '{d}: {a} to {b} per portion, food cost {f}'],
    dishPriceTitle: ['Se il prezzo di {d} cambia del {x}', 'Si el precio de {d} cambia un {x}', 'If the price of {d} changes by {x}'],
    dishPriceText: ['{d} passerebbe da {a} a {b} netti: margine per porzione da {m1} a {m2}, food cost da {f1} a {f2}.', '{d} pasaría de {a} a {b} netos: margen por ración de {m1} a {m2}, food cost de {f1} a {f2}.', '{d} would go from {a} to {b} net: margin per portion from {m1} to {m2}, food cost from {f1} to {f2}.'],
    dishPriceMonth: ['Con le stesse {n} porzioni del periodo il margine cambierebbe di {d}. Le vendite però possono reagire al prezzo.', 'Con las mismas {n} raciones del periodo el margen cambiaría {d}. Pero las ventas pueden reaccionar al precio.', 'With the same {n} portions as the period, contribution would change by {d}. Sales may react to the price, though.'],
    dishPriceQ: ['Se aumento il prezzo di {d} del 10%?', '¿Y si subo el precio de {d} un 10%?', 'What if I raise {d} by 10%?'],
    dishPriceNote: ['Simulazione: il prezzo salvato non cambia.', 'Simulación: el precio guardado no cambia.', 'Simulation: the saved price does not change.'],
    impactNote: ['Simulazione: i prezzi salvati non cambiano.', 'Simulación: los precios guardados no cambian.', 'Simulation: saved prices do not change.'],
    planTitle: ['Cosa fare adesso', 'Qué hacer ahora', 'What to do now'],
    planNone: ['Nessuna priorità economica: tutti i piatti sono Campioni. Controlla che i dati siano completi e verificati.', 'Ninguna prioridad económica: todos los platos son Campeones. Comprueba que los datos estén completos y verificados.', 'No economic priorities: every dish is a Champion. Check that data is complete and verified.'],
    actStar: ['Mantieni qualità e visibilità; non toccare il prezzo senza motivo.', 'Mantén calidad y visibilidad; no toques el precio sin motivo.', 'Keep quality and visibility; do not change the price without reason.'],
    actPlowhorse: ['Si vende molto ma rende poco: valuta un piccolo aumento di prezzo o una porzione/ricetta che costi meno.', 'Se vende mucho pero rinde poco: valora una pequeña subida de precio o una ración/receta más barata.', 'Sells well but earns little: consider a small price rise or a cheaper portion/recipe.'],
    actPuzzle: ['Rende bene ma si vende poco: dagli più visibilità in carta e fallo proporre in sala.', 'Rinde bien pero se vende poco: dale más visibilidad en la carta y que lo recomienden en sala.', 'Earns well but sells little: give it more visibility on the menu and have staff recommend it.'],
    actDog: ['Si vende poco e rende poco: ripensa ricetta e prezzo, o valuta di toglierlo.', 'Se vende poco y rinde poco: replantea receta y precio, o valora quitarlo.', 'Sells little and earns little: rethink recipe and price, or consider removing it.'],
    classTitle: ['{c} del tuo menu', '{c} de tu menú', 'Your menu’s {c}'],
    classEmpty: ['Nessun piatto in questo gruppo.', 'Ningún plato en este grupo.', 'No dishes in this group.'],
    classSummary: ['La matrice del menu', 'La matriz del menú', 'The menu matrix'],
    dishTitle: ['{d}', '{d}', '{d}'],
    dishSold: ['Porzioni vendute', 'Raciones vendidas', 'Portions sold'],
    dishGroup: ['Gruppo', 'Grupo', 'Group'],
    dishAllergen: ['Allergeni', 'Alérgenos', 'Allergens'],
    aVerified: ['verificati da {w} il {t}', 'verificados por {w} el {t}', 'verified by {w} on {t}'],
    aNot: ['non ancora verificati', 'aún no verificados', 'not verified yet'],
    allergenTitle: ['Allergeni di {d}', 'Alérgenos de {d}', 'Allergens of {d}'],
    allergenText: ['Stato: {st}. Non uso questa risposta per dire che un piatto è privo di allergeni: controlla la matrice e la revisione umana nel modulo Allergeni.', 'Estado: {st}. No uso esta respuesta para decir que un plato no tiene alérgenos: revisa la matriz y la revisión humana en el módulo Alérgenos.', 'Status: {st}. I never use this answer to say a dish is allergen-free: check the matrix and the human review in the Allergens module.'],
    allergenAll: ['Allergeni verificati: {n} piatti su {t}.', 'Alérgenos verificados: {n} platos de {t}.', 'Allergens verified: {n} of {t} dishes.'],
    missingTitle: ['Cosa manca', 'Qué falta', 'What is missing'],
    missingText: ['{n} piatti su {t} non sono ancora completi.', '{n} platos de {t} aún no están completos.', '{n} of {t} dishes are not complete yet.'],
    missingNone: ['Tutti i piatti hanno ricetta, prodotti, costo e allergeni verificati.', 'Todos los platos tienen receta, productos, coste y alérgenos verificados.', 'Every dish has recipe, products, cost and allergens verified.'],
    mRecipe: ['ricetta', 'receta', 'recipe'], mProducts: ['prodotti', 'productos', 'products'], mCost: ['costo', 'coste', 'cost'], mAllergens: ['allergeni', 'alérgenos', 'allergens'],
    totalsTitle: ['Vendite del periodo', 'Ventas del periodo', 'Period sales'],
    totalsText: ['Dal {a} al {b}: {n} porzioni, {r} di vendite nette, {m} di margine dopo gli ingredienti ({x} a porzione).', 'Del {a} al {b}: {n} raciones, {r} de ventas netas, {m} de margen tras ingredientes ({x} por ración).', 'From {a} to {b}: {n} portions, {r} net sales, {m} contribution after ingredients ({x} per portion).'],
    goSales: ['Apri Vendite e margini', 'Abrir Ventas y márgenes', 'Open Sales and margins'],
    goCosts: ['Apri Costi dei piatti', 'Abrir Costes de platos', 'Open Dish costs'],
    goRecipe: ['Apri la ricetta', 'Abrir la receta', 'Open the recipe'],
    goAllergens: ['Apri Allergeni', 'Abrir Alérgenos', 'Open Allergens'],
    goProducts: ['Apri il prodotto', 'Abrir el producto', 'Open the product'],
    goScenarios: ['Prova uno scenario', 'Probar un escenario', 'Try a scenario'],
    goHome: ['Apri Il mio ristorante', 'Abrir Mi restaurante', 'Open My restaurant'],
    advTitle: ['Prezzo consigliato', 'Precio recomendado', 'Suggested price'],
    advTarget: ['Food cost desiderato (%)', 'Food cost deseado (%)', 'Desired food cost (%)'],
    advNet: ['Prezzo netto minimo', 'Precio neto mínimo', 'Minimum net price'],
    advGross: ['Con IVA', 'Con IVA', 'Including VAT'],
    advMargin: ['Margine per porzione a quel prezzo', 'Margen por ración a ese precio', 'Margin per portion at that price'],
    advNow: ['Prezzo attuale', 'Precio actual', 'Current price'],
    advOk: ['Il prezzo attuale raggiunge già questo obiettivo.', 'El precio actual ya alcanza este objetivo.', 'The current price already meets this target.'],
    advUp: ['Mancano {x} netti a porzione per questo obiettivo.', 'Faltan {x} netos por ración para este objetivo.', '{x} net per portion is missing for this target.'],
    advBad: ['Scegli un valore tra 1 e 99.', 'Elige un valor entre 1 y 99.', 'Choose a value between 1 and 99.'],
    advWhat: ['E se cambia qualcosa?', '¿Y si algo cambia?', 'What if something changes?'],
    advNote: ['Calcolo nel browser. Il prezzo salvato cambia solo se lo modifichi tu.', 'Cálculo en el navegador. El precio guardado solo cambia si lo modificas tú.', 'Calculated in the browser. The saved price changes only if you edit it.'],
    homeHint: ['Domande frequenti, con le risposte calcolate sui tuoi dati', 'Preguntas frecuentes, con respuestas calculadas con tus datos', 'Common questions, answered from your data'],
  };
  const t = (k, vars) => { let v = (W[k] || [k])[L()] ?? W[k][0]; for (const [a, b] of Object.entries(vars || {})) v = v.split('{' + a + '}').join(b); return v; };
  const norm = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/[^a-z0-9%.,\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  const clean = n => norm(String(n || '').replace(/\([^)]*\)/g, ''));
  const has = (q, re) => re.test(q);
  const fmtDate = d => { try { return new Intl.DateTimeFormat(locale(), { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z')) } catch { return d } };
  const className = c => T(c);
  const classAction = { star: 'actStar', plowhorse: 'actPlowhorse', puzzle: 'actPuzzle', dog: 'actDog' };

  function findIn(list, q, nameOf, loose = false) {
    let best = null, score = 0, ties = 0;
    for (const item of list) {
      const n = clean(nameOf(item)); if (!n) continue;
      let sc = 0;
      if ((' ' + q + ' ').includes(' ' + n + ' ')) sc = 100 + n.length;
      else { const words = n.split(' ').filter(w => w.length > 2); if (words.length && words.every(w => q.includes(w))) sc = 50 + n.length; else if (words.length > 1) { const hit = words.filter(w => new RegExp('\\b' + w + '\\b').test(q)).length; if (hit >= Math.ceil(words.length * 0.6) || (loose && hit && words[0].length > 3 && new RegExp('\\b' + words[0] + '\\b').test(q))) sc = 10 + hit; } }
      if (sc > score) { score = sc; best = item; ties = 0; } else if (sc && sc === score) ties++;
    }
    // A loose (first-word) match counts only when it is unambiguous.
    return score < 50 && ties ? null : best;
  }
  const percent = q => { const m = q.match(/(-?\d+(?:[.,]\d+)?)\s*(%|per ?cento|por ?ciento|percent)/); return m ? Number(m[1].replace(',', '.')) : null; };

  function intentOf(q) {
    if (!q || has(q, /^(aiuto|help|ayuda|esempi|ejemplos|examples|\?|cosa (puoi|sai) fare.*|que puedes hacer.*|what can you do.*)$/)) return 'help';
    if (has(q, /allerg|alerg|glutin|gluten|lattosio|lactosa|celiac/)) return 'allergen';
    if (has(q, /aument|rincar|cresc|alz|abbass|ribass|sconta|subo|bajo |bajar|raise|lower|sale |salisse|sube |subiera|increase|goes up|rises|rise |diminu|cala|calasse|scend|baja|bajara|decrease|drops|goes down|cambia|changes|cambiasse/) && (percent(q) !== null || has(q, /prezz|preci|price|cost/))) return 'impact';
    if (has(q, /a che prezzo|a quanto|che prezzo|quanto (devo )?(far|mett|vend)|a que precio|que precio|cuanto (debo )?(cobrar|vender|poner)|what price|how much should|prezzo (giusto|consigliato|minimo)|precio (justo|recomendado|minimo)|right price|suggested price|minimum price/)) return 'price';
    if (has(q, /(prezz|precio|price)/) && percent(q) !== null) return 'price';
    if (has(q, /perd|pierd|loss|lose|losing|in rosso|sotto costo|bajo coste|below cost/)) return 'loss';
    if (has(q, /cosa (devo |posso )?fa|cosa faccio|priorit|lunedi|settimana|que (debo )?hac|que hago|semana|what (should|to|do) |this week|consigl|suger|advice|migliorar|mejorar|improve/)) return 'plan';
    if (has(q, /manca|mancano|incomplet|da complet|falta|missing|still need|complet/)) return 'missing';
    if (has(q, /food ?cost|incidenza|costo (del )?cibo|coste de comida/)) return 'food';
    if (has(q, /piu vend|meno vend|mas vend|menos vend|best.?sell|most sold|least sold|sells (the )?(most|least)|popolar|popular|richiest|pedido/)) return has(q, /meno|menos|least/) ? 'soldLeast' : 'sold';
    if (has(q, /incass|fattur|totale|ventas totales|ingres|revenue|turnover|total sales|quanto ho (venduto|incassato)|cuanto he vendido|how much did i (sell|make)/)) return 'totals';
    if (has(q, /campion|champion|campeon|stell|star/)) return 'class:star';
    if (has(q, /cavall|workhorse|caballo|plowhorse/)) return 'class:plowhorse';
    if (has(q, /enigm|puzzle/)) return 'class:puzzle';
    if (has(q, /da rivedere|por revisar|\bdog|\bcani\b/)) return 'class:dog';
    if (has(q, /matric|matriz|matrix|classific|clasific|engineering/)) return 'classes';
    if (has(q, /meno|peggior|menos|peor|worst|least|rende poco|guadagna poco/) && has(q, /guadagn|rend|margin|gana|rentab|profit|earn|piatt|plato|dish/)) return 'worst';
    if (has(q, /guadagn|rend|margin|ganancia|gana|rentab|profit|earn|miglior|mejor|best|redditiz/)) return 'best';
    return 'dish';
  }

  function ctx() {
    const c = calculate();
    return { rows: s.rows.filter(r => r.name && r.name.trim()), a: c.result, errors: c.errors, target: catalog.venue.target, vat: catalog.venue.vat };
  }
  const priceFor = (cost, target) => Math.ceil(cost / (target / 100) * 100 - 1e-8) / 100;
  const go = (labelKey, page, prep) => ({ label: t(labelKey), run: () => { if (prep) prep(); navigate(page); } });
  const goDish = r => ({ label: t('askOpenDish') + ' ' + r.name, run: () => detail(r) });
  const goCosts = r => go('goCosts', 4, () => { selectedRecipe = r.id; });
  const noData = c => ({ title: t('noData'), text: [t('noDataText'), ...c.errors.slice(0, 2).map(e => T(e))], actions: [go('goSales', 5)] });
  const examples = (c) => {
    const d = c.rows[0]?.name || 'Carbonara';
    const p = catalog.products.find(x => x.name && productUnit(x) !== null && catalog.recipes.some(r => r.lines.some(l => l.productId === x.id)));
    const list = [t('q1'), t('q2'), t('q3'), t('q4', { d }), t('q6'), t('q7'), t('q8'), t('q9', { d })];
    if (p) list.splice(4, 0, t('q5', { p: p.name.replace(/\s*\([^)]*\)/g, '') }));
    return list;
  };

  function dishCard(r, c) {
    const it = c.a?.items.find(x => x.id === r.id);
    const rows = [[T('price'), valid(r.net) ? eur(r.net) : '—'], [T('cost'), valid(r.cost) ? eur(r.cost) : '—'], [T('unitMargin'), valid(r.net) && valid(r.cost) ? eur(r.net - r.cost) : '—'], [T('food'), positive(r.net) && valid(r.cost) ? pct(r.cost / r.net * 100) : '—'], [t('dishSold'), valid(r.sold, true) ? num(r.sold) : '—']];
    if (it) rows.push([t('dishGroup'), className(it.cls)]);
    let st = t('aNot'); try { const al = dishAllergy(r); if (al.verified) st = t('aVerified', { w: al.review.reviewer, t: al.review.date.slice(0, 10) }); } catch { }
    rows.push([t('dishAllergen'), st]);
    const text = []; if (it) text.push(t(classAction[it.cls])); if (it?.priority && T(it.priority) !== it.priority && !classAction[it.priority]) text.unshift(T(it.priority));
    return { title: r.name, text, rows, actions: [goCosts(r), go('goRecipe', 1, () => { selectedRecipe = r.id; }), goDish(r)] };
  }

  function answer(raw) {
    const q = norm(raw), c = ctx(), kind = intentOf(q), dish = findIn(c.rows, q, r => r.name);
    const out = { question: String(raw || '').trim(), kind, text: [], rows: [], list: [], actions: [], follow: [] };
    const done = o => Object.assign(out, o, { follow: o.follow || examples(c).filter(x => norm(x) !== q).slice(0, 4) });
    if (!c.rows.length && kind !== 'help') return done({ title: t('askTitle'), text: [t('noDishes')], actions: [go('goRecipe', 1)] });
    switch (kind) {
      case 'help': return done({ title: t('askTitle'), text: [t('askIntro')], follow: examples(c) });
      case 'best': {
        if (!c.a) return done(noData(c));
        const top = [...c.a.items].sort((x, y) => y.contribution - x.contribution)[0], unit = [...c.a.items].sort((x, y) => y.margin - x.margin)[0];
        const text = [t('bestText', { d: top.name, v: eur(top.contribution), n: num(top.sold), m: eur(top.margin) })]; if (unit.id !== top.id) text.push(t('bestUnit', { d: unit.name, m: eur(unit.margin) }));
        return done({ title: t('bestTitle'), text, list: [...c.a.items].sort((x, y) => y.contribution - x.contribution).slice(0, 5).map(x => `${x.name} · ${eur(x.contribution)} · ${className(x.cls)}`), actions: [goDish(top), go('goSales', 5)] });
      }
      case 'worst': {
        if (!c.a) return done(noData(c));
        const low = [...c.a.items].sort((x, y) => x.contribution - y.contribution).slice(0, 3);
        return done({ title: t('worstTitle'), text: low.map(x => `${x.name}: ${eur(x.contribution)} (${num(x.sold)} × ${eur(x.margin)}). ${t(classAction[x.cls])}`), actions: [goDish(low[0]), go('goSales', 5)] });
      }
      case 'loss': {
        const loss = c.rows.filter(r => valid(r.net) && valid(r.cost) && r.net < r.cost);
        if (loss.length) return done({ title: t('lossTitle'), text: loss.map(r => t('lossText', { d: r.name, p: eur(r.net), c: eur(r.cost), m: eur(r.cost - r.net) })), actions: [goCosts(loss[0])] });
        const priced = c.rows.filter(r => valid(r.net) && valid(r.cost)); if (!priced.length) return done(noData(c));
        const min = priced.sort((x, y) => (x.net - x.cost) - (y.net - y.cost))[0];
        return done({ title: t('lossTitle'), text: [t('noLoss', { d: min.name, m: eur(min.net - min.cost) })], actions: [goCosts(min)] });
      }
      case 'sold': case 'soldLeast': {
        if (!c.a) return done(noData(c));
        const sorted = [...c.a.items].sort((x, y) => y.sold - x.sold), r = kind === 'sold' ? sorted[0] : sorted[sorted.length - 1];
        return done({ title: t(kind === 'sold' ? 'soldTitle' : 'soldLeastTitle'), text: [t('soldText', { d: r.name, n: num(r.sold), s: pct(r.share * 100) }), t(classAction[r.cls])], list: sorted.slice(0, 5).map(x => `${x.name} · ${num(x.sold)}`), actions: [goDish(r), go('goSales', 5)] });
      }
      case 'totals': {
        if (!c.a) return done(noData(c));
        return done({ title: t('totalsTitle'), text: [t('totalsText', { a: fmtDate(s.start), b: fmtDate(s.end), n: num(c.a.total), r: eur(c.a.revenue), m: eur(c.a.margin), x: eur(c.a.avg) })], actions: [go('goSales', 5)] });
      }
      case 'food': {
        if (dish) {
          if (!valid(dish.cost) || !positive(dish.net)) return done({ title: t('dishFoodTitle', { d: dish.name }), text: [t('noCost', { d: dish.name })], actions: [goCosts(dish)] });
          const f = dish.cost / dish.net * 100, text = [t('dishFoodText', { d: dish.name, c: eur(dish.cost), p: eur(dish.net), f: pct(f), t: pct(c.target) })];
          if (f > c.target) text.push(t('priceText', { t: pct(c.target), d: dish.name, p: eur(priceFor(dish.cost, c.target)), g: eur(priceFor(dish.cost, c.target) * (1 + c.vat / 100)), v: pct(c.vat) }));
          return done({ title: t('dishFoodTitle', { d: dish.name }), text, actions: [goCosts(dish)] });
        }
        if (!c.a) return done(noData(c));
        const text = [t('foodText', { f: pct(c.a.food), r: eur(c.a.revenue), c: eur(c.a.cost), t: pct(c.target) })], gap = c.a.food - c.target;
        if (gap > 0) { const heavy = [...c.a.items].filter(x => x.net > 0).sort((x, y) => y.cost / y.net - x.cost / x.net).slice(0, 3).map(x => `${x.name} (${pct(x.cost / x.net * 100)})`).join(', '); text.push(t('foodOver', { x: num(gap), l: heavy })); }
        else text.push(t('foodUnder', { x: num(-gap) }));
        return done({ title: t('foodTitle'), text, actions: [go('goCosts', 4), go('goSales', 5)] });
      }
      case 'price': {
        if (!dish) return done({ title: t('askTitle'), text: [t('whichDish', { q: t('q4', { d: c.rows[0].name }) })] });
        const target = percent(q) ?? c.target;
        if (!(target > 0 && target < 100)) return done({ title: t('priceTitle', { d: dish.name }), text: [t('priceBad')] });
        if (!valid(dish.cost)) return done({ title: t('priceTitle', { d: dish.name }), text: [t('noCost', { d: dish.name })], actions: [goCosts(dish)] });
        const p = priceFor(dish.cost, target), text = [t('priceText', { t: pct(target), d: dish.name, p: eur(p), g: eur(p * (1 + c.vat / 100)), v: pct(c.vat) })];
        if (valid(dish.net)) text.push(t('priceNow', { p: eur(dish.net), diff: dish.net >= p ? t('priceOk') : t('priceUp', { x: eur(p - dish.net) }) }));
        return done({ title: t('priceTitle', { d: dish.name }), text, rows: [[T('cost'), eur(dish.cost)], [T('target'), pct(target)], [T('targetPrice'), eur(p)]], actions: [goCosts(dish)] });
      }
      case 'impact': {
        const product = findIn(catalog.products, q, p => p.name, true);
        if (!product && dish && valid(dish.net) && valid(dish.cost)) {
          let ch = percent(q) ?? 10; if (has(q, /diminu|cala|scend|baja|bajo|bajar|rebaj|decrease|drops|goes down|ribass|abbass|sconto|sconta|descuento|lower/) && ch > 0) ch = -ch;
          const np = Math.round(dish.net * (1 + ch / 100) * 100) / 100, sold = valid(dish.sold, true) ? dish.sold : 0;
          return done({ title: t('dishPriceTitle', { d: dish.name, x: (ch > 0 ? '+' : '') + pct(ch) }), text: [t('dishPriceText', { d: dish.name, a: eur(dish.net), b: eur(np), m1: eur(dish.net - dish.cost), m2: eur(np - dish.cost), f1: positive(dish.net) ? pct(dish.cost / dish.net * 100) : '—', f2: np > 0 ? pct(dish.cost / np * 100) : '—' }), t('dishPriceMonth', { n: num(sold), d: (np >= dish.net ? '+' : '−') + eur(Math.abs((np - dish.net) * sold)) }), t('dishPriceNote')], actions: [goCosts(dish), go('goScenarios', 6)] });
        }
        if (!product) { const ex = catalog.products.find(x => x.name); return done({ title: t('askTitle'), text: [t('whichProduct', { q: t('q5', { p: ex ? ex.name.replace(/\s*\([^)]*\)/g, '') : 'guanciale' }) })] }); }
        let change = percent(q) ?? 10; if (has(q, /diminu|cala|scend|baja|bajo|bajar|rebaj|decrease|drops|goes down|ribass|abbass|sconto|sconta|descuento|lower/) && change > 0) change = -change;
        const name = product.name.replace(/\s*\([^)]*\)/g, '');
        if (productUnit(product) === null) return done({ title: t('impactTitle', { p: name, x: pct(change) }), text: [t('impactNoPrice', { p: name })], actions: [go('goProducts', 3, () => { selectedProduct = product.id; })] });
        const uses = r => { const seen = new Set(), walk = id => { const rec = findRecipe(id); if (!rec || seen.has(id)) return false; seen.add(id); return rec.lines.some(l => l.productId === product.id || (l.subrecipeId && walk(l.subrecipeId))); }; return !!r.recipeId && walk(r.recipeId); };
        const affected = c.rows.filter(uses);
        if (!affected.length) return done({ title: t('impactTitle', { p: name, x: pct(change) }), text: [t('impactNone', { p: name })], actions: [go('goProducts', 3, () => { selectedProduct = product.id; })] });
        const before = new Map(affected.map(r => [r.id, recipeCalc(r.recipeId).value])), old = product.price; let after;
        try { product.price = old * (1 + change / 100); after = new Map(affected.map(r => [r.id, recipeCalc(r.recipeId).value])); } finally { product.price = old; }
        const rows = c.rows.filter(r => valid(r.sold, true) && valid(r.net) && valid(r.cost));
        const rev = rows.reduce((n, r) => n + r.sold * r.net, 0), costA = rows.reduce((n, r) => n + r.sold * r.cost, 0);
        const costB = rows.reduce((n, r) => n + r.sold * (after.has(r.id) && after.get(r.id) !== null ? after.get(r.id) : r.cost), 0);
        const delta = costB - costA, sign = delta >= 0 ? '+' : '−';
        return done({ title: t('impactTitle', { p: name, x: (change > 0 ? '+' : '') + pct(change) }), text: [t('impactText', { p: name, n: num(affected.length), a: eur(costA), b: eur(costB), d: sign + eur(Math.abs(delta)), f1: rev ? pct(costA / rev * 100) : '—', f2: rev ? pct(costB / rev * 100) : '—' }), t('impactNote')], list: affected.map(r => t('impactDish', { d: r.name, a: eur(before.get(r.id)), b: eur(after.get(r.id)), f: positive(r.net) && after.get(r.id) !== null ? pct(after.get(r.id) / r.net * 100) : '—' })), actions: [go('goProducts', 3, () => { selectedProduct = product.id; }), go('goScenarios', 6)] });
      }
      case 'plan': {
        if (!c.a) return done(noData(c));
        const top = c.a.priorities.slice(0, 3);
        if (!top.length) return done({ title: t('planTitle'), text: [t('planNone')], actions: [go('goSales', 5)] });
        return done({ title: t('planTitle'), text: top.map((x, i) => `${i + 1}. ${x.name} — ${classAction[x.priority] ? t(classAction[x.priority]) : T(x.priority)}`), list: [], actions: [goDish(top[0]), go('goSales', 5), go('goScenarios', 6)] });
      }
      case 'missing': {
        const pending = c.rows.filter(r => !isComplete(r));
        if (!pending.length) return done({ title: t('missingTitle'), text: [t('missingNone')] });
        const what = r => [['recipe', 'mRecipe'], ['products', 'mProducts'], ['cost', 'mCost'], ['allergens', 'mAllergens']].filter(([k]) => r.checks?.[k] !== true).map(([, w]) => t(w)).join(', ');
        return done({ title: t('missingTitle'), text: [t('missingText', { n: num(pending.length), t: num(c.rows.length) })], list: pending.slice(0, 8).map(r => `${r.name}: ${what(r)}`), actions: [goDish(pending[0]), go('goAllergens', 2)] });
      }
      case 'allergen': {
        if (dish) { let st = t('aNot'); try { const al = dishAllergy(dish); if (al.verified) st = t('aVerified', { w: al.review.reviewer, t: al.review.date.slice(0, 10) }); } catch { } return done({ title: t('allergenTitle', { d: dish.name }), text: [t('allergenText', { st })], actions: [go('goAllergens', 2)] }); }
        let n = 0; for (const r of c.rows) { try { if (dishAllergy(r).verified) n++; } catch { } }
        return done({ title: T('aMatrix') !== 'aMatrix' ? T('aMatrix') : t('dishAllergen'), text: [t('allergenAll', { n: num(n), t: num(c.rows.length) }), t('allergenText', { st: '—' }).split('. ').slice(1).join('. ')], actions: [go('goAllergens', 2)] });
      }
      case 'classes': {
        if (!c.a) return done(noData(c));
        return done({ title: t('classSummary'), text: classes.map(k => `${className(k)}: ${c.a.items.filter(x => x.cls === k).map(x => x.name).join(', ') || '—'}`), actions: [go('goSales', 5)] });
      }
      default: {
        if (kind.startsWith('class:')) {
          if (!c.a) return done(noData(c));
          const k = kind.slice(6), items = c.a.items.filter(x => x.cls === k);
          return done({ title: t('classTitle', { c: className(k) }), text: [items.length ? t(classAction[k]) : t('classEmpty')], list: items.map(x => `${x.name} · ${num(x.sold)} · ${eur(x.margin)}`), actions: items[0] ? [goDish(items[0]), go('goSales', 5)] : [go('goSales', 5)] });
        }
        if (dish) return done(dishCard(dish, c));
        return done({ title: t('askTitle'), text: [t('notUnderstood')], follow: examples(c) });
      }
    }
  }

  /* ---------- Interface ---------- */
  const input = $('globalSearch');
  let pop = null, lastQuery = '';
  function showAnswer(raw) {
    const a = answer(raw); lastQuery = a.question;
    const body = el('div', undefined, 'ask-answer');
    if (a.question) body.append(el('p', '“' + a.question + '”', 'ask-q'));
    for (const p of a.text) body.append(el('p', p));
    if (a.rows.length) { const dl = el('dl', undefined, 'ask-rows'); for (const [k, v] of a.rows) dl.append(el('dt', k), el('dd', v)); body.append(dl); }
    if (a.list.length) { const ul = el('ul', undefined, 'ask-list'); for (const x of a.list) ul.append(el('li', x)); body.append(ul); }
    if (a.actions.length) { const box = el('div', undefined, 'ask-actions'); a.actions.forEach((x, i) => { const b = el('button', x.label, i ? '' : 'primary'); b.type = 'button'; b.onclick = () => { $('drawer').close(); x.run(); }; box.append(b); }); body.append(box); }
    body.append(el('p', t('askLocal') + (example ? ' ' + t('askExample') : ''), 'meta ask-note'));
    if (a.follow.length) { body.append(el('h3', t('askMore'))); const box = el('div', undefined, 'ask-chips'); for (const f of a.follow) { const b = el('button', f); b.type = 'button'; b.onclick = () => showAnswer(f); box.append(b); } body.append(box); }
    body.dataset.kind = a.kind;
    dialog(a.title, body);
    closePop();
    return a;
  }
  // Fixed position under the field, so the header grid (desktop and phone) is left untouched.
  function place() { if (!pop) return; const r = input.getBoundingClientRect(), w = Math.min(440, innerWidth - 24); pop.style.top = Math.round(r.bottom + 6) + 'px'; pop.style.left = Math.round(Math.max(12, Math.min(r.left, innerWidth - w - 12))) + 'px'; pop.style.width = w + 'px'; }
  addEventListener('resize', place); addEventListener('scroll', () => { if (pop && !pop.hidden) { if (input.getBoundingClientRect().bottom < 0) closePop(); else place(); } }, { passive: true });
  function closePop() { if (pop) pop.hidden = true; }
  function openPop() {
    place();
    const q = input.value.trim(), nq = norm(q), c = ctx(); pop.replaceChildren();
    if (q) {
      const ask = el('button', t('askAsk') + ': “' + q + '”', 'ask-go'); ask.type = 'button'; ask.onclick = () => showAnswer(q); pop.append(ask);
      const dishes = c.rows.filter(r => clean(r.name).includes(nq)).slice(0, 5);
      for (const r of dishes) { const b = el('button', t('askOpenDish') + ' ' + r.name); b.type = 'button'; b.onclick = () => { closePop(); detail(r); }; pop.append(b); }
    } else {
      pop.append(el('p', t('askTry'), 'ask-head'));
      for (const f of examples(c).slice(0, 5)) { const b = el('button', f); b.type = 'button'; b.onclick = () => showAnswer(f); pop.append(b); }
    }
    pop.hidden = false;
  }
  pop = el('div', undefined, 'ask-pop'); pop.id = 'askPop'; pop.hidden = true; pop.setAttribute('role', 'region'); pop.setAttribute('aria-label', t('askTitle')); input.after(pop); pop.addEventListener('keydown', e => { if (e.key === 'Escape') { closePop(); input.focus(); } });
  input.setAttribute('aria-controls', 'askPop'); input.setAttribute('enterkeyhint', 'search'); input.maxLength = 200;
  input.oninput = openPop; input.onfocus = openPop;
  input.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const q = input.value.trim(); if (q) showAnswer(q); } else if (e.key === 'Escape') closePop(); else if (e.key === 'ArrowDown' && pop && !pop.hidden) { e.preventDefault(); pop.querySelector('button')?.focus(); } };
  document.addEventListener('pointerdown', e => { if (pop && !pop.hidden && e.target !== input && !pop.contains(e.target)) closePop(); });
  document.addEventListener('focusin', e => { if (pop && !pop.hidden && e.target !== input && !pop.contains(e.target)) closePop(); });

  function homeCard() {
    const home = $('home'); if (!home) return;
    let card = $('askHome');
    if (!card) { card = el('article', undefined, 'card ask-home'); card.id = 'askHome'; home.querySelector('.home-top').after(card); }
    card.replaceChildren(el('h2', t('askTitle')), el('p', t('homeHint'), 'meta'));
    const box = el('div', undefined, 'ask-chips');
    for (const f of examples(ctx()).slice(0, 4)) { const b = el('button', f); b.type = 'button'; b.onclick = () => showAnswer(f); box.append(b); }
    card.append(box);
  }
  function labels() { pop.setAttribute('aria-label', t('askTitle')); input.placeholder = t('askPh'); input.setAttribute('aria-label', t('askLabel')); input.removeAttribute('data-ph'); homeCard(); }
  const style = el('style'); style.textContent = `.ask-pop{position:fixed;z-index:60;max-height:min(70vh,520px);overflow:auto;background:#fff;color:var(--ink,#152238);border:1px solid var(--line,#dfe4ee);border-radius:14px;box-shadow:0 18px 40px -18px #0f1e3866;padding:8px;display:grid;gap:2px}.ask-pop[hidden]{display:none}.ask-pop button{all:unset;box-sizing:border-box;display:block;width:100%;min-height:44px;padding:11px 12px;border-radius:10px;font-size:14px;line-height:1.35;cursor:pointer;color:inherit}.ask-pop button:hover,.ask-pop button:focus-visible{background:#eef3fb;outline:2px solid #2456a6;outline-offset:-2px}.ask-pop .ask-go{font-weight:700;color:#1d4a92}.ask-pop .ask-head{margin:4px 12px 6px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#5b6b82}.ask-answer .ask-q{font-weight:700;color:#5b6b82}.ask-answer p{line-height:1.6}.ask-rows{display:grid;grid-template-columns:auto 1fr;gap:6px 16px;margin:14px 0;padding:12px 14px;background:#f5f7fb;border-radius:12px}.ask-rows dt{color:#5b6b82}.ask-rows dd{margin:0;font-weight:650;text-align:right}.ask-list{padding-left:20px;line-height:1.7}.ask-actions,.ask-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.ask-actions button,.ask-chips button{min-height:44px}.ask-chips button{border:1px solid var(--line,#dfe4ee);background:#fff;border-radius:999px;padding:9px 14px;font-size:14px;text-align:left;line-height:1.3;cursor:pointer;color:inherit}.ask-chips button:hover{border-color:#2456a6;color:#1d4a92}.ask-note{margin-top:14px}.ask-home{margin:18px 0}.price-advisor{margin-top:18px;padding-top:16px;border-top:1px solid var(--line,#dfe4ee)}.price-advisor h3{margin:0 0 10px;font-size:17px}.price-advisor h4{margin:14px 0 0;font-size:14px}.adv-field{display:grid;gap:6px;font-size:14px}.adv-field input{min-height:44px;max-width:140px;font:inherit;padding:8px 10px;border:1px solid var(--line,#c9d2e0);border-radius:10px}.ask-home h2{margin-bottom:4px}.ask-answer h3{font-size:15px;margin:18px 0 0}@media print{.ask-pop,.ask-home{display:none!important}}`;
  document.head.append(style);
  const prevRender = render; render = function () { prevRender(); labels(); };
  const prevRefresh = refresh; refresh = function () { prevRefresh(); homeCard(); };
  // Costi dei piatti: suggested price at a chosen food cost, plus what-if questions for the dish.
  const ingredientsOf = id => { const out = [], seen = new Set(), walk = rid => { const rec = findRecipe(rid); if (!rec || seen.has(rid)) return; seen.add(rid); for (const l of rec.lines) { if (l.productId) { const p = findProduct(l.productId); if (p && p.name && !out.includes(p)) out.push(p); } else if (l.subrecipeId) walk(l.subrecipeId); } }; walk(id); return out; };
  function adviser() {
    const anchor = $('targetPrice'), r = findDish(selectedRecipe); if (!anchor || !r || !valid(r.cost)) return;
    const host = anchor.closest('.panel') || anchor.parentElement.parentElement; if (!host || $('priceAdvisor')) return;
    const box = el('section', undefined, 'price-advisor'); box.id = 'priceAdvisor'; box.setAttribute('aria-labelledby', 'priceAdvisorTitle');
    const h = el('h3', t('advTitle')); h.id = 'priceAdvisorTitle'; box.append(h);
    const lab = el('label', undefined, 'adv-field'), inp = el('input'); inp.type = 'number'; inp.min = '1'; inp.max = '99'; inp.step = '1'; inp.inputMode = 'decimal'; inp.id = 'advTarget'; inp.value = String(catalog.venue.target);
    lab.append(el('span', t('advTarget')), inp); box.append(lab);
    const out = el('dl', undefined, 'ask-rows'); out.id = 'advOut'; const msg = el('p', '', 'meta'); msg.id = 'advMsg'; msg.setAttribute('aria-live', 'polite'); box.append(out, msg);
    const paint = () => {
      const v = Number(String(inp.value).replace(',', '.')); out.replaceChildren();
      if (!(v > 0 && v < 100)) { msg.textContent = t('advBad'); return; }
      const p = priceFor(r.cost, v), rowsAdv = [[t('advNet'), eur(p)], [t('advGross'), eur(p * (1 + catalog.venue.vat / 100))], [t('advMargin'), eur(p - r.cost)]];
      if (valid(r.net)) rowsAdv.push([t('advNow'), eur(r.net)]);
      for (const [k, x] of rowsAdv) { const dd = el('dd', x); if (k === t('advNet')) dd.id = 'advNet'; out.append(el('dt', k), dd); }
      msg.textContent = valid(r.net) ? (r.net >= p ? t('advOk') : t('advUp', { x: eur(p - r.net) })) : '';
    };
    inp.oninput = paint; paint();
    box.append(el('h4', t('advWhat')));
    const chips = el('div', undefined, 'ask-chips'), qs = [t('dishPriceQ', { d: r.name })];
    for (const p of ingredientsOf(r.recipeId).filter(p => productUnit(p) !== null).slice(0, 3)) qs.push(t('q5', { p: p.name.replace(/\s*\([^)]*\)/g, '') }));
    for (const q of qs) { const b = el('button', q); b.type = 'button'; b.onclick = () => showAnswer(q); chips.append(b); }
    box.append(chips, el('p', t('advNote'), 'meta'));
    host.append(box);
  }
  if (typeof renderRecipe === 'function') { const prevRecipe = renderRecipe; renderRecipe = function (costMode) { const res = prevRecipe.apply(this, arguments); if (costMode) adviser(); return res; }; }
  labels();
  globalThis.RLAssistant = { answer, intentOf: q => intentOf(norm(q)), ask: showAnswer };
})();
