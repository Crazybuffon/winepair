# WinePair — an open agentic wine website

WinePair is a demo wine cellar with an assistant built into the page, made for
the **Open Agentic Web Challenge** (Cognizant AI Lab × MIT Media Lab NANDA ×
Mozilla, on Devpost; submissions close 11 Jan 2027, 08:00 PT). It follows the
official spec in `cognizant-ai-labs/agentic-web` (cloned 30 Nov 2026) and was
built with that repo's `agentify-website` skill — same runtime, same build
script, same test harness as its worked example.

## What the visitor can do

1. Browse 14 wines with tasting notes, indicative CNY price ranges and demo
   stock. Barolo is out of stock on purpose: the assistant must say so.
2. Pick one of 12 dishes and get a pairing with the reason (acidity, tannin,
   sweetness, body), scored by the page's own rules, shown with score bars.
   Tied scores break towards a tannic red for fatty dishes and a light wine
   for delicate ones, so steak tops with Bordeaux, not Champagne.
3. Plan a whole dinner: pick the dishes and the guest count, and get the best
   wine per dish plus how many bottles to open (one bottle pours about five
   glasses, one glass per guest per course), capped by demo stock, with any
   shortfall and its cover wine named.
4. Add wines to a tasting list, change quantities, or remove them.
5. Save a tasting plan (name + occasion) — a demo record in this tab only.
6. Under **Ask WinePair**, open **⚙ AI model settings**, paste your own
   provider key, then ask, for example, "Which wine goes best with mala
   hotpot, and why?" or "Plan a dinner for 8 guests: mala hotpot, Peking
   roast duck and steak — which wines, and how many bottles?" The assistant
   reads the page's real data, never invents a price or stock level, shows
   pairing scores as a bar chart, and asks you to confirm before saving a
   plan. Whole-evening requests go to the dinner planner agent, which works
   out the menu and the bottles before the front agent presents the plan.

No server, no account, no wallet, no payment. The assistant runs in the
visitor's browser on the visitor's own key; this site never pays for LLM calls.

## How to run it

```shell
node ../spec/skills/agentify-website/scripts/serve_site.mjs . --port 8080
# then open http://127.0.0.1:8080/
```
The spec repo lives at `../spec` (cloned 30 Nov 2026; the old `/tmp` copy was
wiped). Re-pull it before submitting in January and re-run the checks below.

Unlike `python -m http.server`, that server sends the CORS header on the
public files, so other agent sites can call this one. A plain static host
works too, with `Access-Control-Allow-Origin: *` on the public files.

## How to verify it

```shell
node ../spec/skills/agentify-website/scripts/build_network.mjs winepair.hocon --manifest agent-manifest.json --check
node --test "tests/*.test.mjs"
```

Both pass (30 Nov 2026, after the 1st-place upgrade): build `--check` OK,
14/14 tests pass. The tests use the real runtime and page code with a
scripted model; they never call an LLM provider. One harness limit is
documented in the test file: the stub document knows element ids but not page
text, so fact wording is checked against `index.html` directly. A second
check runs the skill's own partner checker against the served site, proving
other sites can call this network:

```shell
node ../spec/skills/agentify-website/scripts/check_partner.mjs http://127.0.0.1:8080/winepair
# → OK: http://127.0.0.1:8080/winepair can be called from other sites.
```

## The network

- **Network:** `winepair` — two agents. `winepair_assistant` is the front
  agent; `dinner_planner` is a specialist that owns whole-evening requests
  (menu + bottles) and answers to the front agent, not the visitor.
  Network URL once hosted: `<site-origin>/winepair`.
- **Agents and tools:** the front agent owns all six `website_*` tools
  (the runtime offers every website tool to every agent; each agent's
  instructions say which are its job):
  `website_get_cellar_state` (read), `website_plan_dinner_menu` (read),
  `website_recommend_pairing` (read), `website_add_to_tasting_list`
  (write), `website_set_tasting_quantities` (write),
  `website_save_tasting_plan` (irreversible, visitor confirms). The
  planner calls `website_plan_dinner_menu`; the front agent keeps the
  irreversible save.
- **Actions:** see `site-actions.js`. Each wraps a method on `App.page`, so
  the page's buttons and the assistant share one set of rules. A save refuses
  a stale tasting-list version or an empty list. `plan_dinner_menu` scores
  each dish, gives one bottle per five guests per course, caps by demo
  stock, and names any shortfall with its cover wine.
- **Shared with other agent sites:** three reads, via `bridge/bridge-actions.js`,
  open to any caller (`callerOrigins: ["*"]`) because they return only what
  the public page shows: `get_cellar_state`, `recommend_pairing` and
  `get_pairing_rules` (the WSET scoring rules as open data). No write is
  shared. The same rules are published as `pairing-rules.json` at the site
  root for any site to reuse; regenerate it with
  `node scripts/build-pairing-rules.mjs` after changing `script.js` — the
  tests fail if the file drifts from the page's rules.

## Files

- `index.html`, `script.js`: the page (14 wines, 12 dishes, dinner planner,
  tasting list, plan form). `script.js` holds all business rules, including
  pairing scores, the dinner-plan bottle math and the tie-break (tannic red
  for fatty dishes, light wine for delicate ones).
- `pairing-rules.json`: the WSET pairing rules as open data, generated from
  `script.js` (`scripts/build-pairing-rules.mjs`); never edit it by hand.
- `winepair.hocon`: the network source of truth. `winepair.network.json`,
  `agent-mcp.json`, `.well-known/nsdeploy.json`,
  `.well-known/nsdeploy-agent.json`, `bridge/action-bridge.html` and
  `bridge/agent-manifest.json` are generated — never edit them by hand;
  change the `.hocon` or `agent-manifest.json` and rebuild.
- `site.js`: mounts the assistant; its confirmation dialog is for
  `save_tasting_plan` only.
- `runtime/`: the skill's browser runtime, copied unchanged.
- `tests/`: 14 focused tests (network, manifest, read, pairing, tie-break,
  dinner-plan math and refusals, specialist delegation, pairing-rules sync,
  page sections, scripted agent run, tasting-list rules, plan version rules,
  dialog words, bridge).

## Limits (honest)

- Static hosting only, with the skill's patched copy of the runtime.
- `write` actions run without showing the visitor first; only the
  irreversible save opens a confirmation dialog.
- Every agent can see every `website_*` tool.
- The network file, including instructions, is public.
- The demo video for Devpost must be presented on camera by the entrant
  himself (no AI voiceover) — that step cannot be done by Muse.
- LLM providers must allow browser (CORS) requests; the visitor's key stays
  in their browser.
- Demo stock and prices are not live: prices are indicative CNY ranges from
  the PAYATHON WinePair prototype; stock counts are demo figures.
- No partner site is called yet: `peer_policy` is closed, so the network
  proves it can be called (bridge + `check_partner.mjs` OK) but does not
  demonstrate a live cross-site call. A second origin would be needed for
  that, and no second hosting account is set up.
- The dinner planner's bottle rule (one bottle per five guests per course)
  is a stated planning rule, not a sommelier's judgement per guest.
