/* LexiQuest G2a: offline daily-work bank. */
const WorkBankB = [
  [
    {
      "id": "work-B-0-0-000",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × soup and 2 × bread. Nothing else.",
      "answer": [
        "soup",
        "bread",
        "bread"
      ],
      "options": [
        "soup",
        "bread",
        "milk",
        "water"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 soup 與兩份 bread。",
      "template_id": "job-order-0-0",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-001",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: soup, bread and milk. The soup and milk are already ready. What is still missing?",
      "answer": [
        "bread"
      ],
      "options": [
        "bread",
        "soup",
        "milk",
        "water"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 soup、milk，缺 bread。",
      "template_id": "job-order-0-0",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-002",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest asks for 2 × soup and 1 × bread. They change 1 × soup to 1 × milk. Choose the final order.",
      "answer": [
        "soup",
        "bread",
        "milk"
      ],
      "options": [
        "soup",
        "bread",
        "milk",
        "water"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 soup，其中一份換成 milk，保留 bread。",
      "template_id": "job-order-0-0",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-003",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A: 2 × soup, 1 × bread. Guest B: 1 × soup, 2 × milk. Already prepared: 2 × soup, 1 × milk. Choose everything still needed.",
      "answer": [
        "soup",
        "bread",
        "milk"
      ],
      "options": [
        "soup",
        "bread",
        "milk",
        "water"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 soup 三份、bread 一份、milk 兩份，扣除已備各得一份。",
      "template_id": "job-order-0-0",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-004",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × rice and 2 × egg. Nothing else.",
      "answer": [
        "rice",
        "egg",
        "egg"
      ],
      "options": [
        "rice",
        "egg",
        "tea",
        "juice"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 rice 與兩份 egg。",
      "template_id": "job-order-0-1",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-005",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: rice, egg and tea. The rice and tea are already ready. What is still missing?",
      "answer": [
        "egg"
      ],
      "options": [
        "egg",
        "rice",
        "tea",
        "juice"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 rice、tea，缺 egg。",
      "template_id": "job-order-0-1",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-006",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: rice, egg, tea, juice. Guest wants rice and egg, but egg is unavailable. They accept juice as a replacement and do not want tea. Which pair should you serve?",
      "answer": [
        "rice and juice"
      ],
      "options": [
        "rice and juice",
        "rice and egg",
        "egg and juice",
        "rice and tea"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "egg 缺貨，使用同意的替代品 juice。",
      "template_id": "job-order-0-1",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-007",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A wants rice and egg. Guest B wants tea and juice. Update: A replaces egg with tea; B cancels juice. Already prepared: 1 × tea. Choose all items still needed.",
      "answer": [
        "rice",
        "tea"
      ],
      "options": [
        "rice",
        "egg",
        "tea",
        "juice"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 rice 一份、tea 兩份，已備一份 tea，剩 rice、tea。",
      "template_id": "job-order-0-1",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-008",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × salad and 2 × cheese. Nothing else.",
      "answer": [
        "salad",
        "cheese",
        "cheese"
      ],
      "options": [
        "salad",
        "cheese",
        "coffee",
        "water"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 salad 與兩份 cheese。",
      "template_id": "job-order-0-2",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-009",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: salad, cheese and coffee. The salad and coffee are already ready. What is still missing?",
      "answer": [
        "cheese"
      ],
      "options": [
        "cheese",
        "salad",
        "coffee",
        "water"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 salad、coffee，缺 cheese。",
      "template_id": "job-order-0-2",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-010",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Guest A needs salad and coffee. Guest B needs cheese and coffee. Which TWO items are requested by only one of them?",
      "answer": [
        "salad",
        "cheese"
      ],
      "options": [
        "salad",
        "cheese",
        "coffee",
        "water"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "coffee 兩人都要；只有 salad、cheese 各由一人指定。",
      "template_id": "job-order-0-2",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-011",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Guest A needs salad before noon. Guest B needs cheese after noon. Guest C needs coffee today. Stock: salad: available in the afternoon, cheese: available now, coffee: available in the afternoon, water: available now. Which order cannot be completed as requested?",
      "answer": [
        "Guest A"
      ],
      "options": [
        "Guest A",
        "Guest B",
        "Guest C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "salad 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-0-2",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-012",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × apple and 2 × toast. Nothing else.",
      "answer": [
        "apple",
        "toast",
        "toast"
      ],
      "options": [
        "apple",
        "toast",
        "milk",
        "tea"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 apple 與兩份 toast。",
      "template_id": "job-order-0-3",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-013",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: apple, toast and milk. The apple and milk are already ready. What is still missing?",
      "answer": [
        "toast"
      ],
      "options": [
        "toast",
        "apple",
        "milk",
        "tea"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 apple、milk，缺 toast。",
      "template_id": "job-order-0-3",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-014",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest asks for 2 × apple and 1 × toast. They change 1 × apple to 1 × milk. Choose the final order.",
      "answer": [
        "apple",
        "toast",
        "milk"
      ],
      "options": [
        "apple",
        "toast",
        "milk",
        "tea"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 apple，其中一份換成 milk，保留 toast。",
      "template_id": "job-order-0-3",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-015",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A: 2 × apple, 1 × toast. Guest B: 1 × apple, 2 × milk. Already prepared: 2 × apple, 1 × milk. Choose everything still needed.",
      "answer": [
        "apple",
        "toast",
        "milk"
      ],
      "options": [
        "apple",
        "toast",
        "milk",
        "tea"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 apple 三份、toast 一份、milk 兩份，扣除已備各得一份。",
      "template_id": "job-order-0-3",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-016",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × noodles and 2 × fish. Nothing else.",
      "answer": [
        "noodles",
        "fish",
        "fish"
      ],
      "options": [
        "noodles",
        "fish",
        "juice",
        "water"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 noodles 與兩份 fish。",
      "template_id": "job-order-0-4",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-017",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: noodles, fish and juice. The noodles and juice are already ready. What is still missing?",
      "answer": [
        "fish"
      ],
      "options": [
        "fish",
        "noodles",
        "juice",
        "water"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 noodles、juice，缺 fish。",
      "template_id": "job-order-0-4",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-018",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: noodles, fish, juice, water. Guest wants noodles and fish, but fish is unavailable. They accept water as a replacement and do not want juice. Which pair should you serve?",
      "answer": [
        "noodles and water"
      ],
      "options": [
        "noodles and water",
        "noodles and fish",
        "fish and water",
        "noodles and juice"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "fish 缺貨，使用同意的替代品 water。",
      "template_id": "job-order-0-4",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-019",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A wants noodles and fish. Guest B wants juice and water. Update: A replaces fish with juice; B cancels water. Already prepared: 1 × juice. Choose all items still needed.",
      "answer": [
        "noodles",
        "juice"
      ],
      "options": [
        "noodles",
        "fish",
        "juice",
        "water"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 noodles 一份、juice 兩份，已備一份 juice，剩 noodles、juice。",
      "template_id": "job-order-0-4",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-020",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × potato and 2 × chicken. Nothing else.",
      "answer": [
        "potato",
        "chicken",
        "chicken"
      ],
      "options": [
        "potato",
        "chicken",
        "tea",
        "milk"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 potato 與兩份 chicken。",
      "template_id": "job-order-0-5",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-021",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: potato, chicken and tea. The potato and tea are already ready. What is still missing?",
      "answer": [
        "chicken"
      ],
      "options": [
        "chicken",
        "potato",
        "tea",
        "milk"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 potato、tea，缺 chicken。",
      "template_id": "job-order-0-5",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-022",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Guest A needs potato and tea. Guest B needs chicken and tea. Which TWO items are requested by only one of them?",
      "answer": [
        "potato",
        "chicken"
      ],
      "options": [
        "potato",
        "chicken",
        "tea",
        "milk"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "tea 兩人都要；只有 potato、chicken 各由一人指定。",
      "template_id": "job-order-0-5",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-023",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Guest A needs potato before noon. Guest B needs chicken after noon. Guest C needs tea today. Stock: potato: available in the afternoon, chicken: available now, tea: available in the afternoon, milk: available now. Which order cannot be completed as requested?",
      "answer": [
        "Guest A"
      ],
      "options": [
        "Guest A",
        "Guest B",
        "Guest C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "potato 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-0-5",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-024",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × sandwich and 2 × banana. Nothing else.",
      "answer": [
        "sandwich",
        "banana",
        "banana"
      ],
      "options": [
        "sandwich",
        "banana",
        "water",
        "juice"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 sandwich 與兩份 banana。",
      "template_id": "job-order-0-6",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-025",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: sandwich, banana and water. The sandwich and water are already ready. What is still missing?",
      "answer": [
        "banana"
      ],
      "options": [
        "banana",
        "sandwich",
        "water",
        "juice"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 sandwich、water，缺 banana。",
      "template_id": "job-order-0-6",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-026",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest asks for 2 × sandwich and 1 × banana. They change 1 × sandwich to 1 × water. Choose the final order.",
      "answer": [
        "sandwich",
        "banana",
        "water"
      ],
      "options": [
        "sandwich",
        "banana",
        "water",
        "juice"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 sandwich，其中一份換成 water，保留 banana。",
      "template_id": "job-order-0-6",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-027",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A: 2 × sandwich, 1 × banana. Guest B: 1 × sandwich, 2 × water. Already prepared: 2 × sandwich, 1 × water. Choose everything still needed.",
      "answer": [
        "sandwich",
        "banana",
        "water"
      ],
      "options": [
        "sandwich",
        "banana",
        "water",
        "juice"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 sandwich 三份、banana 一份、water 兩份，扣除已備各得一份。",
      "template_id": "job-order-0-6",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-028",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × cake and 2 × bread. Nothing else.",
      "answer": [
        "cake",
        "bread",
        "bread"
      ],
      "options": [
        "cake",
        "bread",
        "tea",
        "milk"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 cake 與兩份 bread。",
      "template_id": "job-order-0-7",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-029",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: cake, bread and tea. The cake and tea are already ready. What is still missing?",
      "answer": [
        "bread"
      ],
      "options": [
        "bread",
        "cake",
        "tea",
        "milk"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 cake、tea，缺 bread。",
      "template_id": "job-order-0-7",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-030",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: cake, bread, tea, milk. Guest wants cake and bread, but bread is unavailable. They accept milk as a replacement and do not want tea. Which pair should you serve?",
      "answer": [
        "cake and milk"
      ],
      "options": [
        "cake and milk",
        "cake and bread",
        "bread and milk",
        "cake and tea"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "bread 缺貨，使用同意的替代品 milk。",
      "template_id": "job-order-0-7",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-031",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A wants cake and bread. Guest B wants tea and milk. Update: A replaces bread with tea; B cancels milk. Already prepared: 1 × tea. Choose all items still needed.",
      "answer": [
        "cake",
        "tea"
      ],
      "options": [
        "cake",
        "bread",
        "tea",
        "milk"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 cake 一份、tea 兩份，已備一份 tea，剩 cake、tea。",
      "template_id": "job-order-0-7",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-032",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × porridge and 2 × egg. Nothing else.",
      "answer": [
        "porridge",
        "egg",
        "egg"
      ],
      "options": [
        "porridge",
        "egg",
        "milk",
        "water"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 porridge 與兩份 egg。",
      "template_id": "job-order-0-8",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-033",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: porridge, egg and milk. The porridge and milk are already ready. What is still missing?",
      "answer": [
        "egg"
      ],
      "options": [
        "egg",
        "porridge",
        "milk",
        "water"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 porridge、milk，缺 egg。",
      "template_id": "job-order-0-8",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-034",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Guest A needs porridge and milk. Guest B needs egg and milk. Which TWO items are requested by only one of them?",
      "answer": [
        "porridge",
        "egg"
      ],
      "options": [
        "porridge",
        "egg",
        "milk",
        "water"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "milk 兩人都要；只有 porridge、egg 各由一人指定。",
      "template_id": "job-order-0-8",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-035",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Guest A needs porridge before noon. Guest B needs egg after noon. Guest C needs milk today. Stock: porridge: available in the afternoon, egg: available now, milk: available in the afternoon, water: available now. Which order cannot be completed as requested?",
      "answer": [
        "Guest A"
      ],
      "options": [
        "Guest A",
        "Guest B",
        "Guest C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "porridge 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-0-8",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-036",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × stew and 2 × rice. Nothing else.",
      "answer": [
        "stew",
        "rice",
        "rice"
      ],
      "options": [
        "stew",
        "rice",
        "juice",
        "tea"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 stew 與兩份 rice。",
      "template_id": "job-order-0-9",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-037",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: stew, rice and juice. The stew and juice are already ready. What is still missing?",
      "answer": [
        "rice"
      ],
      "options": [
        "rice",
        "stew",
        "juice",
        "tea"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 stew、juice，缺 rice。",
      "template_id": "job-order-0-9",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-038",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest asks for 2 × stew and 1 × rice. They change 1 × stew to 1 × juice. Choose the final order.",
      "answer": [
        "stew",
        "rice",
        "juice"
      ],
      "options": [
        "stew",
        "rice",
        "juice",
        "tea"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 stew，其中一份換成 juice，保留 rice。",
      "template_id": "job-order-0-9",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-039",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A: 2 × stew, 1 × rice. Guest B: 1 × stew, 2 × juice. Already prepared: 2 × stew, 1 × juice. Choose everything still needed.",
      "answer": [
        "stew",
        "rice",
        "juice"
      ],
      "options": [
        "stew",
        "rice",
        "juice",
        "tea"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 stew 三份、rice 一份、juice 兩份，扣除已備各得一份。",
      "template_id": "job-order-0-9",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-040",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × pie and 2 × salad. Nothing else.",
      "answer": [
        "pie",
        "salad",
        "salad"
      ],
      "options": [
        "pie",
        "salad",
        "water",
        "milk"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 pie 與兩份 salad。",
      "template_id": "job-order-0-10",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-041",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: pie, salad and water. The pie and water are already ready. What is still missing?",
      "answer": [
        "salad"
      ],
      "options": [
        "salad",
        "pie",
        "water",
        "milk"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 pie、water，缺 salad。",
      "template_id": "job-order-0-10",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-042",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: pie, salad, water, milk. Guest wants pie and salad, but salad is unavailable. They accept milk as a replacement and do not want water. Which pair should you serve?",
      "answer": [
        "pie and milk"
      ],
      "options": [
        "pie and milk",
        "pie and salad",
        "salad and milk",
        "pie and water"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "salad 缺貨，使用同意的替代品 milk。",
      "template_id": "job-order-0-10",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-043",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest A wants pie and salad. Guest B wants water and milk. Update: A replaces salad with water; B cancels milk. Already prepared: 1 × water. Choose all items still needed.",
      "answer": [
        "pie",
        "water"
      ],
      "options": [
        "pie",
        "salad",
        "water",
        "milk"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 pie 一份、water 兩份，已備一份 water，剩 pie、water。",
      "template_id": "job-order-0-10",
      "family_id": "job-order-0:3"
    },
    {
      "id": "work-B-0-0-044",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "order",
      "prompt": "Guest order: 1 × beans and 2 × toast. Nothing else.",
      "answer": [
        "beans",
        "toast",
        "toast"
      ],
      "options": [
        "beans",
        "toast",
        "tea",
        "juice"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 beans 與兩份 toast。",
      "template_id": "job-order-0-11",
      "family_id": "job-order-0:0"
    },
    {
      "id": "work-B-0-1-045",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Guest: beans, toast and tea. The beans and tea are already ready. What is still missing?",
      "answer": [
        "toast"
      ],
      "options": [
        "toast",
        "beans",
        "tea",
        "juice"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 beans、tea，缺 toast。",
      "template_id": "job-order-0-11",
      "family_id": "job-order-0:1"
    },
    {
      "id": "work-B-0-2-046",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Guest A needs beans and tea. Guest B needs toast and tea. Which TWO items are requested by only one of them?",
      "answer": [
        "beans",
        "toast"
      ],
      "options": [
        "beans",
        "toast",
        "tea",
        "juice"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "tea 兩人都要；只有 beans、toast 各由一人指定。",
      "template_id": "job-order-0-11",
      "family_id": "job-order-0:2"
    },
    {
      "id": "work-B-0-3-047",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Guest A needs beans before noon. Guest B needs toast after noon. Guest C needs tea today. Stock: beans: available in the afternoon, toast: available now, tea: available in the afternoon, juice: available now. Which order cannot be completed as requested?",
      "answer": [
        "Guest A"
      ],
      "options": [
        "Guest A",
        "Guest B",
        "Guest C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "beans 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-0-11",
      "family_id": "job-order-0:3"
    }
  ],
  [
    {
      "id": "work-B-1-0-000",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × rope and 2 × lantern. Nothing else.",
      "answer": [
        "rope",
        "lantern",
        "lantern"
      ],
      "options": [
        "rope",
        "lantern",
        "boots",
        "gloves"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 rope 與兩份 lantern。",
      "template_id": "job-order-1-0",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-001",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: rope, lantern and boots. The rope and boots are already ready. What is still missing?",
      "answer": [
        "lantern"
      ],
      "options": [
        "lantern",
        "rope",
        "boots",
        "gloves"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 rope、boots，缺 lantern。",
      "template_id": "job-order-1-0",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-002",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "The customer asks for 2 × rope and 1 × lantern. They change 1 × rope to 1 × boots. Choose the final order.",
      "answer": [
        "rope",
        "lantern",
        "boots"
      ],
      "options": [
        "rope",
        "lantern",
        "boots",
        "gloves"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 rope，其中一份換成 boots，保留 lantern。",
      "template_id": "job-order-1-0",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-003",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Order A: 2 × rope, 1 × lantern. Order B: 1 × rope, 2 × boots. Already prepared: 2 × rope, 1 × boots. Choose everything still needed.",
      "answer": [
        "rope",
        "lantern",
        "boots"
      ],
      "options": [
        "rope",
        "lantern",
        "boots",
        "gloves"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 rope 三份、lantern 一份、boots 兩份，扣除已備各得一份。",
      "template_id": "job-order-1-0",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-004",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × shield and 2 × sword. Nothing else.",
      "answer": [
        "shield",
        "sword",
        "sword"
      ],
      "options": [
        "shield",
        "sword",
        "cloak",
        "bag"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 shield 與兩份 sword。",
      "template_id": "job-order-1-1",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-005",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: shield, sword and cloak. The shield and cloak are already ready. What is still missing?",
      "answer": [
        "sword"
      ],
      "options": [
        "sword",
        "shield",
        "cloak",
        "bag"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 shield、cloak，缺 sword。",
      "template_id": "job-order-1-1",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-006",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: shield, sword, cloak, bag. The customer wants shield and sword, but sword is unavailable. They accept bag as a replacement and do not want cloak. Which pair should you pack?",
      "answer": [
        "shield and bag"
      ],
      "options": [
        "shield and bag",
        "shield and sword",
        "sword and bag",
        "shield and cloak"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "sword 缺貨，使用同意的替代品 bag。",
      "template_id": "job-order-1-1",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-007",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Customer A wants shield and sword. Customer B wants cloak and bag. Update: A replaces sword with cloak; B cancels bag. Already prepared: 1 × cloak. Choose all items still needed.",
      "answer": [
        "shield",
        "cloak"
      ],
      "options": [
        "shield",
        "sword",
        "cloak",
        "bag"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 shield 一份、cloak 兩份，已備一份 cloak，剩 shield、cloak。",
      "template_id": "job-order-1-1",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-008",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × map and 2 × compass. Nothing else.",
      "answer": [
        "map",
        "compass",
        "compass"
      ],
      "options": [
        "map",
        "compass",
        "bottle",
        "lamp"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 map 與兩份 compass。",
      "template_id": "job-order-1-2",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-009",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: map, compass and bottle. The map and bottle are already ready. What is still missing?",
      "answer": [
        "compass"
      ],
      "options": [
        "compass",
        "map",
        "bottle",
        "lamp"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 map、bottle，缺 compass。",
      "template_id": "job-order-1-2",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-010",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Order A needs map and bottle. Order B needs compass and bottle. Which TWO items are requested by only one of them?",
      "answer": [
        "map",
        "compass"
      ],
      "options": [
        "map",
        "compass",
        "bottle",
        "lamp"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "bottle 兩人都要；只有 map、compass 各由一人指定。",
      "template_id": "job-order-1-2",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-011",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Order A needs map before noon. Order B needs compass after noon. Order C needs bottle today. Stock: map: available in the afternoon, compass: available now, bottle: available in the afternoon, lamp: available now. Which order cannot be completed as requested?",
      "answer": [
        "Order A"
      ],
      "options": [
        "Order A",
        "Order B",
        "Order C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "map 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-1-2",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-012",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × hammer and 2 × nails. Nothing else.",
      "answer": [
        "hammer",
        "nails",
        "nails"
      ],
      "options": [
        "hammer",
        "nails",
        "wood",
        "brush"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 hammer 與兩份 nails。",
      "template_id": "job-order-1-3",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-013",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: hammer, nails and wood. The hammer and wood are already ready. What is still missing?",
      "answer": [
        "nails"
      ],
      "options": [
        "nails",
        "hammer",
        "wood",
        "brush"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 hammer、wood，缺 nails。",
      "template_id": "job-order-1-3",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-014",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "The customer asks for 2 × hammer and 1 × nails. They change 1 × hammer to 1 × wood. Choose the final order.",
      "answer": [
        "hammer",
        "nails",
        "wood"
      ],
      "options": [
        "hammer",
        "nails",
        "wood",
        "brush"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 hammer，其中一份換成 wood，保留 nails。",
      "template_id": "job-order-1-3",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-015",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Order A: 2 × hammer, 1 × nails. Order B: 1 × hammer, 2 × wood. Already prepared: 2 × hammer, 1 × wood. Choose everything still needed.",
      "answer": [
        "hammer",
        "nails",
        "wood"
      ],
      "options": [
        "hammer",
        "nails",
        "wood",
        "brush"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 hammer 三份、nails 一份、wood 兩份，扣除已備各得一份。",
      "template_id": "job-order-1-3",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-016",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × paper and 2 × ink. Nothing else.",
      "answer": [
        "paper",
        "ink",
        "ink"
      ],
      "options": [
        "paper",
        "ink",
        "pen",
        "envelope"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 paper 與兩份 ink。",
      "template_id": "job-order-1-4",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-017",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: paper, ink and pen. The paper and pen are already ready. What is still missing?",
      "answer": [
        "ink"
      ],
      "options": [
        "ink",
        "paper",
        "pen",
        "envelope"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 paper、pen，缺 ink。",
      "template_id": "job-order-1-4",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-018",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: paper, ink, pen, envelope. The customer wants paper and ink, but ink is unavailable. They accept envelope as a replacement and do not want pen. Which pair should you pack?",
      "answer": [
        "paper and envelope"
      ],
      "options": [
        "paper and envelope",
        "paper and ink",
        "ink and envelope",
        "paper and pen"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "ink 缺貨，使用同意的替代品 envelope。",
      "template_id": "job-order-1-4",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-019",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Customer A wants paper and ink. Customer B wants pen and envelope. Update: A replaces ink with pen; B cancels envelope. Already prepared: 1 × pen. Choose all items still needed.",
      "answer": [
        "paper",
        "pen"
      ],
      "options": [
        "paper",
        "ink",
        "pen",
        "envelope"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 paper 一份、pen 兩份，已備一份 pen，剩 paper、pen。",
      "template_id": "job-order-1-4",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-020",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × basket and 2 × cloth. Nothing else.",
      "answer": [
        "basket",
        "cloth",
        "cloth"
      ],
      "options": [
        "basket",
        "cloth",
        "soap",
        "bucket"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 basket 與兩份 cloth。",
      "template_id": "job-order-1-5",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-021",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: basket, cloth and soap. The basket and soap are already ready. What is still missing?",
      "answer": [
        "cloth"
      ],
      "options": [
        "cloth",
        "basket",
        "soap",
        "bucket"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 basket、soap，缺 cloth。",
      "template_id": "job-order-1-5",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-022",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Order A needs basket and soap. Order B needs cloth and soap. Which TWO items are requested by only one of them?",
      "answer": [
        "basket",
        "cloth"
      ],
      "options": [
        "basket",
        "cloth",
        "soap",
        "bucket"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "soap 兩人都要；只有 basket、cloth 各由一人指定。",
      "template_id": "job-order-1-5",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-023",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Order A needs basket before noon. Order B needs cloth after noon. Order C needs soap today. Stock: basket: available in the afternoon, cloth: available now, soap: available in the afternoon, bucket: available now. Which order cannot be completed as requested?",
      "answer": [
        "Order A"
      ],
      "options": [
        "Order A",
        "Order B",
        "Order C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "basket 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-1-5",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-024",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × bow and 2 × arrows. Nothing else.",
      "answer": [
        "bow",
        "arrows",
        "arrows"
      ],
      "options": [
        "bow",
        "arrows",
        "helmet",
        "belt"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 bow 與兩份 arrows。",
      "template_id": "job-order-1-6",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-025",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: bow, arrows and helmet. The bow and helmet are already ready. What is still missing?",
      "answer": [
        "arrows"
      ],
      "options": [
        "arrows",
        "bow",
        "helmet",
        "belt"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 bow、helmet，缺 arrows。",
      "template_id": "job-order-1-6",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-026",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "The customer asks for 2 × bow and 1 × arrows. They change 1 × bow to 1 × helmet. Choose the final order.",
      "answer": [
        "bow",
        "arrows",
        "helmet"
      ],
      "options": [
        "bow",
        "arrows",
        "helmet",
        "belt"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 bow，其中一份換成 helmet，保留 arrows。",
      "template_id": "job-order-1-6",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-027",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Order A: 2 × bow, 1 × arrows. Order B: 1 × bow, 2 × helmet. Already prepared: 2 × bow, 1 × helmet. Choose everything still needed.",
      "answer": [
        "bow",
        "arrows",
        "helmet"
      ],
      "options": [
        "bow",
        "arrows",
        "helmet",
        "belt"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 bow 三份、arrows 一份、helmet 兩份，扣除已備各得一份。",
      "template_id": "job-order-1-6",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-028",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × tent and 2 × blanket. Nothing else.",
      "answer": [
        "tent",
        "blanket",
        "blanket"
      ],
      "options": [
        "tent",
        "blanket",
        "cup",
        "plate"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 tent 與兩份 blanket。",
      "template_id": "job-order-1-7",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-029",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: tent, blanket and cup. The tent and cup are already ready. What is still missing?",
      "answer": [
        "blanket"
      ],
      "options": [
        "blanket",
        "tent",
        "cup",
        "plate"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 tent、cup，缺 blanket。",
      "template_id": "job-order-1-7",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-030",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: tent, blanket, cup, plate. The customer wants tent and blanket, but blanket is unavailable. They accept plate as a replacement and do not want cup. Which pair should you pack?",
      "answer": [
        "tent and plate"
      ],
      "options": [
        "tent and plate",
        "tent and blanket",
        "blanket and plate",
        "tent and cup"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "blanket 缺貨，使用同意的替代品 plate。",
      "template_id": "job-order-1-7",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-031",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Customer A wants tent and blanket. Customer B wants cup and plate. Update: A replaces blanket with cup; B cancels plate. Already prepared: 1 × cup. Choose all items still needed.",
      "answer": [
        "tent",
        "cup"
      ],
      "options": [
        "tent",
        "blanket",
        "cup",
        "plate"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 tent 一份、cup 兩份，已備一份 cup，剩 tent、cup。",
      "template_id": "job-order-1-7",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-032",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × book and 2 × notebook. Nothing else.",
      "answer": [
        "book",
        "notebook",
        "notebook"
      ],
      "options": [
        "book",
        "notebook",
        "ruler",
        "pencil"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 book 與兩份 notebook。",
      "template_id": "job-order-1-8",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-033",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: book, notebook and ruler. The book and ruler are already ready. What is still missing?",
      "answer": [
        "notebook"
      ],
      "options": [
        "notebook",
        "book",
        "ruler",
        "pencil"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 book、ruler，缺 notebook。",
      "template_id": "job-order-1-8",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-034",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Order A needs book and ruler. Order B needs notebook and ruler. Which TWO items are requested by only one of them?",
      "answer": [
        "book",
        "notebook"
      ],
      "options": [
        "book",
        "notebook",
        "ruler",
        "pencil"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "ruler 兩人都要；只有 book、notebook 各由一人指定。",
      "template_id": "job-order-1-8",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-035",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Order A needs book before noon. Order B needs notebook after noon. Order C needs ruler today. Stock: book: available in the afternoon, notebook: available now, ruler: available in the afternoon, pencil: available now. Which order cannot be completed as requested?",
      "answer": [
        "Order A"
      ],
      "options": [
        "Order A",
        "Order B",
        "Order C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "book 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-1-8",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-036",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × coat and 2 × hat. Nothing else.",
      "answer": [
        "coat",
        "hat",
        "hat"
      ],
      "options": [
        "coat",
        "hat",
        "scarf",
        "boots"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 coat 與兩份 hat。",
      "template_id": "job-order-1-9",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-037",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: coat, hat and scarf. The coat and scarf are already ready. What is still missing?",
      "answer": [
        "hat"
      ],
      "options": [
        "hat",
        "coat",
        "scarf",
        "boots"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 coat、scarf，缺 hat。",
      "template_id": "job-order-1-9",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-038",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "The customer asks for 2 × coat and 1 × hat. They change 1 × coat to 1 × scarf. Choose the final order.",
      "answer": [
        "coat",
        "hat",
        "scarf"
      ],
      "options": [
        "coat",
        "hat",
        "scarf",
        "boots"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "原本兩份 coat，其中一份換成 scarf，保留 hat。",
      "template_id": "job-order-1-9",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-039",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Order A: 2 × coat, 1 × hat. Order B: 1 × coat, 2 × scarf. Already prepared: 2 × coat, 1 × scarf. Choose everything still needed.",
      "answer": [
        "coat",
        "hat",
        "scarf"
      ],
      "options": [
        "coat",
        "hat",
        "scarf",
        "boots"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "合計 coat 三份、hat 一份、scarf 兩份，扣除已備各得一份。",
      "template_id": "job-order-1-9",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-040",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × lock and 2 × key. Nothing else.",
      "answer": [
        "lock",
        "key",
        "key"
      ],
      "options": [
        "lock",
        "key",
        "chain",
        "bell"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 lock 與兩份 key。",
      "template_id": "job-order-1-10",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-041",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: lock, key and chain. The lock and chain are already ready. What is still missing?",
      "answer": [
        "key"
      ],
      "options": [
        "key",
        "lock",
        "chain",
        "bell"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 lock、chain，缺 key。",
      "template_id": "job-order-1-10",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-042",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "List: lock, key, chain, bell. The customer wants lock and key, but key is unavailable. They accept bell as a replacement and do not want chain. Which pair should you pack?",
      "answer": [
        "lock and bell"
      ],
      "options": [
        "lock and bell",
        "lock and key",
        "key and bell",
        "lock and chain"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "key 缺貨，使用同意的替代品 bell。",
      "template_id": "job-order-1-10",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-043",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Customer A wants lock and key. Customer B wants chain and bell. Update: A replaces key with chain; B cancels bell. Already prepared: 1 × chain. Choose all items still needed.",
      "answer": [
        "lock",
        "chain"
      ],
      "options": [
        "lock",
        "key",
        "chain",
        "bell"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "更新後為 lock 一份、chain 兩份，已備一份 chain，剩 lock、chain。",
      "template_id": "job-order-1-10",
      "family_id": "job-order-1:3"
    },
    {
      "id": "work-B-1-0-044",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Packing list: 1 × pot and 2 × pan. Nothing else.",
      "answer": [
        "pot",
        "pan",
        "pan"
      ],
      "options": [
        "pot",
        "pan",
        "spoon",
        "bowl"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "需要一份 pot 與兩份 pan。",
      "template_id": "job-order-1-11",
      "family_id": "job-order-1:0"
    },
    {
      "id": "work-B-1-1-045",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Order: pot, pan and spoon. The pot and spoon are already ready. What is still missing?",
      "answer": [
        "pan"
      ],
      "options": [
        "pan",
        "pot",
        "spoon",
        "bowl"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "原訂三種，已完成 pot、spoon，缺 pan。",
      "template_id": "job-order-1-11",
      "family_id": "job-order-1:1"
    },
    {
      "id": "work-B-1-2-046",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Order A needs pot and spoon. Order B needs pan and spoon. Which TWO items are requested by only one of them?",
      "answer": [
        "pot",
        "pan"
      ],
      "options": [
        "pot",
        "pan",
        "spoon",
        "bowl"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "spoon 兩人都要；只有 pot、pan 各由一人指定。",
      "template_id": "job-order-1-11",
      "family_id": "job-order-1:2"
    },
    {
      "id": "work-B-1-3-047",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Order A needs pot before noon. Order B needs pan after noon. Order C needs spoon today. Stock: pot: available in the afternoon, pan: available now, spoon: available in the afternoon, bowl: available now. Which order cannot be completed as requested?",
      "answer": [
        "Order A"
      ],
      "options": [
        "Order A",
        "Order B",
        "Order C",
        "All can be completed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "pot 下午才到，無法在中午前完成 A。",
      "template_id": "job-order-1-11",
      "family_id": "job-order-1:3"
    }
  ],
  [
    {
      "id": "work-B-2-0-000",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The librarian",
        "sorts",
        "the notes"
      ],
      "options": [
        "The librarian",
        "sorts",
        "sort",
        "the notes",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The librarian 搭配 sorts。",
      "template_id": "lib-repair-0",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-001",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the librarian with two friends ___ the notes.",
      "answer": [
        "sorts"
      ],
      "options": [
        "sorts",
        "sort",
        "sorting",
        "will sort"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The librarian 為單數；with 不改變主詞。",
      "template_id": "lib-repair-0",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-002",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "An old note reads: The librarian does not sorts the notes. Which correction preserves the meaning?",
      "answer": [
        "The librarian does not sort the notes."
      ],
      "options": [
        "The librarian does not sort the notes.",
        "The librarian do not sort the notes.",
        "The librarian does not sorts the notes.",
        "The librarian sorts the notes."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "does not 後使用原形 sort。",
      "template_id": "lib-repair-0",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-003",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Note A: The librarian sorts the notes. Note B: two helpers also do the same thing. Which summary keeps both facts and correct grammar?",
      "answer": [
        "The librarian sorts the notes; the helpers sort them."
      ],
      "options": [
        "The librarian sorts the notes; the helpers sort them.",
        "The librarian sort the notes; the helpers sorts the notes.",
        "The librarian does not sort the notes; the helpers sort the notes.",
        "The librarian sorts the notes; the helpers sorts the notes."
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數用 sorts，複數用 sort，不得將肯定改否定。",
      "template_id": "lib-repair-0",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-004",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The messenger",
        "carries",
        "the letters"
      ],
      "options": [
        "The messenger",
        "carries",
        "carry",
        "the letters",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The messenger 搭配 carries。",
      "template_id": "lib-repair-1",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-005",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the messenger with two friends ___ the letters.",
      "answer": [
        "carries"
      ],
      "options": [
        "carries",
        "carry",
        "carrying",
        "will carry"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The messenger 為單數；with 不改變主詞。",
      "template_id": "lib-repair-1",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-006",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore the question about a daily routine. Start with Do or Does. Select the parts in order.",
      "answer": [
        "Does",
        "the messenger",
        "carry",
        "the letters",
        "?"
      ],
      "options": [
        "Does",
        "Do",
        "the messenger",
        "carries",
        "carry",
        "the letters",
        "?"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "Does + 單數主詞 + 原形動詞。",
      "template_id": "lib-repair-1",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-007",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "multi",
      "prompt": "Choose ALL grammatical lines about this daily routine.",
      "answer": [
        "The messenger carries the letters.",
        "Does the messenger carry the letters?"
      ],
      "options": [
        "The messenger carries the letters.",
        "The messenger carry the letters.",
        "Does the messenger carries the letters?",
        "Does the messenger carry the letters?"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "肯定句單數用 carries；Does 問句用原形 carry。",
      "template_id": "lib-repair-1",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-008",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The guard",
        "checks",
        "the lock"
      ],
      "options": [
        "The guard",
        "checks",
        "check",
        "the lock",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The guard 搭配 checks。",
      "template_id": "lib-repair-2",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-009",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the guard with two friends ___ the lock.",
      "answer": [
        "checks"
      ],
      "options": [
        "checks",
        "check",
        "checking",
        "will check"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The guard 為單數；with 不改變主詞。",
      "template_id": "lib-repair-2",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-010",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The guard checks the lock every day. Rewrite the report for two people or animals doing the same action.",
      "answer": [
        "They check the lock every day."
      ],
      "options": [
        "They check the lock every day.",
        "They checks the lock every day.",
        "They does check the lock every day.",
        "They check the lock yesterday."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "they 複數用原形 check，保留 every day。",
      "template_id": "lib-repair-2",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-011",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The old report says: The guard check the lock, but the two helpers checks the lock. Which pair corrects both verbs?",
      "answer": [
        "checks / check"
      ],
      "options": [
        "checks / check",
        "check / checks",
        "checks / checks",
        "check / check"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數主詞用 checks，複數用 check。",
      "template_id": "lib-repair-2",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-012",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The bird",
        "flies",
        "over the roof"
      ],
      "options": [
        "The bird",
        "flies",
        "fly",
        "over the roof",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The bird 搭配 flies。",
      "template_id": "lib-repair-3",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-013",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the bird with two friends ___ over the roof.",
      "answer": [
        "flies"
      ],
      "options": [
        "flies",
        "fly",
        "flying",
        "will fly"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The bird 為單數；with 不改變主詞。",
      "template_id": "lib-repair-3",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-014",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "An old note reads: The bird does not flies over the roof. Which correction preserves the meaning?",
      "answer": [
        "The bird does not fly over the roof."
      ],
      "options": [
        "The bird does not fly over the roof.",
        "The bird do not fly over the roof.",
        "The bird does not flies over the roof.",
        "The bird flies over the roof."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "does not 後使用原形 fly。",
      "template_id": "lib-repair-3",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-015",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Note A: The bird flies over the roof. Note B: two helpers also do the same thing. Which summary keeps both facts and correct grammar?",
      "answer": [
        "The bird flies over the roof; the helpers fly over the roof."
      ],
      "options": [
        "The bird flies over the roof; the helpers fly over the roof.",
        "The bird fly over the roof; the helpers flies over the roof.",
        "The bird does not fly over the roof; the helpers fly over the roof.",
        "The bird flies over the roof; the helpers flies over the roof."
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數用 flies，複數用 fly，不得將肯定改否定。",
      "template_id": "lib-repair-3",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-016",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The child",
        "studies",
        "the map"
      ],
      "options": [
        "The child",
        "studies",
        "study",
        "the map",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The child 搭配 studies。",
      "template_id": "lib-repair-4",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-017",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the child with two friends ___ the map.",
      "answer": [
        "studies"
      ],
      "options": [
        "studies",
        "study",
        "studying",
        "will study"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The child 為單數；with 不改變主詞。",
      "template_id": "lib-repair-4",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-018",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore the question about a daily routine. Start with Do or Does. Select the parts in order.",
      "answer": [
        "Does",
        "the child",
        "study",
        "the map",
        "?"
      ],
      "options": [
        "Does",
        "Do",
        "the child",
        "studies",
        "study",
        "the map",
        "?"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "Does + 單數主詞 + 原形動詞。",
      "template_id": "lib-repair-4",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-019",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "multi",
      "prompt": "Choose ALL grammatical lines about this daily routine.",
      "answer": [
        "The child studies the map.",
        "Does the child study the map?"
      ],
      "options": [
        "The child studies the map.",
        "The child study the map.",
        "Does the child studies the map?",
        "Does the child study the map?"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "肯定句單數用 studies；Does 問句用原形 study。",
      "template_id": "lib-repair-4",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-020",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The cook",
        "washes",
        "the cups"
      ],
      "options": [
        "The cook",
        "washes",
        "wash",
        "the cups",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The cook 搭配 washes。",
      "template_id": "lib-repair-5",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-021",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the cook with two friends ___ the cups.",
      "answer": [
        "washes"
      ],
      "options": [
        "washes",
        "wash",
        "washing",
        "will wash"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The cook 為單數；with 不改變主詞。",
      "template_id": "lib-repair-5",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-022",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The cook washes the cups every day. Rewrite the report for two people or animals doing the same action.",
      "answer": [
        "They wash the cups every day."
      ],
      "options": [
        "They wash the cups every day.",
        "They washes the cups every day.",
        "They does wash the cups every day.",
        "They wash the cups yesterday."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "they 複數用原形 wash，保留 every day。",
      "template_id": "lib-repair-5",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-023",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The old report says: The cook wash the cups, but the two helpers washes the cups. Which pair corrects both verbs?",
      "answer": [
        "washes / wash"
      ],
      "options": [
        "washes / wash",
        "wash / washes",
        "washes / washes",
        "wash / wash"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數主詞用 washes，複數用 wash。",
      "template_id": "lib-repair-5",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-024",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The fox",
        "hides",
        "its food"
      ],
      "options": [
        "The fox",
        "hides",
        "hide",
        "its food",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The fox 搭配 hides。",
      "template_id": "lib-repair-6",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-025",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the fox with two friends ___ its food.",
      "answer": [
        "hides"
      ],
      "options": [
        "hides",
        "hide",
        "hideing",
        "will hide"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The fox 為單數；with 不改變主詞。",
      "template_id": "lib-repair-6",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-026",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "An old note reads: The fox does not hides its food. Which correction preserves the meaning?",
      "answer": [
        "The fox does not hide its food."
      ],
      "options": [
        "The fox does not hide its food.",
        "The fox do not hide its food.",
        "The fox does not hides its food.",
        "The fox hides its food."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "does not 後使用原形 hide。",
      "template_id": "lib-repair-6",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-027",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Note A: The fox hides its food. Note B: two helpers also hide their own food. Which summary keeps both facts and correct grammar?",
      "answer": [
        "The fox hides its food; the helpers hide their food."
      ],
      "options": [
        "The fox hides its food; the helpers hide their food.",
        "The fox hide its food; the helpers hides their food.",
        "The fox does not hide its food; the helpers hide their food.",
        "The fox hides its food; the helpers hides their food."
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數用 hides，複數用 hide，不得將肯定改否定。",
      "template_id": "lib-repair-6",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-028",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The teacher",
        "teaches",
        "the class"
      ],
      "options": [
        "The teacher",
        "teaches",
        "teach",
        "the class",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The teacher 搭配 teaches。",
      "template_id": "lib-repair-7",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-029",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the teacher with two friends ___ the class.",
      "answer": [
        "teaches"
      ],
      "options": [
        "teaches",
        "teach",
        "teaching",
        "will teach"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The teacher 為單數；with 不改變主詞。",
      "template_id": "lib-repair-7",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-030",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore the question about a daily routine. Start with Do or Does. Select the parts in order.",
      "answer": [
        "Does",
        "the teacher",
        "teach",
        "the class",
        "?"
      ],
      "options": [
        "Does",
        "Do",
        "the teacher",
        "teaches",
        "teach",
        "the class",
        "?"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "Does + 單數主詞 + 原形動詞。",
      "template_id": "lib-repair-7",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-031",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "multi",
      "prompt": "Choose ALL grammatical lines about this daily routine.",
      "answer": [
        "The teacher teaches the class.",
        "Does the teacher teach the class?"
      ],
      "options": [
        "The teacher teaches the class.",
        "The teacher teach the class.",
        "Does the teacher teaches the class?",
        "Does the teacher teach the class?"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "肯定句單數用 teaches；Does 問句用原形 teach。",
      "template_id": "lib-repair-7",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-032",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The owner",
        "fixes",
        "the lamp"
      ],
      "options": [
        "The owner",
        "fixes",
        "fix",
        "the lamp",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The owner 搭配 fixes。",
      "template_id": "lib-repair-8",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-033",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the owner with two friends ___ the lamp.",
      "answer": [
        "fixes"
      ],
      "options": [
        "fixes",
        "fix",
        "fixing",
        "will fix"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The owner 為單數；with 不改變主詞。",
      "template_id": "lib-repair-8",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-034",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The owner fixes the lamp every day. Rewrite the report for two people or animals doing the same action.",
      "answer": [
        "They fix the lamp every day."
      ],
      "options": [
        "They fix the lamp every day.",
        "They fixes the lamp every day.",
        "They does fix the lamp every day.",
        "They fix the lamp yesterday."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "they 複數用原形 fix，保留 every day。",
      "template_id": "lib-repair-8",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-035",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The old report says: The owner fix the lamp, but the two helpers fixes the lamp. Which pair corrects both verbs?",
      "answer": [
        "fixes / fix"
      ],
      "options": [
        "fixes / fix",
        "fix / fixes",
        "fixes / fixes",
        "fix / fix"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數主詞用 fixes，複數用 fix。",
      "template_id": "lib-repair-8",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-036",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The student",
        "tries",
        "a new game"
      ],
      "options": [
        "The student",
        "tries",
        "try",
        "a new game",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The student 搭配 tries。",
      "template_id": "lib-repair-9",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-037",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the student with two friends ___ a new game.",
      "answer": [
        "tries"
      ],
      "options": [
        "tries",
        "try",
        "trying",
        "will try"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The student 為單數；with 不改變主詞。",
      "template_id": "lib-repair-9",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-038",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "An old note reads: The student does not tries a new game. Which correction preserves the meaning?",
      "answer": [
        "The student does not try a new game."
      ],
      "options": [
        "The student does not try a new game.",
        "The student do not try a new game.",
        "The student does not tries a new game.",
        "The student tries a new game."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "does not 後使用原形 try。",
      "template_id": "lib-repair-9",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-039",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Note A: The student tries a new game. Note B: two helpers also do the same thing. Which summary keeps both facts and correct grammar?",
      "answer": [
        "The student tries a new game; the helpers try a new game."
      ],
      "options": [
        "The student tries a new game; the helpers try a new game.",
        "The student try a new game; the helpers tries a new game.",
        "The student does not try a new game; the helpers try a new game.",
        "The student tries a new game; the helpers tries a new game."
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數用 tries，複數用 try，不得將肯定改否定。",
      "template_id": "lib-repair-9",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-040",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The merchant",
        "buys",
        "fresh fruit"
      ],
      "options": [
        "The merchant",
        "buys",
        "buy",
        "fresh fruit",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The merchant 搭配 buys。",
      "template_id": "lib-repair-10",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-041",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the merchant with two friends ___ fresh fruit.",
      "answer": [
        "buys"
      ],
      "options": [
        "buys",
        "buy",
        "buying",
        "will buy"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The merchant 為單數；with 不改變主詞。",
      "template_id": "lib-repair-10",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-042",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore the question about a daily routine. Start with Do or Does. Select the parts in order.",
      "answer": [
        "Does",
        "the merchant",
        "buy",
        "fresh fruit",
        "?"
      ],
      "options": [
        "Does",
        "Do",
        "the merchant",
        "buys",
        "buy",
        "fresh fruit",
        "?"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "Does + 單數主詞 + 原形動詞。",
      "template_id": "lib-repair-10",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-043",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "multi",
      "prompt": "Choose ALL grammatical lines about this daily routine.",
      "answer": [
        "The merchant buys fresh fruit.",
        "Does the merchant buy fresh fruit?"
      ],
      "options": [
        "The merchant buys fresh fruit.",
        "The merchant buy fresh fruit.",
        "Does the merchant buys fresh fruit?",
        "Does the merchant buy fresh fruit?"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "肯定句單數用 buys；Does 問句用原形 buy。",
      "template_id": "lib-repair-10",
      "family_id": "lib-repair:3"
    },
    {
      "id": "work-B-2-0-044",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "sentence",
      "prompt": "Restore a daily routine. Choose the subject, verb and final phrase in order.",
      "answer": [
        "The dog",
        "watches",
        "the gate"
      ],
      "options": [
        "The dog",
        "watches",
        "watch",
        "the gate",
        "yesterday"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "單數主詞 The dog 搭配 watches。",
      "template_id": "lib-repair-11",
      "family_id": "lib-repair:0"
    },
    {
      "id": "work-B-2-1-045",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "Choose the correct present-simple verb: Every day, the dog with two friends ___ the gate.",
      "answer": [
        "watches"
      ],
      "options": [
        "watches",
        "watch",
        "watching",
        "will watch"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "主詞 The dog 為單數；with 不改變主詞。",
      "template_id": "lib-repair-11",
      "family_id": "lib-repair:1"
    },
    {
      "id": "work-B-2-2-046",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The dog watches the gate every day. Rewrite the report for two people or animals doing the same action.",
      "answer": [
        "They watch the gate every day."
      ],
      "options": [
        "They watch the gate every day.",
        "They watches the gate every day.",
        "They does watch the gate every day.",
        "They watch the gate yesterday."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "they 複數用原形 watch，保留 every day。",
      "template_id": "lib-repair-11",
      "family_id": "lib-repair:2"
    },
    {
      "id": "work-B-2-3-047",
      "point": "third_person",
      "subskill": "verb_s",
      "type": "forest",
      "prompt": "The old report says: The dog watch the gate, but the two helpers watches the gate. Which pair corrects both verbs?",
      "answer": [
        "watches / watch"
      ],
      "options": [
        "watches / watch",
        "watch / watches",
        "watches / watches",
        "watch / watch"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "單數主詞用 watches，複數用 watch。",
      "template_id": "lib-repair-11",
      "family_id": "lib-repair:3"
    }
  ],
  [
    {
      "id": "work-B-3-0-base000",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Moonleaf grows beside the river; Sunroot grows on the hill; Silverfern and Ghostweed are in the basket. Which plant is listed beside the river?",
      "answer": [
        "Moonleaf"
      ],
      "options": [
        "Moonleaf",
        "Sunroot",
        "Silverfern",
        "Ghostweed"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Moonleaf 在 river 旁。",
      "template_id": "forest-field-0",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base001",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Moonleaf — river, sunlight; Sunroot — hill, sunlight; Silverfern — river, shade; Ghostweed — cave, shade. Finn cannot go to the river today. He needs a plant that grows in sunlight. Which one can he collect?",
      "answer": [
        "Sunroot"
      ],
      "options": [
        "Sunroot",
        "Moonleaf",
        "Silverfern",
        "Ghostweed"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Moonleaf 和 Sunroot 需 sunlight，排除 river 後選 Sunroot。",
      "template_id": "forest-field-0",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base002",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Moonleaf — river, sunlight; Sunroot — hill, sunlight; Silverfern — river, shade; Ghostweed — cave, shade. A healer needs one plant growing at the river in sunlight and another growing at the same place in shade. Which two should Finn collect?",
      "answer": [
        "Moonleaf and Silverfern"
      ],
      "options": [
        "Moonleaf and Silverfern",
        "Moonleaf and Sunroot",
        "Silverfern and Ghostweed",
        "Sunroot and Ghostweed"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 river、不同生長條件的兩株為 Moonleaf 與 Silverfern。",
      "template_id": "forest-field-0",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base003",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Moonleaf — river, sunlight; Sunroot — hill, sunlight; Silverfern — river, shade; Ghostweed — cave, shade. Order: collect one plant from the river that needs sunlight, plus one from the cave. Update: the cave is closed; replace its plant with one from the hill. You already have Moonleaf. What must you collect now?",
      "answer": [
        "Sunroot"
      ],
      "options": [
        "Sunroot",
        "Moonleaf",
        "Silverfern",
        "Ghostweed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Moonleaf 已有；cave 禁入，改採 hill 的 Sunroot。",
      "template_id": "forest-field-0",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base004",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Starcap grows beside the pond; Rainmoss grows in the meadow; Goldreed and Duskbud are in the basket. Which plant is listed beside the pond?",
      "answer": [
        "Starcap"
      ],
      "options": [
        "Starcap",
        "Rainmoss",
        "Goldreed",
        "Duskbud"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Starcap 在 pond 旁。",
      "template_id": "forest-field-1",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base005",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Starcap — pond, moist soil; Rainmoss — meadow, moist soil; Goldreed — pond, dry soil; Duskbud — woods, dry soil. Finn cannot go to the pond today. He needs a plant that grows in moist soil. Which one can he collect?",
      "answer": [
        "Rainmoss"
      ],
      "options": [
        "Rainmoss",
        "Starcap",
        "Goldreed",
        "Duskbud"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Starcap 和 Rainmoss 需 moist soil，排除 pond 後選 Rainmoss。",
      "template_id": "forest-field-1",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base006",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Starcap — pond, moist soil; Rainmoss — meadow, moist soil; Goldreed — pond, dry soil; Duskbud — woods, dry soil. A healer needs one plant growing at the pond in moist soil and another growing at the same place in dry soil. Which two should Finn collect?",
      "answer": [
        "Starcap and Goldreed"
      ],
      "options": [
        "Starcap and Goldreed",
        "Starcap and Rainmoss",
        "Goldreed and Duskbud",
        "Rainmoss and Duskbud"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 pond、不同生長條件的兩株為 Starcap 與 Goldreed。",
      "template_id": "forest-field-1",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base007",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Starcap — pond, moist soil; Rainmoss — meadow, moist soil; Goldreed — pond, dry soil; Duskbud — woods, dry soil. Order: collect one plant from the pond that needs moist soil, plus one from the woods. Update: the woods are closed; replace its plant with one from the meadow. You already have Starcap. What must you collect now?",
      "answer": [
        "Rainmoss"
      ],
      "options": [
        "Rainmoss",
        "Starcap",
        "Goldreed",
        "Duskbud"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Starcap 已有；woods 禁入，改採 meadow 的 Rainmoss。",
      "template_id": "forest-field-1",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base008",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Redberry grows beside the stream; Cloudbloom grows on the cliff; Froststem and Stonevine are in the basket. Which plant is listed beside the stream?",
      "answer": [
        "Redberry"
      ],
      "options": [
        "Redberry",
        "Cloudbloom",
        "Froststem",
        "Stonevine"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Redberry 在 stream 旁。",
      "template_id": "forest-field-2",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base009",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Redberry — stream, warm air; Cloudbloom — cliff, warm air; Froststem — stream, cold air; Stonevine — grove, cold air. Finn cannot go to the stream today. He needs a plant that grows in warm air. Which one can he collect?",
      "answer": [
        "Cloudbloom"
      ],
      "options": [
        "Cloudbloom",
        "Redberry",
        "Froststem",
        "Stonevine"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Redberry 和 Cloudbloom 需 warm air，排除 stream 後選 Cloudbloom。",
      "template_id": "forest-field-2",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base010",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Redberry — stream, warm air; Cloudbloom — cliff, warm air; Froststem — stream, cold air; Stonevine — grove, cold air. A healer needs one plant growing at the stream in warm air and another growing at the same place in cold air. Which two should Finn collect?",
      "answer": [
        "Redberry and Froststem"
      ],
      "options": [
        "Redberry and Froststem",
        "Redberry and Cloudbloom",
        "Froststem and Stonevine",
        "Cloudbloom and Stonevine"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 stream、不同生長條件的兩株為 Redberry 與 Froststem。",
      "template_id": "forest-field-2",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base011",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Redberry — stream, warm air; Cloudbloom — cliff, warm air; Froststem — stream, cold air; Stonevine — grove, cold air. Order: collect one plant from the stream that needs warm air, plus one from the grove. Update: the grove is closed; replace its plant with one from the cliff. You already have Redberry. What must you collect now?",
      "answer": [
        "Cloudbloom"
      ],
      "options": [
        "Cloudbloom",
        "Redberry",
        "Froststem",
        "Stonevine"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Redberry 已有；grove 禁入，改採 cliff 的 Cloudbloom。",
      "template_id": "forest-field-2",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base012",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Brightfern grows beside the lake; Pebblewort grows on the path; Sootgrass and Willowbud are in the basket. Which plant is listed beside the lake?",
      "answer": [
        "Brightfern"
      ],
      "options": [
        "Brightfern",
        "Pebblewort",
        "Sootgrass",
        "Willowbud"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Brightfern 在 lake 旁。",
      "template_id": "forest-field-3",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base013",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Brightfern — lake, soft ground; Pebblewort — path, soft ground; Sootgrass — lake, hard ground; Willowbud — tunnel, hard ground. Finn cannot go to the lake today. He needs a plant that grows in soft ground. Which one can he collect?",
      "answer": [
        "Pebblewort"
      ],
      "options": [
        "Pebblewort",
        "Brightfern",
        "Sootgrass",
        "Willowbud"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Brightfern 和 Pebblewort 需 soft ground，排除 lake 後選 Pebblewort。",
      "template_id": "forest-field-3",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base014",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Brightfern — lake, soft ground; Pebblewort — path, soft ground; Sootgrass — lake, hard ground; Willowbud — tunnel, hard ground. A healer needs one plant growing at the lake in soft ground and another growing at the same place in hard ground. Which two should Finn collect?",
      "answer": [
        "Brightfern and Sootgrass"
      ],
      "options": [
        "Brightfern and Sootgrass",
        "Brightfern and Pebblewort",
        "Sootgrass and Willowbud",
        "Pebblewort and Willowbud"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 lake、不同生長條件的兩株為 Brightfern 與 Sootgrass。",
      "template_id": "forest-field-3",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base015",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Brightfern — lake, soft ground; Pebblewort — path, soft ground; Sootgrass — lake, hard ground; Willowbud — tunnel, hard ground. Order: collect one plant from the lake that needs soft ground, plus one from the tunnel. Update: the tunnel is closed; replace its plant with one from the path. You already have Brightfern. What must you collect now?",
      "answer": [
        "Pebblewort"
      ],
      "options": [
        "Pebblewort",
        "Brightfern",
        "Sootgrass",
        "Willowbud"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Brightfern 已有；tunnel 禁入，改採 path 的 Pebblewort。",
      "template_id": "forest-field-3",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base016",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Mistflower grows beside the waterfall; Pineleaf grows on the ridge; Snowcap and Amberroot are in the basket. Which plant is listed beside the waterfall?",
      "answer": [
        "Mistflower"
      ],
      "options": [
        "Mistflower",
        "Pineleaf",
        "Snowcap",
        "Amberroot"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Mistflower 在 waterfall 旁。",
      "template_id": "forest-field-4",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base017",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Mistflower — waterfall, shade; Pineleaf — ridge, shade; Snowcap — waterfall, sunlight; Amberroot — hollow, sunlight. Finn cannot go to the waterfall today. He needs a plant that grows in shade. Which one can he collect?",
      "answer": [
        "Pineleaf"
      ],
      "options": [
        "Pineleaf",
        "Mistflower",
        "Snowcap",
        "Amberroot"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Mistflower 和 Pineleaf 需 shade，排除 waterfall 後選 Pineleaf。",
      "template_id": "forest-field-4",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base018",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Mistflower — waterfall, shade; Pineleaf — ridge, shade; Snowcap — waterfall, sunlight; Amberroot — hollow, sunlight. A healer needs one plant growing at the waterfall in shade and another growing at the same place in sunlight. Which two should Finn collect?",
      "answer": [
        "Mistflower and Snowcap"
      ],
      "options": [
        "Mistflower and Snowcap",
        "Mistflower and Pineleaf",
        "Snowcap and Amberroot",
        "Pineleaf and Amberroot"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 waterfall、不同生長條件的兩株為 Mistflower 與 Snowcap。",
      "template_id": "forest-field-4",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base019",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Mistflower — waterfall, shade; Pineleaf — ridge, shade; Snowcap — waterfall, sunlight; Amberroot — hollow, sunlight. Order: collect one plant from the waterfall that needs shade, plus one from the hollow. Update: the hollow is closed; replace its plant with one from the ridge. You already have Mistflower. What must you collect now?",
      "answer": [
        "Pineleaf"
      ],
      "options": [
        "Pineleaf",
        "Mistflower",
        "Snowcap",
        "Amberroot"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Mistflower 已有；hollow 禁入，改採 ridge 的 Pineleaf。",
      "template_id": "forest-field-4",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base020",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Pearlgrass grows beside the marsh; Dawnmoss grows in the field; Ironleaf and Nightreed are in the basket. Which plant is listed beside the marsh?",
      "answer": [
        "Pearlgrass"
      ],
      "options": [
        "Pearlgrass",
        "Dawnmoss",
        "Ironleaf",
        "Nightreed"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Pearlgrass 在 marsh 旁。",
      "template_id": "forest-field-5",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base021",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Pearlgrass — marsh, wet ground; Dawnmoss — field, wet ground; Ironleaf — marsh, dry ground; Nightreed — cave, dry ground. Finn cannot go to the marsh today. He needs a plant that grows in wet ground. Which one can he collect?",
      "answer": [
        "Dawnmoss"
      ],
      "options": [
        "Dawnmoss",
        "Pearlgrass",
        "Ironleaf",
        "Nightreed"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Pearlgrass 和 Dawnmoss 需 wet ground，排除 marsh 後選 Dawnmoss。",
      "template_id": "forest-field-5",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base022",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Pearlgrass — marsh, wet ground; Dawnmoss — field, wet ground; Ironleaf — marsh, dry ground; Nightreed — cave, dry ground. A healer needs one plant growing at the marsh in wet ground and another growing at the same place in dry ground. Which two should Finn collect?",
      "answer": [
        "Pearlgrass and Ironleaf"
      ],
      "options": [
        "Pearlgrass and Ironleaf",
        "Pearlgrass and Dawnmoss",
        "Ironleaf and Nightreed",
        "Dawnmoss and Nightreed"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 marsh、不同生長條件的兩株為 Pearlgrass 與 Ironleaf。",
      "template_id": "forest-field-5",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base023",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Pearlgrass — marsh, wet ground; Dawnmoss — field, wet ground; Ironleaf — marsh, dry ground; Nightreed — cave, dry ground. Order: collect one plant from the marsh that needs wet ground, plus one from the cave. Update: the cave is closed; replace its plant with one from the field. You already have Pearlgrass. What must you collect now?",
      "answer": [
        "Dawnmoss"
      ],
      "options": [
        "Dawnmoss",
        "Pearlgrass",
        "Ironleaf",
        "Nightreed"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Pearlgrass 已有；cave 禁入，改採 field 的 Dawnmoss。",
      "template_id": "forest-field-5",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base024",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Copperbud grows beside the spring; Silverbloom grows on the hill; Skyvine and Rootcap are in the basket. Which plant is listed beside the spring?",
      "answer": [
        "Copperbud"
      ],
      "options": [
        "Copperbud",
        "Silverbloom",
        "Skyvine",
        "Rootcap"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Copperbud 在 spring 旁。",
      "template_id": "forest-field-6",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base025",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Copperbud — spring, shelter; Silverbloom — hill, shelter; Skyvine — spring, open sky; Rootcap — forest, open sky. Finn cannot go to the spring today. He needs a plant that grows in shelter. Which one can he collect?",
      "answer": [
        "Silverbloom"
      ],
      "options": [
        "Silverbloom",
        "Copperbud",
        "Skyvine",
        "Rootcap"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Copperbud 和 Silverbloom 需 shelter，排除 spring 後選 Silverbloom。",
      "template_id": "forest-field-6",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base026",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Copperbud — spring, shelter; Silverbloom — hill, shelter; Skyvine — spring, open sky; Rootcap — forest, open sky. A healer needs one plant growing at the spring in shelter and another growing at the same place in open sky. Which two should Finn collect?",
      "answer": [
        "Copperbud and Skyvine"
      ],
      "options": [
        "Copperbud and Skyvine",
        "Copperbud and Silverbloom",
        "Skyvine and Rootcap",
        "Silverbloom and Rootcap"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 spring、不同生長條件的兩株為 Copperbud 與 Skyvine。",
      "template_id": "forest-field-6",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base027",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Copperbud — spring, shelter; Silverbloom — hill, shelter; Skyvine — spring, open sky; Rootcap — forest, open sky. Order: collect one plant from the spring that needs shelter, plus one from the forest. Update: the forest is closed; replace its plant with one from the hill. You already have Copperbud. What must you collect now?",
      "answer": [
        "Silverbloom"
      ],
      "options": [
        "Silverbloom",
        "Copperbud",
        "Skyvine",
        "Rootcap"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Copperbud 已有；forest 禁入，改採 hill 的 Silverbloom。",
      "template_id": "forest-field-6",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base028",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Finn’s collection note: Glassreed grows beside the riverbank; Thornleaf grows in the clearing; Bluebell and Ashroot are in the basket. Which plant is listed beside the riverbank?",
      "answer": [
        "Glassreed"
      ],
      "options": [
        "Glassreed",
        "Thornleaf",
        "Bluebell",
        "Ashroot"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "採集紀錄指出 Glassreed 在 riverbank 旁。",
      "template_id": "forest-field-7",
      "family_id": "forest-guide:0"
    },
    {
      "id": "work-B-3-1-base029",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Glassreed — riverbank, cool air; Thornleaf — clearing, cool air; Bluebell — riverbank, warm air; Ashroot — ruin, warm air. Finn cannot go to the riverbank today. He needs a plant that grows in cool air. Which one can he collect?",
      "answer": [
        "Thornleaf"
      ],
      "options": [
        "Thornleaf",
        "Glassreed",
        "Bluebell",
        "Ashroot"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Glassreed 和 Thornleaf 需 cool air，排除 riverbank 後選 Thornleaf。",
      "template_id": "forest-field-7",
      "family_id": "forest-guide:1"
    },
    {
      "id": "work-B-3-2-base030",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Field guide: Glassreed — riverbank, cool air; Thornleaf — clearing, cool air; Bluebell — riverbank, warm air; Ashroot — ruin, warm air. A healer needs one plant growing at the riverbank in cool air and another growing at the same place in warm air. Which two should Finn collect?",
      "answer": [
        "Glassreed and Bluebell"
      ],
      "options": [
        "Glassreed and Bluebell",
        "Glassreed and Thornleaf",
        "Bluebell and Ashroot",
        "Thornleaf and Ashroot"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同地點 riverbank、不同生長條件的兩株為 Glassreed 與 Bluebell。",
      "template_id": "forest-field-7",
      "family_id": "forest-guide:2"
    },
    {
      "id": "work-B-3-3-base031",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Field guide: Glassreed — riverbank, cool air; Thornleaf — clearing, cool air; Bluebell — riverbank, warm air; Ashroot — ruin, warm air. Order: collect one plant from the riverbank that needs cool air, plus one from the ruin. Update: the ruin is closed; replace its plant with one from the clearing. You already have Glassreed. What must you collect now?",
      "answer": [
        "Thornleaf"
      ],
      "options": [
        "Thornleaf",
        "Glassreed",
        "Bluebell",
        "Ashroot"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Glassreed 已有；ruin 禁入，改採 clearing 的 Thornleaf。",
      "template_id": "forest-field-7",
      "family_id": "forest-guide:3"
    },
    {
      "id": "work-B-3-0-base032",
      "point": "animal_words",
      "subskill": "animal_sound",
      "type": "multi",
      "prompt": "Which TWO creatures are birds?",
      "answer": [
        "Owl",
        "Duck"
      ],
      "options": [
        "Owl",
        "Duck",
        "Fox",
        "Frog"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "owl、duck 都是鳥類。",
      "template_id": "work-B-3-0-064",
      "family_id": "work-B-3-0-base032"
    },
    {
      "id": "work-B-3-0-base033",
      "point": "context_words",
      "subskill": "context_synonym",
      "type": "forest",
      "prompt": "Which word describes a path with room for only one person?",
      "answer": [
        "Narrow"
      ],
      "options": [
        "Narrow",
        "Wide",
        "Deep",
        "Flat"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "narrow 表示狹窄。",
      "template_id": "work-B-3-0-065",
      "family_id": "work-B-3-0-base033"
    },
    {
      "id": "work-B-3-1-base034",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Finn needs two red berries and one blue flower. Choose the exact items.",
      "answer": [
        "Red berry",
        "Red berry",
        "Blue flower"
      ],
      "options": [
        "Red berry",
        "Blue flower",
        "Green leaf",
        "Yellow flower"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "數量必須為紅莓二、藍花一。",
      "template_id": "work-B-3-1-066",
      "family_id": "work-B-3-1-base034"
    },
    {
      "id": "work-B-3-1-base035",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "A sign says the north path is closed. The east path leads to the river. Finn needs water. Which path should he take?",
      "answer": [
        "East path"
      ],
      "options": [
        "North path",
        "East path",
        "West path",
        "Stay at the gate"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "北路關閉，東路通往水源。",
      "template_id": "work-B-3-1-067",
      "family_id": "work-B-3-1-base035"
    },
    {
      "id": "work-B-3-2-base036",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Collect only plants with white flowers AND wet roots. A: white/wet. B: red/wet. C: white/dry. D: white/wet. Select all that fit.",
      "answer": [
        "A",
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "A 與 D 同時符合兩項條件。",
      "template_id": "work-B-3-2-068",
      "family_id": "work-B-3-2-base036"
    },
    {
      "id": "work-B-3-2-base037",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "The bridge is closed; the ferry runs only after noon. Finn must reach the other bank this afternoon. Which plan works?",
      "answer": [
        "Wait until noon, then take the ferry."
      ],
      "options": [
        "Cross the bridge now.",
        "Wait until noon, then take the ferry.",
        "Take the ferry before noon.",
        "Walk along the same bank all day."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "渡船中午後才營運，符合下午抵達。",
      "template_id": "work-B-3-2-069",
      "family_id": "work-B-3-2-base037"
    },
    {
      "id": "work-B-3-3-base038",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Report: check the map before leaving; pick up the basket after the map; cross the open bridge after collecting the basket; report to Finn last. Put the four actions in order.",
      "answer": [
        "Check map",
        "Pick up basket",
        "Cross bridge",
        "Report to Finn"
      ],
      "options": [
        "Cross bridge",
        "Check map",
        "Report to Finn",
        "Pick up basket"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "before/after/last 決定先後。",
      "template_id": "work-B-3-3-070",
      "family_id": "work-B-3-3-base038"
    },
    {
      "id": "work-B-3-3-base039",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "multi",
      "prompt": "A: white flower, wet soil, safe. B: red flower, wet soil, safe. C: white flower, dry soil, unsafe. D: yellow flower, wet soil, safe. Mira needs a safe white plant; Selene needs a safe wet-soil plant but not the white one. Choose ALL plants that can satisfy Selene.",
      "answer": [
        "B",
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Selene 需 safe + wet soil + not white，B、D 都符合。",
      "template_id": "work-B-3-3-071",
      "family_id": "work-B-3-3-base039"
    },
    {
      "id": "work-B-3-0-040",
      "point": "animal_words",
      "subskill": "animal_sound",
      "type": "forest",
      "prompt": "A ranger records a young dog. Which label is correct?",
      "answer": [
        "Puppy"
      ],
      "options": [
        "Puppy",
        "Kitten",
        "Chick",
        "Lamb"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "puppy 指幼犬。",
      "template_id": "work-B-3-0-040",
      "family_id": "work-B-3-0-040"
    },
    {
      "id": "work-B-3-0-041",
      "point": "place_words",
      "subskill": "place_definition",
      "type": "forest",
      "prompt": "Where can Finn find plants growing in water?",
      "answer": [
        "Pond"
      ],
      "options": [
        "Pond",
        "Tower",
        "Forge",
        "Inn"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "pond 是池塘。",
      "template_id": "work-B-3-0-041",
      "family_id": "work-B-3-0-041"
    },
    {
      "id": "work-B-3-0-042",
      "point": "context_words",
      "subskill": "context_synonym",
      "type": "forest",
      "prompt": "Finn says the ground is damp. What does damp mean?",
      "answer": [
        "A little wet"
      ],
      "options": [
        "A little wet",
        "Very hot",
        "Completely dry",
        "Very hard"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "damp 是微濕。",
      "template_id": "work-B-3-0-042",
      "family_id": "work-B-3-0-042"
    },
    {
      "id": "work-B-3-0-043",
      "point": "animal_words",
      "subskill": "animal_sound",
      "type": "multi",
      "prompt": "Which TWO words describe parts of a bird?",
      "answer": [
        "Beak",
        "Feathers"
      ],
      "options": [
        "Beak",
        "Feathers",
        "Hooves",
        "Fins"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "beak 與 feathers 都是鳥類特徵。",
      "template_id": "work-B-3-0-043",
      "family_id": "work-B-3-0-043"
    },
    {
      "id": "work-B-3-0-044",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Finn’s list: a rope, a map and a lantern. Select all the items on his list.",
      "answer": [
        "Rope",
        "Map",
        "Lantern"
      ],
      "options": [
        "Rope",
        "Map",
        "Lantern",
        "Boots"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "清單有三種物品，不含 boots。",
      "template_id": "work-B-3-0-044",
      "family_id": "work-B-3-0-044"
    },
    {
      "id": "work-B-3-0-045",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First read the sign. Then pick up the basket. Choose the actions in order.",
      "answer": [
        "Read sign",
        "Pick up basket"
      ],
      "options": [
        "Read sign",
        "Pick up basket",
        "Go home",
        "Open gate"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "first、then 表示先後。",
      "template_id": "work-B-3-0-045",
      "family_id": "work-B-3-0-045"
    },
    {
      "id": "work-B-3-0-046",
      "point": "animal_words",
      "subskill": "animal_sound",
      "type": "forest",
      "prompt": "A tiny animal has a shell on its back, no legs, and moves slowly. Which label fits?",
      "answer": [
        "Snail"
      ],
      "options": [
        "Snail",
        "Owl",
        "Rabbit",
        "Fox"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "snail 是蝸牛。",
      "template_id": "work-B-3-0-046",
      "family_id": "work-B-3-0-046"
    },
    {
      "id": "work-B-3-0-047",
      "point": "context_words",
      "subskill": "context_synonym",
      "type": "forest",
      "prompt": "The sign says the fruit is ripe. Which meaning fits?",
      "answer": [
        "Ready to pick"
      ],
      "options": [
        "Ready to pick",
        "Too young to eat",
        "Already rotten",
        "Still frozen"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "ripe 表示成熟、可採收。",
      "template_id": "work-B-3-0-047",
      "family_id": "work-B-3-0-047"
    },
    {
      "id": "work-B-3-1-048",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Finn finds a nest with feathers next to a tree. Which entry should he look up in his guide?",
      "answer": [
        "Birds"
      ],
      "options": [
        "Birds",
        "Fish",
        "Mammals",
        "Insects"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "羽毛、鳥巢是鳥類的線索。",
      "template_id": "work-B-3-1-048",
      "family_id": "work-B-3-1-048"
    },
    {
      "id": "work-B-3-1-049",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "A sign lists: spring — berries; summer — blue flowers; autumn — nuts; winter — no picking. It is autumn. Which item can be collected according to the sign?",
      "answer": [
        "Nuts"
      ],
      "options": [
        "Nuts",
        "Berries",
        "Blue flowers",
        "All three"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "autumn 對應 nuts。",
      "template_id": "work-B-3-1-049",
      "family_id": "work-B-3-1-049"
    },
    {
      "id": "work-B-3-1-050",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Finn needs three berries. You have one. Select what you still need.",
      "answer": [
        "Berry",
        "Berry"
      ],
      "options": [
        "Berry",
        "Leaf",
        "Flower",
        "Mushroom"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "三份扣掉已有一份，剩兩份。",
      "template_id": "work-B-3-1-050",
      "family_id": "work-B-3-1-050"
    },
    {
      "id": "work-B-3-1-051",
      "point": "context_words",
      "subskill": "context_synonym",
      "type": "forest",
      "prompt": "The map says the path is narrow. You are pulling a wide cart. What is the problem?",
      "answer": [
        "The cart may not fit."
      ],
      "options": [
        "The cart may not fit.",
        "The cart is too small.",
        "The path has too much light.",
        "The path is made of water."
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "narrow 與 wide 衝突，推車可能無法通過。",
      "template_id": "work-B-3-1-051",
      "family_id": "work-B-3-1-051"
    },
    {
      "id": "work-B-3-1-052",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Do not pick mushrooms with red caps. A has a red cap; B has a brown cap; C has a red cap; D has a white cap. Choose every permitted mushroom according to the fictional guide.",
      "answer": [
        "B",
        "D"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "依指南排除紅色菌蓋。",
      "template_id": "work-B-3-1-052",
      "family_id": "work-B-3-1-052"
    },
    {
      "id": "work-B-3-1-053",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Pick the basket up before leaving the inn. Read the sign after leaving. Put the actions in order.",
      "answer": [
        "Pick up basket",
        "Leave inn",
        "Read sign"
      ],
      "options": [
        "Pick up basket",
        "Leave inn",
        "Read sign",
        "Return to inn"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "before、after 決定順序。",
      "template_id": "work-B-3-1-053",
      "family_id": "work-B-3-1-053"
    },
    {
      "id": "work-B-3-1-054",
      "point": "animal_words",
      "subskill": "animal_sound",
      "type": "forest",
      "prompt": "The guide says a river duck swims, a night owl flies and a forest fox runs. Which animal is described as moving through water?",
      "answer": [
        "River duck"
      ],
      "options": [
        "River duck",
        "Night owl",
        "Forest fox",
        "All three"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "swims 指游泳。",
      "template_id": "work-B-3-1-054",
      "family_id": "work-B-3-1-054"
    },
    {
      "id": "work-B-3-1-055",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "The north road leads to the hill. The east road leads to the pond. Finn asks you to meet him beside the pond. Which road should you take?",
      "answer": [
        "East road"
      ],
      "options": [
        "East road",
        "North road",
        "South road",
        "West road"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "pond 對應 east road。",
      "template_id": "work-B-3-1-055",
      "family_id": "work-B-3-1-055"
    },
    {
      "id": "work-B-3-2-056",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "Map: north path → hill; east path → river; south path → grove. The herb is at the grove. The south path is closed, but a trail from the river to the grove is open. Which route works?",
      "answer": [
        "East path, then river trail"
      ],
      "options": [
        "East path, then river trail",
        "South path directly",
        "North path, then hill",
        "East path, then return home"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "南路關閉，經東路河邊小徑抵達。",
      "template_id": "work-B-3-2-056",
      "family_id": "work-B-3-2-056"
    },
    {
      "id": "work-B-3-2-057",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "A note says moon berries do not shine before sunset. Finn sees a dark berry at noon. Can he decide it is not a moon berry yet?",
      "answer": [
        "No; it may shine later."
      ],
      "options": [
        "No; it may shine later.",
        "Yes; moon berries always shine.",
        "Yes; no berry shines at night.",
        "No; all dark berries are moon berries."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "白天不發光不代表夜晚不會發光。",
      "template_id": "work-B-3-2-057",
      "family_id": "work-B-3-2-057"
    },
    {
      "id": "work-B-3-2-058",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Three requests: Mira needs a red flower; Selene needs a white flower; Finn needs neither flower, only a leaf. The bag contains the red flower already. Select the two missing items.",
      "answer": [
        "White flower",
        "Leaf"
      ],
      "options": [
        "Red flower",
        "White flower",
        "Leaf",
        "Berry"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "紅花已有，缺白花與葉子。",
      "template_id": "work-B-3-2-058",
      "family_id": "work-B-3-2-058"
    },
    {
      "id": "work-B-3-2-059",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "A glass jar must stay dry. A cloth bag may get wet. Rain begins and there is room for only one item under your cloak. Which should you protect?",
      "answer": [
        "Glass jar"
      ],
      "options": [
        "Glass jar",
        "Cloth bag",
        "Both outside",
        "Neither item"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "玻璃罐必須乾燥；布袋可濕。",
      "template_id": "work-B-3-2-059",
      "family_id": "work-B-3-2-059"
    },
    {
      "id": "work-B-3-2-060",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The guide says: check the map before entering the woods; collect samples after entering the woods and before writing the report; write the report before returning. Choose the correct four actions.",
      "answer": [
        "Check map",
        "Enter woods",
        "Collect samples",
        "Write report"
      ],
      "options": [
        "Enter woods",
        "Collect samples",
        "Write report",
        "Check map"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "先查看地圖、進森林、採樣、寫報告。",
      "template_id": "work-B-3-2-060",
      "family_id": "work-B-3-2-060"
    },
    {
      "id": "work-B-3-2-061",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "The river is rising after rain. Finn says the bridge may close, but the hill trail stays open in rain. You must return by a reliable route. Which route is safer according to the note?",
      "answer": [
        "Hill trail"
      ],
      "options": [
        "Hill trail",
        "Bridge",
        "River bank",
        "No route is open"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "hill trail 仍開放，橋可能關閉。",
      "template_id": "work-B-3-2-061",
      "family_id": "work-B-3-2-061"
    },
    {
      "id": "work-B-3-2-062",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "A fictional guide lists: A — tall, red; B — short, red; C — tall, white; D — short, white. Select all tall plants that are NOT red.",
      "answer": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "高且非紅的只有 C。",
      "template_id": "work-B-3-2-062",
      "family_id": "work-B-3-2-062"
    },
    {
      "id": "work-B-3-2-063",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "A witness says the creature was small and had feathers. A guide lists a small owl with feathers, a large eagle with feathers, a small rabbit with fur and a large deer with fur. Which matches both clues?",
      "answer": [
        "Small owl"
      ],
      "options": [
        "Small owl",
        "Large eagle",
        "Small rabbit",
        "Large deer"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同時滿足 small 與 feathers。",
      "template_id": "work-B-3-2-063",
      "family_id": "work-B-3-2-063"
    },
    {
      "id": "work-B-3-3-064",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "stock",
      "prompt": "Old order: three berries, one leaf. New order: replace one berry with two flowers; add one leaf. Already collected: one berry and one flower. Select the exact remaining items.",
      "answer": [
        "Berry",
        "Flower",
        "Leaf",
        "Leaf"
      ],
      "options": [
        "Berry",
        "Flower",
        "Leaf",
        "Mushroom"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "新訂單兩莓、兩花、兩葉，扣除一莓一花。",
      "template_id": "work-B-3-3-064",
      "family_id": "work-B-3-3-064"
    },
    {
      "id": "work-B-3-3-065",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Map: the east bridge allows walkers only. The north trail allows carts but closes at noon. The south trail allows carts all day. It is afternoon, and Mira needs herbs carried by cart. Which route is possible?",
      "answer": [
        "South trail"
      ],
      "options": [
        "South trail",
        "East bridge",
        "North trail",
        "East bridge then north trail"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "下午、推車兩條限制，只有南路符合。",
      "template_id": "work-B-3-3-065",
      "family_id": "work-B-3-3-065"
    },
    {
      "id": "work-B-3-3-066",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Finn’s rule: return before dark. Collect the blue plant only after visiting the pond. Visit the pond after picking up the map. Hand the plant to Finn after returning. Arrange the actions.",
      "answer": [
        "Pick up map",
        "Visit pond",
        "Collect blue plant",
        "Return",
        "Hand plant to Finn"
      ],
      "options": [
        "Pick up map",
        "Visit pond",
        "Collect blue plant",
        "Return",
        "Hand plant to Finn"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "map→pond→plant→return→hand over。",
      "template_id": "work-B-3-3-066",
      "family_id": "work-B-3-3-066"
    },
    {
      "id": "work-B-3-3-067",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "A guide says star flowers open at night in dry weather and stay closed otherwise. Tonight it rains. A witness reports a closed star flower. Which conclusion is justified?",
      "answer": [
        "The report can fit the guide."
      ],
      "options": [
        "The report can fit the guide.",
        "The guide must be wrong.",
        "The plant cannot be a star flower.",
        "Star flowers always open in rain."
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "夜晚還必須乾燥才會開花，下雨閉合合理。",
      "template_id": "work-B-3-3-067",
      "family_id": "work-B-3-3-067"
    },
    {
      "id": "work-B-3-3-068",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "forest",
      "prompt": "A: red, wet soil, ready; B: white, dry soil, ready; C: red, wet soil, not ready; D: white, wet soil, ready. Mira accepts any ready wet-soil plant. Finn needs a ready red one. Which assignment meets both without using a plant twice?",
      "answer": [
        "Mira D; Finn A"
      ],
      "options": [
        "Mira D; Finn A",
        "Mira A; Finn C",
        "Mira B; Finn A",
        "Mira C; Finn D"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "Mira 要 ready+wet；Finn 要 red；可用 D 與 A，C 未成熟。",
      "template_id": "work-B-3-3-068",
      "family_id": "work-B-3-3-068"
    },
    {
      "id": "work-B-3-3-069",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "A report says a bridge is safe for walkers. A later message says a board broke and the bridge is closed. A third note from yesterday says it was repaired last week. Which information should Finn act on now?",
      "answer": [
        "The later closure message."
      ],
      "options": [
        "The later closure message.",
        "The older safety report.",
        "The note from yesterday.",
        "All three mean it is open."
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "較新的關閉資訊優先。",
      "template_id": "work-B-3-3-069",
      "family_id": "work-B-3-3-069"
    },
    {
      "id": "work-B-3-3-070",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "multi",
      "prompt": "Four baskets: A contains two berries and one flower; B contains one berry and two leaves; C contains one flower and two leaves; D contains three flowers. Finn needs exactly two berries, two flowers and two leaves. Choose TWO baskets together.",
      "answer": [
        "A",
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "D"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "A+C 合計 2 berries、2 flowers、2 leaves。",
      "template_id": "work-B-3-3-070",
      "family_id": "work-B-3-3-070"
    },
    {
      "id": "work-B-3-3-071",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "A map shows a path to the pond in 10 minutes, then to the hill in 20 more. A direct hill path takes 25 minutes. Finn must stop at the pond before reaching the hill and has 35 minutes. Which route satisfies the task?",
      "answer": [
        "Pond route, then hill"
      ],
      "options": [
        "Pond route, then hill",
        "Direct hill path",
        "Hill first, then pond",
        "Wait at the inn"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "須先到 pond，且共 30 分鐘，符合 35 分鐘。",
      "template_id": "work-B-3-3-071",
      "family_id": "work-B-3-3-071"
    },
    {
      "id": "work-B-3-extra-000",
      "point": "animal_words",
      "subskill": "animal_words",
      "type": "forest",
      "prompt": "Finn hears a low sound: “woof, woof”. Which animal is most likely nearby?",
      "answer": [
        "Dog"
      ],
      "options": [
        "Dog",
        "Owl",
        "Frog",
        "Duck"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "woof 是狗叫聲。",
      "template_id": "forest-extra-0",
      "family_id": "forest-extra-0"
    },
    {
      "id": "work-B-3-extra-001",
      "point": "place_words",
      "subskill": "place_words",
      "type": "forest",
      "prompt": "A sign says “Keep off the bridge.” Which place must Finn avoid?",
      "answer": [
        "Bridge"
      ],
      "options": [
        "Bridge",
        "Pond",
        "Hill",
        "Cave"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "keep off 表示不要踏上。",
      "template_id": "forest-extra-1",
      "family_id": "forest-extra-1"
    },
    {
      "id": "work-B-3-extra-002",
      "point": "context_words",
      "subskill": "context_words",
      "type": "forest",
      "prompt": "Finn says, “The basket is empty.” What is inside it?",
      "answer": [
        "Nothing"
      ],
      "options": [
        "Nothing",
        "One leaf",
        "Two berries",
        "A map"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "empty 表示空的。",
      "template_id": "forest-extra-2",
      "family_id": "forest-extra-2"
    },
    {
      "id": "work-B-3-extra-003",
      "point": "reading_detail",
      "subskill": "reading_detail",
      "type": "forest",
      "prompt": "The ranger left a map under the bench, not on it. Where is the map?",
      "answer": [
        "Below the bench"
      ],
      "options": [
        "Below the bench",
        "On the bench",
        "Inside the basket",
        "Behind the tree"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "under 表示在下方。",
      "template_id": "forest-extra-3",
      "family_id": "forest-extra-3"
    },
    {
      "id": "work-B-3-extra-004",
      "point": "reading_inference",
      "subskill": "reading_inference",
      "type": "forest",
      "prompt": "A trail is too muddy for carts, but walkers can use it. Finn is on foot. What can he do?",
      "answer": [
        "Use the trail on foot"
      ],
      "options": [
        "Use the trail on foot",
        "Take a cart along the trail",
        "Wait for a cart",
        "Close every trail"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "on foot 表示步行，泥濘限制的是推車。",
      "template_id": "forest-extra-4",
      "family_id": "forest-extra-4"
    },
    {
      "id": "work-B-3-extra-005",
      "point": "reading_detail",
      "subskill": "reading_detail",
      "type": "forest",
      "prompt": "The guide says blue flowers are collected in the morning and yellow flowers in the afternoon. It is after lunch. Which can Finn collect now?",
      "answer": [
        "Yellow flowers"
      ],
      "options": [
        "Blue flowers",
        "Yellow flowers",
        "Both colors",
        "Neither color"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "午餐後為下午。",
      "template_id": "forest-extra-5",
      "family_id": "forest-extra-5"
    },
    {
      "id": "work-B-3-extra-006",
      "point": "context_words",
      "subskill": "context_words",
      "type": "forest",
      "prompt": "Finn asks for fresh leaves. One bag was picked this morning; another has been dry for a week. Which is more suitable?",
      "answer": [
        "The morning bag"
      ],
      "options": [
        "The morning bag",
        "The week-old bag",
        "Both bags equally",
        "Neither bag"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "fresh 指新鮮的。",
      "template_id": "forest-extra-6",
      "family_id": "forest-extra-6"
    },
    {
      "id": "work-B-3-extra-007",
      "point": "place_words",
      "subskill": "place_words",
      "type": "forest",
      "prompt": "A notice says the shelter is open to hikers when it rains. A storm starts while Finn is in the forest. Where should he wait according to the notice?",
      "answer": [
        "Shelter"
      ],
      "options": [
        "Shelter",
        "River",
        "Hilltop",
        "Open field"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "公告指出雨天可在 shelter 避雨。",
      "template_id": "forest-extra-7",
      "family_id": "forest-extra-7"
    },
    {
      "id": "work-B-3-extra-008",
      "point": "reading_inference",
      "subskill": "reading_inference",
      "type": "forest",
      "prompt": "Two reports: “A fox crossed the path before sunrise.” “A rabbit crossed after sunrise.” Finn arrived just as the sun rose and saw an animal crossing later. Which report matches his timing?",
      "answer": [
        "The rabbit report"
      ],
      "options": [
        "The fox report",
        "The rabbit report",
        "Both reports",
        "Neither report"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "later than sunrise 對應 rabbit 的紀錄。",
      "template_id": "forest-extra-8",
      "family_id": "forest-extra-8"
    },
    {
      "id": "work-B-3-extra-009",
      "point": "reading_detail",
      "subskill": "reading_detail",
      "type": "forest",
      "prompt": "A: blue leaves, no flowers, grows in shade. B: blue leaves, white flowers, grows in sun. C: green leaves, white flowers, grows in shade. Mira needs a white-flowered plant for a shady garden. Which one fits?",
      "answer": [
        "C"
      ],
      "options": [
        "A",
        "B",
        "C",
        "None"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "同時滿足白花與陰處生長的是 C。",
      "template_id": "forest-extra-9",
      "family_id": "forest-extra-9"
    },
    {
      "id": "work-B-3-extra-010",
      "point": "reading_inference",
      "subskill": "reading_inference",
      "type": "forest",
      "prompt": "The note says a fictional plant closes its leaves when touched. Finn sees closed leaves but did not see anyone touch it. What can he conclude?",
      "answer": [
        "Touching is one possible cause."
      ],
      "options": [
        "Someone definitely touched it.",
        "The plant must be dead.",
        "Touching is one possible cause.",
        "The note must be false."
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "規則只支持可能原因，不能反推唯一原因。",
      "template_id": "forest-extra-10",
      "family_id": "forest-extra-10"
    },
    {
      "id": "work-B-3-extra-011",
      "point": "third_person",
      "subskill": "third_person",
      "type": "forest",
      "prompt": "Finn writes a daily routine: “The owl ___ at night, but the two ducks ___ during the day.” Choose the present-simple pair.",
      "answer": [
        "hunts / swim"
      ],
      "options": [
        "hunt / swims",
        "hunts / swims",
        "hunt / swim",
        "hunts / swim"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "單數 owl 用 hunts；複數 ducks 用 swim。",
      "template_id": "forest-extra-11",
      "family_id": "forest-extra-11"
    },
    {
      "id": "work-B-3-extra-012",
      "point": "reading_inference",
      "subskill": "reading_inference",
      "type": "forest",
      "prompt": "The guide says moonleaf opens when both conditions are met: it is dark AND the ground is dry. Otherwise it stays closed. Report A: noon, dry, open. Report B: night, wet, closed. Report C: night, dry, open. Which two reports agree with the guide?",
      "answer": [
        "B and C"
      ],
      "options": [
        "A and B",
        "A and C",
        "B and C",
        "All three"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "中午不會開；夜間潮濕閉合、夜間乾燥開啟皆符合。",
      "template_id": "forest-extra-12",
      "family_id": "forest-extra-12"
    },
    {
      "id": "work-B-3-extra-013",
      "point": "reading_detail",
      "subskill": "reading_detail",
      "type": "forest",
      "prompt": "Finn can visit two sites today. The river has silverfern and moonleaf; the hill has sunroot; the grove has moonleaf and starcap. Orders: Mira needs silverfern, Selene needs starcap, and Bram needs moonleaf. Which pair of sites fills all orders?",
      "answer": [
        "River and grove"
      ],
      "options": [
        "River and hill",
        "Hill and grove",
        "River and grove",
        "Any two sites"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "銀蕨只在河邊，星帽只在林地，兩處都有月葉。",
      "template_id": "forest-extra-13",
      "family_id": "forest-extra-13"
    },
    {
      "id": "work-B-3-extra-014",
      "point": "reading_inference",
      "subskill": "reading_inference",
      "type": "forest",
      "prompt": "The old map says the north trail is the shortest. Today a sign says the north trail is closed. The east trail has steps; the south trail has no steps. Finn must pull a cart that cannot go up steps. Which choice uses the latest information and meets his need?",
      "answer": [
        "Take the south trail."
      ],
      "options": [
        "Take the north trail.",
        "Take the east trail.",
        "Take the south trail.",
        "Choose the shortest trail on the old map."
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "最新公告與推車限制排除北、東路。",
      "template_id": "forest-extra-14",
      "family_id": "forest-extra-14"
    },
    {
      "id": "work-B-3-extra-015",
      "point": "reading_detail",
      "subskill": "reading_detail",
      "type": "forest",
      "prompt": "A delivery note says: collect a red flower before going to the pond, and collect a blue flower after going to the pond. A later note cancels the red flower but still requires a leaf before the pond. Which order follows the updated plan?",
      "answer": [
        "Leaf → pond → blue flower"
      ],
      "options": [
        "Red flower → pond → blue flower",
        "Pond → leaf → blue flower",
        "Blue flower → pond → leaf",
        "Leaf → pond → blue flower"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "紅花取消；葉片須在水池前，藍花須在水池後。",
      "template_id": "forest-extra-15",
      "family_id": "forest-extra-15"
    },
    {
      "id": "work-B-3-extra-016",
      "point": "reading_inference",
      "subskill": "reading_inference",
      "type": "forest",
      "prompt": "The field guide says white feathers alone cannot identify a bird. A witness saw white feathers and webbed feet. A white owl has sharp claws; a white duck has webbed feet; a gray duck also has webbed feet. Which entry best matches both clues?",
      "answer": [
        "White duck"
      ],
      "options": [
        "White owl",
        "White duck",
        "Gray duck",
        "Any bird with feathers"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "兩條線索交集是白鴨。",
      "template_id": "forest-extra-16",
      "family_id": "forest-extra-16"
    },
    {
      "id": "work-B-3-extra-017",
      "point": "reading_detail",
      "subskill": "reading_detail",
      "type": "forest",
      "prompt": "Finn must finish before noon. The river is open all morning but has no blue plants. The cave has blue plants and opens after noon. The hill has blue plants, opens at sunrise and closes at noon. The grove is closed today. Which site can fill his order?",
      "answer": [
        "Hill"
      ],
      "options": [
        "River",
        "Cave",
        "Hill",
        "Grove"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "只有山丘同時有藍色植物且上午可進。",
      "template_id": "forest-extra-17",
      "family_id": "forest-extra-17"
    }
  ],
  [
    {
      "id": "work-B-4-0-000",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, raise the flag. Then, step left. Finally, stand still. Choose the actions in order.",
      "answer": [
        "Raise the flag",
        "Step left",
        "Stand still"
      ],
      "options": [
        "Raise the flag",
        "Step left",
        "Stand still",
        "Lower the flag"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-0",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-001",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Step left” comes after “raise the flag” and before “stand still”. Put the three actions in order.",
      "answer": [
        "Raise the flag",
        "Step left",
        "Stand still"
      ],
      "options": [
        "Raise the flag",
        "Step left",
        "Stand still",
        "Lower the flag"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Raise the flag → Step left → Stand still。",
      "template_id": "train-rule-0",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-002",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Rule: on red, raise the flag; on blue, step left. If the bell rings, ignore the color and stand still. You see blue and hear the bell. What should you do?",
      "answer": [
        "Stand still"
      ],
      "options": [
        "Stand still",
        "Raise the flag",
        "Step left",
        "Lower the flag"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "鈴響時忽略顏色，執行 Stand still。",
      "template_id": "train-rule-0",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-003",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "On red: raise the flag. On blue: step left. On green: stand still. A bell replaces the NEXT color action with “Lower the flag”, once only. Signals: red, bell, blue, green. Choose the actions in order.",
      "answer": [
        "Raise the flag",
        "Lower the flag",
        "Stand still"
      ],
      "options": [
        "Raise the flag",
        "Step left",
        "Stand still",
        "Lower the flag"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "紅色正常；鈴響取代下一個藍色動作；綠色正常。",
      "template_id": "train-rule-0",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-004",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, pick up the map. Then, walk forward. Finally, turn right. Choose the actions in order.",
      "answer": [
        "Pick up the map",
        "Walk forward",
        "Turn right"
      ],
      "options": [
        "Pick up the map",
        "Walk forward",
        "Turn right",
        "Wait"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-1",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-005",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Walk forward” comes after “pick up the map” and before “turn right”. Put the three actions in order.",
      "answer": [
        "Pick up the map",
        "Walk forward",
        "Turn right"
      ],
      "options": [
        "Pick up the map",
        "Walk forward",
        "Turn right",
        "Wait"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Pick up the map → Walk forward → Turn right。",
      "template_id": "train-rule-1",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-006",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Turn right must come after walk forward. Pick up the map must be first. Wait must come between pick up the map and walk forward. Put all actions in order.",
      "answer": [
        "Pick up the map",
        "Wait",
        "Walk forward",
        "Turn right"
      ],
      "options": [
        "Pick up the map",
        "Walk forward",
        "Turn right",
        "Wait"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "先 Pick up the map，中間插入 Wait，再 Walk forward、Turn right。",
      "template_id": "train-rule-1",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-007",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Old rule: red means pick up the map, blue means walk forward. Update: for today only, swap red and blue. Green still means turn right. Which order follows red, green, blue today?",
      "answer": [
        "Walk forward → Turn right → Pick up the map"
      ],
      "options": [
        "Walk forward → Turn right → Pick up the map",
        "Pick up the map → Turn right → Walk forward",
        "Walk forward → Pick up the map → Turn right",
        "Turn right → Walk forward → Pick up the map"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "今日紅藍交換，綠色不變。",
      "template_id": "train-rule-1",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-008",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, ring the bell. Then, step back. Finally, face the gate. Choose the actions in order.",
      "answer": [
        "Ring the bell",
        "Step back",
        "Face the gate"
      ],
      "options": [
        "Ring the bell",
        "Step back",
        "Face the gate",
        "Sit down"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-2",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-009",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Step back” comes after “ring the bell” and before “face the gate”. Put the three actions in order.",
      "answer": [
        "Ring the bell",
        "Step back",
        "Face the gate"
      ],
      "options": [
        "Ring the bell",
        "Step back",
        "Face the gate",
        "Sit down"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Ring the bell → Step back → Face the gate。",
      "template_id": "train-rule-2",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-010",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Rule: on red, ring the bell; on blue, step back. If the bell rings, ignore the color and face the gate. You see blue and hear the bell. What should you do?",
      "answer": [
        "Face the gate"
      ],
      "options": [
        "Face the gate",
        "Ring the bell",
        "Step back",
        "Sit down"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "鈴響時忽略顏色，執行 Face the gate。",
      "template_id": "train-rule-2",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-011",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "On red: ring the bell. On blue: step back. On green: face the gate. A bell replaces the NEXT color action with “Sit down”, once only. Signals: red, bell, blue, green. Choose the actions in order.",
      "answer": [
        "Ring the bell",
        "Sit down",
        "Face the gate"
      ],
      "options": [
        "Ring the bell",
        "Step back",
        "Face the gate",
        "Sit down"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "紅色正常；鈴響取代下一個藍色動作；綠色正常。",
      "template_id": "train-rule-2",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-012",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, lift the lantern. Then, turn left. Finally, walk forward. Choose the actions in order.",
      "answer": [
        "Lift the lantern",
        "Turn left",
        "Walk forward"
      ],
      "options": [
        "Lift the lantern",
        "Turn left",
        "Walk forward",
        "Put down the lantern"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-3",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-013",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Turn left” comes after “lift the lantern” and before “walk forward”. Put the three actions in order.",
      "answer": [
        "Lift the lantern",
        "Turn left",
        "Walk forward"
      ],
      "options": [
        "Lift the lantern",
        "Turn left",
        "Walk forward",
        "Put down the lantern"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Lift the lantern → Turn left → Walk forward。",
      "template_id": "train-rule-3",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-014",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Walk forward must come after turn left. Lift the lantern must be first. Put down the lantern must come between lift the lantern and turn left. Put all actions in order.",
      "answer": [
        "Lift the lantern",
        "Put down the lantern",
        "Turn left",
        "Walk forward"
      ],
      "options": [
        "Lift the lantern",
        "Turn left",
        "Walk forward",
        "Put down the lantern"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "先 Lift the lantern，中間插入 Put down the lantern，再 Turn left、Walk forward。",
      "template_id": "train-rule-3",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-015",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Old rule: red means lift the lantern, blue means turn left. Update: for today only, swap red and blue. Green still means walk forward. Which order follows red, green, blue today?",
      "answer": [
        "Turn left → Walk forward → Lift the lantern"
      ],
      "options": [
        "Turn left → Walk forward → Lift the lantern",
        "Lift the lantern → Walk forward → Turn left",
        "Turn left → Lift the lantern → Walk forward",
        "Walk forward → Turn left → Lift the lantern"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "今日紅藍交換，綠色不變。",
      "template_id": "train-rule-3",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-016",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, open the book. Then, read the sign. Finally, close the book. Choose the actions in order.",
      "answer": [
        "Open the book",
        "Read the sign",
        "Close the book"
      ],
      "options": [
        "Open the book",
        "Read the sign",
        "Close the book",
        "Wait"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-4",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-017",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Read the sign” comes after “open the book” and before “close the book”. Put the three actions in order.",
      "answer": [
        "Open the book",
        "Read the sign",
        "Close the book"
      ],
      "options": [
        "Open the book",
        "Read the sign",
        "Close the book",
        "Wait"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Open the book → Read the sign → Close the book。",
      "template_id": "train-rule-4",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-018",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Rule: on red, open the book; on blue, read the sign. If the bell rings, ignore the color and close the book. You see blue and hear the bell. What should you do?",
      "answer": [
        "Close the book"
      ],
      "options": [
        "Close the book",
        "Open the book",
        "Read the sign",
        "Wait"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "鈴響時忽略顏色，執行 Close the book。",
      "template_id": "train-rule-4",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-019",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "On red: open the book. On blue: read the sign. On green: close the book. A bell replaces the NEXT color action with “Wait”, once only. Signals: red, bell, blue, green. Choose the actions in order.",
      "answer": [
        "Open the book",
        "Wait",
        "Close the book"
      ],
      "options": [
        "Open the book",
        "Read the sign",
        "Close the book",
        "Wait"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "紅色正常；鈴響取代下一個藍色動作；綠色正常。",
      "template_id": "train-rule-4",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-020",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, pick up the bag. Then, walk to the gate. Finally, put down the bag. Choose the actions in order.",
      "answer": [
        "Pick up the bag",
        "Walk to the gate",
        "Put down the bag"
      ],
      "options": [
        "Pick up the bag",
        "Walk to the gate",
        "Put down the bag",
        "Wave"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-5",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-021",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Walk to the gate” comes after “pick up the bag” and before “put down the bag”. Put the three actions in order.",
      "answer": [
        "Pick up the bag",
        "Walk to the gate",
        "Put down the bag"
      ],
      "options": [
        "Pick up the bag",
        "Walk to the gate",
        "Put down the bag",
        "Wave"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Pick up the bag → Walk to the gate → Put down the bag。",
      "template_id": "train-rule-5",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-022",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Put down the bag must come after walk to the gate. Pick up the bag must be first. Wave must come between pick up the bag and walk to the gate. Put all actions in order.",
      "answer": [
        "Pick up the bag",
        "Wave",
        "Walk to the gate",
        "Put down the bag"
      ],
      "options": [
        "Pick up the bag",
        "Walk to the gate",
        "Put down the bag",
        "Wave"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "先 Pick up the bag，中間插入 Wave，再 Walk to the gate、Put down the bag。",
      "template_id": "train-rule-5",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-023",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Old rule: red means pick up the bag, blue means walk to the gate. Update: for today only, swap red and blue. Green still means put down the bag. Which order follows red, green, blue today?",
      "answer": [
        "Walk to the gate → Put down the bag → Pick up the bag"
      ],
      "options": [
        "Walk to the gate → Put down the bag → Pick up the bag",
        "Pick up the bag → Put down the bag → Walk to the gate",
        "Walk to the gate → Pick up the bag → Put down the bag",
        "Put down the bag → Walk to the gate → Pick up the bag"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "今日紅藍交換，綠色不變。",
      "template_id": "train-rule-5",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-024",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, raise your hand. Then, turn right. Finally, step back. Choose the actions in order.",
      "answer": [
        "Raise your hand",
        "Turn right",
        "Step back"
      ],
      "options": [
        "Raise your hand",
        "Turn right",
        "Step back",
        "Lower your hand"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-6",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-025",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Turn right” comes after “raise your hand” and before “step back”. Put the three actions in order.",
      "answer": [
        "Raise your hand",
        "Turn right",
        "Step back"
      ],
      "options": [
        "Raise your hand",
        "Turn right",
        "Step back",
        "Lower your hand"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Raise your hand → Turn right → Step back。",
      "template_id": "train-rule-6",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-026",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Rule: on red, raise your hand; on blue, turn right. If the bell rings, ignore the color and step back. You see blue and hear the bell. What should you do?",
      "answer": [
        "Step back"
      ],
      "options": [
        "Step back",
        "Raise your hand",
        "Turn right",
        "Lower your hand"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "鈴響時忽略顏色，執行 Step back。",
      "template_id": "train-rule-6",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-027",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "On red: raise your hand. On blue: turn right. On green: step back. A bell replaces the NEXT color action with “Lower your hand”, once only. Signals: red, bell, blue, green. Choose the actions in order.",
      "answer": [
        "Raise your hand",
        "Lower your hand",
        "Step back"
      ],
      "options": [
        "Raise your hand",
        "Turn right",
        "Step back",
        "Lower your hand"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "紅色正常；鈴響取代下一個藍色動作；綠色正常。",
      "template_id": "train-rule-6",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-028",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, look at the sign. Then, walk left. Finally, stop. Choose the actions in order.",
      "answer": [
        "Look at the sign",
        "Walk left",
        "Stop"
      ],
      "options": [
        "Look at the sign",
        "Walk left",
        "Stop",
        "Walk right"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-7",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-029",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Walk left” comes after “look at the sign” and before “stop”. Put the three actions in order.",
      "answer": [
        "Look at the sign",
        "Walk left",
        "Stop"
      ],
      "options": [
        "Look at the sign",
        "Walk left",
        "Stop",
        "Walk right"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Look at the sign → Walk left → Stop。",
      "template_id": "train-rule-7",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-030",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Stop must come after walk left. Look at the sign must be first. Walk right must come between look at the sign and walk left. Put all actions in order.",
      "answer": [
        "Look at the sign",
        "Walk right",
        "Walk left",
        "Stop"
      ],
      "options": [
        "Look at the sign",
        "Walk left",
        "Stop",
        "Walk right"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "先 Look at the sign，中間插入 Walk right，再 Walk left、Stop。",
      "template_id": "train-rule-7",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-031",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Old rule: red means look at the sign, blue means walk left. Update: for today only, swap red and blue. Green still means stop. Which order follows red, green, blue today?",
      "answer": [
        "Walk left → Stop → Look at the sign"
      ],
      "options": [
        "Walk left → Stop → Look at the sign",
        "Look at the sign → Stop → Walk left",
        "Walk left → Look at the sign → Stop",
        "Stop → Walk left → Look at the sign"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "今日紅藍交換，綠色不變。",
      "template_id": "train-rule-7",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-032",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, pick up the ball. Then, step forward. Finally, put down the ball. Choose the actions in order.",
      "answer": [
        "Pick up the ball",
        "Step forward",
        "Put down the ball"
      ],
      "options": [
        "Pick up the ball",
        "Step forward",
        "Put down the ball",
        "Clap"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-8",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-033",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Step forward” comes after “pick up the ball” and before “put down the ball”. Put the three actions in order.",
      "answer": [
        "Pick up the ball",
        "Step forward",
        "Put down the ball"
      ],
      "options": [
        "Pick up the ball",
        "Step forward",
        "Put down the ball",
        "Clap"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Pick up the ball → Step forward → Put down the ball。",
      "template_id": "train-rule-8",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-034",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Rule: on red, pick up the ball; on blue, step forward. If the bell rings, ignore the color and put down the ball. You see blue and hear the bell. What should you do?",
      "answer": [
        "Put down the ball"
      ],
      "options": [
        "Put down the ball",
        "Pick up the ball",
        "Step forward",
        "Clap"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "鈴響時忽略顏色，執行 Put down the ball。",
      "template_id": "train-rule-8",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-035",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "On red: pick up the ball. On blue: step forward. On green: put down the ball. A bell replaces the NEXT color action with “Clap”, once only. Signals: red, bell, blue, green. Choose the actions in order.",
      "answer": [
        "Pick up the ball",
        "Clap",
        "Put down the ball"
      ],
      "options": [
        "Pick up the ball",
        "Step forward",
        "Put down the ball",
        "Clap"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "紅色正常；鈴響取代下一個藍色動作；綠色正常。",
      "template_id": "train-rule-8",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-036",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, open the gate. Then, walk through the gate. Finally, close the gate. Choose the actions in order.",
      "answer": [
        "Open the gate",
        "Walk through the gate",
        "Close the gate"
      ],
      "options": [
        "Open the gate",
        "Walk through the gate",
        "Close the gate",
        "Wait"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-9",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-037",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Walk through the gate” comes after “open the gate” and before “close the gate”. Put the three actions in order.",
      "answer": [
        "Open the gate",
        "Walk through the gate",
        "Close the gate"
      ],
      "options": [
        "Open the gate",
        "Walk through the gate",
        "Close the gate",
        "Wait"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Open the gate → Walk through the gate → Close the gate。",
      "template_id": "train-rule-9",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-038",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Close the gate must come after walk through the gate. Open the gate must be first. Wait must come between open the gate and walk through the gate. Put all actions in order.",
      "answer": [
        "Open the gate",
        "Wait",
        "Walk through the gate",
        "Close the gate"
      ],
      "options": [
        "Open the gate",
        "Walk through the gate",
        "Close the gate",
        "Wait"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "先 Open the gate，中間插入 Wait，再 Walk through the gate、Close the gate。",
      "template_id": "train-rule-9",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-039",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Old rule: red means open the gate, blue means walk through the gate. Update: for today only, swap red and blue. Green still means close the gate. Which order follows red, green, blue today?",
      "answer": [
        "Walk through the gate → Close the gate → Open the gate"
      ],
      "options": [
        "Walk through the gate → Close the gate → Open the gate",
        "Open the gate → Close the gate → Walk through the gate",
        "Walk through the gate → Open the gate → Close the gate",
        "Close the gate → Walk through the gate → Open the gate"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "今日紅藍交換，綠色不變。",
      "template_id": "train-rule-9",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-040",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, lift the box. Then, walk to the desk. Finally, put down the box. Choose the actions in order.",
      "answer": [
        "Lift the box",
        "Walk to the desk",
        "Put down the box"
      ],
      "options": [
        "Lift the box",
        "Walk to the desk",
        "Put down the box",
        "Return"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-10",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-041",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Walk to the desk” comes after “lift the box” and before “put down the box”. Put the three actions in order.",
      "answer": [
        "Lift the box",
        "Walk to the desk",
        "Put down the box"
      ],
      "options": [
        "Lift the box",
        "Walk to the desk",
        "Put down the box",
        "Return"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Lift the box → Walk to the desk → Put down the box。",
      "template_id": "train-rule-10",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-042",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Rule: on red, lift the box; on blue, walk to the desk. If the bell rings, ignore the color and put down the box. You see blue and hear the bell. What should you do?",
      "answer": [
        "Put down the box"
      ],
      "options": [
        "Put down the box",
        "Lift the box",
        "Walk to the desk",
        "Return"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "鈴響時忽略顏色，執行 Put down the box。",
      "template_id": "train-rule-10",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-043",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "On red: lift the box. On blue: walk to the desk. On green: put down the box. A bell replaces the NEXT color action with “Return”, once only. Signals: red, bell, blue, green. Choose the actions in order.",
      "answer": [
        "Lift the box",
        "Return",
        "Put down the box"
      ],
      "options": [
        "Lift the box",
        "Walk to the desk",
        "Put down the box",
        "Return"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "紅色正常；鈴響取代下一個藍色動作；綠色正常。",
      "template_id": "train-rule-10",
      "family_id": "train-rule:3"
    },
    {
      "id": "work-B-4-0-044",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "First, read the note. Then, turn left. Finally, walk to the bench. Choose the actions in order.",
      "answer": [
        "Read the note",
        "Turn left",
        "Walk to the bench"
      ],
      "options": [
        "Read the note",
        "Turn left",
        "Walk to the bench",
        "Sit down"
      ],
      "level": 0,
      "difficulty": "easy",
      "explanation": "依 first、then、finally 排列。",
      "template_id": "train-rule-11",
      "family_id": "train-rule:0"
    },
    {
      "id": "work-B-4-1-045",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "The command “Turn left” comes after “read the note” and before “walk to the bench”. Put the three actions in order.",
      "answer": [
        "Read the note",
        "Turn left",
        "Walk to the bench"
      ],
      "options": [
        "Read the note",
        "Turn left",
        "Walk to the bench",
        "Sit down"
      ],
      "level": 1,
      "difficulty": "medium",
      "explanation": "Read the note → Turn left → Walk to the bench。",
      "template_id": "train-rule-11",
      "family_id": "train-rule:1"
    },
    {
      "id": "work-B-4-2-046",
      "point": "reading_detail",
      "subskill": "detail_inventory",
      "type": "sequence",
      "prompt": "Walk to the bench must come after turn left. Read the note must be first. Sit down must come between read the note and turn left. Put all actions in order.",
      "answer": [
        "Read the note",
        "Sit down",
        "Turn left",
        "Walk to the bench"
      ],
      "options": [
        "Read the note",
        "Turn left",
        "Walk to the bench",
        "Sit down"
      ],
      "level": 2,
      "difficulty": "hard",
      "explanation": "先 Read the note，中間插入 Sit down，再 Turn left、Walk to the bench。",
      "template_id": "train-rule-11",
      "family_id": "train-rule:2"
    },
    {
      "id": "work-B-4-3-047",
      "point": "reading_inference",
      "subskill": "inference_purpose",
      "type": "forest",
      "prompt": "Old rule: red means read the note, blue means turn left. Update: for today only, swap red and blue. Green still means walk to the bench. Which order follows red, green, blue today?",
      "answer": [
        "Turn left → Walk to the bench → Read the note"
      ],
      "options": [
        "Turn left → Walk to the bench → Read the note",
        "Read the note → Walk to the bench → Turn left",
        "Turn left → Read the note → Walk to the bench",
        "Walk to the bench → Turn left → Read the note"
      ],
      "level": 3,
      "difficulty": "expert",
      "explanation": "今日紅藍交換，綠色不變。",
      "template_id": "train-rule-11",
      "family_id": "train-rule:3"
    }
  ]
];
if(typeof module!=="undefined")module.exports=WorkBankB;
