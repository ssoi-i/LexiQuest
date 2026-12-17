// Authored event-gated correspondence. No remote content.
const MailLettersG1c = [
  {
    "id": "ald_map",
    "npc": "Aldric",
    "event": 14,
    "maxPhase": 3,
    "subject": "地圖上的細線",
    "body": "那張舊地圖上的虛線代表曾有人走過，不代表現在仍然安全。若你再次經過，請先核對現場。村莊需要的是可靠的消息，不是漂亮的地圖。",
    "choices": [
      {
        "label": "我會記下日期",
        "response": "已記下。這比只抄一個地名有用。"
      },
      {
        "label": "我會先問巡邏的人",
        "response": "好。Rowan 的巡邏紀錄比我的舊圖新。"
      }
    ]
  },
  {
    "id": "ald_notice",
    "npc": "Aldric",
    "event": 16,
    "maxPhase": 3,
    "subject": "廣場的公告",
    "body": "Lucien 提到名冊有空白。我已請居民暫時保留紙本收據，不急著重寫。尚無證據顯示每一張紙都有問題。",
    "choices": [
      {
        "label": "我會保留原稿",
        "response": "很好，副本記得另外放。"
      },
      {
        "label": "我想先觀察",
        "response": "合理，不要讓猜測變成傳聞。"
      }
    ]
  },
  {
    "id": "ald_record",
    "npc": "Aldric",
    "event": 27,
    "maxPhase": 4,
    "subject": "簽名的責任",
    "body": "那份研究申請上的簽名是我的。當年我同意提供資料，卻沒有要求足夠的安全檢查。我會把核准的原件留在檔案裡。",
    "choices": [
      {
        "label": "謝謝你保留紀錄",
        "response": "這是我應做的事。"
      },
      {
        "label": "接下來怎麼辦",
        "response": "我會先清點現存資料，與研究者核對。"
      }
    ]
  },
  {
    "id": "ald_tower",
    "npc": "Aldric",
    "event": 34,
    "maxPhase": 5,
    "subject": "高塔外的安排",
    "body": "Rowan 已安排高塔外的集合點。請不要將私人談話當成公告；我們目前能確認的是道路和記錄仍需要保護。",
    "choices": [
      {
        "label": "我會遵守集合安排",
        "response": "收到，願你平安。"
      },
      {
        "label": "居民需要幫忙嗎",
        "response": "先照常生活，遇到異常再回報。"
      }
    ]
  },
  {
    "id": "mira_bread",
    "npc": "Mira",
    "event": 11,
    "maxPhase": 2,
    "subject": "明天的麵包",
    "body": "我今天把麵包邊另外放了一小盤。每個人的口味都不一樣，下次想吃什麼直接告訴我就好。",
    "choices": [
      {
        "label": "我喜歡脆一點",
        "response": "好呀，我會另外放。"
      },
      {
        "label": "照平常的就好",
        "response": "好，那明天見。"
      }
    ]
  },
  {
    "id": "mira_room",
    "npc": "Mira",
    "event": 18,
    "maxPhase": 3,
    "subject": "窗戶打開了",
    "body": "那間房的窗戶今天開了一會兒，風吹進來，灰塵也少了。我想慢慢整理，但不會擅自丟掉別人的東西。",
    "choices": [
      {
        "label": "可以慢慢整理",
        "response": "嗯，先從換床單開始。"
      },
      {
        "label": "有空我能幫忙",
        "response": "謝謝，你有空再來就好。"
      }
    ]
  },
  {
    "id": "mira_bird",
    "npc": "Mira",
    "event": 22,
    "maxPhase": 3,
    "subject": "紙鳥旁的盤子",
    "body": "你們修好的紙鳥已經乾了。我把脆焦糖布丁的做法記在小冊子裡，免得下次又忘記。今天也別太晚回來。",
    "choices": [
      {
        "label": "他會很高興",
        "response": "希望如此。我會先問他。"
      },
      {
        "label": "我也想試試",
        "response": "下次一起做，不急。"
      }
    ]
  },
  {
    "id": "mira_after",
    "npc": "Mira",
    "event": "recognition",
    "maxPhase": 5,
    "subject": "有些話還要慢慢說",
    "body": "今天我還在想我們的談話。你離開後的日子也很重要，我想慢慢認識現在的你。至於 Elias，我還有些話需要親自向他說清楚。",
    "choices": [
      {
        "label": "我們可以慢慢聊",
        "response": "好，我不會急著問完。"
      },
      {
        "label": "也給 Elias 一點時間",
        "response": "嗯，我會尊重他的步調。"
      }
    ]
  },
  {
    "id": "mira_seats",
    "npc": "Mira",
    "event": 34,
    "maxPhase": 5,
    "subject": "留在桌上的杯子",
    "body": "Elias 的杯子仍在桌上。我想等他願意回來時再問他需要什麼。你準備高塔的事情時，也記得照顧好自己。",
    "choices": [
      {
        "label": "我會留意自己的安全",
        "response": "好，回來先休息。"
      },
      {
        "label": "我想幫忙整理餐桌",
        "response": "謝謝，杯子先留著吧。"
      }
    ],
    "gift": {
      "herbs": 1
    }
  },
  {
    "id": "luc_notes",
    "npc": "Lucien",
    "event": 8,
    "maxPhase": 2,
    "subject": "書頁上的註記",
    "body": "你上次做的練習，重點不只是答案。把一句話的主詞、動詞圈起來，日後碰到相似句子會更容易辨認。",
    "choices": [
      {
        "label": "我會試著圈出動詞",
        "response": "很好，下一次用不同句子驗證。"
      },
      {
        "label": "我想先練習閱讀",
        "response": "也可以，注意句子之間的關係。"
      }
    ]
  },
  {
    "id": "luc_blank",
    "npc": "Lucien",
    "event": 16,
    "maxPhase": 3,
    "subject": "一份副本",
    "body": "名冊空白處的頁碼仍在。請不要在原件補字。若需要比對，我可以提供抄本。",
    "choices": [
      {
        "label": "保留原件",
        "response": "正確。日期也請一起保留。"
      },
      {
        "label": "先記下問題",
        "response": "可以，問題比草率的答案有用。"
      }
    ]
  },
  {
    "id": "luc_handover",
    "npc": "Lucien",
    "event": 32,
    "maxPhase": 4,
    "subject": "關於那個編號",
    "body": "石室筆記的索引與你先前收到的交接單一致。原件已找到；但研究結果仍有待向當事人核對。",
    "choices": [
      {
        "label": "先不要猜測",
        "response": "同意，找到原件只是第一步。"
      },
      {
        "label": "我會保管交接單",
        "response": "很好，別在上面另寫結論。"
      }
    ]
  },
  {
    "id": "luc_test",
    "npc": "Lucien",
    "event": 34,
    "maxPhase": 5,
    "subject": "測試單的限制",
    "body": "我們只確認獨立容器能保存一張無生命的字條，這不是保存意識的證明。請把測試單與結論分開，不要承諾尚未驗證的事。",
    "choices": [
      {
        "label": "我會保留這個限制",
        "response": "很好。不要把希望當成結果。"
      },
      {
        "label": "需要更多測試",
        "response": "是的，並且需要當事人同意。"
      }
    ]
  },
  {
    "id": "row_training",
    "npc": "Rowan",
    "event": 7,
    "maxPhase": 2,
    "subject": "盾牌的角度",
    "body": "今天的訓練記得先站穩。撤退是選項，別為了好看而硬撐。",
    "choices": [
      {
        "label": "我會留意退路",
        "response": "好，這也是戰鬥的一部分。"
      },
      {
        "label": "我會再練防守",
        "response": "不錯，先把腳步練穩。"
      }
    ]
  },
  {
    "id": "row_road",
    "npc": "Rowan",
    "event": 15,
    "maxPhase": 3,
    "subject": "封鎖線",
    "body": "舊封鎖命令和現在的巡邏線不同。若發現路標矛盾，先返回已確認安全的道路。",
    "choices": [
      {
        "label": "我會先撤回",
        "response": "正確。別為了證明猜測冒險。"
      },
      {
        "label": "我會記下位置",
        "response": "可以，安全後再畫圖。"
      }
    ]
  },
  {
    "id": "row_king",
    "npc": "Rowan",
    "event": 33,
    "maxPhase": 3,
    "subject": "出征前的確認",
    "body": "討伐大史萊姆前先檢查防具與撤退路線。牠可能比一般魔物耐打，別因為一次攻擊沒效果就慌張。",
    "choices": [
      {
        "label": "我會檢查裝備",
        "response": "很好。"
      },
      {
        "label": "我會準備補給",
        "response": "很好，適時使用，不要等倒下。"
      }
    ],
    "skipWin": "king"
  },
  {
    "id": "row_tower",
    "npc": "Rowan",
    "event": 34,
    "maxPhase": 5,
    "subject": "集合地點",
    "body": "高塔外的集合點已標在圖上。遇到道路或文字異常，先確認隊友的位置。我不會詢問你們的私人事情。",
    "choices": [
      {
        "label": "我會確認隊伍",
        "response": "收到。"
      },
      {
        "label": "我會先觀察路標",
        "response": "好，保留退路。"
      }
    ]
  },
  {
    "id": "finn_tracks",
    "npc": "Finn",
    "event": 10,
    "maxPhase": 2,
    "subject": "一枚很奇怪的腳印",
    "body": "昨天看到一串腳印，最後才發現是我自己的鞋底沾了泥。觀察記錄最好連方向一起寫，不然會把自己當成魔物。",
    "choices": [
      {
        "label": "下次一起觀察",
        "response": "好，這次我先洗鞋。"
      },
      {
        "label": "記得畫鞋底",
        "response": "哈哈，這個提議很實際。"
      }
    ]
  },
  {
    "id": "finn_birds",
    "npc": "Finn",
    "event": 24,
    "maxPhase": 2,
    "subject": "溪邊的安靜",
    "body": "鳥群暫時沒回來。我把最後一次目擊位置畫在地圖上，但不確定原因。你若遇見牠們，先記下時間。",
    "choices": [
      {
        "label": "我會記錄目擊",
        "response": "謝啦，這很有幫助。"
      },
      {
        "label": "先保護森林居民",
        "response": "嗯，我會提醒採藥的人。"
      }
    ]
  },
  {
    "id": "finn_vision",
    "npc": "Finn",
    "event": 25,
    "maxPhase": 4,
    "subject": "森林的筆記",
    "body": "你看見的那段幻影，我沒有看清。我能確定的是凝膠散開時出現了光。記憶的內容還是得由你自己核對。",
    "choices": [
      {
        "label": "我會區分兩種紀錄",
        "response": "對，別把我們看到的混在一起。"
      },
      {
        "label": "謝謝你陪我",
        "response": "不用客氣，下次也一起留意。"
      }
    ]
  },
  {
    "id": "finn_tower",
    "npc": "Finn",
    "event": 34,
    "maxPhase": 5,
    "subject": "重畫的路標",
    "body": "塔外的路標已重畫。今天我先把木柴送到旅館，再回去看路況。你不用特地來找我，準備好再出發。",
    "choices": [
      {
        "label": "辛苦了",
        "response": "哈哈，木柴可比魔物好搬。"
      },
      {
        "label": "我會留意路況",
        "response": "好，有變化再告訴我。"
      }
    ]
  },
  {
    "id": "sel_lamp",
    "npc": "Selene",
    "event": 9,
    "maxPhase": 2,
    "subject": "一盞燈的實驗",
    "body": "Light the lamp. 我只改動了一個詞，再觀察結果。魔法不是猜得越多就越準，記得保留每一次的條件。",
    "choices": [
      {
        "label": "我會一次改一項",
        "response": "完美！不然我們根本不知道哪裡變了。"
      },
      {
        "label": "我想看看其他指令",
        "response": "下次帶一本筆記來。"
      }
    ]
  },
  {
    "id": "sel_gold",
    "npc": "Selene",
    "event": 21,
    "maxPhase": 3,
    "subject": "金箔偏移",
    "body": "水杯都朝同一方向偏移，但我們還不能排除其他原因。我把窗戶、位置與日期記在表上了。",
    "choices": [
      {
        "label": "我會找反例",
        "response": "好極了，別只找支持我的證據。"
      },
      {
        "label": "先保留原始數據",
        "response": "正合我意。"
      }
    ]
  },
  {
    "id": "sel_sample",
    "npc": "Selene",
    "event": 31,
    "maxPhase": 3,
    "subject": "凝膠的字母",
    "body": "樣本出現字母不代表牠理解文字。我和 Lucien 還需要比較正常樣本，請別隨意接觸異常凝膠。",
    "choices": [
      {
        "label": "我會避免接觸",
        "response": "對，先讓樣本留在玻璃盤。"
      },
      {
        "label": "我會記下外觀",
        "response": "可以，描述和解釋分開寫。"
      }
    ]
  },
  {
    "id": "sel_power",
    "npc": "Selene",
    "event": 34,
    "maxPhase": 5,
    "subject": "獨立供能",
    "body": "Bram 的試用容器能隔離字條的外部改寫。我正在檢查供能是否穩定；目前仍不能推論活著的意識也能如此保存。",
    "choices": [
      {
        "label": "先完成安全測試",
        "response": "好，我會保留失敗紀錄。"
      },
      {
        "label": "等當事人同意",
        "response": "當然。實驗不能替別人決定。"
      }
    ]
  },
  {
    "id": "bram_tools",
    "npc": "Bram",
    "event": 6,
    "maxPhase": 2,
    "subject": "別弄丟螺絲",
    "body": "新手，保養裝備時先把小零件放進盒子。別問我為什麼知道，工坊地板上有太多失蹤的螺絲。",
    "choices": [
      {
        "label": "我會收好",
        "response": "好，省得我趴在地上找。"
      },
      {
        "label": "我會請教你",
        "response": "有問題就拿來，別硬拆。"
      }
    ]
  },
  {
    "id": "bram_deer",
    "npc": "Bram",
    "event": 13,
    "maxPhase": 3,
    "subject": "木鹿的尾巴",
    "body": "那隻木鹿的草稿是我畫的，尾巴的要求是以前那個孩子提的。我怕記錯，把兩件事分開寫在紙上了。",
    "choices": [
      {
        "label": "這樣比較可靠",
        "response": "嗯，別把我畫的當成孩子畫的。"
      },
      {
        "label": "我想保留這個細節",
        "response": "拿去記吧，原件留在工坊。"
      }
    ]
  },
  {
    "id": "bram_parts",
    "npc": "Bram",
    "event": 32,
    "maxPhase": 4,
    "subject": "舊材料",
    "body": "Lucien 問我能不能做一個不連接原本裝置的小盒子。我可以先試著做外殼，至於裡面能不能正常運作，得交給懂魔法的人。",
    "choices": [
      {
        "label": "先做好外殼",
        "response": "行，我負責我懂的部分。"
      },
      {
        "label": "別急著承諾",
        "response": "這還用你說，倒楣蛋。"
      }
    ]
  },
  {
    "id": "bram_chair",
    "npc": "Bram",
    "event": 34,
    "maxPhase": 5,
    "subject": "椅腳修好了",
    "body": "旅館那張椅子應該不會再搖了。誰坐都行，別把它當作誰的王座。容器的螺絲也鎖好了，別自行拆開。",
    "choices": [
      {
        "label": "謝謝你",
        "response": "好啦，下次幫我收工具。"
      },
      {
        "label": "我會注意容器",
        "response": "對，不懂就先問。"
      }
    ]
  },
  {
    "id": "noct_names",
    "npc": "Noctis",
    "event": 17,
    "maxPhase": 3,
    "subject": "未填的空格",
    "body": "有些空白應該留下。若沒有證據，填上一個看似合理的名字，只會讓真正的名字更難找到。",
    "choices": [
      {
        "label": "我會留下空白",
        "response": "好。"
      },
      {
        "label": "我想找另一份紀錄",
        "response": "可以，別改原件。"
      }
    ]
  },
  {
    "id": "noct_mark",
    "npc": "Noctis",
    "event": 25,
    "maxPhase": 3,
    "subject": "倒序的字",
    "body": "GNIGNOL 反轉為 LONGING。我認出的是記號及先前的目擊紀錄，並非那隻生物更久以前的樣子。",
    "choices": [
      {
        "label": "我會分開記錄",
        "response": "很好。"
      },
      {
        "label": "我想知道記號的含意",
        "response": "仍待查證。"
      }
    ]
  },
  {
    "id": "noct_copy",
    "npc": "Noctis",
    "event": 29,
    "maxPhase": 4,
    "subject": "兩張紙",
    "body": "複寫的名字可以一樣，紙張卻不會因此變成同一張。我把未同步的副本收好了。",
    "choices": [
      {
        "label": "保留兩張",
        "response": "嗯。"
      },
      {
        "label": "我會記住這個差異",
        "response": "那就好。"
      }
    ]
  },
  {
    "id": "noct_archive",
    "npc": "Noctis",
    "event": 34,
    "maxPhase": 5,
    "subject": "原始紀錄",
    "body": "我會看守未同步的資料。若容器的測試有結果，也請保留失敗的那幾份。不要把任何人的名字從原稿抹掉。",
    "choices": [
      {
        "label": "我會保留紀錄",
        "response": "謝謝。"
      },
      {
        "label": "我會先詢問本人",
        "response": "應當如此。"
      }
    ]
  },
  {
    "id": "el_tax",
    "npc": "Elias",
    "event": 12,
    "maxPhase": 0,
    "subject": "永恆之主的徵稅通知",
    "body": "凡人！本大人正式向你徵收布丁一份。若無法繳納，亦可於下次見面挑戰本大人的技藝。此令由本人親自批准。",
    "choices": [
      {
        "label": "申請免稅",
        "response": "申請駁回！不過可以用聊天抵稅。"
      },
      {
        "label": "提出反訴",
        "response": "竟敢挑戰本大人的權威！下次見面再議。"
      }
    ],
    "follow": [
      "免稅案補充通知",
      "本大人決定暫緩徵稅。Mira 說布丁得分給大家，真是難以抗拒的政令。"
    ]
  },
  {
    "id": "el_bird",
    "npc": "Elias",
    "event": 19,
    "maxPhase": 1,
    "subject": "機密收藏品",
    "body": "敵方紙鳥已經進入本大人的收藏。翅膀的摺痕是戰術資料，絕對不許你笑。下次有空再比。",
    "choices": [
      {
        "label": "下次再比",
        "response": "很好！本大人正在研究新翼型。"
      },
      {
        "label": "保管好那隻鳥",
        "response": "還用你說，我才不會弄丟。"
      }
    ]
  },
  {
    "id": "el_repair",
    "npc": "Elias",
    "event": 22,
    "maxPhase": 2,
    "subject": "關於上次的湯",
    "body": "那隻紙鳥的翅膀已經黏好了。至於湯太鹹，是鹽罐的陰謀。如果下次還有空，可以再來廚房。沒有空也沒關係。你明天會回旅館吧？",
    "choices": [
      {
        "label": "有空再一起做",
        "response": "好。這次由本大人負責量鹽。"
      },
      {
        "label": "我會記得紙鳥",
        "response": "……嗯。別忘了那隻有補過的。"
      }
    ]
  },
  {
    "id": "el_handover",
    "npc": "Elias",
    "event": 30,
    "maxPhase": 3,
    "subject": "交接單",
    "body": "那張紙交給 Lucien 就好。你如果不想查也可以，本大人沒有催你的意思。……算了，既然交給你，就由你決定。",
    "choices": [
      {
        "label": "我會好好保管",
        "response": "嗯。別弄丟就行。"
      },
      {
        "label": "謝謝你願意給我",
        "response": "本大人只是順手！不用特地道謝。"
      }
    ]
  },
  {
    "id": "el_seats",
    "npc": "Elias",
    "event": 34,
    "maxPhase": 5,
    "subject": "恭喜",
    "body": "恭喜你找到家人。本來想送點什麼，但想了想，你大概已經有想要的東西了。杯子先放著吧。不用特地等本大人。",
    "choices": [
      {
        "label": "杯子會留著",
        "response": "回信收到了。先放著吧。"
      },
      {
        "label": "你想談時再說",
        "response": "……好。"
      }
    ]
  },
  {
    "id": "el_last",
    "npc": "Elias",
    "event": 34,
    "maxPhase": 5,
    "subject": "沒有主旨",
    "body": "你今天還會回旅館嗎？\n\n算了。這封信不用回。\n\n你也可以忘記它。\n\n不要忘記它。",
    "noReward": true,
    "preTruth": true,
    "noReply": true,
    "afterMail": "el_seats",
    "delay": 1
  },
  {
    "id": "odd_route",
    "npc": "Finn",
    "event": 20,
    "maxPhase": 3,
    "subject": "更正：溪邊路標",
    "body": "原件：Follow the path to the bridge.\n信封內另一張紙：Follow the path to the _____.\n兩張紙都在這裡，第二張字樣有缺漏。不要依缺漏的版本走路。",
    "choices": [
      {
        "label": "保留兩張紙",
        "response": "對，拿原件比對。"
      },
      {
        "label": "先不要前往",
        "response": "嗯，等路況確認再說。"
      }
    ],
    "kind": "異常來信",
    "noReward": true
  },
  {
    "id": "odd_index",
    "npc": "Lucien",
    "event": 32,
    "maxPhase": 4,
    "subject": "抄本與原稿",
    "body": "原稿：A record is not a life.\n同步抄本：A record is a life.\n兩份版本皆保留。少了一個 not，意思就變了。我已停止使用同步抄本。",
    "choices": [
      {
        "label": "原稿有否定詞",
        "response": "正確。這個差異不可忽略。"
      },
      {
        "label": "先保留兩份",
        "response": "合理，別直接覆寫。"
      }
    ],
    "kind": "異常來信",
    "noReward": true
  }
];
if(typeof module!=="undefined")module.exports=MailLettersG1c;
