---
name: tone-ui
description: Build, restyle, migrate, and audit user interfaces with the Tone UI design system (Radix Sand neutrals, Pure Ink monochrome, OKLCH accents, Apple G2 squircle corners, overlay-only glass) for React 19 + Tailwind v4 + Base UI, Vue 3, vanilla HTML/CSS, Svelte, and native token bridges. Use this skill whenever the user mentions Tone UI, tonenote, TN-BRAND-111, "tone-ui", --tone-* tokens, .tone-app, ToneButton/ToneCard or any Tone* component, tone.mjs, or TONE-001 to TONE-024 audit rules, and also when they ask for a calm, restrained, warm-neutral, "not AI-looking" UI, want to remove AI-slop styling (eyebrow labels, pastel badges, purple gradients, glow, filler subtitles), or want a design-system compliance audit, even if they never name Tone UI explicitly.
---

# Tone UI

Tone UI is an MIT-licensed, pure-static design system. One token schema generates CSS layers, Tailwind v4 bindings, shadcn theme variables, W3C DTCG tokens, Figma variables, SwiftUI, Jetpack Compose, and WeChat Mini Program styles. Its charter: **simple, not simplistic; restrained, not loud.**

Source repo: https://github.com/realchendahuang/tonenote (design source of truth: `registry/systems/brands/tone/`). Live docs and registry: https://tonenote.chendahuang.com.

## How to use this skill

1. Identify the task type below and follow that workflow.
2. Pull only the context the task needs (see Progressive disclosure). Never paste full `tokens.css` or full component source into context.
3. Obey the redlines. They are enforced by a 24-rule offline auditor, so violations are findable, not subjective.
4. Verify with the audit before saying the work is done.

| Task | Go to |
| :--- | :--- |
| New screen, component, or page | Workflow A |
| Restyle or migrate an existing UI | Workflow B |
| Review or audit existing code | Workflow C |
| Custom brand color, fonts, or theme | Workflow D |

## Environment check (do this first)

- **Shell + network available**: use the `tone.mjs` CLI and fetch L0/L1/L2 cards from the live origin.
- **Shell but no network to `tonenote.chendahuang.com`**: the CLI cannot sync, and fetches will fail. Work from the rules in this file, and if the repo is available locally, read `registry/systems/brands/tone/DESIGN.md` and `packages/core/src/audit.ts`. Tell the user the live audit could not run.
- **No shell (plain chat)**: work from this file, keep an explicit file checklist by hand, and tell the user which checks you could not run.
- Check whether the CLI is installed before assuming: `ls ~/.agents/skills/tone-ui/scripts/tone.mjs`. Installing it means running a remote script (`curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh`). Only do that when the user has asked for the install, and offer to show them the script first.

## Progressive disclosure (L0 to L3)

Start small. Move down a level only when the task needs it.

| Level | What | Where (under `https://tonenote.chendahuang.com`) |
| :--- | :--- | :--- |
| L0 | Router and five redlines; compact "Golden-15" menu | `/r/tone/start.md`, `/r/tone/lite.md` |
| L1 | Workflow guides, per-stack setup, intent and token/rule cards | `/r/tone/guides/{align,critic}.md`, `/r/tone/stacks/{react,vue,svelte,html,native}.md`, `/r/tone/index/*.md`, `/r/tone/tokens/*.md`, `/r/tone/rules/*.md` |
| L2 | Slim component API cards and copy-paste screen recipes | `/r/tone/api/<slug>.md`, `/r/tone/recipes/{settings,dashboard,list-detail,auth,modal-form,landing}.md` |
| L3 | Full source and full spec | `/r/tone/docs/<slug>.md`, `/r/tone/manifest.json`, `/packs/tone/DESIGN.md` |

Load L3 only when editing a component's internals. CLI equivalents: `tone.mjs start | lite | api <slug...> | recipe <name> | guide align|critic | search <query>`.

## The nine redlines (memorize these)

1. **Semantic tokens only.** Use `--tone-*` semantic tokens. No hardcoded `#hex`, `rgb()`, `hsl()`. No Tailwind default palettes (`bg-white`, `bg-gray-*`, `text-slate-*`, `border-zinc-*`, `text-blue-*`). No raw `--tone-neutral-*` steps. No invented `--tone-*` variable names.
2. **Copy diet.** No ALL-CAPS tracked eyebrows, no `01 ·` numeric prefixes, no filler subtitles ("Manage your settings here"), no `<p className="text-xs">`. Show, don't tell. Use concrete `<Verb> <Object>` labels.
3. **Type floor and weights.** Nothing below `12px`. Only weights `400 / 500 / 600`. Never `font-bold` / `extrabold` / `black` in product UI. No serif or Songti UI fonts, no Cal Sans.
4. **4-tier ink, no double-dimming.** Never stack `opacity-*` onto `--tone-ink-muted` or `--tone-ink-faint`.
5. **Overlay-only glass.** Glass appears only on `.tone-glass-bar`, `.tone-glass-floating`, `.tone-glass-pill-active`. Cards, inputs, badges, accordions, and composers stay opaque. No neon `drop-shadow(0 0 ...)`, no inline `backdropFilter`.
6. **Space over borders.** Never nest a bordered card inside a bordered card. Separate with whitespace and tonal fills (`--tone-bg-subtle` / `--tone-bg-card`).
7. **No layout-shifting or stripped interactions.** No `transition-all`, no `z-[999]`, no `outline-none` without a `:focus-visible` recovery, no 400ms+ full-viewport page slides.
8. **Concentric, continuous geometry.** Use `--tone-radius-*` and `--tone-shadow-*`, not Tailwind `rounded-lg` / `shadow-sm`. Nested radius is `max(2px, R_outer - padding)`. Pills and avatars stay truly round.
9. **Single-aesthetic variants.** Use the real `Tone*` component or `.tone-*` contract class instead of hand-styling native controls. Do not use the retired variants listed below.

## Token cheat sheet

Tier 1 primitives (`--tone-neutral-*`, `--tone-space-*`, `--tone-dur-*`) are not for product code. Product UI consumes Tier 2 semantic tokens. Tier 3 component tokens (`--tone-switch-track`, `--tone-input-trough`) are scoped exceptions.

| Role | Tokens |
| :--- | :--- |
| Surfaces | `--tone-bg` (canvas), `--tone-bg-subtle`, `--tone-bg-stage`, `--tone-bg-surface`, `--tone-bg-card`, `--tone-bg-input`, `--tone-bg-hover`, `--tone-bg-selected` |
| Ink (4 tiers) | `--tone-ink` (headings, body, active) · `--tone-ink-secondary` (nav, tabs, form labels, table headers) · `--tone-ink-muted` (counts, timestamps, metadata only) · `--tone-ink-faint` (placeholders, quiet icons only) · `--tone-ink-disabled` |
| Actions | `--tone-primary` / `--tone-ink-on-primary` · `--tone-accent-solid` / `--tone-ink-on-accent` / `--tone-accent-ink` |
| Borders | `--tone-border` (quiet dividers) · `--tone-border-strong` · `--tone-border-control` and `--tone-border-control-soft` (controls, WCAG 1.4.11 at 3:1 or better) |
| Geometry | `--tone-radius-sm/md/lg/xl/pill` = `6 / 10 / 16 / 22 / 9999px` · `--tone-corner-shape` |
| Elevation | `--tone-shadow-border`, `-xs`, `-card`, `-popover`, `-focus` · `--tone-specular-top` (dark 1px catchlight) |
| Type | `--tone-font-display`, `--tone-font-sans`, `--tone-font-mono` · `--tone-text-xs` (12px), `-sm`, `-caption`, `-base` · tracking `--tone-tracking-display/heading/body` |
| Layering | `--tone-z-base` through `--tone-z-tooltip` (0 to 80) |

Type sizing: primary copy 14 to 15px; secondary, forms, tables 13 to 14px; `12px` only for standalone badges, `<kbd>`, and chart ticks. Weights: `600` headings and hero KPIs; `500` form labels, buttons, active tabs; `400` body and single-line options. Use `font-sans tone-tabular` for ordinary UI numbers; reserve `--tone-font-mono` for code, commands, paths, hex, versions, `<kbd>`, OTP, and logs.

Palette split is roughly 90% warm-neutral ground, 9% monochrome ink hierarchy, at most 1% accent. Default accent is Pure Ink Monochrome (`obsidian`). Static presets: `obsidian`, `terracotta`, `cobalt`, `forest`, `indigo`, `crimson`. Semantic hue is for exceptions only (warning icon, destructive icon and ink, diff lines).

If a token name is not in this table or in the project's generated `tokens.css`, do not use it. Check, then use the nearest real one. The auditor flags undefined names as `TONE-017`.

## Retired and banned (do not generate)

- **Button** variants: only `primary | secondary | ghost | destructive | link | accent`. Banned: `outline`, `soft`, `soft-accent`, `soft-danger`, `glass`, `seal`, `danger`.
- **Card**: only `default | subtle`, 16px radius. Banned: `glass`, `outline`, `soft`, `elevated`, wild `2xl` or `3xl` radii.
- **Badge**: no `dot`, no `variant=*`, no pastel boxes. Semantic tones (`accent | info | success | warning | destructive | ai`) render chromeless with a 13 to 14px, 1.5px-stroke micro-icon.
- **Accordion**: quiet hairline flush only. Banned: `glass`, `cards`, `bordered`.
- **Horizontal switchers** (Tabs, SegmentedControl, ToggleGroup, Toolbar, Pagination): the glass droplet pill (`.tone-glass-pill-active`) only. Banned: `appearance="solid"`, underline or line tabs, gray troughs, black chips. **Vertical nav** uses `.tone-nav-item-active`.
- **Inputs and pickers**: one recessed `.tone-field-surface`. Banned: `surface="glass"` or `"subtle"`.
- **Glass**: no `.tone-glass-vessel`, `tier="vessel"`, `preset="card"`, and no legacy `.tone-glass`, `.tone-glass-clear`, `.tone-glass-elevated`, `.tone-glass-lens`, `.tone-glass-btn`.
- **AI surfaces**: no `Sparkles` or `Wand2` icons (use `Cpu`, `Terminal`, `ShieldCheck`, `ToneSpinner`), no purple washes, no pulsing status dots.
- **Dependencies**: no `@radix-ui/*`, no `asChild`. React polymorphism uses Base UI's `render` prop.
- **Fonts**: never hotlink `tonenote.chendahuang.com/fonts/*`. Self-host via `/r/tone/fonts.json` (or `fonts-harmony`, `fonts-oppo`, `fonts-system`).

## Workflow A: build new UI

1. Pick the stack and fetch its setup card (`/r/tone/stacks/<stack>.md`).
2. Establish the foundation once per project:
   - **React 19 + Tailwind v4**: `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json`, then fonts and an optional theme preset (`/r/tone/fonts.json`, `/r/tone/themes/<preset>.json`).
   - **Vue 3 / Nuxt**: `npx shadcn-vue@latest add https://tonenote.chendahuang.com/r/tone-vue/base.json` (plus `composables.json`, `sdk.json`).
   - **Vanilla HTML / Svelte**: load `/packs/tone/tone.css` (or `tone.min.css`) and add class `.tone-app` to the root. Follow Tone DOM Contract v1 (`/r/tone/contracts.json`). There is no official `.svelte` package.
   - **Native**: SwiftUI `ToneTokens.swift`, Compose `ToneTheme.kt`, WeChat `tone.wxss` under `/r/tone/native/`.
3. Add components one at a time: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/<slug>.json`. Before using a component, read its slim card (`tone.mjs api <slug>` or `/r/tone/api/<slug>.md`) instead of guessing props.
4. For standard screens (settings, dashboard, list-detail, auth, modal form, landing), start from the matching recipe.
5. Set the density once per view: `data-tone-density="compact|default|spacious"` (control heights 30 / 36 / 44px).
6. Inside `.tone-app`, bare semantic HTML is already styled. Layout helpers: `.tone-page`, `.tone-stack`, `.tone-section`, `.tone-section-header`, `.tone-settings-group`, `.tone-settings-row`, `.tone-metric-grid`, `.tone-toolbar`, `.tone-empty-state`.
7. Run the Verification section.

## Workflow B: migrate an existing UI (anti-half-migration protocol)

The common failure is skimming files and leaving a mix of old and new styling. Follow the four phases.

1. **Foundation + full inventory.** Install tokens, CSS floor, and fonts. List every UI and style file in scope before editing anything: `tone.mjs scan src/ --write-plan`. Without a shell, keep an explicit checklist.
2. **Anchor page.** Migrate one primary screen completely. Replace hand-styled controls with `Tone*` components or `.tone-*` classes. Remove all default Tailwind palettes, radii, shadows, and hardcoded colors. This page proves the standard.
3. **Scoped batches.** Apply the deterministic codemod first (`tone.mjs fix src/ --write`), then hand-tune. Migrate remaining files in order (shared UI, app shells, feature pages, overlays), 1 to 3 files per turn, so none are skimmed.
4. **Copy diet, critic, verify.** Do a dedicated subtraction pass for eyebrows, numeric prefixes, filler subtitles, and `text-xs` paragraphs. Then run an independent critique (below) and the audit.

**Generator is not Critic.** After building, switch roles: fetch `tone.mjs guide critic` (an 8-item binary rubric) and grade the result against it as a skeptical reviewer, not as the author. Report failures and fix them.

Example of the transformation:

```tsx
// Before: half-migrated, slop
<section className="bg-white border border-gray-200 rounded-lg p-6">
  <span className="text-xs uppercase tracking-wider text-gray-400">01 · WORKSPACE</span>
  <h2 className="text-lg font-bold text-slate-900">Team Settings</h2>
  <p className="text-xs opacity-70">Manage your team preferences, roles, and notification settings here.</p>
</section>

// After: semantic tokens, tone-card, allowed weight, no filler
<section className="tone-card p-5">
  <h2 className="text-[18px] font-semibold text-[var(--tone-ink)]">Team settings</h2>
</section>
```

## Workflow C: audit or review

Run the offline auditor and report by rule ID.

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/                    # standard: MUST rules
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt  # strict: all 24, receipt with score
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --json     # machine-readable
```

It scans `.tsx .jsx .ts .vue .svelte .html .css` and ignores `node_modules`, build output, and caches. Exit code is `0` on pass, `1` on fail. In `--align` mode, `TONE-018` to `TONE-020` escalate from SHOULD to MUST, project foundation must be present, and zero-migration UI files fail the run.

When reporting, group findings by file, cite the rule ID, state the fix, and give the score and adoption percentage. Do not claim a pass the tool did not produce. If you could not run the auditor, say so and list what you checked by eye.

### Rule catalog

| ID | Level | Enforces |
| :--- | :--- | :--- |
| TONE-001 | MUST | No `transition-all` |
| TONE-002 | MUST | No serif/Songti UI fonts, no Cal Sans |
| TONE-003 | MUST | Weights 400/500/600 only |
| TONE-004 | MUST | `outline-none` needs `:focus-visible` recovery |
| TONE-005 | MUST | Use `--tone-z-*`, not arbitrary large z-index |
| TONE-006 | MUST | No raw `--tone-neutral-*` in product code |
| TONE-007 | MUST | Glass only on the 3 overlay primitives |
| TONE-008 | MUST | No removed WebGL2 liquid-glass APIs |
| TONE-009 | MUST | 12px floor; no micro uppercase tracked eyebrows |
| TONE-010 | MUST | No hotlinking Tone font URLs |
| TONE-011 | MUST | No Tailwind default palette classes |
| TONE-012 | MUST | No opacity on muted/faint ink |
| TONE-013 | MUST | No AI-slop microcopy or 12px `<p>` captions |
| TONE-014 | MUST | No `@radix-ui/*` or `asChild` |
| TONE-015 | MUST | No hardcoded color literals |
| TONE-016 | MUST | Inverting `--tone-ink-on-primary` never on colored surfaces |
| TONE-017 | MUST | No undefined `var(--tone-*)` |
| TONE-018 | SHOULD | Tone radii/shadows over Tailwind defaults |
| TONE-019 | SHOULD | `Tone*` components over hand-styled native controls |
| TONE-020 | SHOULD | No nested bordered cards |
| TONE-021 | MUST | No retired variants or backdoor props |
| TONE-022 | MUST | No slot skin hacks or fake hand-rolled switchers |
| TONE-023 | MUST | No neon glow or inline backdrop-filter |
| TONE-024 | MUST | No pastel status boxes, status dots, Sparkles/Wand2 |

Polarity detail for `TONE-016`: on `--tone-accent*`, `--tone-danger*`, `--tone-success*`, `--tone-warning*`, `--tone-info*`, `--tone-ai*` surfaces use `--tone-ink-on-accent` and `--tone-bevel-solid`, never `--tone-ink-on-primary` or `--tone-bevel-primary`.

## Workflow D: custom theme

- Presets: `/r/tone/themes/{obsidian,terracotta,cobalt,forest,indigo,crimson}.json`.
- Any brand color: derive a WCAG-verified OKLCH theme locally. `tone.mjs theme --accent "#d95d39" --canvas sand --font misans --out src/styles/tone-theme-override.css`. Canvas options: `sand | neutral | slate | paper`. Font options: `misans | harmony | oppo | system`.
- The derivation clamps chroma and targets at least 4.5:1 for accent fills and accent ink. Do not hand-edit generated hex values to "fix" contrast. Re-derive instead.
- Tokens export for other tools: `tone.mjs tokens css|tailwind-v4|shadcn|dtcg|figma|swiftui|compose|miniprogram`.

## Interaction and motion rules

- UI transitions are 250ms or less; exit is faster than enter (about 160ms in, 110ms out). Key-driven list highlights and re-filtering are instant.
- Pressable controls press in fast (about 90ms) and release slower (about 200ms), with press scale 0.98 default, 0.95 icon buttons, 0.99 interactive cards.
- Honor three motion states: normal, `prefers-reduced-motion` (opacity fade only, no travel/scale), and `data-tone-motion="instant"` (0ms everywhere).
- Collapsible regions use `ToneCollapse` (no animating `height: auto`). Loading buttons stay width-locked. Spinners are `ToneSpinner`.
- **Route transitions:** keep header and sidebar anchored (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`), transition only `.tone-vt-main`. Peer tabs and top-level jumps: `sibling` (180ms, 0px travel). Drill-in and back: `forward`/`back` (180ms in, 120ms out, 14px travel). Filters, sorts, search: `none` (0ms). Use `TonePageTransition` or `useToneViewTransition`.
- State priority: `disabled > loading > error > active > focus-visible > selected > hover > rest`.
- Keyboard and input: double-ring `:focus-visible` (`--tone-shadow-focus`), guard `isComposing` on text inputs (CJK IME), 16px minimum on mobile inputs, 44 by 44px minimum touch targets (`.tone-touch-target`), `.tone-hover-reveal` for secondary hover actions.
- Scrollbars: `.tone-no-scrollbar` on nav rails and tab strips; `.tone-scrollbar` or `<ToneScrollArea>` on content wells.

## Pattern decisions

- **Feedback escalation:** local field or card error, then `Callout`/`Alert`; account or system-wide condition, then `Banner`; transient confirmation, then `Toast` (3 to 5s, optional Undo, never for critical errors); irreversible or blocking, then `ConfirmDialog`.
- **Loading:** under 150ms, optimistic UI; button action, width-locked `loading`; initial fetch, layout-matched `Skeleton` after about 200ms delay; measurable work, `Progress`.
- **Validation:** validate on blur or submit first; once a field is in error, revalidate live so it clears immediately.
- **Destructive actions:** reversible, act and offer Undo; irreversible single item, `ConfirmDialog variant="destructive"` with focus on Cancel; workspace-wide, require name confirmation or `ToneSlideToConfirm`.
- **Copy voice:** direct, precise, calm. Errors state what happened, why, and how to fix. Empty states: one factual line plus one action. Distinguish Delete (irreversible) from Remove (unlink), Cancel (abort) from Close (dismiss).
- **Numbers:** format with `formatToneNumber` (true minus `−`, em-dash `—` for missing, localized compact units).

## Component engineering (when authoring Tone-style components)

- Compose compound parts (`Root / Header / Title / Action / Content / Footer`) rather than prop-soup APIs.
- Expose `data-slot`, `data-state`, `data-disabled`, `data-loading`, `data-invalid`. Do not invent `*ClassName` state props.
- Support controlled and uncontrolled usage. Merge consumer `className` last via `toneCn(...)`. Extend `React.ComponentProps<"...">` and forward `ref` and `...props`.
- Polymorphism via Base UI `render`, never `asChild`.
- Dependencies: `@base-ui/react`, `motion/react`, `lucide-react` (stroke normalized to 1.5px; sizes 12/14/16/20/24).
- Z-order ladder: base 0, sticky 20, header 30, dock 40, modal 50, popover 60, toast 70, tooltip 80.
- Accessibility: full ARIA, predictable keyboard maps (Enter/Space, layered Esc, arrow roving focus, Home/End), support `prefers-reduced-transparency`, `prefers-contrast: more`, `forced-colors`, and print. Never encode meaning by hue alone in charts.

## Verification (before reporting done)

1. Run `tone.mjs audit <dir> --align --receipt`. Fix every MUST and every zero-migration file until PASS.
2. Run a copy-diet pass: no eyebrows, no numeric prefixes, no filler subtitles, no `text-xs` paragraphs.
3. Grade against `tone.mjs guide critic` as an independent reviewer.
4. If a dev server is running, `tone.mjs verify http://localhost:3000` captures the rendered page. In any browser, `/packs/tone/tone-inspector.js` (via `<script>` or the DevTools console) checks live tokens, fonts, WCAG contrast, tiny text, heavy weights, nested borders, unstyled controls, and horizontal overflow, and copies a Markdown report.
5. Check both Light and Dark, desktop and mobile widths.
6. In the final message, state what was run and what was not. Never present an unrun check as passed.

## Project guardrails (optional persistence)

In a frontend repo where the user wants durable enforcement, `tone.mjs init --gate` writes a managed guardrail block into `AGENTS.md` and adds a `lint:tone` script running `audit src --align`. Variants: `--target agents|cursor|claude|all` chooses where the block goes (`AGENTS.md`, `.cursor/rules/tone-ui.mdc`, `.claude/rules/tone-ui.md`), and `--git-hook` adds a pre-commit check. These modify project files, so confirm with the user before running them.

## CLI quick reference

```bash
TONE=~/.agents/skills/tone-ui/scripts/tone.mjs
node $TONE sync                          # refresh cached spec (ETag-based)
node $TONE status [--check]              # version and cache state
node $TONE start | lite                  # L0 entrypoints
node $TONE search "<query>" [--layer L0|L1|L2|L3|L4]
node $TONE api <slug...>                 # slim component API cards
node $TONE doc <slug...>                 # full component doc (L3)
node $TONE recipe <name>                 # copy-paste screens
node $TONE guide align | critic
node $TONE add <name...> [--accent terracotta] [--pm pnpm|npm|bun]
node $TONE scan src/ --write-plan        # inventory of files to migrate
node $TONE fix src/ --write             # deterministic Tailwind-to-Tone codemod
node $TONE audit src/ --align --receipt
node $TONE theme --accent "#d95d39" --out src/styles/tone-theme-override.css
node $TONE tokens <format> [--out <file>]
node $TONE init --gate [--target all] [--git-hook]
node $TONE verify <url> [--out .tone/verify]
```

Most commands accept `--json` for machine-readable output; `--offline` uses cached data.

## Boundaries

- This skill reflects Tone UI v12.0 as documented in the repo. Counts of components, rules, and registry items change between releases, so read them from `manifest.json` or `audit-rules.json` rather than quoting numbers from memory.
- The brand and docs surfaces follow the same rules as product UI (no showcase exemption). Marketing pages may use display typography and subtle grid backdrops, but not extra glass.
- Generated artifacts in the Tone repo (`tokens.css`, `apps/web/public/r/*`, `packs/*`, `skill/*`) are never hand-edited. If you are contributing to the repo itself, change the token schema in `packages/tokens/src/schema/` or the sources under `registry/systems/brands/tone/`, then run `pnpm run build:registry` and `pnpm run validate:registry`.
