# UI design: macOS-style rework

Status: phase 1 (design and shared foundation) is done on branch `ui-rework`. Pages are reworked next, one worker per page.

- Interactive mockup: https://claude.ai/artifact/3XPAJrWPYdAwxNeRxoH83N (source: `docs/ui-rework/mockup.html`, built from the real tokens and icons)
- Screenshots of the real app on the new foundation: `docs/ui-rework/profiles-light.png`, `docs/ui-rework/profiles-dark.png`
- Foundation code: `manager/crates/cm-ui/assets/input.css` (tokens and classes), `components/icons.js`, `components/{sidebar,page,table,dialog,fields,toast}.js`, `index.html`
- Build: `manager/ui-build.sh` regenerates `app.css`. Commit `app.css` together with your change. The build only sees classes that appear literally in `index.html`, `*.js`, `components/*.js` and `pages/*.js`, so never build class names from string pieces.

## 1. Principles

1. **Translucent chrome, solid content.** The sidebar, toolbar, popovers, dialogs and toasts use frosted materials. Content you read or edit (tables, inputs, cards) stays on solid surfaces, so text contrast never depends on what is behind it.
2. **Quiet by default.** Use hairline borders, soft shadows and one accent colour. Colour means state: green is running or ok, amber is a warning, red is an error or a destructive action.
3. **Dense like a desktop app.** Controls are 28px tall and body text is 13px. This is a tool for power users who manage many profiles.
4. **Our own icons.** Every icon is a hand-drawn inline SVG from `icons.js`. Do not use emoji or unicode glyphs as icons (✓ ✗ ⟳), and do not load an icon font.

## 2. Tokens

All tokens are CSS variables on `:root` in `input.css`. Tailwind exposes them through `@theme inline`, so `bg-panel`, `text-muted`, `rounded-m` and so on follow the theme. Use the token class or `var(--x)`. Never write a raw hex colour in a page.

### Colour

| Token (CSS var → Tailwind) | Light | Dark | Use |
|---|---|---|---|
| `--desktop` (html background) | soft blue/lilac gradient on #eceef2 | the same gradient at night on #141518 | what the glass blurs against |
| `--bg` → `bg-bg` | #f3f4f7 | #1b1c20 | content area, drawn at 70% (`bg-bg/70`) |
| `--panel` → `bg-panel` | #fff | #232428 | cards, table cells, inputs |
| `--panel-2` → `bg-panel2` | #f1f2f5 | #2c2d32 | recessed: segmented track, search field, list rows |
| `--line` → `border-line` | black 9% | white 9% | hairlines |
| `--line-strong` → `border-line2` | black 16% | white 17% | hovered borders, off switch |
| `--row-hover` → `bg-hover` | black 2.8% | white 3.5% | hover on rows and plain buttons |
| `--text` → `text-ink` | #1d1d1f | #f2f2f4 | body text |
| `--muted` → `text-muted` | #5e6170 | #a4a6b0 | labels, secondary text |
| `--faint` → `text-faint` | #8e919c | #74767f | hints, placeholders, empty values (only for non-essential text) |
| `--accent` → `bg-accent` | #0a6cf0 | #3b8cff | primary buttons, selection, focus, active nav |
| `--accent-2` → `bg-accent2` | accent 11% | accent 20% | tinted chips, the Start button in rows |
| `--ok` / `--warn` / `--bad` | #1f9d55 / #a3650a / #e0372f | #34c46b / #f0b350 / #ff5a52 | state |
| `--warn-bg` → `bg-warnbg` | amber 16% | amber 14% | warning banner |

### Materials (translucency)

| Class | Tint (light / dark) | Blur | Where |
|---|---|---|---|
| `.mat-sidebar` | `--mat-sidebar` 236,238,243 at 72% / 38,39,44 at 62% | `--blur-l` 40px | sidebar |
| `.mat-toolbar` | 250,250,252 at 72% / 34,35,40 at 70% | `--blur-m` 24px | page toolbar, sticky table headers (`--blur-s` 12px) |
| `.mat-panel` | white at 74% / 40,41,46 at 70% | 24px | floating cards over content (e.g. bulk bar) |
| `.mat-popover` | 252,252,254 at 82% / 44,45,50 at 80% | 40px | dialogs, dropdown menus, bell panel, toasts |
| `.mat-hud` | dark at 78–82% | 24px | rare dark overlays (progress HUD) |
| `.scrim` | `--scrim` black 22% / 42% + 2px blur | — | behind dialogs |

Every material adds `saturate(180%)` (`--sat`). Glass surfaces also get `--highlight`, a 0.5px inner top light.

**Reduced transparency.** Under `@media (prefers-reduced-transparency: reduce)`, or `<html data-transparency="reduce">`, every `--mat-*` becomes an opaque panel colour and every blur becomes 0. Always draw glass with these classes or variables so this fallback keeps working.

### Radius

`--r-xs` 5px (`rounded-xs`: badges, in-cell buttons) · `--r-s` 7px (`rounded-s`: buttons, inputs, nav items) · `--r-m` 10px (`rounded-m`: banners, grouped lists) · `--r-l` 14px (`rounded-l`: cards, tables, toasts) · `--r-xl` 18px (`rounded-xl`: dialogs).

### Shadow

`--shadow-1` → `shadow-soft` (buttons, cards) · `--shadow` → `shadow-card` (raised panels) · `--shadow-3` → `shadow-pop` (dialogs, popovers). Each starts with a 0.5px ring, which works as the border on glass. `--focus` is a 3.5px ring in the accent colour at 40%.

### Spacing

The scale is Tailwind's 4px base. The page gutter is 20px (16px under 640px). The gap between toolbar controls is 10px (`gap-2.5`), between form fields 12px (`gap-3`), and between page sections 12–16px. Controls are 28px tall (`h-7`), small ones 24px (`h-6`), table rows 36px (list rows about 38px), the toolbar 52px and the sidebar 220px (60px under 768px).

### Type

- Font stack: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable Text", "Segoe UI", system-ui`. Mono: `ui-monospace, "SF Mono", Menlo, Consolas`.
- Sizes: page title 15px/600 · dialog title 14.5px/600 · body and controls 13px · table 12.5px · labels 12px/500 · hints 11.5px · group headers 10.5–11.5px/600.
- Use sentence case everywhere, with no uppercase tracking (the old uppercase table headers are gone). Use `tabular-nums` for counts and numbers.

## 3. Components

| Piece | Classes / component | Rules |
|---|---|---|
| Sidebar | `<cm-sidebar>` | Glass. The active item is filled with the accent and has white text and icon. Inactive icons are accent-tinted and their text is ink. Appearance switch (auto/light/dark, saved in `localStorage cm.theme`, applied as `<html data-theme>`), language, host. It collapses to icons under 768px. |
| Toolbar | `<cm-page>` | The glass header holds the title, a count `badge` and an optional `subtitle`, then `#tools` (search, segmented filter), a spacer, `#actions`, and the bell. One `btn-primary` at most, placed last. Secondary actions use `.btn`, or `.icon-btn` with a `title` when space is tight. |
| Buttons | `.btn`, `.btn-primary` (= `.btn-start`), `.btn-danger` (= `.btn-stop`), `.btn-plain`, `.btn-sm`, `.btn-lg`, `.icon-btn` (`.danger`, `.on`) | 28px tall, 7px radius, 13px/500. Use the primary button for one action per view. Danger is only for confirming destructive actions inside a dialog. A row's trash button uses `icon-btn danger`. A busy button shows `<span class="spin">` and is disabled. |
| Segmented | `.seg > button.on`, or `<cm-segmented v-model :options>` | For 2–5 exclusive choices (filters, tabs in a dialog). Set `aria-pressed`. |
| Inputs | `.input` (+ `.mono`), `select.input`, `textarea.input`, `.search` | 28px, solid panel, hairline border. Focus shows an accent border and the `--focus` ring. Selects use our up/down chevron. Wrap fields in `<cm-field label hint error>`. |
| Switch | `<cm-switch v-model label>` | 30×18, accent when on, `role="switch"`. |
| Table (list) | `<cm-table :columns :rows empty empty-icon loading plain>` | Sits inside a card unless `plain`. Glass sticky header in sentence case, zebra rows, hover. Loading shows 3 skeleton rows. The empty state is `<cm-empty>`, or the `#empty` slot. |
| Table (spreadsheet) | `.grid-tbl` (profiles only) | 36px rows, zebra, sticky `#`/name/actions columns. The Start button is tinted (`accent-2`) and the Stop button is tinted red. The selected cell gets an accent wash and `.cur` an accent ring. |
| Dialog / sheet | `<cm-dialog :open title icon width busy>` | Glass popover, 18px radius, scrim, pop-in animation. Focus goes to the first field on open and back to the opener on close. Esc and a click outside close it unless `busy`. The footer is right-aligned: Cancel, then the primary button. Long forms scroll inside (`max-h-[68vh] overflow-auto`) and split into a `.seg` of sections. |
| Toast | `toast(msg, err)` | Glass, bottom right, green check or red ×, close button, `aria-live`. Shown 3 s, or 6.5 s for an error. |
| Badge | `.badge` + `.ok` / `.warn` / `.bad` / `.accent` | 18px, for row states (own/none, crashed, template). |
| Chip | `.chip` + `.dot` | Status summaries in the toolbar. `.dot.bg-ok.animate-pulse-ring` means live. |
| Banner | `.banner` (warn), `.banner.info`, `.banner.bad` | Page-level problems, placed above the content with an `alert`/`info` icon. |
| Grouped list | `.section-title` + `.kv` + `.kv-row` | Settings rows in the style of macOS System Settings. |
| Empty state | `<cm-empty icon title body>` + slot for buttons | Every list with no data. Say what to do next, with a primary action. |
| Card | `.card` | Solid surface with a hairline and a soft shadow. |

### Icons

`<cm-icon name size stroke>`. Every icon is drawn on a 24×24 grid with a 2px margin, a 1.5 stroke (pass `:stroke` to change it), round caps and joins, and `currentColor`. Dots are zero-length paths drawn with a heavier stroke. Default sizes: 16 in buttons and the toolbar, 15 in table row actions, 17 in the sidebar, 22–24 in empty states. `CM.ICON_NAMES` lists them all.

The 79 icons in the set:

- Navigation: users, user, network, globe, layers, calendar, devices, settings, sliders, sidebar
- Actions: plus, minus, x, check, search, filter, sort, refresh, sync, play, stop, pause, pencil, trash, restore, copy, duplicate, download, upload, share, external, link, more, more-v, chevron-down, chevron-up, chevron-left, chevron-right, chevron-updown, arrow-right
- Objects: folder, file, log, terminal, cookie, puzzle, star, tag, key, lock, shield, fingerprint, monitor, cpu, wifi, cloud, database, archive, grid, list, table, chart, tools, mail
- Status: alert, info, help, check-circle, x-circle, bell, clock, history, bolt, eye, eye-off, sun, moon, auto, dot

To add an icon, draw it in the same style and add it to `ICONS` in `icons.js`. That file is the only place for icons, so add it there in your own commit to keep page workers from conflicting.

## 4. Dark mode

- By default the UI follows the system (`prefers-color-scheme`). `<html data-theme="light|dark">` pins a theme. An inline script in `index.html` applies the saved choice before the first paint, and the sidebar switch changes it.
- Dark tokens are defined twice: under the media query (guarded by `:not([data-theme="light"])`) and under `[data-theme="dark"]`. Change both together.
- Don't use `dark:` Tailwind variants, which follow only the media query. Use tokens, which follow both.
- Tinted fills use `color-mix(... var(--x) N%, transparent)` or Tailwind's `/N` opacity on token colours, so they work on both themes.

## 5. Accessibility

- Contrast: `ink` on `panel` is above 15:1 in both themes, and `muted` on `panel` is about 6:1 (light) and 7:1 (dark). `faint` is about 3.2:1, so use it only for placeholders, hints and empty markers, never for information someone needs. White on `accent` is 4.6:1 in light mode. Text on glass is checked against the most opaque tint.
- Focus: every interactive element shows `--focus` through `:focus-visible`. Never use `outline: none` without a replacement. Dialogs move focus into themselves and return it on close.
- Icon-only buttons need a `title`, and `aria-label` when the title isn't descriptive. SVGs are `aria-hidden`.
- Motion: everything animated is turned off under `prefers-reduced-motion`.
- Transparency: see the reduced-transparency fallback in §2.
- Hit targets: 28px controls (24px only inside dense table rows), with at least 2px gaps between row actions.

## 6. Compatibility of the foundation (what did not change)

- All existing class names still exist (`btn`, `btn-start`, `btn-stop`, `icon-btn`, `row-acts`, `spin`, `chip`, `dot`, `input`, `search`, `banner`, `section-title`, `kv`, `kv-row`, `list-tbl`, `skel`, `grid-tbl` and its cell classes), and so do all Tailwind colour names (`bg-panel`, `text-faint`, `bg-accent2`, `bg-warnbg` …).
- Component props are a superset of the old ones: `cm-page` (+`subtitle`), `cm-table` (+`empty-icon`, `plain`, `#empty` slot; it now draws its own card, so drop an outer card wrapper when you rework a page), `cm-dialog` (+`icon`, default width 400), `cm-field`, `cm-switch`, and the `toast()` signature. New: `cm-empty`, `cm-segmented`, `CM.theme`, `CM.ICON_NAMES`.
- Every icon name in use before is still present (`devices` and `log` were missing before and now exist).

## 7. Per-page implementation checklist

Each worker owns only the files in their row. Shared files (`input.css`, `icons.js`, the six foundation components, `index.html`, `app.js`, `i18n.js`) are off limits during page work. If you need a new shared class or icon, ask the coordinator, or put page-local styles in Tailwind utilities inside your own file. Run `manager/ui-build.sh` and commit `app.css`, which will conflict between workers: resolve it by re-running the build after a rebase, never by hand.

Common to every page:
- [ ] Toolbar: title + count via `cm-page`, search as `.search` in `#tools`, filters as `.seg` or `<cm-segmented>`, one `btn-primary` last in `#actions`, rare actions as `.icon-btn` with a `title`.
- [ ] Replace text glyphs used as icons (✓ ✗ ⟳ ▸ …) with `<cm-icon>`.
- [ ] Lists: `<cm-table>` (it draws the card) with `empty-icon`, and a `<cm-empty>` with a primary action when there is no data.
- [ ] Remove hard-coded colours, `uppercase tracking-*` headers and `rounded-xl/lg` literals. Use tokens and `rounded-s/m/l`.
- [ ] Dialogs: pass `icon`, use the footer order Cancel then primary, and put danger only on confirmations.
- [ ] Check light, dark and reduced transparency, at 1440px and at 760px wide.
- [ ] Keep every `t()` key. Add new strings in both en and vi.

| Page / component | Files (owner) | Checklist |
|---|---|---|
| **Profiles** | `pages/profiles.js` | Keep `.grid-tbl`. Toolbar: move Copy table / Refresh / Trash to `.icon-btn`, keep chips (engine, proxies, running) and New profile as primary. Filter group → `.seg`. Status cell: dot + text, crashed as `badge bad`. Type cell: `badge ok` "own" / `badge warn` "none". Check proxy button: `⟳` → `<cm-icon name="refresh">`. Yes/no cells: ✓ ✗ → `check` / `minus` icons. Row actions stay `row-acts`. Create dialog: `icon="user"`. Delete: `icon="trash"`. Trash dialog list rows → `.kv` style with `restore` icons. Engine banner keeps `.banner`. |
| Profile form | `components/profile-form.js` | A 680px dialog with `icon="sliders"`. Split the fieldsets with a `.seg` (General · Fingerprint · Network · Advanced) or keep a scroll with `section-title` headers. Fingerprint summary as a grouped list (see mockup). Booleans via `cm-switch`. Regenerate is a `btn-sm` with a `refresh` icon. |
| Org (tags, groups, views, bulk) | `components/org.js` | Org bar: selects + Save view + `btn-plain` "Tags & groups" with `tag` icon. Bulk bar: floating `.mat-panel rounded-l` above the table, showing the count and actions. Tags as pill badges tinted from the tag colour via `color-mix`. Manage dialog: `.kv` rows. |
| Sheets (import/bulk create/export) | `components/sheets.js` | Toolbar buttons with `upload`/`plus`/`download` icons (or fold them into one `more` menu). Preview table → `.list-tbl` in a card. Errors → `.banner.bad`. |
| Transfer (export/clone) | `components/transfer.js` | Dialogs with `icon="download"` / `icon="duplicate"`. Progress as an inline bar on accent. |
| Cookies | `components/cookies.js` | Dialog `icon="cookie"`, mono textarea, Copy/Import buttons with icons. |
| Templates dialogs | `pages/templates.js` (cm-tpl-dialogs) | Owned by the Templates worker. |
| **Proxies** | `pages/proxies.js` | `<cm-table>` with status dot + latency, country flag + name, type `badge`. Add/paste dialog with mono textarea. Check-all as an `icon-btn` with `refresh`. Empty state: `network` icon + "Add proxy". |
| **Templates** | `pages/templates.js` | Card grid or table of templates: name, OS badge, extension count with `puzzle`. Star/save template dialogs (`icon="star"`), extension dialogs (`icon="puzzle"`). Empty state: `layers`. |
| **Schedules** | `pages/schedules.js` | Table of schedules with a `cm-switch` for enabled, next run with a `clock` icon, `history` for the run log. Editor dialog `icon="calendar"`, days as a `.seg`. Empty state: `calendar`. |
| **Devices** | `pages/devices.js`, `components/sync.js` | Device list as cards or a table with `devices`/`monitor` icons, online dot, last-sync time. Pairing key dialog `icon="key"` with Copy (`copy` → `check` for 1.5 s). Sync status as chips. Tailscale reachability as a `.banner.info`. |
| **Settings** | `pages/settings.js`, `components/doctor.js` | Every section is `section-title` + `.kv` (System Settings style), with `cm-switch` for booleans. Engine install row with progress, and log via the `log` icon. Doctor: list of checks with `check-circle` / `alert` / `x-circle` icons in ok/warn/bad colours, plus a Copy report button. API key rows with `key` + `copy`. |
| Bell (notifications) | `components/bell.js` | Owned by whoever takes Settings (or a separate small task). Panel → `.mat-popover rounded-l`, items with state icons, unread dot on the bell `icon-btn`. |
