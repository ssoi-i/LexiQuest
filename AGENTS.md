# LexiQuest — Codex project instructions

## Start here
- Active baseline: **0.0.9c.10c.9.2-H6b.2**, 2026-12-17. Read `README_CODEX.md`, `docs/codex_handoff/PROJECT_CONTEXT.md`, `docs/codex_handoff/QA_BACKLOG.md` and `docs/codex_handoff/ART_NARRATIVE_RULES.md` before changing gameplay, story or art.
- Live code and latest user-approved requirements are the current specification. Older Bibles, story master, old audits and older READMEs are useful historical context, not a mandate to restore obsolete features. Resolve conflicts explicitly with the user.
- Use Traditional Chinese (Taiwan) for player-facing text, summaries, and questions to the owner. English learning exercises remain English with appropriate Chinese explanations.

## Working rules
1. This is an existing game, not a new project. Preserve working Flask/HTML/CSS/JS architecture and original art. Do not replace it with a new framework or redesign the entire UI without explicit approval.
2. Inspect `templates/index.html` script and CSS ordering before editing. Many later scripts wrap earlier global functions; check the final effective definition, not only the base module. Make changes at the appropriate authoritative layer.
3. Preserve story flags, question IDs, answer mappings, current save compatibility, AP, gold, gates, XP, rewards and difficulty unless the owner requests a balance change. Keep story and prerequisite conditions synchronized. Do not give rewards twice, silently bypass gates, or delete a player's save.
4. Preserve 12 avatar presets, actual equipped gear + stats, current NPC designs, six endings and epilogues. All art must be original or licensed. Read art/narrative rules before generating or changing imagery. No suggestive expressions or sexualized clothing.
5. Keep offline operation the default. Do not require API keys, paid models, external calls, databases, Node package installs or cloud services for the game to run. Do not enable or spend optional AI quota without owner approval. Never add secrets or personal save data to code/repository.
6. In learning tasks, never infer correct answer by visual slot. Preserve source answer indices when shuffling. Distinguish independent, assisted, wrong and timed-out work. No educational efficacy claims without evidence.
7. Prefer incremental, testable patches. Run focused tests and regression suite; verify real browser flows where feasible. Explicitly distinguish unit/mock/simulation results from real gameplay. Report any failures/limitations rather than declaring untested behavior complete.
8. Use the owner's local repo/branch; inspect status before changes. No force-push, destructive cleanup, delete-save, public publishing or secret access without authorization. Do not overwrite user-specific uncommitted edits. Preserve existing AGENTS.md if merging into another project.
9. Track changes and test evidence in `docs/codex_handoff/DEV_HANDOFF_LOG.md` or a new dated changelog. After changes list modified files, rationale, exact test commands/results, and remaining manual checks. Ask only necessary questions.

## Quick checks (from app.py directory)
- `python -m pip install -r requirements_release.txt` (already installed if the local venv works)
- `python app.py` → http://127.0.0.1:5000/
- `python -m unittest discover -s tests -p "test*.py"`
- `python tools/run_handoff_checks.py` (runs Python + every JS test script using installed Node.js; no installs)
- Optional baseline comparison: `python tools/check_h6b2_baseline.py` (read-only; differences may be intentional).

Do the P0 browser/save checks in QA_BACKLOG.md before adding new story or art. Inspect first, fix small reproducible defects, then test again.
