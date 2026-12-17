# H3 — The Adventurer's Wardrobe

Install after H2. Copy the contents over the project root, restart Flask, Ctrl+F5. No save migration or dependency installation is needed to use the assets.

- Original 60 live portraits (12 presets x 5 travel outfits) remain unchanged.
- 264 transparent 240x512 PNG layers (12 x [2 novice + 4 professions x 5 slots]), made with Pillow and NumPy from outfit mask comparisons and original drawn pixel trim. Original portraits retained; weapon art is displayed beside the figure, not animated in the hand. No generative image usage or third-party downloads.
- Five slots: weapon, head, body, footwear, mentor token. Visuals reflect actual profession and owned equipment, matching the game's automatic equip rules. Basic vest only displays when actively worn; basic gear is not displayed for professional characters. A wardrobe change remains visible for uncovered clothing, without changing existing stat behavior.
- Sidebar equipment strip and enlarged inspect dialog. Rendering does not mutate state; no game economy, progression, combat, quest, or save modifications.
- The generator is included for reproducibility; Pillow and NumPy are only required if regenerating images, not for playing.

Validation: all 42 JS test files passed including 7,680 profession/outfit/slot combinations; Python tests 48 passed and 1 skipped. Syntax checks passed. Reviewed contact sheet of 24 full-set composites across six presets. This is not a browser play-through; verify purchase, wardrobe change and actual sidebar/dialog on Windows. Original 60 base sprites unchanged. Some equipment is intentionally a compact stylized overlay rather than a full hand-painted redesign; pose stays fixed.
