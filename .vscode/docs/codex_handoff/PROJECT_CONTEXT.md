# LexiQuest — 現況與接手地圖（H6b.2）

更新日期：2026-12-17。此文件面向開發者，有劇透。以當前程式為準，不是全部遊戲功能的保證。

## 一、目標與範圍

- 原創 Cozy Dark Fantasy 16-bit-inspired 像素奇幻點擊養成 RPG，副標題 The Paths of Wisdom。面向國小高年級英語學習者，也希望成年玩家能享受完整敘事。
- 解決的教育問題：學生難以得到即時、個別化的迷思診斷、提示與補救。使用經審核的題庫、適性出題與 BKT 估計掌握度，區別獨立/輔助答題、錯題補救、進度報告。作答不佳不等於人格不佳；不要羞辱玩家。
- 一套可離線運作的完整遊戲優先於新增大量 AI 內容。選擇本機規則與固定故事文本以降低成本、延遲、錯誤風險，保留可選 AI 擴充點；現行正式試煉路徑未呼叫模型。勿誤宣稱 BKT 參數已用真實學生校準。
- 使用者偏好每次讓助手完成可驗收的小包，列清楚修了什麼；能自動完成的工程不必頻繁問問題。但改主線真相、平衡、費用、公開發布、存檔或大幅更改美術時先確認。

## 二、目前遊戲架構

- Python 3.12、Flask 3.1.x、HTML/CSS、vanilla JavaScript、JSON；不需 npm build、React 或資料庫服務。
- `app.py`：首頁模板與 POST API：/api/question、/api/review、/api/hint、/api/answer、/api/cast。127.0.0.1:5000、debug=False、no-store。
- `trial_engine.py`：正式離線引擎，答案判分入口、出題難度/上下限/題型/情境/最近題目和題族、提示及補救。正解不由 public() 下發；高階 Boss 專家題才有指定限時。
- `learning_engine.py`：載入與評估題庫、標籤及補救；`bkt.py`：貝氏知識追蹤；`quality_g2a.py`：題庫品質補充工具；`ai_engine.py`：歷史可選 AI 選題輔助，審核候選集合、成本上限、fallback；**現行 trial_engine 固定 OFFLINE**，不要私自切到 AUTO/AI_TEST。可選 provider model 欄位不代表已驗證可用。
- `data/`：questions.json 9 條基礎題，remediation.json 382 條，challenges_b2.json 860 條各情境/難度題；6 個知識點、12 個角色預設；companions.json 含各歷史/目前旅伴候選資料，實際可用性依創角流程。
- `templates/index.html`：實際載入順序（約 70 個 script 引用）、三欄遊戲、創角、存讀檔、學習報告、劇情/工具 dialog。多個模組使用全域變數和 IIFE 包裝同名函式。改基礎函式後也要看晚載入 wrapper。勿亂改載入順序。
- `static/game.js`：render、state、基礎互動、UI 選項、答題、戰鬥、存讀檔、商店、NPC；實際狀態包括 p、world、growth、jobs、stats、storySeen 等。存檔鍵 `lexiquest-v002`（localStorage，依瀏覽器 origin）。
- `world.js` / `days.js` / `schedule.js`：日數、時間、AP、休息夜遊、NPC 行程、移動。白天 3 AP；保留 1 點夜間 AP 的選擇，不代表額外白天 AP。移動標記與實際消耗需一致。
- `intro_lock.js`、`onboarding.js`、`story.js`、`story_transition.js`、`story_master.js`、`master_narrative.js`、`threads.js`、`chapters.js`、`quest_flow.js`、`road_home.js`、`continuity.js`、`guide_refine.js`、`floating_guide.js` 等：前期鎖定、主線事件、人物故事、章節指南與前置。以共同條件、最後生效 definition 為準。
- `npc.js` / `npc_life.js` / `affinity.js` / `personal.js` / `personal_data.js`：NPC、好感、日常、個人故事。mail.js / mail_letters_g1c.js / sidequests.js / board_catalog_g1c.js：信件、公告欄、委託、獎勵。
- `work.js` + `work_bank_b.js`：5 種打工；`question_order.js`：呈現層排列映射。不要把視覺 slot 直接當原題索引；排序順序、多選集合、題目 ID 必須保持正確。
- `combat.js` / `skills.js` / `party_combat.js` / `team.js` / `boss_rework.js` / `boss_d1.js` / `progression.js` / `preparation.js` / `only_child.js`：戰鬥、技能、同伴出戰、Boss、前置、Elias 心理對峙與終戰。比例、金幣、HP/MP、受傷與救援不要拆離既有結算規則。
- `creator.js` / `sprite.js` / `wardrobe_h3.js` / `shop.js` / `equipment_guidance.js` / `jobs.js`：角色、旅裝、裝備實際購買與穿戴、屬性及職業。裝備實際渲染與數值應一致。
- `portraits.js` / `battle_art_h4.js` / `cinema_h5.js` / `home_ending.js` / `invitation_art.js`：人物、Boss、劇情 CG、後日談、邀請信。
- `style.css` + ui_h1.css~ui_h6b1.css、ui_h2.js、ui_h6b.js、ui_h6b1.js：原介面→美化疊層→時段與 HUD。不要改到兩側固定配色或電影模式。
- `report.js` / `adaptive.js` / `growth.js` / `books.js`：學習檔案、適性與養成。
- `dev_tools.js` 存在於歷史原始碼但未由模板載入。正式版本不要開啟作弊工具；驗證需區分測試 fixture 與真正通關。

## 三、核心流程和數值錨點

- 開頭邀請信（正反面、金色徽記、粗略地圖），創角以 12 位固定原創角色預設搭配旅裝、命名、旅伴、先天特質及動機。初始英語能力不應假裝已學會。
- 艾德米爾（村莊廣場）、白鹿旅館、森林、森林深處、圖書館、訓練場、古代遺跡、沉默高塔。地圖是查看資訊，不復原地圖直接傳送。
- 初期接受 Aldric 送信、交 Lucien、Finn 森林初遇異變史萊姆強制敗北、Mira 救回旅館並完成教學。正常普通史萊姆是後續正式挑戰，與第一場必敗劇情分開。
- 目前 4 職業：騎士 Rowan（勇氣/毅力）、遊俠 Finn（探索/勇氣）、奧術師 Lucien（智慧/毅力）、元素魔法師 Selene（智慧/探索）。志向可在正式試煉前選擇；正式職業不可任意更換。現行職業數值/可學技能以原碼實際條件為準。
- 新手普通史萊姆：Mira 指引完成後，Lv2、購買練習短劍(8 G)+皮革護甲(8 G)、諮詢四導師、選擇志向。H6b.2 已顯示未達成項；前置失敗不是扣 AP 的戰鬥。
- 以下來自 G2b 已實作指南稽核（H6 歷史更新後仍需回歸檢查）：
  1. 遠方來信；2. 冒險者的第一步（基礎裝備、魔法知識、Lv2）；3. 選擇自己的道路（四導師／志向／普通史萊姆）；
  4. 小鎮的日常（Mira、Elias 布丁與紙鳥、Bram 木鹿，主15次8；紙鳥事件 id19，最早第7日，特定前置）；5. 消失的名字（歷史/石碑/Finn 回報）；6. 森林深處的聲音；
  7. 第一次出征（主35次15、正式試煉3題新獨立正確、史萊姆之王最早20日、主45次20、Lv2）；
  8. 失落的記憶（王戰後記憶、Rowan 封鎖、圖書館地圖、研究等）；
  9. 被封存的真相（遺跡外室、守護者最早27日、主55次25、Lv3）；
  10. 原來是你（守護者後的研究紀錄、Mira 石室、藍絲帶、相認最早30日且 Mira 好感40、三張椅子早餐最早32日且至少翌日）；
  11. 記憶的守護者（封印、五件職業裝備/信物、相認≥2日、無名之書最早35日主65次30 Lv4）；
  12. The Only Child — Home（Elias 最早38日，5題劇情對峙全對可免戰；未全對才要求組隊主75次35 Lv5 全裝；單人主90次60 Lv6 全裝 專精60）。
- 這些是最早日期/前置門檻，不是強制死亡期限，也不是保證38或42天可通關。玩家可自由探索、等待、學習養成；選擇性任務也有個別期限。
- 基礎屬性（勇氣/探索/智慧/親和/毅力）與學習等級/熟練度/職業技能分離。日常學習、圖書館 AE、技能書、打工、委託、採集、送禮、NPC 故事、正式戰鬥均保留。
- 四場必經正史 Boss：史萊姆之王、遺跡守護者、無名之書、Elias（最後可免戰；夜影魔物屬額外遭遇）。不復活早期已廢棄魔王或五結局機制。
- 末章六結局 ID／標題：release 最後的信使、empty 空白的家、loop 無盡的昨日、leave 離家的孩子、home 多留一份早餐、name 自己的名字；皆有主結局 CG 與後日談（home_ending.js 及 assets/endings）。不要簡化成好/壞單一二選一。

## 四、圖像素材

642 個素材檔（含歷史 SVG 與現行圖），`static/assets/`：characters/live（12 × 5 套現行立繪）、characters/gear_h3（264 透明圖層）、portraits、npcs、companions、backgrounds、battle_h4、cg_h5（8 張）、endings（六結局＋後日談）、ui、ui_h1、ui_h2 等。
- 裝備圖層 240×512 RGBA，和 base canvas 對齊，不能任意裁切。主職業四套各武器/頭/身/鞋/導師信物，另有基礎短劍與護甲。
- H5a4 人物頭像裁切和信件排版修訂；H5b1/b2 結局 CG；H5c1/c2 分支後日談；H6a 世界背景；H6b/H6b1/H6b2 使用者要求見 ART_NARRATIVE_RULES。
- 現有原創素材應直接沿用；美術修正以小範圍構圖/透明度/CSS/動畫等調整為先。新增圖片或大幅重畫前先精準描述鏡頭、角色與表情；勿任意替換所有圖。

## 五、隱私、測試與版本

交接快照是 ChatGPT 這邊最終 H6b.2，不是使用者電腦或 GitHub 的最新狀態保證。現有代碼內創角預填英文名字 Esther，如需公開對外發布可經使用者同意改為中性預設（本交接未改 runtime）。沒有實際 API key、使用者存檔、環境、Git 歷史。歷史 Bibles 被放在獨立 legacy 目錄，不代表當前設計。
H6b.2 自動測試：52 個 JS 腳本通過；49 項 Python unittest，48 通過、1 跳過 Flask API（當時測試環境無 Flask）。部分舊測試為現行入口轉呼，不算額外獨立覆蓋。真實 UI/存檔/完整通關/六結局未逐一實機驗證；先完成 QA_BACKLOG。
