# H6b.2 離線修補 QA2

2026-12-17，依 Safe Export 原碼。未附 Git、四份交接文件、基準檢查器。與原 ZIP 比對，未改素材、題庫、章節、結局或門檻。

## 安裝
先備份專案。停止 Flask，解壓更新包到 app.py 同層，合併同名資料夾。若本機有另改的檔案請先比對。python app.py，原瀏覽器開 http://127.0.0.1:5000/ 並強制重新整理。原存檔從繼續旅程的舊版存檔讀取，再手動另存。五欄依網址與瀏覽器分開，覆寫有確認，返回首頁不自動保存。終章原自動紀錄分開。測試存檔 JSON 為獨立備份，未加入匯入介面。

## 變更
- static/save_slots.js、game.js、window_tools.js 及 templates/index.html 加入選檔，保留原鍵。顯示日期、地點、等級、答題數與時間。
- static/traits.js、combat.js、growth.js 加入追風腳程、穩紮穩打、劍尖上的舞步、貓步、旅伴知己、晨露採集者。舊角色不重抽。修正四旅伴能力說明。
- static/team.js、game.js、loot_interaction.js 移除重複血魔文字，勝利即更新敵方 HP，單人專精提示改成實際 60。static/road_home.js 轉職前依志向提示能力，仍須正式轉職。
- static/report.js 最近紀錄包含逾時與活動。static/work.js 分列薪資和學習獎勵。
- tests/test_slots_traits_learning.js 新增特質、旅伴、學習統計回歸。欄位另用 Chromium 驗證。

## 測試與接續
PYTHONPATH=../lib python -m unittest discover -s tests -p 'test*.py' 全 49 通過。逐一 node tests/*.js（每個檔案分別執行）53 測試加 4 模擬成功。模擬不代表通關。
Chromium 新角 Lina，騎士、矮人。指南收合、送信 +10 G、Finn 必敗與甦醒、五種打工、提示及獨立分流、夜間留宿與外出確認、四時段動畫名稱、短劍護甲、普通史萊姆、讀取舊檔與多欄切換已測。第 20 日史萊姆王 6/6 通過。第 27 日第 9 章遺跡守護者戰前第 4 欄已存。停於核心第 8 題，戰中未寫檔。待續戰、後三章、六結局、不同螢幕兩側配色、終章自動紀錄隔離及逾時實機回歸。未花 API 額度。

# 2026-12-17 · H6b.2 QA3 累積更新

本包含 QA2，適用原 Safe Export 或 QA2。請在備份後合併到 app.py 同層，停止並重開 Flask，再按 Ctrl+F5。另有本機修改時，先比對同名檔，尤其 data/challenges_b2.json。未包含存檔、金鑰、Git 或測試瀏覽器。

## 修正
- static/jobs.js、game.js、chapters.js、onboarding.js、guide_polish.js、guide_refine.js、living_memories.js、equipment_guidance.js、preparation.js 統一正式職業與志向文案。試煉前可改志向，通過後固定。保留原職業、三題新證據、技能及獎勵規則。
- static/threads.js、story_transition.js、mira_followup.js 將 Bram 試劍、價目表、初次談話分開，保留小傢伙、學徒與原選擇效果。原第 2 日可直接買裝備，第 3 日才有第一把劍，維持兩種次序。修正早餐故事標題與日期說明。
- static/master_narrative.js 戰前故事結束接回原戰鬥流程。static/game.js 清除戰前殘留訊息，石室記錄隨進度更新。
- static/save_slots.js 先切換遊戲可見再渲染，避免首頁讀檔跳過晚載入的主線及指南。static/only_child.js、road_home.js 對峙失敗後立即刷新 AP 與缺少條件、提供先回去準備，合併重複的信件條件。templates/index.html 更新快取版本。
- data/challenges_b2.json 改善石像守衛地點題 10 筆。補足 chamber 與 archive 線索，修正 hold the guardian 和 keep the rules。對照原 ZIP 的 860 筆，僅 question、hints、feedback、explanation 有變化。無改難度、答案或選項。
- tests/test_qa3_text.js 新增文案與地點答案檢查。tests/test_elias_ending_E.js 增加失敗後戰鬥按鈕斷言。

## 證據與限制
- PYTHONPATH=../lib python -m unittest discover -s tests -p 'test*.py' 通過 49。for f in tests/*.js; do node "$f" || exit 1; done 同等逐檔執行通過 54 測試、4 模擬。未使用外部 API。
- 隔離 Chromium 新角驗證第 3 日故事先、商店先、直接找 Bram。先試劍再買兩件，30 G 至 14 G。另讀取原測試角色 Lina 的第 27 日 JSON 到獨立瀏覽器。實際通過守護者、相認、早餐與高塔。第 35 日無名之書 12 題正確但 HP 歸零，研讀堅韌意志及精準打擊、圖書館練習消除侵蝕，37 日重戰勝利。無加值或跳過條件。
- 第 38 日首次對峙失敗後顯示單人缺項，未硬闖。另讀回第 5 欄，依既有測試的五個選項走和平結局「自己的名字」，六段後日談至完結，終章紀錄重開成功。這是已知選項回歸。其餘五結局有模擬，仍待實際完成 Elias 戰及各分支。最終修正後另自首頁讀取第 27 日，確認石室文字、一次出征即進入守護者戰、狀態清空。尚未完整實測每種職業、手機排版或題庫所有組合。

## QA3 後可選平衡試版 B1
僅調整現有特質。static/traits.js、templates/index.html、tests/test_traits.js 及本次文件。已持有的角色套用新效果，存檔格式與 ID 不變。替換兩個遊戲檔即可，用 QA3 同名檔可回復。沒有動戰鬥、主線或學習門檻。
- 每百次均勻採集的普通藥草期望值，無特質 125。細節觀察家 130→133、粗心大意 120→132、晨露上午 133→139、夜行上午 115→120、夜行夜間 135→145、方向感離家出走下午 137→143，其他時段 137→125。財迷改每件一般服裝折 1 G，既有轉售按折後價格算。魔法共鳴移除暫代說明。
- 逐檔執行 node tests/test*.js 共 54 個腳本。採集用 World.harvest 每一百分位中點計算，無其他加成；未做長期玩家統計。4 個大型模擬及 Python 本輪未重跑。
- 文案抽查紙鳥、修補、早餐、對峙。第二輪固定差距、多數故事首選獎勵偏高、終章選項暗示不足列待辦。詳見 TRAIT_IDEAS.md，24 項均為提案。

QA4-1｜村報 12 則，24 組結局與隔日回音。城鎮選讀，手動存檔保存，不消耗 AP。Node 55，Chromium 獨立第 27 日旅館選擇→第 28 日回音通過。

QA4-2｜新增 6 個常用特質，原存檔保留原特質。上限每日小費 2G、員工餐 3HP、聊天 2MP、送禮額外好感 1，每戰首次防禦 2MP、首回合普攻 +1（封印除外）。56 Node 腳本通過，未實玩所有搭配。

QA4-3｜紙鳥雙輪獨立計分，保存第二輪供對話使用，舊檔沿用原結果。六段人物回應改依情境給分。指南隱去彩蛋，原判定保留。Node 57 通過含風向、舊對峙與戰後分支。

QA4-4｜修正 QA4-2/3 初包的模板版本標記，兩包已原址替換，Flask 逐份載入首頁 200。檢視 12 章節點、修正 GNIGNOL 目擊與抄錄順序、移除把動作當台詞的引號。860 題索引檢查，26 場所題重寫提示解析，ID/選項/答案不變。58 Node 通過。非逐句全線實玩。

QA4-5｜四種旅伴各三段互動，記住上一次反應，沿用 Growth.interact。第 27 天 Chromium Tor 量鞋底→結果與默契正常。修復第 1–4 包從 B1 清單遺漏 QA3 新增的 save_slots.js 和兩個測試，原址更新。59 Node、49 Python，未重新跑完全劇情。

QA5｜先購買練習短劍與皮革護甲，再開放故事 6（沿用購買記錄及舊檔相容判定）。Bram 商店與握柄故事重寫。移除稀有度，20 特質均勻不重複，保留鎖定重抽。新玩家必填姓名，重排卡片，文字 18–21px。60 Node、49 Python 通過，Chromium 創角確認。未實玩購買後整段。
