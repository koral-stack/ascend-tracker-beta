# ASCEND Field System — Build 006
Design goal: a tactile, legible hybrid athlete log, not a marketing landing page.
The working beta is unchanged; this branch is a review candidate.

## Structure
- Today is the browser navigation root, with the current plan/session as the primary action, current-week status, actual dated readiness and weekly overview.
- Plan groups the weekly planner, searchable masterplan workout catalogue, personal workout templates and exercises.
- Train preserves set, equipment, RIR, timer, adaptive modes, swap, finish and feedback logic. Focus display collapses secondary information only. It never saves a set automatically.
- Progress retains the existing actual-data analytics and records, with a consistent surface and chart treatment.
- Recover groups check-in, recovery trends and Mobility/Core workouts. Never infer readiness from missing data.
- Settings/account icon opens the prior More destinations, including coach exports, backup and preferences.
- A persistent resume strip routes to an active session from another area; Today uses its single hero resume action instead of duplicating it. The timer remains available. The live form keeps its real submit button in reach, above the timer and navigation; it returns to normal flow when the virtual keyboard opens. Editing the current day’s check-in prepopulates only actual saved values.

## Tokens
Dark: basalt #141716, panel #202521, raised #29312B, chalk #F3F1E8, secondary #BBC4B9, action #D1E787.
Light: chalk #F1F0E9, panel #FFFFFF, raised #E8EBE4, ink #232C26, secondary #4E6153, action #344C21.
Distinct semantic accents: Foundation/sand, Ascent/amethyst, Ignition/ember, Sculpt/dusty rose, Elevate/periwinkle, Momentum/jade, Strike/cinnabar, Running/glacier, Restore/sage, Home Core/limestone; community has its own neutral-blue tone. Restore variants share the recovery accent.
Primary actions always use the action token, not the workout tone. Workout colors have names/status text in addition to the color signal.
Base typography uses local system fonts, tabular numeric metrics, a 4px spacing scale and rounded controls. No decorative chrome or external fonts. Focus outlines, reduced motion and system appearance supported.
Against the raised surface, core text, secondary text and all session accent tokens have calculated contrast >=4.87:1 in light and >=6.38:1 in dark. Primary-button text contrast is 9.54:1 light, 11.85:1 dark. This is a token-level check, not a full accessibility certification.

## Data invariants
The 2.1 masterplan, all 133 slots and 119 exercise identities are preserved. No new cloud sync. No actual athlete data embedded. Actual session matching is distinct from an unrelated log, explicit replacement, rest and unplanned. Recovery and analytics do not invent missing fields. Existing storage key and backup schema retained for upgrade. The service worker retains the previous cache and does not force reloads.
The review artifact is deliberately isolated and must not be used to import/export live athlete history.

## Quality gates
Node regression suite, original RC2 regression baseline, immutable masterplan test, equipment and workflow browser tests, Field-specific browser tests and service worker update/offline suite. Physical Android usability, native system font rendering and long real-world workouts still require athlete acceptance before deploying.

## Build 007 — approved Carbon / Satin material selection (21 December 2026)
Source: the athlete's own Material Lab export, `material-design.json`. All 11 identity colors are preserved as raw design tokens; text/indicator accents are derived separately in dark and light for contrast. Carbon grounds the UI in neutral graphite instead of a green cast. Satin gradients match the selected 10% color depth and 10% microtexture. The 85% volume setting determines elevated shadow and light edge strength; glass 80 is intentionally restricted to the bottom navigation (11.2% translucency and a 15px blur), not the cards, timers or data-entry controls. Existing explicit appearance settings survive; unspecified appearance defaults to Dark as selected by the athlete.
This is a CSS-only presentation layer apart from build identifiers, appearance defaults, theme-color and the accurate appearance palette. No structural changes to the workout engine, storage format, plan or exercise guides.
`python3 generate-material.py` reproduces the local deterministic stylesheet and its embedded grain. The current theme's base, all chosen raw identity values and accessible derived color levels are tested. The 3D/texture rendering remains subject to real-device visual acceptance.

## Build 008 — approved Matcha & Pink (21 December 2026)

This is the canonical color architecture. Warm Pink family: Strength #D5729D (Pure Pink), Athletic #E7A5C3 (Silk Pink), Combat #B74F84 (Berry Pink). Matcha family: Running #A5C879 (Pure Matcha), Mobility #D1E2B0 (Matcha Milk), Core #B7D18A (Soft Matcha). All Strength modules share their single category tone, both Athletic modules share theirs, all Restore variants share Mobility. Personal templates inherit actual category. Community inherits the logged category; an unassigned/mixed category is neutral, and recorded replacement displays its actual category, not the replaced plan's colors. Category names and statuses remain visible; no information conveyed by color alone.

Brand: Carbon #141618, Graphite #26292B, Chalk #F5F2EF, Matcha Cream #CBDFA3 as the action anchor (subtle matching gradient). Dark default; explicit existing theme choice retained. The light theme uses contrast-safe derivatives. The Satin/Microtexture/Volume/Glass settings remain 10/10/85/80 from Build 007, with glass restricted to bottom navigation. Raw approved category colors are stored in the deterministic material definition; accessible accents are computed for each theme, not substituted in the definition. Only presentation changes: no masterplan, repository identity, storage, schema, icons or exercise asset changes. The new cache retains the previous material stylesheet for older open documents. Logo artwork and installation icons remain unchanged pending the next logo-design task.
