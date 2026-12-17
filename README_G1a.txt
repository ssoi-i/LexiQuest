LexiQuest — G1a: The Evidence of a Life / 劇情骨架與正史修正
版本 0.0.9c.10c.9.2-G1a
基底：使用者上傳 LexiQuest_F_FULL.zip；此檔為增量覆蓋包，不是完整遊戲。

安裝：在 LexiQuest 專案根目錄解壓覆蓋，重啟 Flask，瀏覽器 Ctrl+F5，建議新存檔。
不含 .env、資料庫、使用者存檔、API Key 或任何原始完整專案未修改檔案。

主要變更：
- 基礎裝備的購買歷史與持有狀態分開，出售不再使章節回退。新手戰鬥仍依真實裝備。
- Mira 第一次教學與已完成後的複習分開，複習不重設 firstAdventure。
- Mira / Elias / Aldric / Noctis / Rowan 涉及真相的選擇性個人故事增加劇情門檻；不鎖一般早期日常。
- 清除舊 Arlen 人名；主角就是 Mira 失散的弟弟或妹妹。已讀舊場景用語也更新，但不重新接入舊版終局。
- Aldric 說明無字之夜、Noctis 記錄 GNIGNOL、Finn 交付調查副本；普通史萊姆與異變史萊姆區分。
- 木鹿與童年片段互相印證；第9章研究紀錄明確區分事故、數年後研究以及意外誕生的獨立人格。
- 第10章相認需第30日、守護者勝利、藍絲帶及研究紀錄、Mira 好感40。主角主動比對疏散名單、名冊、筆跡、童年細節，承認線索本身不是絕對證明；Mira 清楚說明 Elias 由尋人術式形成，後來自行命名，她的比較曾造成傷害，但不知道他查出的最新資料。
- 無名之書吸收前兩枚碎片，戰勝後 IDENTITY第三枚融合。修復紀錄不等於恢復全部失落記憶，也不等於 Elias 能獨立存在。第11章主角追查邀請信筆跡、寄件時間與 Elias 主動干涉的責任。
- 研究紀錄、寄信故事分別等前一場 Boss 戰後必經敘事已完成，完成自動場景後刷新可用任務。調整外室、內室名稱與相認後時間措辭；最終戰前交代 Mira 等在塔外。
- 保持五題四選一、答案索引、亂序、免戰與六結局分支；第一題指明第二輪紙鳥。Boss 數值、英文、AP、經濟、既有事件 ID 與報酬未改（新增認親日期及必要前置限制）。

驗證：
node tests/test_narrative_G1a.js（章節持續、教學、事件門控、文本、認親日與女性稱呼）
node tests/test_elias_ending_E.js（補齊 MutationObserver mock，原分支測試不改正解）
node tests/test_balance_F.js、test_combat_C.js、test_boss_D1.js、test_boss_D2.js、test_boss_E.js、test_work_B2.js、test_adaptive_A.js 均通過。
python -m pytest -q --ignore=tests/test_offline_release.py --ignore=test_ai.py：41 passed。
修改 JS node --check 通過。Flask 未安裝，未完成完整瀏覽器通關或人工全英文題庫審查。

後續：G1b 進一步完善三位人物弧線、三人場景、已發現線索、日常台詞及結局；依複雜度拆包。G2 處理英文品質、完整驗收及競賽交付。
