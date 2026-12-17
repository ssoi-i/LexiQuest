/* G1c.2: optional finite requests; stage gates use completed events. */
const BoardCatalogG1c = [
  {
    "id": "tools",
    "title": "工坊的工具清單",
    "npc": "Bram",
    "min": 0,
    "max": 1,
    "kind": "context_words",
    "count": 2,
    "detail": "Bram 請 Lucien 幫忙核對工具標籤，免得訂錯貨。練習上下文詞義後來工坊。",
    "reply": "Bram：這回沒把鉗子訂成湯匙。替我向 Lucien 道謝。",
    "gold": 3,
    "aff": 2,
    "event": 6,
    "mail": "bram_tools"
  },
  {
    "id": "bread",
    "title": "早餐的新口味",
    "npc": "Mira",
    "min": 0,
    "max": 1,
    "kind": "herbs",
    "count": 1,
    "detail": "旅館想試一份新的香草早餐；請帶一株藥草。",
    "reply": "Mira：謝謝！我會先問客人想不想加，不替他們決定。",
    "gold": 3,
    "aff": 2,
    "event": 11,
    "mail": "mira_bread"
  },
  {
    "id": "training",
    "title": "巡邏前的準備",
    "npc": "Rowan",
    "min": 0,
    "max": 1,
    "kind": "visit",
    "count": 2,
    "detail": "走訪兩個不同地點，熟悉回程道路。",
    "reply": "Rowan：知道怎麼回來比跑得快重要。",
    "gold": 2,
    "aff": 2,
    "event": 7,
    "mail": "row_training"
  },
  {
    "id": "library",
    "title": "借閱卡上的句子",
    "npc": "Lucien",
    "min": 0,
    "max": 1,
    "kind": "third_person",
    "count": 3,
    "detail": "協助核對借書人的日常動作句型。",
    "reply": "Lucien：主詞變了，動詞也得跟著變。",
    "gold": 3,
    "aff": 2,
    "event": 8,
    "mail": "luc_notes"
  },
  {
    "id": "tracks",
    "title": "森林觀察單",
    "npc": "Finn",
    "min": 0,
    "max": 1,
    "kind": "animal_words",
    "count": 2,
    "detail": "用英文辨認動物，協助 Finn 整理觀察單。",
    "reply": "Finn：好，下回我會記得先看清楚腳印。",
    "gold": 3,
    "aff": 2,
    "event": 10,
    "mail": "finn_tracks"
  },
  {
    "id": "lamp",
    "title": "兩盞不同的燈",
    "npc": "Selene",
    "min": 0,
    "max": 2,
    "kind": "puzzle",
    "count": 2,
    "detail": "協助 Selene 核對實驗紀錄，Lucien 要求保留原句。",
    "reply": "Selene：只改一個條件！下次我會記得。",
    "gold": 3,
    "aff": 2,
    "questions": [
      {
        "prompt": "Lamp A is on. Lamp B is off. Which lamp gives light?",
        "options": [
          "Lamp B",
          "Lamp A",
          "Both"
        ],
        "answer": 1,
        "why": "on 表示開著。"
      },
      {
        "prompt": "Both lamps are on. A is red and B is blue. Which is blue?",
        "options": [
          "A",
          "Neither",
          "B"
        ],
        "answer": 2,
        "why": "第二句指出 B 是藍色。"
      }
    ],
    "event": 9,
    "mail": "sel_lamp"
  },
  {
    "id": "birdpost",
    "title": "紙鳥郵政試營運",
    "npc": "Elias",
    "min": 0,
    "max": 1,
    "kind": "puzzle",
    "count": 2,
    "detail": "紙鳥比賽後，Elias 和 Bram 玩起假想郵局。幫忙辨認兩張投遞便條。",
    "reply": "Elias：首席郵務員，本大人承認你有兩下子。",
    "gold": 2,
    "aff": 2,
    "questions": [
      {
        "prompt": "Take the hammer to the workshop. Where should it go?",
        "options": [
          "Inn",
          "Workshop",
          "Library"
        ],
        "answer": 1,
        "why": "workshop 是工坊。"
      },
      {
        "prompt": "Leave the book at the library, not the inn. Where does it go?",
        "options": [
          "Library",
          "Inn",
          "Forest"
        ],
        "answer": 0,
        "why": "not the inn 排除旅館。"
      }
    ],
    "event": 19,
    "mail": "el_bird"
  },
  {
    "id": "map",
    "title": "舊地圖的虛線",
    "npc": "Aldric",
    "min": 1,
    "max": 2,
    "kind": "visit",
    "count": 2,
    "detail": "依 Rowan 的公開巡邏資訊重新熟悉兩處道路；不必前往未開放地點。",
    "reply": "Aldric：舊圖只能作參考，我會標記本次日期。",
    "gold": 2,
    "aff": 2,
    "event": 14,
    "mail": "ald_map"
  },
  {
    "id": "blank",
    "title": "空白借閱名冊",
    "npc": "Lucien",
    "min": 1,
    "max": 2,
    "kind": "reading_detail",
    "count": 3,
    "detail": "核對缺漏紀錄，練習找出文章中的明確資訊。",
    "reply": "Lucien：空白不能當作沒有借閱的證明。",
    "gold": 3,
    "aff": 2,
    "event": 16,
    "mail": "luc_blank"
  },
  {
    "id": "names",
    "title": "名字還在嗎",
    "npc": "Noctis",
    "min": 1,
    "max": 3,
    "kind": "reading_inference",
    "count": 2,
    "detail": "練習從有限的記載推論，勿將猜測寫成事實。",
    "reply": "Noctis：保留不知道的部分。",
    "gold": 3,
    "aff": 2,
    "event": 17,
    "mail": "noct_names"
  },
  {
    "id": "route1",
    "title": "不見的路標",
    "npc": "Finn",
    "min": 1,
    "max": 2,
    "kind": "puzzle",
    "count": 2,
    "detail": "Finn 與 Rowan 的公開路況單有不同日期。選出目前可用路線。",
    "reply": "Finn：我會先走新紀錄確認的路。",
    "gold": 3,
    "aff": 2,
    "questions": [
      {
        "prompt": "Monday: the bridge is open. Tuesday: the bridge is closed. Today is Tuesday. Which note is current?",
        "options": [
          "Monday",
          "Both are current",
          "Tuesday"
        ],
        "answer": 2,
        "why": "星期二是今天的紀錄。"
      },
      {
        "prompt": "The bridge is closed. The path by the tree is marked safe and open. Which way is safe to use?",
        "options": [
          "The path by the tree",
          "The bridge",
          "Both"
        ],
        "answer": 0,
        "why": "open 表示目前開放。"
      }
    ],
    "event": 20,
    "mail": "odd_route",
    "note": "謝謝你核對路況。我把新日期寫在地圖上了。—— Finn"
  },
  {
    "id": "birdcount",
    "title": "鳥群的觀察紀錄",
    "npc": "Finn",
    "min": 2,
    "max": 3,
    "kind": "animal_words",
    "count": 3,
    "detail": "整理鳥群與其他動物的觀察單，不預設消失的原因。",
    "reply": "Finn：沒有看見不代表牠們已經不存在。",
    "gold": 3,
    "aff": 2,
    "event": 24,
    "mail": "finn_birds"
  },
  {
    "id": "labels",
    "title": "褪色的魔藥標籤",
    "npc": "Selene",
    "min": 2,
    "max": 3,
    "kind": "context_words",
    "count": 3,
    "detail": "辨認實驗標籤中的詞義，避免依顏色猜測內容。",
    "reply": "Selene：我會請 Lucien 再核對一次。",
    "gold": 3,
    "aff": 2,
    "event": 31,
    "mail": "sel_gold"
  },
  {
    "id": "patrol2",
    "title": "森林補給箱",
    "npc": "Rowan",
    "min": 2,
    "max": 3,
    "kind": "herbs",
    "count": 2,
    "detail": "為巡邏隊準備普通藥草，不必額外出征。",
    "reply": "Rowan：留著足夠的藥草給自己。",
    "gold": 4,
    "aff": 2,
    "event": 33,
    "mail": "row_king"
  },
  {
    "id": "letters1",
    "title": "無法送達的信・一",
    "npc": "Elias",
    "min": 2,
    "max": 3,
    "kind": "puzzle",
    "count": 2,
    "detail": "三封信的地址遭到缺漏。先靠內文辨認兩封；這只是普通居民的信，沒有私人研究內容。",
    "reply": "Elias：好，本大人先把它們送回去。剩下那封先保管。",
    "gold": 2,
    "aff": 2,
    "questions": [
      {
        "prompt": "The chair has a broken metal hinge. Please send this to the worker who repairs metal tools. Who should receive it?",
        "options": [
          "Librarian",
          "Blacksmith",
          "Inn guest"
        ],
        "answer": 1,
        "why": "metal tools 是金屬工具，在這個城鎮由鐵匠 Bram 負責修理。"
      },
      {
        "prompt": "I borrowed a book. Please keep it until I return. Where should this letter go?",
        "options": [
          "Training ground",
          "Forest",
          "Library"
        ],
        "answer": 2,
        "why": "借書訊息指向圖書館。"
      }
    ],
    "event": 22,
    "mail": "el_repair"
  },
  {
    "id": "letters2",
    "title": "無法送達的信・二",
    "npc": "Elias",
    "min": 2,
    "max": 3,
    "kind": "puzzle",
    "count": 2,
    "detail": "上一份委託完成後，確認最後一封信的日期與要求。",
    "reply": "Elias：地址沒有了也不代表信沒有人要。……算了，本大人只是說工作。",
    "gold": 2,
    "aff": 2,
    "questions": [
      {
        "prompt": "Leave my bag at the inn. Do not send it to the forest. Where should the bag stay?",
        "options": [
          "Inn",
          "Forest",
          "Workshop"
        ],
        "answer": 0,
        "why": "not 排除森林。"
      },
      {
        "prompt": "The owner will arrive on Friday, not Thursday. When should Elias wait?",
        "options": [
          "Thursday",
          "Friday",
          "Wednesday"
        ],
        "answer": 1,
        "why": "Friday 才是抵達日。"
      }
    ],
    "event": 22,
    "after": "letters1",
    "note": "那三封信已交給收件人。謝謝。……本大人可沒有忘記。"
  },
  {
    "id": "wood",
    "title": "木鹿的零件清單",
    "npc": "Bram",
    "min": 3,
    "max": 4,
    "kind": "context_words",
    "count": 2,
    "detail": "核對木料標籤。只涉及工坊的公開訂單。",
    "reply": "Bram：一張清楚的清單比猜來猜去省事。",
    "gold": 3,
    "aff": 2,
    "event": 25,
    "mail": "bram_parts"
  },
  {
    "id": "rescue",
    "title": "搜救紀錄的日期",
    "npc": "Aldric",
    "min": 3,
    "max": 4,
    "kind": "reading_detail",
    "count": 3,
    "detail": "練習辨認日期與細節，協助整理公開搜救紀錄的副本。",
    "reply": "Aldric：保留原稿。我會自己負責批准過的部分。",
    "gold": 3,
    "aff": 2,
    "event": 27,
    "mail": "ald_record"
  },
  {
    "id": "report",
    "title": "巡邏回報格式",
    "npc": "Rowan",
    "min": 3,
    "max": 4,
    "kind": "third_person",
    "count": 2,
    "detail": "練習第三人稱單數，讓巡邏紀錄的行動者清楚。",
    "reply": "Rowan：明確寫出是誰做的。",
    "gold": 3,
    "aff": 2,
    "event": 26
  },
  {
    "id": "copies",
    "title": "不同的抄本・一",
    "npc": "Lucien",
    "min": 3,
    "max": 4,
    "kind": "puzzle",
    "count": 2,
    "detail": "比較兩張公共測試字條。這是文字研究，不涉及任何人的私密記憶。",
    "reply": "Lucien：原稿先封存，抄本另行標記。",
    "gold": 3,
    "aff": 2,
    "questions": [
      {
        "prompt": "Original: A record is not a life. Copy: A record is a life. Which word is missing?",
        "options": [
          "record",
          "not",
          "life"
        ],
        "answer": 1,
        "why": "缺少 not 改變了否定意思。"
      },
      {
        "prompt": "Original: Keep the red note. Copy: Keep the blue note. What changed?",
        "options": [
          "The verb",
          "The object type",
          "The color"
        ],
        "answer": 2,
        "why": "red 改成 blue。"
      }
    ],
    "event": 32,
    "mail": "odd_index"
  },
  {
    "id": "copies2",
    "title": "不同的抄本・二",
    "npc": "Selene",
    "min": 3,
    "max": 4,
    "kind": "puzzle",
    "count": 2,
    "detail": "Lucien 已封存原稿。協助 Selene 選出能比較變因的測試。",
    "reply": "Selene：很好，我們只換一項，再把結果交給 Lucien。",
    "gold": 3,
    "aff": 2,
    "questions": [
      {
        "prompt": "Test A: red paper, lamp on. Test B: red paper, lamp off. What changes?",
        "options": [
          "The lamp",
          "The paper color",
          "Both"
        ],
        "answer": 0,
        "why": "紙色相同，只有燈開關不同。"
      },
      {
        "prompt": "Test C: blue paper, lamp off. Compare B and C. What changes?",
        "options": [
          "The lamp",
          "The paper color",
          "Nothing"
        ],
        "answer": 1,
        "why": "燈都關閉，只有紙色不同。"
      }
    ],
    "event": 32,
    "after": "copies",
    "note": "兩張測試單都保留了。Lucien 已收到副本；這不代表我們能保存人的意識。—— Selene"
  },
  {
    "id": "archive",
    "title": "原始紀錄的副本",
    "npc": "Noctis",
    "min": 3,
    "max": 4,
    "kind": "reading_inference",
    "count": 3,
    "detail": "練習辨別文本支持的推論，協助保存不受改寫的公開紀錄。",
    "reply": "Noctis：不要把沒有證據的部分填滿。",
    "gold": 3,
    "aff": 2,
    "event": 28,
    "mail": "noct_copy"
  },
  {
    "id": "chairs",
    "title": "工坊的小修繕",
    "npc": "Bram",
    "min": 4,
    "max": 4,
    "kind": "herbs",
    "count": 1,
    "detail": "Bram 修理旅館椅腳時需要一株藥草處理小擦傷；不詢問私人家庭事務。",
    "reply": "Bram：椅腳修好了。其他事情讓當事人自己說吧。",
    "gold": 2,
    "aff": 2,
    "event": 34,
    "mail": "bram_chair"
  },
  {
    "id": "breakfast",
    "title": "明天的早餐清單",
    "npc": "Mira",
    "min": 4,
    "max": 4,
    "kind": "context_words",
    "count": 2,
    "detail": "整理旅館公開食材清單，保留住客自己的選擇。",
    "reply": "Mira：謝謝。我會把不同口味分開記。",
    "gold": 2,
    "aff": 2,
    "event": 34,
    "mail": "mira_seats"
  },
  {
    "id": "towerpath",
    "title": "高塔外的安全路標",
    "npc": "Finn",
    "min": 4,
    "max": 5,
    "kind": "place_words",
    "count": 3,
    "detail": "核對英文地點名稱與方向。不要進入尚未開放的區域。",
    "reply": "Finn：塔外的標記可以用；裡面的事要另外確認。",
    "gold": 3,
    "aff": 2,
    "event": 34,
    "mail": "finn_tower"
  },
  {
    "id": "supplies",
    "title": "出征物資盤點",
    "npc": "Rowan",
    "min": 4,
    "max": 5,
    "kind": "herbs",
    "count": 2,
    "detail": "為公開巡邏隊準備藥草，請保留自己的戰鬥補給。",
    "reply": "Rowan：收到。你自己的補給也別省。",
    "gold": 4,
    "aff": 2,
    "event": 34,
    "mail": "row_tower"
  },
  {
    "id": "towerrecord",
    "title": "尚未核實的公告",
    "npc": "Aldric",
    "min": 4,
    "max": 5,
    "kind": "reading_detail",
    "count": 2,
    "detail": "檢查城鎮公告中的事實細節；不散播高塔內的私人傳聞。",
    "reply": "Aldric：我會留下更正紀錄。",
    "gold": 3,
    "aff": 2,
    "event": 34,
    "mail": "ald_tower"
  },
  {
    "id": "power",
    "title": "獨立供能測試",
    "npc": "Selene",
    "min": 4,
    "max": 5,
    "kind": "puzzle",
    "count": 2,
    "detail": "只核對無生命紙條容器的測試紀錄；結果不能證明意識可以保存。",
    "reply": "Selene：紙條能保存，不代表我們已經解決人的問題。",
    "gold": 3,
    "aff": 2,
    "questions": [
      {
        "prompt": "Box A keeps the note for two hours. Box B keeps it for four hours. Which lasts longer?",
        "options": [
          "A",
          "B",
          "Both"
        ],
        "answer": 1,
        "why": "four hours 比 two hours 長。"
      },
      {
        "prompt": "The test shows the paper stayed inside the box for four hours. No living person took part. What can we conclude from this test?",
        "options": [
          "A person is safe",
          "All memories are safe",
          "The paper stayed in the box"
        ],
        "answer": 2,
        "why": "試驗僅能支持紙條結果。"
      }
    ],
    "event": 34,
    "mail": "sel_power"
  },
  {
    "id": "finalrecords",
    "title": "留給居民的原始紀錄",
    "npc": "Noctis",
    "min": 5,
    "max": 5,
    "kind": "reading_inference",
    "count": 2,
    "detail": "將已確認的公共記錄與推測分開，以便日後修復。",
    "reply": "Noctis：留下一份能查證的紀錄就好。",
    "gold": 2,
    "aff": 2,
    "event": 36
  },
  {
    "id": "finalnotice",
    "title": "避開異常區域",
    "npc": "Aldric",
    "min": 5,
    "max": 5,
    "kind": "puzzle",
    "count": 2,
    "detail": "Rowan 交來最新公開安全告示；協助核對文字。",
    "reply": "Aldric：公告已更正。你也請量力而為。",
    "gold": 2,
    "aff": 2,
    "questions": [
      {
        "prompt": "The tower is closed to visitors. The village square is open. Where may residents wait?",
        "options": [
          "Tower",
          "Village square",
          "Both"
        ],
        "answer": 1,
        "why": "塔不開放，廣場開放。"
      },
      {
        "prompt": "Wait in the square until a guard arrives. What should residents do first?",
        "options": [
          "Enter the tower",
          "Leave with no notice",
          "Wait in the square"
        ],
        "answer": 2,
        "why": "until 表示等到守衛抵達。"
      }
    ],
    "event": 36
  }
];
if(typeof module!=="undefined")module.exports=BoardCatalogG1c;
