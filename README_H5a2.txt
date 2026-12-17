LexiQuest H5a.2 — Memories of Edemir / 第二組主線CG
安裝：先安裝 H5a.1，再將本 ZIP 檔案覆蓋至專案根目錄。重啟 Flask，Ctrl+F5。
新增4張768×512 WebP，來源：本次新生成的無字四格插畫（非先前海報）。
- reunion.webp：MasterScenes.recognition 第13–15段，身分確認後的情緒高潮；前面的證據比對及後面的研究談話保留原肖像模式。
- three_chairs.webp：人物故事34餐桌段落（第1–10段、第20段起含結尾）；第11–19段樓梯上的私人對話保留NPC肖像。為餐桌靜物意象，不新增劇情事實。
- book_restored.webp：dragon_after，無名之書修復後的場景；三道光為文字碎片融合的意象，不新增Boss人格或機制。
- confrontation.webp：only_intro，Elias最終對峙開場；後續五題及Boss各幕沿用H4演出，未修改結局分支。
本次共8張主線CG（含H5a.1既有4張），沿用H5a.1全視窗劇情UI。MasterNarrative結束或進入故事回顧時清除CG樣式；不改任何劇情旗標、獎勵、戰鬥、存檔或原按鈕回呼。
紙鳥：第4章最早第7日，依章節次序完成Mira早餐、主能力15、Elias布丁法庭後，村莊廣場的「飛行技術高超的信使大人」；兩輪、0 AP、完成好感+4。
驗收：45個JS測試檔通過，含H5a.2實際MasterNarrative模擬DOM（認親切換、上一段、略過、旗標結算、退出及普通場景恢復）、H5a.1六結局回歸、四職業依賴測試。本次未重新做Flask/Chromium實機測試，仍需本機驗證。六結局與後日談新CG留待H5b/H5c。
