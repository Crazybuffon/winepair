// Registers WinePair's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// Each action wraps a method on App.page, the page object script.js exports, so the
// assistant and the page's own buttons share one set of rules. This module imports
// script.js by the same URL index.html loads it from, so both use the same page state.
import { App } from "./script.js";

/**
 * Describes the wine page's operations as actions the agents can call.
 *
 * The runtime checks arguments against inputSchema before execute runs, and asks the
 * visitor to confirm "irreversible" actions first. Operations refuse bad input by
 * returning {ok: false, reason, field} and change nothing then.
 */
class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.planDinnerMenuAction());
    actions.register(SiteActions.recommendPairingAction());
    actions.register(SiteActions.addToTastingListAction());
    actions.register(SiteActions.setTastingQuantitiesAction());
    actions.register(SiteActions.saveTastingPlanAction());
  }

  static readStateAction() {
    return {
      name: "get_cellar_state",
      description: "Read the cellar (14 wines: ids, type, indicative price range, body, acidity, tannin, sweetness, aroma notes, pairing notes, tasting note, demo stock), the 12 dishes with their profiles, the tasting list with its version, the latest saved plan in this tab, today's date and time, and the page's facts: what the site is, its WSET pairing basis, and what it cannot do. Call it before answering about any of these, and again in each turn that needs it: the visitor can also use the page.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.readState,
    };
  }

  static readState() {
    return App.page.getState();
  }

  static planDinnerMenuAction() {
    return {
      name: "plan_dinner_menu",
      description: "Plan a whole dinner: for each dish in dishIds, the best two in-stock wines with scores and reasons, and how many bottles to open for the given guests (one bottle pours about five glasses, one glass per guest per course), capped by demo stock. Reports any shortfall and a cover wine. Call it once for a whole evening or several dishes, instead of one recommend_pairing call per dish.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["dishIds", "guests"],
        properties: {
          dishIds: {
            type: "array",
            minItems: 1,
            maxItems: App.DISHES.length,
            items: {
              type: "string",
              enum: App.page.dishIds(),
              description: "Dish id from website_get_cellar_state.",
            },
          },
          guests: {
            type: "integer",
            minimum: 1,
            maximum: 20,
            description: "How many guests are coming.",
          },
        },
      },
      execute: SiteActions.planDinnerMenu,
    };
  }

  static planDinnerMenu(args) {
    return App.planDinnerMenu(args.dishIds, args.guests);
  }

  static recommendPairingAction() {
    return {
      name: "recommend_pairing",
      description: "Score every in-stock wine against one dish from website_get_cellar_state and return the top 3 with a reason each (acidity, tannin, sweetness, body). Out-of-stock wines are never recommended. Call website_get_cellar_state first so the dish id is real. Use this instead of guessing a pairing yourself.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["dishId"],
        properties: {
          dishId: {
            type: "string",
            enum: App.page.dishIds(),
            description: "Dish id from website_get_cellar_state.",
          },
        },
      },
      execute: SiteActions.recommendPairing,
    };
  }

  static recommendPairing(args) {
    return App.recommendFor(args.dishId);
  }

  static addToTastingListAction() {
    return {
      name: "add_to_tasting_list",
      description: "Call it only when the visitor asks, with an id from website_get_cellar_state. Adds a quantity of one wine to the visible tasting list, keeping the rest. The site refuses when the wine is out of stock or the quantity would exceed demo stock. Returns the tasting list with its new version, or ok false with a reason. Does not save a plan.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id", "quantity"],
        properties: {
          id: {
            type: "string",
            enum: App.page.catalogIds(),
            description: "Wine id from website_get_cellar_state.",
          },
          quantity: {
            type: "integer",
            minimum: 1,
            maximum: 12,
            description: "How many bottles to add.",
          },
        },
      },
      execute: SiteActions.addToTastingList,
    };
  }

  static addToTastingList(args) {
    return App.page.addItem(args.id, args.quantity);
  }

  static setTastingQuantitiesAction() {
    return {
      name: "set_tasting_quantities",
      description: "Call it only when the visitor asks to change or remove wines. Sets the exact quantity of each listed wine; 0 removes it, and wines not listed stay as they are. Checks every line before changing any, including demo stock. Returns the tasting list with its new version, or ok false with a reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["items"],
        properties: {
          items: {
            type: "array",
            minItems: 1,
            maxItems: App.WINES.length,
            description: "One line per wine to change.",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["id", "quantity"],
              properties: {
                id: {
                  type: "string",
                  enum: App.page.catalogIds(),
                  description: "Wine id from website_get_cellar_state.",
                },
                quantity: {
                  type: "integer",
                  minimum: 0,
                  maximum: 12,
                  description: "The new quantity; 0 removes the wine.",
                },
              },
            },
          },
        },
      },
      execute: SiteActions.setTastingQuantities,
    };
  }

  static setTastingQuantities(args) {
    return App.page.setQuantities(args.items);
  }

  static saveTastingPlanAction() {
    return {
      name: "save_tasting_plan",
      description: "Save the tasting plan for the whole current tasting list. First ask for the visitor's name and the occasion. In the turn you call it, first call website_get_cellar_state and wait for its result: this needs its current version, and results from earlier turns are not kept. The browser asks the visitor to confirm. The site refuses a stale expectedVersion or an empty list. Returns the plan with its reference. Nothing is ordered, paid or delivered.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["visitorName", "occasion", "expectedVersion"],
        properties: {
          visitorName: {
            type: "string",
            maxLength: 80,
            description: "The name the visitor gave.",
          },
          occasion: {
            type: "string",
            maxLength: 120,
            description: "The occasion the visitor gave, for example a family dinner.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The latest tasting-list version in this turn: from website_get_cellar_state, or from a tasting-list change made after that read.",
          },
        },
      },
      execute: SiteActions.saveTastingPlan,
    };
  }

  static saveTastingPlan(args) {
    return App.page.savePlan(args);
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
