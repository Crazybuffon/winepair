// WinePair — an open agentic wine website.
// Single-page demo: a 14-wine cellar list, 12 dishes, a tasting list and a saved
// tasting plan. All data is on this page; there is no backend, no payment and no
// live inventory. Stock counts are demo figures, labelled as such on the page.
// The assistant (site-actions.js / winepair.hocon) reads and changes this same
// state, so the page and the chat share one set of rules.
export class App {
  // id, name, type, indicative retail price range (CNY, as listed in the
  // PAYATHON WinePair prototype), body, acidity, tannin, sweetness, aroma notes,
  // what it pairs with, a short WSET-style tasting note, demo stock (bottles).
  static WINES = [
    { id: "champagne", name: "Champagne", type: "Sparkling white", price: "¥350–800", body: "light–medium", acidity: "high", tannin: "low", sweetness: "dry", notes: "Green apple, lemon, toasted bread, almond", pairsWith: "Fried food, dim sum, sushi, poached chicken", tasting: "Pale gold, fine persistent mousse. Green apple and lemon peel over yeasty toast. High acidity, clean finish.", stock: 6 },
    { id: "chablis", name: "Chablis", type: "Dry white", price: "¥180–450", body: "light–medium", acidity: "high", tannin: "low", sweetness: "dry", notes: "Lemon, green apple, oyster shell, mineral", pairsWith: "Steamed fish, oysters, sushi, Cantonese dim sum", tasting: "Pale lemon. Citrus and green apple with a saline, mineral edge. High acidity, light body.", stock: 8 },
    { id: "mosel-riesling", name: "Mosel Riesling", type: "Dry / off-dry white", price: "¥150–400", body: "light", acidity: "high", tannin: "low", sweetness: "dry–off-dry", notes: "Lime, white peach, honey, petrol (aged)", pairsWith: "Mala hotpot, boiled fish, Sichuan dishes, Thai food", tasting: "Pale yellow-green. Citrus, white flowers, peach. High acidity balances the residual sugar; light and palate-cleansing.", stock: 10 },
    { id: "nz-sauvignon-blanc", name: "New Zealand Sauvignon Blanc", type: "Dry white", price: "¥120–280", body: "light", acidity: "high", tannin: "low", sweetness: "dry", notes: "Passion fruit, cut grass, grapefruit", pairsWith: "Salad, steamed fish, dim sum, cold dishes", tasting: "Pale yellow. Tropical fruit and elderflower over cut grass. High acidity, fresh and herbal. Best young.", stock: 12 },
    { id: "burgundy-chardonnay", name: "Burgundy Chardonnay", type: "Dry white", price: "¥280–900", body: "medium–full", acidity: "medium–high", tannin: "low", sweetness: "dry", notes: "Lemon, butter, hazelnut, vanilla (oaked)", pairsWith: "Roast duck, creamy pasta, poached chicken, lobster", tasting: "Golden. Citrus, butter and toasted hazelnut. Round, medium-full body; oak gives a creamy texture.", stock: 5 },
    { id: "burgundy-pinot-noir", name: "Burgundy Pinot Noir", type: "Dry red", price: "¥300–1200", body: "light–medium", acidity: "high", tannin: "low–medium", sweetness: "dry", notes: "Red cherry, strawberry, mushroom, forest floor", pairsWith: "Roast duck, poached chicken, mushroom pasta, salmon", tasting: "Pale ruby. Red fruit, rose and mushroom. Fine tannins, high acidity, elegant.", stock: 4 },
    { id: "bordeaux-left-bank", name: "Bordeaux Left Bank", type: "Dry red", price: "¥200–1500", body: "medium–full", acidity: "medium", tannin: "high", sweetness: "dry", notes: "Blackcurrant, cedar, pencil lead, tobacco", pairsWith: "Steak, braised pork, roast lamb, hard cheese", tasting: "Deep ruby. Black fruit, cedar and tobacco. Firm tannins, good structure. Needs time.", stock: 7 },
    { id: "barolo", name: "Barolo", type: "Dry red", price: "¥400–1200", body: "full", acidity: "high", tannin: "high", sweetness: "dry", notes: "Rose, cherry, tar, truffle", pairsWith: "Truffle pasta, braised meat, roast meat, aged cheese", tasting: "Garnet. Rose and dried cherry over tar. High tannin and high acidity; built to age 10–25 years.", stock: 0 },
    { id: "rioja", name: "Rioja", type: "Dry red", price: "¥150–500", body: "medium", acidity: "medium", tannin: "medium", sweetness: "dry", notes: "Red cherry, vanilla, coconut, leather", pairsWith: "Roast meat, ham, pasta, cheese", tasting: "Ruby. Red fruit, vanilla and oak spice. Round, soft tannins.", stock: 9 },
    { id: "rhone-syrah", name: "Northern Rhône Syrah", type: "Dry red", price: "¥250–700", body: "medium–full", acidity: "medium", tannin: "medium–high", sweetness: "dry", notes: "Blackberry, black pepper, violet, smoke", pairsWith: "Roast lamb, steak, Sichuan roast meat, barbecue", tasting: "Deep purple-red. Black fruit, pepper and smoke. Concentrated and spicy.", stock: 6 },
    { id: "prosecco", name: "Prosecco", type: "Sparkling white", price: "¥100–220", body: "light", acidity: "medium–high", tannin: "low", sweetness: "dry–off-dry", notes: "Green apple, pear, white flowers", pairsWith: "Aperitif, dim sum, fried food, light bites", tasting: "Pale yellow, lively mousse. Pear and green apple. Light, easy-drinking.", stock: 12 },
    { id: "moscato-dasti", name: "Moscato d'Asti", type: "Sweet sparkling", price: "¥100–200", body: "light", acidity: "medium", tannin: "low", sweetness: "sweet", notes: "Lychee, grape, orange blossom", pairsWith: "Dessert, fruit, mildly spicy Sichuan, afternoon tea", tasting: "Pale gold. Grape, lychee and blossom. Low alcohol, gently sweet, soft bubbles.", stock: 8 },
    { id: "gewurztraminer", name: "Alsace Gewürztraminer", type: "Dry / off-dry white", price: "¥180–450", body: "medium–full", acidity: "medium", tannin: "low", sweetness: "dry–off-dry", notes: "Lychee, rose, ginger, spice", pairsWith: "Mala hotpot, Sichuan dishes, Southeast Asian food, roast duck", tasting: "Golden. Lychee, rose and ginger. Spicy, full-bodied, aromatic.", stock: 5 },
    { id: "pinot-grigio", name: "Pinot Grigio", type: "Dry white", price: "¥120–260", body: "light", acidity: "medium–high", tannin: "low", sweetness: "dry", notes: "Lemon, pear, white flowers", pairsWith: "Steamed fish, salad, dim sum, cold dishes", tasting: "Pale yellow. Citrus and pear. Clean, medium acidity, easy-drinking.", stock: 11 },
  ];

  // Dish profiles the pairing rules read: richness, spice, fat, sweetness.
  static DISHES = [
    { id: "roast-duck", name: "Peking roast duck", richness: "high", spice: "none", fat: "high", sweetness: "low" },
    { id: "steamed-bass", name: "Steamed sea bass", richness: "low", spice: "none", fat: "low", sweetness: "low" },
    { id: "mala-hotpot", name: "Mala hotpot", richness: "high", spice: "hot", fat: "medium", sweetness: "low" },
    { id: "boiled-fish", name: "Sichuan boiled fish", richness: "medium", spice: "hot", fat: "medium", sweetness: "low" },
    { id: "dim-sum", name: "Cantonese dim sum", richness: "low", spice: "none", fat: "medium", sweetness: "low" },
    { id: "sushi", name: "Sushi and sashimi", richness: "low", spice: "none", fat: "low", sweetness: "low" },
    { id: "steak", name: "Grilled steak", richness: "high", spice: "none", fat: "high", sweetness: "low" },
    { id: "braised-pork", name: "Braised pork belly", richness: "high", spice: "none", fat: "high", sweetness: "medium" },
    { id: "roast-lamb", name: "Roast lamb", richness: "high", spice: "mild", fat: "high", sweetness: "low" },
    { id: "truffle-pasta", name: "Truffle pasta", richness: "high", spice: "none", fat: "high", sweetness: "low" },
    { id: "poached-chicken", name: "Poached chicken (white-cut)", richness: "low", spice: "none", fat: "low", sweetness: "low" },
    { id: "cheese-platter", name: "Cheese platter", richness: "high", spice: "none", fat: "high", sweetness: "low" },
  ];

  // Page-only facts, read by id from index.html (see factsIn).
  static FACTS = {
    about: "about-note",
    basis: "basis-note",
    limits: "limits-note",
  };

  static page = null;
  static fixedNow = null;

  static now() {
    return App.fixedNow === null ? new Date() : new Date(App.fixedNow);
  }

  static findWine(id) {
    return App.WINES.find((wine) => wine.id === id) || null;
  }

  static findDish(id) {
    return App.DISHES.find((dish) => dish.id === id) || null;
  }

  static refusal(reason, field) {
    const out = { ok: false, reason: reason };
    if (field) out.field = field;
    return out;
  }

  static plain(text) {
    return String(text === null || text === undefined ? "" : text).replace(/\s+/g, " ").trim();
  }

  static element(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined && text !== null) el.textContent = text;
    if (className) el.className = className;
    return el;
  }

  static button(text, label, handler) {
    const el = App.element("button", text);
    el.setAttribute("aria-label", label);
    el.addEventListener("click", handler);
    return el;
  }

  // Pairing score: high acidity cuts fat and cools spice; tannin needs fat/protein;
  // a little sweetness tames heat; body should match richness. Out-of-stock wines
  // score 0 and are reported as unavailable, never recommended.
  static scorePairing(wine, dish) {
    if (wine.stock <= 0) return { score: 0, why: "Out of stock in this demo cellar." };
    let score = 0;
    const why = [];
    const acid = { low: 0, medium: 1, "medium–high": 2, high: 3 }[wine.acidity] ?? 1;
    const tannin = { low: 0, "low–medium": 1, medium: 2, "medium–high": 3, high: 4 }[wine.tannin] ?? 1;
    if (dish.fat === "high" && acid >= 2) { score += 2; why.push("high acidity cuts the fat"); }
    if (dish.fat === "high" && tannin >= 2) { score += 2; why.push("tannin is softened by fat and protein"); }
    if (dish.spice === "hot" && wine.sweetness !== "dry") { score += 2; why.push("a touch of sweetness tames the heat"); }
    if (dish.spice === "hot" && tannin >= 3) { score -= 2; why.push("heavy tannin turns bitter with chilli"); }
    if (dish.spice === "hot" && acid >= 2) { score += 1; why.push("acidity refreshes the palate"); }
    if (dish.richness === "high" && wine.body.includes("full")) { score += 1; why.push("full body matches a rich dish"); }
    if (dish.richness === "low" && wine.body.startsWith("light")) { score += 1; why.push("light body suits a delicate dish"); }
    if (wine.type.includes("Sparkling") && dish.fat !== "low") { score += 1; why.push("bubbles cleanse the palate"); }
    return { score: score, why: why.length ? why.join("; ") : "A sound general match." };
  }

  static recommendFor(dishId) {
    const dish = App.findDish(dishId);
    if (!dish) return App.refusal(`Unknown dish id: ${dishId}.`, "dishId");
    const tanninRank = { low: 0, "low–medium": 1, medium: 2, "medium–high": 3, high: 4 };
    const bodyRank = { light: 0, "light–medium": 1, medium: 2, "medium–full": 3, full: 4 };
    const ranked = App.WINES.map((wine) => {
      const scored = App.scorePairing(wine, dish);
      return { id: wine.id, name: wine.name, type: wine.type, price: wine.price, score: scored.score, why: scored.why, stock: wine.stock, tannin: wine.tannin, body: wine.body };
    }).sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      // Tied scores: for a fatty dish prefer more tannin (the classic steak
      // answer is a tannic red, not the first sparkling wine that tied with
      // it); otherwise prefer a lighter body for a delicate dish.
      if (dish.fat === "high") return (tanninRank[b.tannin] ?? 1) - (tanninRank[a.tannin] ?? 1);
      return (bodyRank[a.body] ?? 1) - (bodyRank[b.body] ?? 1);
    }).map(({ tannin, body, ...pick }) => pick);
    return { ok: true, dish: dish.name, top: ranked.slice(0, 3), all: ranked };
  }

  // One bottle pours about five glasses; one glass per guest per course.
  static GLASSES_PER_BOTTLE = 5;

  // The WSET pairing rules this site scores with, as open data. Other agent
  // sites read them through website_get_pairing_rules, and pairing-rules.json
  // publishes the same object for anyone to reuse.
  static pairingRules() {
    return {
      version: 1,
      name: "WinePair WSET pairing rules",
      basis: "WSET food-and-wine logic. High acidity cuts fat and refreshes spice; tannin needs fat and protein; a little sweetness tames chilli heat; body should match the richness of the dish.",
      glassesPerBottle: App.GLASSES_PER_BOTTLE,
      scoring: [
        { when: "High acidity (medium–high or high) with a high-fat dish", points: 2, reason: "high acidity cuts the fat" },
        { when: "Tannin medium or higher with a high-fat dish", points: 2, reason: "tannin is softened by fat and protein" },
        { when: "Sweetness other than dry with a hot, spicy dish", points: 2, reason: "a touch of sweetness tames the heat" },
        { when: "Tannin medium–high or higher with a hot, spicy dish", points: -2, reason: "heavy tannin turns bitter with chilli" },
        { when: "High acidity (medium–high or high) with a hot, spicy dish", points: 1, reason: "acidity refreshes the palate" },
        { when: "Full body with a rich dish", points: 1, reason: "full body matches a rich dish" },
        { when: "Light body with a delicate dish", points: 1, reason: "light body suits a delicate dish" },
        { when: "Sparkling wine with a dish that is not low-fat", points: 1, reason: "bubbles cleanse the palate" },
        { when: "Wine out of stock", points: 0, reason: "Out of stock in this demo cellar; never recommended." },
      ],
      wines: App.WINES.map((wine) => ({
        id: wine.id, name: wine.name, type: wine.type, body: wine.body,
        acidity: wine.acidity, tannin: wine.tannin, sweetness: wine.sweetness,
        notes: wine.notes, pairsWith: wine.pairsWith,
      })),
      dishes: App.dishState(),
    };
  }

  // Plan a whole dinner: best wine per dish plus how many bottles to open.
  // Bottles are one per five guests per course, rounded up, capped by demo
  // stock. A shortfall is reported with the dish's next-best wine as cover;
  // the cover is a suggestion, never added on its own. Out-of-stock wines
  // are never picked. Returns {ok:false, reason, field} on bad input.
  static planDinnerMenu(dishIds, guests) {
    if (!Array.isArray(dishIds) || dishIds.length === 0) {
      return App.refusal("Name at least one dish.", "dishIds");
    }
    if (dishIds.length > App.DISHES.length) {
      return App.refusal(`At most ${App.DISHES.length} dishes.`, "dishIds");
    }
    if (new Set(dishIds).size !== dishIds.length) {
      return App.refusal("List each dish once.", "dishIds");
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      return App.refusal("Guests must be a whole number from 1 to 20.", "guests");
    }
    const courses = [];
    for (const dishId of dishIds) {
      const dish = App.findDish(dishId);
      if (!dish) return App.refusal(`Unknown dish id: ${dishId}.`, "dishIds");
      const ranked = App.recommendFor(dishId);
      courses.push({
        dishId: dish.id, dish: dish.name,
        picks: ranked.top.slice(0, 2).map((pick) => ({
          id: pick.id, name: pick.name, type: pick.type, price: pick.price,
          score: pick.score, why: pick.why, stock: pick.stock,
        })),
      });
    }
    const bottles = new Map(); // wine id -> {id, name, quantity, forDishes}
    const shortfalls = [];
    for (const course of courses) {
      const primary = course.picks[0];
      const wanted = Math.ceil(guests / App.GLASSES_PER_BOTTLE);
      const entry = bottles.get(primary.id) || {
        id: primary.id, name: primary.name, quantity: 0, forDishes: [],
      };
      entry.forDishes.push(course.dish);
      const room = primary.stock - entry.quantity;
      const add = Math.min(wanted, Math.max(room, 0));
      entry.quantity += add;
      bottles.set(primary.id, entry);
      if (add < wanted) {
        const cover = course.picks[1] && course.picks[1].id !== primary.id ? course.picks[1].name : null;
        shortfalls.push({
          id: primary.id, name: primary.name, wanted: wanted, available: add,
          shortBy: wanted - add,
          suggestion: cover ? `Cover the shortfall with ${cover}.` : "No in-stock cover wine for this dish.",
        });
      }
    }
    return {
      ok: true, guests: guests, glassesPerBottle: App.GLASSES_PER_BOTTLE,
      courses: courses, bottles: [...bottles.values()], shortfalls: shortfalls,
    };
  }

  static today() {
    const now = App.now();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return {
      date: `${now.getFullYear()}-${month}-${day}`,
      day: new Intl.DateTimeFormat("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" }).format(now),
      time: `${hours}:${minutes}`,
    };
  }

  static wineState() {
    return App.WINES.map((wine) => ({
      id: wine.id, name: wine.name, type: wine.type, price: wine.price,
      body: wine.body, acidity: wine.acidity, tannin: wine.tannin, sweetness: wine.sweetness,
      notes: wine.notes, pairsWith: wine.pairsWith, tasting: wine.tasting, stock: wine.stock,
    }));
  }

  static dishState() {
    return App.DISHES.map((dish) => ({ ...dish }));
  }

  static factsIn(doc) {
    const facts = {};
    for (const [topic, id] of Object.entries(App.FACTS)) {
      facts[topic] = App.fact(doc.querySelector(`#${id}`));
    }
    return facts;
  }

  static fact(element) {
    const links = [];
    for (const link of element.querySelectorAll("a")) {
      links.push({ text: App.plain(link.textContent), href: link.href });
    }
    return { text: App.plain(element.textContent), links: links };
  }

  constructor(doc) {
    this.doc = doc;
    this.tasting = new Map(); // wine id -> bottles
    this.version = 0;
    this.latestPlan = null;
    this.planCount = 0;
    this.wineList = doc.querySelector("#wine-items");
    this.dishSelect = doc.querySelector("#dish-select");
    this.recommendBox = doc.querySelector("#recommendation");
    this.tastingItems = doc.querySelector("#tasting-items");
    this.tastingTotal = doc.querySelector("#tasting-total");
    this.emptyTasting = doc.querySelector("#empty-tasting");
    this.form = doc.querySelector("#plan-form");
    this.visitorName = doc.querySelector("#visitor-name");
    this.occasion = doc.querySelector("#occasion");
    this.status = doc.querySelector("#tasting-status");
    this.dinnerForm = doc.querySelector("#dinner-form");
    this.dinnerDishes = doc.querySelector("#dinner-dishes");
    this.dinnerGuests = doc.querySelector("#dinner-guests");
    this.dinnerPlan = doc.querySelector("#dinner-plan");
    this.dinnerStatus = doc.querySelector("#dinner-status");
    this.confirmation = doc.querySelector("#confirmation");
    App.page = this;
  }

  start() {
    this.form.addEventListener("submit", this.onSubmit.bind(this));
    this.doc.querySelector("#recommend-btn").addEventListener("click", this.onRecommend.bind(this));
    for (const dish of App.DISHES) {
      const option = document.createElement("option");
      option.value = dish.id;
      option.textContent = dish.name;
      this.dishSelect.append(option);
    }
    this.dinnerForm.addEventListener("submit", this.onPlanDinner.bind(this));
    for (const dish of App.DISHES) {
      const label = App.element("label", undefined, "dish-check");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.value = dish.id;
      box.setAttribute("aria-label", dish.name);
      label.append(box, App.element("span", dish.name));
      this.dinnerDishes.append(label);
    }
    this.renderWines();
    this.renderTasting();
  }

  catalogIds() {
    return App.WINES.map((wine) => wine.id);
  }

  dishIds() {
    return App.DISHES.map((dish) => dish.id);
  }

  renderWines() {
    for (const wine of App.WINES) {
      const article = App.element("article", undefined, "wine-item");
      const heading = App.element("div", undefined, "item-heading");
      heading.append(App.element("h3", wine.name), App.element("strong", wine.price));
      const actions = App.element("div", undefined, "item-actions");
      const stockText = wine.stock > 0 ? `${wine.stock} bottles (demo stock)` : "Out of stock (demo)";
      actions.append(
        App.element("span", `${wine.type} · ${wine.body} body`, "demo-note"),
        App.button("Add to tasting list", `Add ${wine.name} to tasting list`, this.stepFromButton.bind(this, wine.id, 1)),
      );
      article.append(heading, App.element("p", wine.notes), App.element("p", wine.tasting, "tasting-note"), App.element("p", `Pairs with: ${wine.pairsWith}.`, "demo-note"), App.element("p", stockText, "demo-note"), actions);
      this.wineList.append(article);
    }
  }

  stepFromButton(id, quantity) {
    const result = this.addItem(id, quantity);
    this.showStatus(result.ok ? `Added ${App.findWine(id).name}.` : result.reason);
    this.renderTasting();
  }

  showStatus(text) {
    this.status.textContent = text;
  }

  onRecommend() {
    const result = App.recommendFor(this.dishSelect.value);
    this.recommendBox.textContent = "";
    if (!result.ok) {
      this.recommendBox.append(App.element("p", result.reason));
      return;
    }
    this.recommendBox.append(App.element("h3", `Best matches for ${result.dish}`));
    const topScore = Math.max(...result.top.map((pick) => pick.score), 1);
    for (const pick of result.top) {
      const card = App.element("article", undefined, "pick-card");
      card.append(
        App.element("h4", `${pick.name} — score ${pick.score}`),
        App.element("p", `${pick.type}, ${pick.price} · ${pick.stock} bottle(s) in demo stock.`, "demo-note"),
      );
      const bar = App.element("div", undefined, "score-bar");
      const fill = App.element("span", undefined, "score-fill");
      fill.setAttribute("style", `width: ${Math.round((pick.score / topScore) * 100)}%`);
      bar.append(fill);
      card.append(bar, App.element("p", `${pick.why}.`));
      this.recommendBox.append(card);
    }
  }

  onPlanDinner(event) {
    event.preventDefault();
    const dishIds = [];
    for (const box of this.dinnerDishes.querySelectorAll("input:checked")) {
      dishIds.push(box.value);
    }
    const guests = Number.parseInt(this.dinnerGuests.value, 10);
    const result = App.planDinnerMenu(dishIds, guests);
    if (!result.ok) {
      this.dinnerStatus.textContent = result.reason;
      this.dinnerPlan.textContent = "";
      return;
    }
    this.dinnerStatus.textContent = "";
    this.renderDinnerPlan(result);
  }

  renderDinnerPlan(result) {
    this.dinnerPlan.textContent = "";
    this.dinnerPlan.append(App.element("h3", `Dinner plan for ${result.guests} guest(s)`));
    for (const course of result.courses) {
      const primary = course.picks[0];
      const alt = course.picks[1];
      const line = `${course.dish}: ${primary.name} (score ${primary.score}) — ${primary.why}.` +
        (alt ? ` Alternative: ${alt.name} (score ${alt.score}).` : "");
      this.dinnerPlan.append(App.element("p", line, "dinner-course"));
    }
    this.dinnerPlan.append(App.element("h4", "Bottles to open"));
    for (const bottle of result.bottles) {
      this.dinnerPlan.append(App.element("p", `${bottle.quantity} × ${bottle.name} — for ${bottle.forDishes.join(", ")}.`));
    }
    this.dinnerPlan.append(App.element("p", `One bottle pours about ${result.glassesPerBottle} glasses; one glass per guest per course.`, "demo-note"));
    for (const short of result.shortfalls) {
      this.dinnerPlan.append(App.element("p", `Short of ${short.name}: need ${short.wanted}, only ${short.available} in demo stock. ${short.suggestion}`, "demo-note"));
    }
  }

  tastingBottles() {
    let total = 0;
    for (const quantity of this.tasting.values()) total += quantity;
    return total;
  }

  tastingLines() {
    const lines = [];
    for (const [id, quantity] of this.tasting) {
      const wine = App.findWine(id);
      lines.push({ id: id, name: wine.name, quantity: quantity });
    }
    return lines;
  }

  tastingState() {
    return { version: this.version, items: this.tastingLines(), bottles: this.tastingBottles() };
  }

  renderTasting() {
    this.tastingItems.textContent = "";
    for (const line of this.tastingLines()) {
      const item = App.element("li", `${line.quantity} × ${line.name} `);
      item.append(App.button("Remove", `Remove ${line.name} from tasting list`, () => {
        this.setQuantities([{ id: line.id, quantity: 0 }]);
        this.renderTasting();
      }));
      this.tastingItems.append(item);
    }
    this.emptyTasting.hidden = this.tasting.size > 0;
    this.tastingTotal.textContent = `${this.tastingBottles()} bottle(s)`;
  }

  getState() {
    return {
      today: App.today(),
      wines: App.wineState(),
      dishes: App.dishState(),
      pageFacts: App.factsIn(this.doc),
      tastingList: this.tastingState(),
      latestPlan: this.latestPlan === null ? null : JSON.parse(JSON.stringify(this.latestPlan)),
    };
  }

  static checkLines(lines) {
    if (!Array.isArray(lines) || lines.length === 0) {
      return App.refusal("Name at least one wine.", "items");
    }
    for (const line of lines) {
      const wine = App.findWine(line.id);
      if (!wine) return App.refusal(`Unknown wine id: ${line.id}.`, "id");
      if (!Number.isInteger(line.quantity) || line.quantity < 0 || line.quantity > 12) {
        return App.refusal(`Quantity for ${wine.name} must be a whole number from 0 to 12.`, "quantity");
      }
      if (line.quantity > wine.stock) {
        return App.refusal(`${wine.name} has only ${wine.stock} bottle(s) in demo stock.`, "quantity");
      }
    }
    return null;
  }

  addItem(id, quantity) {
    const wine = App.findWine(id);
    if (!wine) return App.refusal(`Unknown wine id: ${id}.`, "id");
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 12) {
      return App.refusal("Quantity must be a whole number from 1 to 12.", "quantity");
    }
    const current = this.tasting.get(id) || 0;
    if (current + quantity > wine.stock) {
      return App.refusal(`${wine.name} has only ${wine.stock} bottle(s) in demo stock; you already have ${current}.`, "quantity");
    }
    this.tasting.set(id, current + quantity);
    this.version += 1;
    return { ok: true, tastingList: this.tastingState() };
  }

  setQuantities(items) {
    const bad = App.checkLines(items);
    if (bad) return bad;
    for (const line of items) {
      if (line.quantity === 0) this.tasting.delete(line.id);
      else this.tasting.set(line.id, line.quantity);
    }
    this.version += 1;
    return { ok: true, tastingList: this.tastingState() };
  }

  checkPlan(details) {
    if (!details || typeof details.visitorName !== "string" || App.plain(details.visitorName) === "") {
      return App.refusal("Give the visitor's name first.", "visitorName");
    }
    if (typeof details.occasion !== "string" || App.plain(details.occasion) === "") {
      return App.refusal("Give the occasion first (for example, a family dinner).", "occasion");
    }
    if (details.expectedVersion !== this.version) {
      return App.refusal(`The tasting list changed (version ${this.version}). Read it again before saving.`, "expectedVersion");
    }
    if (this.tasting.size === 0) {
      return App.refusal("The tasting list is empty. Add at least one wine first.", "items");
    }
    return {
      ok: true,
      name: App.plain(details.visitorName),
      occasion: App.plain(details.occasion),
      items: this.tastingLines(),
      bottles: this.tastingBottles(),
      version: this.version,
    };
  }

  savePlan(details) {
    const check = this.checkPlan(details);
    if (!check.ok) return check;
    this.planCount += 1;
    const today = App.today().date.replaceAll("-", "");
    const plan = {
      ref: `WP-${today}-${String(this.planCount).padStart(3, "0")}`,
      name: check.name,
      occasion: check.occasion,
      items: check.items,
      bottles: check.bottles,
    };
    this.latestPlan = plan;
    this.tasting.clear();
    this.version += 1;
    this.renderTasting();
    this.showPlan(plan);
    return { ok: true, plan: plan, tastingList: this.tastingState() };
  }

  showPlan(plan) {
    this.doc.querySelector("#plan-summary").textContent = `Plan ${plan.ref} for ${plan.name} — ${plan.occasion}.`;
    const list = this.doc.querySelector("#plan-items");
    list.textContent = "";
    for (const line of plan.items) {
      list.append(App.element("li", `${line.quantity} × ${line.name}`));
    }
    this.doc.querySelector("#plan-total").textContent = `${plan.bottles} bottle(s)`;
    this.confirmation.hidden = false;
    this.confirmation.focus();
  }

  onSubmit(event) {
    event.preventDefault();
    const result = this.savePlan({
      visitorName: this.visitorName.value,
      occasion: this.occasion.value,
      expectedVersion: this.version,
    });
    this.showStatus(result.ok ? `Saved plan ${result.plan.ref}.` : result.reason);
    if (!result.ok) this.confirmation.hidden = true;
  }
}

// Start only on the site's page. The action bridge (bridge/bridge-actions.js) imports this
// file for the cellar list and its helpers, in a frame that has none of the page's elements.
if (typeof document !== "undefined" && document.querySelector("#wine-items")) {
  const page = new App(document);
  page.start();
}
