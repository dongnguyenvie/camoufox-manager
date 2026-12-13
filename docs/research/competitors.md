# Competitor Feature & UX Research

> **Scope:** Feature and UX benchmark of `camoufox-manager` against open-source and commercial anti-detect browser profile managers, with a prioritized shortlist of UX and product improvements.
> **Date:** 2026-12-13

---

## 1. Competitors Surveyed

We surveyed **11 competitors**: **5 open-source** projects (with GitHub repositories) and **6 commercial** products used as UX/feature references.

### Open-source projects

| Product | Repository / Source | Engine(s) | Architecture & Positioning |
|---|---|---|---|
| **Donut Browser** | [donutbrowser/donutbrowser](https://github.com/donutbrowser/donutbrowser) | Wayfern (Chromium fork) | AGPL-3.0 desktop app (macOS/Win/Linux); unlimited local profiles, built-in VPN/proxy protocols, MCP server + REST API, optional E2E encrypted self-hostable sync. |
| **FoxProfile** | [chienbm98/foxprofile](https://github.com/chienbm98/foxprofile) | Camoufox + `fingerprint-chromium` | Python/Flet desktop UI + FastAPI REST API + MCP server for AI agents; demographic-weighted locale/geo matching. |
| **camoufox-profile-manager** | [polyackiy/camoufox-profile-manager](https://github.com/polyackiy/camoufox-profile-manager) | Camoufox | Self-hosted web UI + native desktop installers (macOS/Win/Linux); persistent profiles and multi-user roles. |
| **CloakBrowser-Manager** | [CloakHQ/CloakBrowser-Manager](https://github.com/CloakHQ/CloakBrowser-Manager) | CloakBrowser (C++-patched Chromium) | Self-hosted React + FastAPI + Docker + noVNC remote browser dashboard; Playwright/Puppeteer ready. |
| **BotBrowser** | [botswin/BotBrowser](https://github.com/botswin/BotBrowser) | BotBrowser (Chromium core) | Electron Launcher GUI + CLI; `.enc` encrypted portable profile bundles, cancellable route/IP checks, real-time engine release tracker, CDP/Playwright/Puppeteer. |

*(Related libraries/utilities noted for context: [`apify/fingerprint-suite`](https://github.com/apify/fingerprint-suite) for programmatic JS fingerprint generation/injection, [`adryfish/fingerprint-chromium`](https://github.com/adryfish/fingerprint-chromium) for Ungoogled Chromium spoofing, and [`DedInc/camoumgr`](https://github.com/DedInc/camoumgr) for a minimal Flet Camoufox launcher.)*

### Commercial products (UX & feature reference)

| Product | Website | Positioning & Primary Strength |
|---|---|---|
| **GoLogin** | [gologin.com](https://gologin.com) | Cleanest beginner-friendly UX, 1-click quick profile, built-in Cookie Bot, inline proxy status/geo badges. |
| **AdsPower** | [adspower.com](https://adspower.com) | Power-user density: Quick Create (batch + proxy distribution), native multi-window Synchronizer, Cookie Robot, RPA, centralized Extension Hub, 30-day Trash, RBAC + audit logs. |
| **Dolphin Anty** | [dolphin-anty.com](https://dolphin-anty.com) | Media-buyer speed UX: platform presets (FB/TikTok/Google), fast bulk proxy paste with `[change-ip-url]`, inline status badges + color tags/notes, Synchronizer, Cookie Robot. |
| **Octo Browser** | [octobrowser.net](https://octobrowser.net) | High-speed desktop UX, template-driven replication, strict pre-launch proxy/geo validation, granular Client Hints/hardware flags. |
| **Multilogin** | [multilogin.com](https://multilogin.com) | Enterprise standard (Mimic/Stealthfox), strict geo/timezone consistency checks, RBAC team permissions, active session locking. |
| **Incogniton / MoreLogin** | [incogniton.com](https://incogniton.com) · [morelogin.com](https://morelogin.com) | Incogniton: built-in Cookie Collector, CSV bulk import, active session lock. MoreLogin: Synchronizer with human-like typing delays, granular RBAC, bulk Excel/TXT creation. |

---

## 2. Feature Matrix

Legend: **Have** = full first-class support · **Partial** = basic/manual or limited scope · **Missing** = not present.

| Feature | **camoufox-manager (Us)** | **Donut Browser** | **FoxProfile** | **camoufox-profile-manager** | **CloakBrowser-Manager** | **BotBrowser** | **GoLogin** | **AdsPower** | **Dolphin Anty** | **Octo Browser** | **Multilogin** | **Incogniton / MoreLogin** |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Profile creation flow** | **Have** (Name+OS modal, optional "Create & edit", template/clone/bulk) | **Have** (Local unlimited profiles) | **Have** (Engine + OS + proxy) | **Have** (Web/desktop form) | **Have** (Dashboard modal) | **Have** (`.enc` bundle + GUI) | **Have** (1-click quick + full drawer) | **Have** (Quick Create N + full tabs) | **Have** (Platform presets + quick form) | **Have** (Template-driven + quick) | **Have** (Quick + advanced wizard) | **Have** (Quick + template) |
| **Bulk create / import / export** | **Have** (Bulk create, zip export/import, xlsx/csv sheets) | **Partial** (Export/sync bundles) | **Partial** (API batch) | **Missing** | **Partial** (Docker/API) | **Partial** (`.enc` files) | **Have** (Mass create + CSV/API) | **Have** (Quick Create N + Excel/TXT import) | **Have** (Mass import + templates) | **Have** (Bulk create + export) | **Have** (API/CSV bulk) | **Have** (CSV/Excel bulk import) |
| **Proxy check & bulk import** | **Have** (Bulk paste up to 100, check IP/geo/tz, change-IP URL, fail-closed relay) | **Have** (HTTP/SOCKS/WG/VLESS + pre-launch IP/geo check) | **Have** (Auto IP/geo/locale lookup) | **Partial** (Per-profile proxy) | **Partial** (Per-profile proxy) | **Have** (Cancellable route/IP check + UDP SOCKS5) | **Have** (Bulk paste, inline check, green/red badge) | **Have** (Bulk paste, sequential/random auto-assign, proxy shop) | **Have** (Bulk paste + `[rotate_url]`, mass check, auto-assign) | **Have** (Bulk import + strict pre-launch validation) | **Have** (Bulk import + pre-launch check) | **Have** (Bulk test + auto-assign) |
| **Fingerprint presets** | **Partial** (OS pin + user-saved Templates; no built-in platform/use-case presets) | **Have** (Engine-level Wayfern profiles) | **Partial** (OS + Camoufox/Chrome) | **Partial** (OS selection) | **Partial** (C++ Chromium defaults) | **Have** (`.enc` real-device profiles) | **Have** (1-click OS/device presets) | **Have** (OS/browser presets + randomizer) | **Have** (Platform presets: FB, TikTok, Google, Crypto) | **Have** (OS + hardware templates) | **Have** (OS + Mimic/Stealthfox presets) | **Have** (OS/device presets) |
| **Tags / groups / folders** | **Have** (Multi-tags, single group, saved views) | **Partial** (Profile list/groups) | **Partial** (Tags/labels) | **Partial** (Basic list) | **Partial** (Dashboard list) | **Partial** (Folder/file list) | **Have** (Folders + tags) | **Have** (Groups + tags + custom numbers) | **Have** (Folders + color tags + status labels) | **Have** (Tags + groups) | **Have** (Groups + tags) | **Have** (Groups + tags) |
| **Search / filter / custom columns** | **Have** (Search, group/tag/OS/state filters, spreadsheet TSV copy, saved views) | **Partial** (Search) | **Partial** (Search/filter) | **Partial** (Basic search) | **Partial** (Table filter) | **Partial** (Search) | **Have** (Search, filters, custom columns) | **Have** (Search, filters, granular List Settings & row density) | **Have** (Fast filter bar + custom columns) | **Have** (Tag/status filters + columns) | **Have** (Group/tag search) | **Have** (Search + column toggle) |
| **Quick launch** | **Partial** (Row Start button; no 1-click "Quick Launch" disposable profile or pinned favorites) | **Have** (1-click launch) | **Have** (1-click launch) | **Have** (1-click launch) | **Have** (1-click noVNC/local) | **Have** (GUI + CLI `--bot-profile`) | **Have** (1-click launch + Quick Profile) | **Have** (1-click launch + batch start) | **Have** (Fast launch + batch start) | **Have** (Fast spawn + batch) | **Have** (1-click launch) | **Have** (1-click launch) |
| **Team / sharing** | **Partial** (Tailscale device sync for your own Macs; no RBAC or profile sharing) | **Partial** (Encrypted sync) | **Missing** | **Have** (Multi-user access/roles) | **Partial** (Self-hosted web auth) | **Missing** (`.enc` file sharing) | **Have** (Workspaces + permissions) | **Have** (Granular RBAC + audit logs) | **Have** (Team roles + instant profile transfer) | **Have** (Team workspaces + tags) | **Have** (RBAC + active session lock) | **Have** (RBAC + active session lock) |
| **Cookies import / export** | **Have** (JSON + Netscape paste/file, merge/replace) | **Have** (Per-profile cookies) | **Have** (JSON/Netscape) | **Partial** (Session persistence) | **Partial** (Session persistence) | **Partial** (Profile state) | **Have** (JSON/Netscape + Cookie Bot) | **Have** (Drag-drop bulk JSON/Netscape + Cookie Robot) | **Have** (Bulk JSON/Netscape + Cookie Robot) | **Have** (JSON/Netscape import/export) | **Have** (JSON/Netscape) | **Have** (JSON/Netscape + Cookie Collector) |
| **Automation / API / MCP** | **Have** (REST API, CLI, Playwright WS, agent leases; **Missing** MCP server) | **Have** (REST API, Playwright/Puppeteer/Selenium, **MCP server**) | **Have** (FastAPI REST, **MCP server**) | **Partial** (REST/web) | **Have** (Playwright/Puppeteer) | **Have** (Playwright/Puppeteer/CDP) | **Have** (REST API, Puppeteer/Playwright) | **Have** (Local API, RPA no-code, Playwright/Puppeteer) | **Have** (Local API, Scenario/RPA, Playwright/Puppeteer) | **Have** (Local API, Playwright/Puppeteer) | **Have** (REST API, Selenium/Playwright/Puppeteer) | **Have** (REST API, Selenium/Puppeteer) |
| **Sync** | **Have** (Mac-to-Mac over Tailscale with chunked resumable diff & conflict UI) | **Have** (Optional E2E encrypted self-hostable sync server) | **Missing** | **Partial** (Centralized server storage) | **Partial** (Centralized Docker server) | **Missing** | **Have** (Cloud sync) | **Have** (Cloud sync) | **Have** (Cloud sync) | **Have** (Cloud sync) | **Have** (Cloud sync) | **Have** (Cloud sync) |
| **Scheduling / warm-up** | **Have** (Cron/interval Warm URLs + Refresh browser; no headless/no-images warm-up toggle) | **Missing** | **Missing** | **Missing** | **Missing** | **Missing** | **Partial** (Manual Cookie Bot) | **Have** (Cookie Robot + RPA scheduled tasks, headless & no-image mode) | **Have** (Cookie Robot + Scenarios, headless & no-image mode) | **Partial** (API scripts) | **Partial** (API scripts) | **Partial** (Incogniton Cookie Collector) |
| **Extensions** | **Have** (Manage extensions & attach per profile; **Missing** bulk attach/store URL) | **Have** (Per-profile extensions) | **Partial** (Per-profile) | **Partial** (Per-profile) | **Partial** (Per-profile) | **Partial** (Chromium flags) | **Have** (Per-profile + Chrome Web Store) | **Have** (Centralized Extension Hub: upload once, bulk toggle) | **Have** (Centralized extension manager) | **Have** (Per-profile + bulk) | **Have** (Per-profile) | **Have** (Per-profile) |
| **Notes & custom statuses** | **Partial** (Notes field in edit dialog; **Missing** inline table preview/edit & custom workflow status) | **Partial** (Profile metadata) | **Partial** (Notes) | **Partial** (Notes) | **Missing** | **Missing** | **Have** (Notes column + inline edit) | **Have** (Notes column + inline edit + platform status) | **Have** (Color-coded inline notes, custom icons, status labels) | **Have** (Descriptions field + tags) | **Have** (Notes + tags) | **Have** (Notes + status) |
| **Status / health / diagnostics** | **Have** (Engine status, running/crashed/leased, proxy check, Doctor report, Bell notifications) | **Have** (Pre-launch IP/geo check) | **Have** (IP/geo check) | **Partial** (Basic status) | **Partial** (Container status) | **Have** (Route check + engine release tracker) | **Have** (Proxy health + running state) | **Have** (Last-opened timestamp, IP status, running state) | **Have** (Proxy health + working status) | **Have** (Strict pre-launch validation) | **Have** (Session lock + health) | **Have** (Session lock + status) |
| **Onboarding** | **Partial** (Engine-missing banner + 1-click install; no first-run checklist or sample profile) | **Partial** (Desktop install) | **Partial** (README setup) | **Partial** (Docker/installer) | **Partial** (Docker compose) | **Partial** (GUI release tracker) | **Have** (Clean guided wizard + default sample) | **Partial** (Dense UI, tooltips) | **Have** (Quick-start presets) | **Partial** (Minimalist) | **Partial** (Guided docs) | **Partial** (Setup wizard) |
| **Multi-window Synchronizer** | **Missing** | **Missing** | **Missing** | **Missing** | **Missing** | **Missing** | **Missing** (API/RPA only) | **Have** (Native controller-to-child mouse/key mirror) | **Have** (Native media-buyer synchronizer) | **Missing** | **Missing** | **Have** (Incogniton Win; MoreLogin w/ typing delay) |
| **Trash / recovery** | **Have** (Configurable retention 7d default, restore, purge, empty) | **Missing** | **Missing** | **Missing** | **Missing** | **Missing** | **Have** (Trash) | **Have** (30-day Recycle Bin) | **Have** (Trash) | **Have** (Trash) | **Missing** / limited | **Partial** (Backup/restore) |

---

## 3. Where Competitors Do Better (UX & Workflow Deep-Dive)

Below are the areas where `camoufox-manager` is **missing** a capability or **more friction-heavy** than top competitors, detailing how the best-in-class product makes it effortless for an end user.

### 3.1 Quick Profile Creation & Platform Presets
- **Our current UX (`profiles.js`):** Clicking **New profile** opens a dialog asking for Name, OS, and optional Proxy; or users can open Bulk Create / Templates separately. There are no built-in use-case/platform presets (e.g., E-commerce, Social/Ads, General Scraping) and no 1-click "Quick Create N profiles" split-action.
- **Best-in-class UX:**
  - **GoLogin** ([gologin.com](https://gologin.com)): Offers a 1-click **Quick Profile** that immediately generates a randomized, consistent fingerprint with sensible defaults and drops the user straight into the list—zero modal friction.
  - **AdsPower** ([adspower.com](https://adspower.com)): Places **Quick Create** right beside **New Profile**; users enter a count (`N`), pick a template or OS, and choose how to distribute proxies (sequential / random / unused-only) in a single step.
  - **Dolphin Anty** ([dolphin-anty.com](https://dolphin-anty.com)): Provides platform presets (Facebook, TikTok, Google, Crypto) that pre-configure start URLs, recommended WebRTC/canvas defaults, and starter tags.

### 3.2 Inline Notes, Custom Account Statuses & Pinning
- **Our current UX (`profiles.js`, `profile-form.js`):** Notes (`f.notes`, up to 2000 chars) are buried inside the **Edit Profile → General** dialog. The spreadsheet table shows `status` (Running / Stopped / Crashed) and `tags`, but has no inline notes preview/popover, no custom workflow status (e.g., *New*, *Warming*, *Ready*, *Banned*), and no way to **Pin** high-priority profiles to the top of the table.
- **Best-in-class UX:**
  - **Dolphin Anty** ([dolphin-anty.com](https://dolphin-anty.com)): Displays a dedicated **Notes** column with inline click-to-edit popovers and color-coded **Status** pills (*New*, *Active*, *Ban*) editable directly from the table row without opening a full settings dialog.
  - **AdsPower** ([adspower.com](https://adspower.com)): Shows `lastOpenedAt` timestamps and inline-editable notes/status in the list view, plus customizable column visibility and row density in **List Settings**.

### 3.3 Proxy Paste Ergonomics & Auto-Assignment
- **Our current UX (`proxies.js`, `docs/proxies.md`):** Supports pasting up to 100 proxies (`host:port`, `scheme://user:pass@host:port`, `host:port:user:pass`) with an all-or-nothing validation before saving, and a separate **Assign** dialog. It does not parse an inline change-IP URL appended to a proxy line, nor does it offer "auto-assign unused proxies to N selected profiles" in one click.
- **Best-in-class UX:**
  - **Dolphin Anty** ([dolphin-anty.com](https://dolphin-anty.com)): Recognizes inline change-IP URLs appended in brackets (`host:port:user:pass[https://rotate.example/...]`) during bulk paste, and allows partial import (saving valid lines while highlighting only invalid lines to fix).
  - **AdsPower** ([adspower.com](https://adspower.com)): Lets users bulk-select profiles → **Assign proxies → Auto-match unused / Round-robin**, eliminating manual 1-by-1 mapping.

### 3.4 Warm-Up ("Cookie Robot") Bandwidth & Headless Ergonomics
- **Our current UX (`schedules.js`, `docs/scheduling.md`):** Already has a strong **Warm** schedule action (visits a URL list, stays N seconds with light scrolling, then closes). However, it lacks a 1-click **"Warm now"** button on a profile row/bulk bar, and has no option to **skip images/media** or **force headless** per warm-up run to save proxy bandwidth and CPU.
- **Best-in-class UX:**
  - **AdsPower / Dolphin Anty / GoLogin** ([adspower.com](https://adspower.com), [dolphin-anty.com](https://dolphin-anty.com), [gologin.com](https://gologin.com)): Expose a **Cookie Robot** directly in the profile row/bulk menu. Users paste URLs (or pick a starter pack), toggle **Disable images** (saves residential proxy GBs) and **Headless/Background**, and run immediately without creating a recurring schedule.

### 3.5 Centralized Extension Hub & Bulk Attachment
- **Our current UX (`templates.js`, `docs/transfer.md`):** Extensions can be added and attached to profiles, but managing them across 50+ profiles or installing directly from a Mozilla Add-ons (AMO) URL/XPI drag-and-drop is less streamlined than commercial extension hubs.
- **Best-in-class UX:**
  - **AdsPower** ([adspower.com](https://adspower.com)): Uses a dedicated **Extensions** hub where you upload an extension once (or paste a store URL) and toggle **"Apply to all / selected profiles"** or **"Include in template"** in one place, with clear visual badges showing which profiles have it active.

### 3.6 AI Agent Integration (MCP Server)
- **Our current UX (`settings.js`, `docs/settings-api-cli.md`):** Has an excellent local REST API, CLI (`camoufox-manager`), API keys, and **agent leases** (`leased by {holder}`), which is already ahead of most commercial tools. However, it does not ship a **Model Context Protocol (MCP)** server binary/subcommand for plug-and-play use with Claude, Cursor, or other coding/browser agents.
- **Best-in-class UX:**
  - **Donut Browser** ([donutbrowser/donutbrowser](https://github.com/donutbrowser/donutbrowser)) & **FoxProfile** ([chienbm98/foxprofile](https://github.com/chienbm98/foxprofile)): Ship a built-in MCP server that exposes `list_profiles`, `start_profile`, `stop_profile`, `get_ws_endpoint`, and `check_proxy` directly to AI clients with zero glue scripts.

### 3.7 First-Run Onboarding & Empty States
- **Our current UX (`profiles.js`, `settings.js`):** Shows an engine-missing banner with a 1-click **Install Camoufox** button and an empty-state CTA (**New profile**). However, new users still have to discover on their own how to: (1) install Camoufox, (2) add & check a proxy, (3) create a profile, and (4) verify fingerprint/geo before opening an account.
- **Best-in-class UX:**
  - **GoLogin** ([gologin.com](https://gologin.com)): Greets new users with a concise 3-step checklist / sample profile so they can test a live browser launch within 60 seconds of installing.

### 3.8 Multi-Window Synchronizer (Manual Bulk Farming)
- **Our current UX:** Not present. Users running manual actions across 5–10 profiles must either write Playwright scripts or click through windows one by one.
- **Best-in-class UX:**
  - **AdsPower / MoreLogin** ([adspower.com](https://adspower.com), [morelogin.com](https://morelogin.com)): Provide a **Synchronizer** window where one "main" browser window mirrors mouse clicks, scrolls, and typing (with optional human-like random delay in MoreLogin) to selected child windows. *(Note: harder on macOS Accessibility/Firefox than Windows Chromium, so effort is Large.)*

### 3.9 Last-Opened Timestamp & Fingerprint/Geo Pre-Launch Guard
- **Our current UX (`profiles.js`):** Shows running/stopped/crashed and proxy geo, but does not surface **Last opened** (relative time, e.g. `2h ago`) in the table or a soft pre-launch warning when a profile's assigned proxy failed its last check or hasn't been checked yet.
- **Best-in-class UX:**
  - **Octo Browser / AdsPower** ([octobrowser.net](https://octobrowser.net), [adspower.com](https://adspower.com)): Show `Last opened` in the profile table and validate proxy health/geo before launch so users don't accidentally burn an account on a dead or mismatched IP.

---

## 4. Prioritized Improvement Shortlist

Ranked by **User Value / Effort** (highest ROI first). Sizes: **S** = 1–2 days, **M** = 3–5 days, **L** = 1–2+ weeks.

| Rank | Improvement | What & Why | Inspired By | Size | Pages / Files Touched |
|---|---|---|---|---|---|
| **1** | **Inline Notes, Workflow Status & Pinning in Profile Table** | Add an inline-editable **Notes** popover, a custom **Workflow Status** pill (*New*, *Warming*, *Ready*, *Banned*), and a **Pin** toggle to keep priority profiles at the top of the table—eliminating modal round-trips for daily operators. | Dolphin Anty, AdsPower | **S** | `pages/profiles.js`, `components/org.js`, `i18n.js`, `cm-core`, `cm-store`, `cm-api` |
| **2** | **Last-Opened Timestamp & Stale-Proxy Launch Warning** | Track and display `last_opened_at` (`2h ago`) in the spreadsheet table, and show a non-blocking confirmation/badge if the assigned proxy is unchecked or failed its last check before launch. | AdsPower, Octo Browser, BotBrowser | **S** | `pages/profiles.js`, `pages/proxies.js`, `i18n.js`, `cm-store`, `cm-service` |
| **3** | **1-Click "Warm Now" (Cookie Robot) with No-Images & Headless Toggles** | Expose an immediate **Warm now** action on profile rows and the bulk bar (reusing the existing scheduler's Warm runner) with **Skip images** (saves proxy GBs) and **Headless** toggles—no need to create a cron schedule for one-off warming. | AdsPower, Dolphin Anty, GoLogin | **S** | `pages/profiles.js`, `pages/schedules.js`, `components/org.js`, `cm-service`, `cm-engine-camoufox` |
| **4** | **Proxy Paste `[change-ip-url]` & Partial-Save Import** | Support optional `[https://rotate-url]` suffix on pasted proxy lines, and allow importing valid lines while listing invalid lines separately instead of rejecting the entire batch. | Dolphin Anty | **S** | `pages/proxies.js`, `i18n.js`, `cm-service`, `cm-api` |
| **5** | **Auto-Assign Unused Proxies in Bulk** | Add an **Auto-assign unused proxies** mode (sequential or random) to the Bulk Bar and Quick Create so 50 profiles can be paired with 50 fresh proxies in one click. | AdsPower, Dolphin Anty | **S** | `components/org.js`, `pages/proxies.js`, `pages/profiles.js`, `cm-service` |
| **6** | **Quick Create (`N` Profiles) + Built-in Use-Case Presets** | Add a split **Quick Create** option next to **New profile** (count `N`, OS, optional preset like *E-commerce*, *Social/Ads*, *Scraper*, plus auto-proxy) to spin up ready-to-use batches in seconds. | AdsPower, Dolphin Anty, GoLogin | **M** | `pages/profiles.js`, `pages/templates.js`, `i18n.js`, `cm-service` |
| **7** | **First-Run Onboarding Checklist** | Replace the bare empty state on Profiles with a dismissible 3-step setup card: (1) Install Camoufox, (2) Add & check a proxy, (3) Create & test your first profile—cutting time-to-first-launch for new users. | GoLogin | **S** | `pages/profiles.js`, `pages/settings.js`, `i18n.js` |
| **8** | **Built-in MCP Server (`camoufox-manager mcp`)** | Expose existing profile/proxy/lease/WS-endpoint APIs as a local stdio/SSE **Model Context Protocol (MCP)** server so Claude, Cursor, and AI agents can launch and control isolated profiles with zero wrapper code. | Donut Browser, FoxProfile | **M** | `apps/camoufox-manager`, `cm-service`, `pages/settings.js`, `docs/settings-api-cli.md` |
| **9** | **Bulk Extension Attachment & AMO/XPI Drop-In** | Add a **Bulk attach/detach extensions** action from the Extensions list and Bulk Bar, plus drag-and-drop `.xpi` / folder upload with clearer status badges per profile. | AdsPower, Dolphin Anty | **M** | `pages/templates.js`, `components/org.js`, `pages/profiles.js`, `cm-service` |
| **10** | **Copy-to-Clipboard Playwright / Puppeteer Snippet per Running Profile** | Alongside the raw `ws://...` endpoint on running profiles, offer a 1-click **Copy Playwright snippet** (Python & JS) pre-filled with the profile's endpoint and lease header. | BotBrowser, FoxProfile | **S** | `pages/profiles.js`, `i18n.js` |
| **11** | **Cross-Platform Device Sync (macOS ↔ Windows)** | Extend Tailscale device sync beyond Mac-to-Mac to support Windows/Linux peers (syncing cookies, notes, proxies, and settings while handling OS-pinned fingerprint compatibility warnings cleanly). | Donut Browser (E2E sync), GoLogin | **L** | `pages/devices.js`, `components/sync.js`, `cm-sync`, `docs/sync.md` |
| **12** | **Multi-Window Synchronizer (Experimental)** | Mirror clicks/scrolls/keystrokes from a designated controller Camoufox window to selected child profiles (with optional randomized typing delay) via Playwright/OS input events for manual multi-account workflows. | AdsPower, MoreLogin, Dolphin Anty | **L** | `pages/profiles.js`, `cm-engine-camoufox`, `cm-service`, `cm-api` |
