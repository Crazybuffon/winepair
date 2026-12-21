// The actions this site shares with other agent sites, through its action bridge.
// bridge/agent-manifest.json loads this module in the bridge frame, which has no wine
// page. So it reads the cellar list and the clock, and fetches the page's HTML for its
// facts. The reads have the names the page's own actions have (site-actions.js), so the
// network's instructions fit both. Three reads are shared, all returning only public
// page facts, so callerOrigins is "*". No write is shared: a tasting plan is saved
// only on this site's own page, by its own visitor.
import { App } from "../script.js";
// Parsing a page needs the runtime's Trusted Types policy where the site turns them on.
import { trustedHtml } from "../runtime/trusted-types.js";

/**
 * Shares one read with any agent site that calls this site's network: the wines,
 * the dishes, today's date and time, and the page's facts. It returns only what
 * the public page shows, so callerOrigins is "*".
 *
 * A partner's agent calls it from the partner's page. The read runs here, in a
 * hidden frame on this site's origin.
 */
class BridgeActions {
  static CALLERS = ["*"];

  /** The site's page, next to this folder. */
  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(BridgeActions.readStateAction());
    actions.register(BridgeActions.recommendPairingAction());
    actions.register(BridgeActions.readPairingRulesAction());
  }

  static readStateAction() {
    return {
      name: "get_cellar_state",
      description: "Read the cellar (14 wines with tasting notes, prices and demo stock), the 12 dishes, today's date and time, and the page's facts. Changes nothing. Call it before answering about any of these.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: BridgeActions.readState,
    };
  }

  static async readState() {
    const page = await BridgeActions.readPage(BridgeActions.PAGE);
    return {
      today: App.today(),
      wines: App.wineState(),
      dishes: App.dishState(),
      pageFacts: App.factsIn(page),
    };
  }

  // Shared read 2: score every in-stock wine against one dish. Pure: the
  // scoring reads only the static cellar and dish lists, so it runs in the
  // bridge frame with no page DOM.
  static recommendPairingAction() {
    return {
      name: "recommend_pairing",
      description: "Score every in-stock wine against one dish and return the top 3 with a reason each (acidity, tannin, sweetness, body). Out-of-stock wines are never recommended. Call get_cellar_state first so the dish id is real.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["dishId"],
        properties: {
          dishId: {
            type: "string",
            enum: App.DISHES.map((dish) => dish.id),
            description: "Dish id from get_cellar_state.",
          },
        },
      },
      execute: BridgeActions.recommendPairing,
    };
  }

  static recommendPairing(args) {
    return App.recommendFor(args.dishId);
  }

  // Shared read 3: the WSET pairing rules themselves, as open data. Another
  // agent site can reuse the same scoring logic instead of copying it.
  static readPairingRulesAction() {
    return {
      name: "get_pairing_rules",
      description: "Read the WSET pairing rules this site scores with: the basis, the scoring rules with points and reasons, the wine attributes and the dish profiles. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: BridgeActions.readPairingRules,
    };
  }

  static readPairingRules() {
    return App.pairingRules();
  }

  static async readPage(url) {
    // Check first: Node has fetch but no DOMParser, so a test never sends a real request.
    if (typeof DOMParser === "undefined") {
      throw new Error("Reading the site's page needs a browser.");
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`The site's page answered ${response.status}.`);
    }
    const page = new DOMParser().parseFromString(trustedHtml(await response.text()), "text/html");
    // A parsed page resolves links against this frame's address. A base element makes
    // them resolve against the page's own address, as they do on the page.
    const base = page.createElement("base");
    base.href = url;
    page.head.prepend(base);
    return page;
  }
}

export const registerActions = BridgeActions.registerActions;
