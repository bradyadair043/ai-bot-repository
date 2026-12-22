# Ashes of Uruk — Tactical Grid RPG Roadmap

A mobile-friendly, browser-based turn-based tactical RPG inspired by classic *Fire Emblem* games, set in ancient Mesopotamia (Kish and Uruk). Built with vanilla HTML5, CSS, JavaScript, and the Canvas 2D API—no build step, no external assets.

## Architecture Guidelines
- Keep code modular inside `js/` (e.g., `engine.js`, `map.js`, `units.js`, `combat.js`, `audio.js`, `ui.js`) so each nightly PR edits only the files it needs.
- Support both touch (tap-to-select/move/attack for mobile phones) and mouse/keyboard controls.
- Use procedural Canvas 2D drawing and Web Audio API sound effects (zero external image or MP3 dependencies).
- Persist campaign progress and high scores in `localStorage`.

## Milestones (Build One Feature Per Issue)

### Phase 1: Playable Core
- [ ] Create `index.html`, `styles.css`, and a responsive Canvas 2D grid map (10×8 tiles) with distinct terrain types (Sand, River, Wall, Oasis, Reed Marsh).
- [ ] Add player and enemy units with stats (HP, ATK, DEF, MOV, RNG) and tap/click-to-select movement range highlighting (BFS pathfinding).
- [ ] Implement turn-based combat: attack range highlighting, damage calculation, floating damage numbers, unit death animations, and End Turn phase switching.
- [ ] Add a basic enemy AI that moves toward the nearest player unit and attacks when in range, plus Victory / Defeat overlays and a Restart button.

### Phase 2: Tactical Depth
- [ ] Add a Weapon Triangle & Unit Classes (Spearman > Charioteer/Rider > Axeman/Slinger > Spearman, plus Healer/Scribe unit).
- [ ] Add Terrain Bonuses (Oasis heals +10% HP per turn; Walls block movement; Reed Marsh grants +20% defense/evasion).
- [ ] Implement a Combat Preview popup showing expected damage, counterattack, and hit/crit chance before confirming an attack.
- [ ] Add XP, Leveling Up (with stat growth rolls), and unit promotion between maps.

### Phase 3: Campaign, Story & Atmosphere
- [ ] Add a 3-map campaign sequence (1: *Outskirts of Kish*, 2: *Crossing the Euphrates*, 3: *Gates of Uruk*) with pre-battle dialogue boxes.
- [ ] Add a procedural Web Audio API sound synthesizer (tile select click, footsteps, sword/spear clash, heal chime, victory fanfare) with a Mute toggle.
- [ ] Add a procedural ambient visual polish pass (dust motes, shimmering river water animation, hit-stop screen shake, and crisp pixel-art-style unit icons).
- [ ] Add a `localStorage` save/continue system and a turn-count / S-rank scorecard at the end of each battle.
