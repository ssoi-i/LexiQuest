# LexiQuest / Codex 交接指南

**基準：0.0.9c.10c.9.2-H6b.2｜2026-12-17**

此為已有完整內容的 Python/Flask 原創奇幻英文養成 RPG。不要重建，也不需再疊加歷史更新包。

## 要從哪裡開始

- 已有本機／Git 專案：先備份並保存未提交變更，確定自己的版本。把「交接文件包」的 AGENTS.md、README_CODEX.md、docs/codex_handoff、tools 交接腳本加進現有專案（若已有同名檔先比較、合併）；不要拿完整 ZIP 覆蓋自己本機尚未同步的內容。先用比對工具確認截至 H6b.2 的檔案差異。
- 沒有完整原始碼：解壓完整交接專案至新資料夾。以內含 app.py、AGENTS.md 的資料夾作為 Codex 專案根目錄。
- 若使用需要 GitHub 儲存庫的 Codex 環境：在自己的私有 LexiQuest repo 中確認完整 H6b.2 原始碼、圖檔、文件皆已提交，再選擇該 repo／分支。不要把 .env、存檔、虛擬環境或金鑰上傳。是否推送由你決定。
- `START_CODEX.txt` 是可直接貼入 Codex 的第一則任務。

## 啟動與測試

本機原本已能執行就沿用既有 Python 3.12 虛擬環境；不要重裝或升級不必要套件。
新資料夾（Windows PowerShell）：
```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements_release.txt
.\.venv\Scripts\python.exe app.py
```
若沒有 py launcher，使用已安裝的 Python 3.12 執行 `python -m venv .venv`。macOS/Linux 可改用 `python3 -m venv .venv` 和 `.venv/bin/python`。在瀏覽器開 http://127.0.0.1:5000/ 。不要改成 0.0.0.0 或開 debug 供公開連線。關閉按 Ctrl+C。

測試（先進 app.py 目錄，用既有虛擬環境的 python，Node.js 為 JS 測試工具，遊戲本身不用 Node）：
```powershell
.\.venv\Scripts\python.exe -m unittest discover -s tests -p "test*.py"
.\.venv\Scripts\python.exe tools\run_handoff_checks.py
.\.venv\Scripts\python.exe tools\check_h6b2_baseline.py
```
最後一條純比對，不會變更任何檔案；更新後有差異是正常的。別以此工具反向覆蓋使用者本機檔案。

## 存檔與資料安全

遊戲使用瀏覽器 localStorage（鍵名 `lexiquest-v002`），不是放在專案資料夾。原始遊戲及新的專案資料夾若在同一瀏覽器、同一 origin（例如 127.0.0.1:5000），可能共用存檔。先按遊戲「存檔」，完整測試時另開新瀏覽器設定檔，避免新遊戲覆蓋真實進度。不同 host、port、設定檔或機器不保證有原存檔。不要清除本機瀏覽資料或覆蓋存檔測試。若需要在不同機器遷移，請先讓 Codex 準備明確的本機 JSON 匯出/匯入機制與驗證（勿上傳私人存檔）。

完整交接 ZIP 不含 .env、API keys、.git 歷史、虛擬環境或玩家存檔。正常執行採離線，不需 API key；選用 API 是歷史擴充點，未在現行正式路徑啟用。

## 文件閱讀順序

1. `AGENTS.md`：持續遵守的開發規則。
2. `docs/codex_handoff/PROJECT_CONTEXT.md`：版本、架構、機制、劇情、素材與路徑。
3. `docs/codex_handoff/QA_BACKLOG.md`：優先驗收與待辦。
4. `docs/codex_handoff/ART_NARRATIVE_RULES.md`：固定人物設定、畫風、文字風格。
5. `docs/codex_handoff/READING_MAP.md`：完整來源索引及衝突優先順序。
6. `README_H6b2.txt` 以及先前各版本 README：實作歷史。
7. `docs/codex_handoff/references/`：完整劇透小說母本、舊敘事審核。
8. `docs/codex_handoff/legacy_bibles/`：早期 GDD/World/Art Bible；僅歷史參照。

目前已有 52 個 JS 測試腳本通過，Python 49 項中 48 通過、1 跳過（交接環境缺 Flask）。這不是完整實機通關證明。
