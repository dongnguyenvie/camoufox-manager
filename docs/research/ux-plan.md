# UX plan

> Date: 2026-12-13. Independent review of [competitors.md](competitors.md) and of the current UI (`manager/crates/cm-ui/assets`). Doc only: no app code changed.
> Method: read the research, `docs/ui-design.md`, README and every page/component in `cm-ui/assets`; grepped the code for each shortlist item; spot-checked competitor claims against their repos and websites (raw README / homepage text). I did not run the app, so the friction list comes from reading the templates, not from screenshots.

## 1. Verdict on the research

Legend: **confirmed** = we lack it and the competitor claim holds · **already-have** = we already ship it (research wrong) · **partial** = half there · **wrong** = the claim itself is wrong.

| # | Research item | Verdict | Evidence |
|---|---|---|---|
| 1 | Inline notes, workflow status, pin | **confirmed** (all three missing) | `notes` exists only in the Edit dialog (`components/profile-form.js:222`) and the sheet export. No notes/status/pin column in `ALL` (`pages/profiles.js:246-288`). Dolphin Anty homepage lists tags/notes/statuses; not spot-checked per field. |
| 2 | Last-opened timestamp | **already-have** | The `Activity` column shows `running 5m` or `fmt.ago(lastActivity)` and sorts (`pages/profiles.js:252`). |
| 2b | Stale-proxy warning before launch | **confirmed** | `act('start')` (`profiles.js:425`) starts straight away. The proxy `geo.checkedAt` is only shown on the Proxies page (`proxies.js:440`). A profile with no proxy gets a quiet orange "none" badge. |
| 3 | "Warm now" one-off | **partial** | `schedules.runNow` exists for a saved schedule (`schedules.js:19`), but there is no row/bulk "Warm now" and no skip-images/headless option. Backend change needed for the options. Competitor claim (Cookie Robot in AdsPower/Dolphin) is true: AdsPower's homepage lists RPA and Synchronizer, Dolphin lists cookie tools. Low value for a first-run user. |
| 4 | Proxy paste `[change-ip-url]` | **confirmed** | The parser rejects paths, queries and fragments (`cm-service/src/proxies.rs:239`). The rotate URL is only a field in the edit dialog (`proxies.js` form). Dolphin's bulk-proxy copy ("assign them to profiles in bulk") is confirmed on its homepage; the exact `[url]` syntax is not verifiable from the homepage. |
| 4b | Partial-save import | **confirmed** | `ImportReport.rejected` non-empty means "the whole list was rejected and nothing was saved" (`cm-service/src/proxies.rs:59`). |
| 5 | Auto-assign unused proxies in bulk | **already-have (hidden)** | The Proxies page has **Assign in order** (`proxies.js` `seq` dialog, `POST /api/proxies/assign-sequence`, with preview and skip-used-IP). It is not reachable from the profile bulk bar or from create. This is a placement problem, not a missing feature, and it needs no backend work. |
| 6 | Quick Create N + presets | **partial** | Templates already do "Create profiles" with count, name pattern and start number (`templates.js` `tpl.createTitle`). Built-in presets are not there, and a first-time user has no template, so the feature is invisible. |
| 7 | First-run checklist | **confirmed** | Empty state is a single "New profile" button (`profiles.js` empty state). The engine banner is the only guidance. |
| 8 | MCP server | **confirmed, dropped** | FoxProfile README says "MCP server so AI agents (Claude, Cursor...) can launch profiles" and Donut has one too. Backend-heavy, not an end-user UI item. |
| 9 | Bulk extensions + AMO drop-in | **already-have (bulk)** / **confirmed (AMO)** | `tpl.ext.add` / `tpl.ext.remove` "to selected" already exist (`templates.js:68-69`). Only the `.xpi` upload exists; no store-URL install. Dropped: AMO fetch is backend work for a small audience. |
| 10 | Playwright snippet copy | **confirmed**, niche | The `ws` column only shows the raw URL (`profiles.js:282`). Power-user only; kept as a small stretch item. |
| 11 | Cross-platform sync | **dropped** | Backend and large. |
| 12 | Multi-window synchronizer | **dropped** | Backend and large. Claim is true: AdsPower's homepage ("Synchronizer to control multiple browser windows at once") and Donut's README (a `synchronizer` clip) both show it. The research matrix says Donut has no synchronizer, which is wrong. |

Other errors in the research matrix: "Quick launch: Partial (no pinned favorites)" is true but irrelevant. "Onboarding: Partial (engine-missing banner + 1-click install)" is accurate. "Search / filter / custom columns: Have" overstates it: there is search, filters and sort, but **no column chooser** (see F2 below). The matrix says Have for everything on our side where the behavior is a mere subset; treat it as marketing, not audit.

Spot-check notes. Fetched: Donut README (VPN/proxy types, synchronizer clip), FoxProfile README (MCP server, Check IP vs timezone), BotBrowser README (`.enc` profile, mirror/sync across instances), GoLogin/Dolphin/AdsPower homepages (bulk handling, quick profiles, trash bin, synchronizer). Claims about exact UI behavior of the commercial apps (inline note popovers, round-robin assign menu) cannot be verified from public pages and should be treated as plausible, not confirmed.

## 2. Friction points in our UI (end-user view)

Persona: a non-technical operator with 20-200 profiles, a list of proxies from a vendor, who wants "make N profiles, give each its own proxy, open them".

### First run
- **F1. Nothing tells a new user the order of work.** Open app → Profiles empty state → "New profile". Camoufox install, proxies and profile creation live on three different pages with no link between them. Files: `pages/profiles.js` (empty state, engine banner), `pages/settings.js` (install), `pages/proxies.js`.
- **F1b. A profile without a proxy is created and launched silently.** Create dialog defaults to "No proxy (machine IP)" and only says "Add proxies on the Proxy page" in small hint text (`profiles.createProxyHint`). The result is a profile that launches on the user's real IP. The warning is a faint orange `none` badge. File: `pages/profiles.js` (create dialog, `type` cell).
- **F1c. After create, nothing happens.** The dialog closes with a toast; the new row is not highlighted or scrolled to, and there is no "Start" shortcut. File: `pages/profiles.js` `create()`.

### Create profile
- **F3. OS defaults to Windows** (`openCreate`: `dlg.os = 'win'`) even on a Mac, with a technical label "Fingerprint OS". A non-technical user does not know what to pick. Files: `pages/profiles.js`.
- **F4. Two ways to create more than one, both hidden.** Bulk creation is under Templates → "Create profiles", and the xlsx import is a toolbar button in `<cm-sheets>`. The Profiles toolbar has no "Create many". Files: `pages/profiles.js`, `pages/templates.js`, `components/sheets.js`.

### Add proxies
- **F5. All-or-nothing import.** One bad line out of 100 rejects the whole paste and the user must find it in a list of line numbers (`proxies.js` import dialog, `cm-service/src/proxies.rs:59`).
- **F6. Imported proxies are unchecked.** After import the table says "Not checked" for every row; the user must click "Check all" (a bare refresh icon, `proxies.js:#actions`). A dead proxy is discovered at launch. File: `pages/proxies.js`.
- **F7. Import dialog shows one placeholder line, not the accepted formats.** The four formats live in `docs/proxies.md`. A change-IP URL has to be entered afterwards, one proxy at a time, in the edit dialog. File: `pages/proxies.js`.
- **F8. Proxy and profile pairing is split across three places**: per-row `<select>` in the table, the bulk bar `Proxy…` + Apply, and the Proxies page `Assign` / `Assign in order` dialogs. The one that fits "50 profiles, 50 proxies" (Assign in order) is the least discoverable.

### Launch
- **F9. The profile table is a 40-column spreadsheet** (`ALL`, `profiles.js:246-288`: IDs, GPU, canvas noise, User-Agent, path, ws…) shown by default, with no way to hide columns. A new user sees a wall of technical data; the useful ones (name, status, proxy, country) are mixed in. File: `pages/profiles.js`.
- **F10. Seven icon-only row actions** (edit, export, clone, cookies, extensions, save-as-template, delete) in a sticky 280px column, all 24px and identical in weight. Delete sits 2px from template. Files: `pages/profiles.js` (`row-acts`), `docs/ui-design.md` says "a row's trash button uses icon-btn danger" but nothing guards the neighbours.
- **F11. No pre-launch guard** (see item 2b). Also the Start toast ("Browser opened via 1.2.3.4") is the first time the user learns the exit IP.
- **F12. Failures are a toast that disappears.** A start error is shown for 6.5 s (`toast.js`) and not kept anywhere on the row. File: `pages/profiles.js` `act()`.

### Bulk actions
- **F13. The bulk bar is a row of 3 dropdowns + 3 Apply buttons + Start/Stop/Delete** (`components/org.js:340-366`). It wraps to two lines at normal widths. "Proxy…" select + a separate Apply is a two-step interaction a user will not notice. Start has no count or confirmation: checking 150 rows and clicking Start launches 150 browsers.
- **F14. No "select all N matching" after a filter**, only the header checkbox for what is shown. File: `components/org.js`.

### Find a profile
- **F15. Search, a 4-way status filter, a second "org bar" (tag, group, OS, view), plus a column sort** are on two different rows (`profiles.js` `#tools` + `<cm-org-bar>`). "No proxy" and "Own proxy" filters use internal wording ("own" means "has a proxy") (`profiles.filter.own`).
- **F16. No notes, no status, no pin**, so users encode state in the profile name or tags. Notes are two clicks away in a dialog (item 1).

## 3. Final plan

Ranked by user value / effort. Only UI/UX that helps a non-technical user. "Rust" = needs backend change.

### Ranked list

| Rank | Change | User problem | Exact UI change | Files | Size | Rust? |
|---|---|---|---|---|---|---|
| 1 | **Compact default columns + column chooser** | F9 wall of columns | Default view: `#`, Name, Status, Tags, Group, Activity, Proxy (select), Country, Notes (see 4), Start + actions. Add a **Columns** `icon-btn` (`sliders` icon) in the toolbar opening a popover with checkboxes grouped as in `GROUPS` and two presets: **Simple** (default) and **All**. Persist the choice in `localStorage` key `cm.cols`. Copy-table and sorting use only visible columns. | `pages/profiles.js` | M | no |
| 2 | **First-run setup card** | F1 | Above the table when `!engine ready || !proxyCount || !profiles.length`, a dismissible `.card` with 3 numbered steps: ① Install Camoufox (button → Settings, existing `goInstall`), ② Add proxies (link → `#/proxies`, opens the import dialog), ③ Create your first profile. Steps tick off from `/api/overview` (`providerAvailable`, `proxyCount`, `profiles.length`). Dismiss stores `cm.setup.done` in `localStorage`. Replaces the bare empty state. | new `components/setup-card.js`, `index.html` (one `<script>` line), mount line in `pages/profiles.js` (owned by WP-A) | S | no |
| 3 | **Create dialog that does the right thing** | F1b, F1c, F3 | Default OS = host OS (from `navigator.platform`). Label "System to imitate" with the hint "Pick the system your accounts normally use". Proxy select defaults to the **first unused checked proxy** when one exists; with none chosen show an inline `.banner` "This profile will use your own IP address" instead of the faint hint. Footer: Cancel · Create · **Create and start**. New row is scrolled into view and flashed (2 s accent wash). Add a **Create many…** link that opens the template bulk dialog. | `pages/profiles.js` (dialog + `create()`) | S | no |
| 4 | **Notes column + pin** | F16 | Notes column (text, truncated 40 chars, tooltip with full text), double-click edits in place (`PUT /api/profiles/{id}` with `notes`), Enter saves, Esc cancels. Pin: a `star`-style `pin` toggle in the Name cell; pinned rows sort first. Workflow status pills (New/Warming/Ready/Banned) are **dropped**: tags already do this, so tell users to use a coloured tag. | `pages/profiles.js`; pin storage: `localStorage` (no backend) | S | no (pin per machine only; notes API already exists, verify `PUT` accepts `notes`) |
| 5 | **Pre-launch guard** | F1b, F11 | Row Start and bulk Start: if the profile has no proxy, or its proxy has never been checked, or the last check failed, show a small confirm dialog "No proxy: this profile will open on your real IP" / "Proxy not checked yet". Actions: **Check and start** (check, then start if OK), **Start anyway**, Cancel. Remember "don't ask again for this session". Bulk: one dialog listing the affected profiles. | `pages/profiles.js` (`act`), `components/org.js` (bulk `run('start')`) | S | no |
| 6 | **Bulk bar rework + Assign proxies in order from it** | F8, F13, F14 | Replace the 3 dropdown+Apply pairs with menu buttons: **Proxy ▾** (Choose proxy…, Assign in order, Remove proxy), **Tags ▾** (add / remove submenu), **Group ▾**. Selecting an item applies it at once (no separate Apply) with an undo toast for 6 s where possible. "Assign in order" opens the existing preview dialog from `proxies.js` pre-filled with the selected profiles. Start with more than 5 profiles shows "Start N profiles?" confirm. Add "Select all N matching" link under the header when a filter is active. | `components/org.js`, small export of the sequence dialog from `pages/proxies.js` (owned by WP-C: export `CM.components.CmAssignSeq`) | M | no |
| 7 | **Proxy import: partial save, format help, auto-check** | F5, F6, F7 | Import dialog shows the four accepted formats in a collapsible example block. Result view: "Added 47, skipped 3 duplicates, 2 lines not understood" with the bad lines listed and an editable textarea holding only the bad lines to fix and retry. After success, run Check all automatically with a progress count. Support optional `[https://rotate-url]` suffix per line. | `pages/proxies.js`; Rust: `cm-service/src/proxies.rs` (save valid lines, return `rejected` beside `created`; accept bracket suffix), `cm-api/src/proxies.rs` | M | **yes (small)** |
| 8 | **Row actions grouped** | F10, F12 | Keep Start/Stop, Edit and Delete visible. Move Export, Clone, Cookies, Extensions, Save as template into one `more` menu. Delete moves to the end of the menu and asks as today. A failed start sets a red `badge bad` "failed to start" on the Status cell with the error as tooltip, cleared on the next start. | `pages/profiles.js` (row template), `i18n` keys local to the file | S | no |
| 9 | **Merge search/filter rows** | F15 | One toolbar row: search, status `.seg` (rename "Own proxy" → "With proxy", "No proxy" → "Without proxy"), and a **Filters** popover (tag, group, OS, saved view) with a count badge. Active filters show as removable chips under the toolbar. | `components/org.js` (`cm-org-bar`), `pages/profiles.js` `#tools` | M | no |
| 10 | **Quick create presets** | F4 | In the Templates page empty state and the create dialog, seed three starter templates on first use (Browsing / Shopping / Social; just OS + start URL + WebRTC default) so "Create many" works on day one. | `pages/templates.js` | S | no (seeding via existing template POST) |
| 11 | **Copy Playwright snippet** | niche | On a running profile's `ws` cell add a `copy` icon-btn that copies a ready-to-paste Python snippet with the endpoint. | `pages/profiles.js` | S | no |

Dropped (backend-heavy or low value for the target user): MCP server, multi-window synchronizer, cross-device sync, AMO store install, workflow status pills (use tags), "Warm now" with skip-images/headless (needs an engine option; `schedules.runNow` covers the common case).

### Work packages

Each package owns a disjoint set of files. `manager/crates/cm-ui/assets/app.css` is regenerated by `manager/ui-build.sh` in every package: rebase, then re-run the build, never merge by hand (see `docs/ui-design.md` §7). New strings go in the owning page's `I18N.add` block in en **and** vi.

| WP | Items | Files owned | Rust | Depends on |
|---|---|---|---|---|
| **WP-A: Profiles table & create** (M+) | 1, 3, 4, 5 (row Start part), 8, 11 | `pages/profiles.js` only. Also adds the `<cm-setup-card/>` mount line (tag only; the component comes from WP-B, so the tag is inert until it merges). | none | none |
| **WP-B: First-run & onboarding** (S) | 2, 10 | new `components/setup-card.js`, `index.html` (add the script tag only), `pages/templates.js` (starter templates + empty-state copy) | none | none (WP-A mounts it) |
| **WP-C: Proxies** (M) | 7, plus export of the assign-in-order dialog as a component for WP-D | `pages/proxies.js`, `crates/cm-service/src/proxies.rs`, `crates/cm-api/src/proxies.rs`, `crates/cm-service/src/tests.rs` (proxy tests only) | small: partial import, bracket suffix | none |
| **WP-D: Bulk bar & filters** (M) | 6, 9, pre-launch guard bulk part of 5 | `components/org.js` only | none | uses `CM.components.CmAssignSeq` from WP-C; until it lands, keep the current Assign button as fallback behind `CM.components.CmAssignSeq ? … : …` |

Merge order: WP-C and WP-B first (both small and independent), then WP-A, WP-D. The only cross-package contracts are (1) the `CM.components.CmAssignSeq` component name (C → D) and (2) the `<cm-setup-card>` tag (B → A). Both degrade gracefully when the other side is absent, so the four can build in parallel.

Skills for the builders: follow `docs/ui-design.md` (tokens, 28px controls, sentence case, `cm-icon` only, no raw hex, check light/dark/reduced-transparency, 1440px and 760px). Add `pin` and `columns` icons only through the coordinator (`icons.js` is a shared foundation file); until then reuse `star` and `sliders`.

### Open points for the owner
1. Pinning is local (browser `localStorage`) in this plan. If pins should follow the machine/profile record, WP-A needs a small Rust field.
2. The `[rotate-url]` bracket syntax is copied from the research; I could not confirm Dolphin's exact syntax from public pages. Alternative: keep the URL out of the paste line and offer a second column in a "Name,Proxy,Rotate URL" CSV paste.
3. I did not run the app. A screenshot pass on WP-A (column default and row actions at 760px) is worth doing before merge.
