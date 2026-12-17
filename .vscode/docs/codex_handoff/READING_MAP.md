# 來源與版本優先順序

1. 使用者最新明確需求（收錄於本資料夾的規範與 QA）；以 H6b.2 生效的程式、資產、存檔欄位核實是否已經實作。
2. 根目錄 README_H6b2.txt、README_H6b1.txt、README_H6b_Interface.txt、README_H6a_World_Art.txt 等；其版本依次累積。
3. 現行 `docs/audit_G2b/MAINLINE_AUDIT.md`：12 章、67 個指南目標、30 必經人物故事、有日期和數值的依賴檢查。H6b.2 雖未重設這些主線門檻，仍以 live source 為準。
4. `references/LexiQuest_G1_Narrative_Audit.md`（歷史審查，提案/原碼問題並存，不可把所有舊問題當成現存）；`references/LexiQuest_Story_Master_v1.0.txt`（12/14 的完整小說母本，含世界規則、角色弧、關係網、語氣、支線、旗標、伏筆等附錄）。兩份皆內含劇透。
5. `legacy_bibles/`：從先前的 LexiQuest_current(2).zip 提取原始四份檔案。不包含舊程式、美術、機器資訊或歷史 repo；早期 GDD / WORLD_BIBLE / ART_BIBLE / ART_RULES_v0.3 僅供查考，而非重做遊戲。已知變化：長老 Rowan → Aldric 執政官、Rowan 守衛隊長；早期自訂自由五官 → 12 固定預設；早期五結局/魔龍 → 目前四場 Boss + Elias 六結局。早期職業候選不代表實裝。
6. `README_H5a1.txt` … `README_H5c2_Epilogues.txt`：普通 CG、信件/頭像、全部結局及後日談美術拆包；內含生成用提示詞及場景對應。H6a 世界背景的提示詞同樣在 README。
7. `docs/art_H3/`、`docs/art_H4/`、`docs/art_H4_1/`：裝備、Boss 和人物表情的既有規則與尺寸。
8. `tests/`、docs/audit_G2b/*_test_log.txt、docs/legacy_tests_G2b/：現行自動測試及保留的舊版本測試。不能把舊數值測試當當前規則。

交接資料來源都是使用者本人遊戲的已存檔案或本對話產出的最終快照。歷史資料与當前功能衝突時，明確標記而非把所有內容合併成一套邏輯。
