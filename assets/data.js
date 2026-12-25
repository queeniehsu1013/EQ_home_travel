/* EQ Home Travel · 旅行資料。未來其他旅程可以複製本結構另建頁面。 */
window.EQ_TRIP = {
  title: '曼谷，聖誕節見！',
  days: [
    { date:'12/23',weekday:'三', short:'抵達', title:'初見曼谷，遇見聖誕夜', subtitle:'CentralWorld · 抹茶 · 聖誕燈飾',tone:'easy',toneLabel:'輕鬆啟程',illustration:'🎄',intro:'第一天以入住、拍聖誕樹與慢慢享受百貨商圈為主。',events:[
      {time:'09:45–12:50',title:'長榮 BR201｜桃園 T2 → 曼谷 BKK',desc:'09:45 臺灣桃園國際機場第二航廈起飛；12:50 曼谷素萬那普機場抵達（當地時間）。飛行 4 小時 5 分，經濟艙、波音 777-300ER。台灣與曼谷相差 1 小時。',emoji:'✈️'},
      {time:'13:00 起',title:'BKK 入境、領行李及前往飯店',desc:'BR201 預定 12:50 抵達。完成入境、領行李後搭車前往 Sindhorn Midtown；實際抵達飯店時間依機場及路況調整。',emoji:'🏨',place:'Sindhorn Midtown Hotel Bangkok'},
      {time:'17:00',title:'CentralWorld 聖誕散步',desc:'拍聖誕樹、逛百貨、吃晚餐；人多時不勉強久留。',emoji:'🎄',place:'CentralWorld Bangkok'},
      {time:'順路',title:'Sanji Matcha Bar',desc:'有空再喝一杯抹茶拿鐵，不必特地繞路。',emoji:'🍵',place:'Sanji Matcha Bar CentralWorld Bangkok',optional:true},
      {time:'20:00',title:'回飯店休息',desc:'保留體力，準備明天的動物探險。',emoji:'🌙'}
    ]},
    {date:'12/24',weekday:'四',short:'動物園',title:'長頸鹿與小小探險家',subtitle:'Safari World · 一整天的動物時光',tone:'active',toneLabel:'今天較耗體力',illustration:'🦒',intro:'全程唯一的大型戶外景點。包車往返，表演挑喜歡的看就好。',events:[
      {time:'07:30',title:'簡單早餐、準備出發',desc:'飯店房價不含早餐；便利商店、前一晚買好的麵包或外帶餐點即可。帶水、防曬、帽子、濕紙巾和推車。',emoji:'🥐'},
      {time:'08:30',title:'豐泰旅遊包車 · 飯店接送',desc:'已選擇 7 人座 Toyota Fortuner，08:30 Sindhorn Midtown 接；10 小時包車，超時 NT$150／小時（最長 12 小時）。報價 NT$5,750，含包車 NT$3,000、成人票 2 張共 NT$1,900、兒童票 1 張 NT$850；不含司機小費、午餐、餵食。確認兒童座椅、票券資格及 Safari Park 是否搭原車入園。',emoji:'🚐',place:'Safari World Bangkok'},
      {time:'約09:30',title:'Safari Park · 乘車看動物',desc:'預留市區出發後約 60–90 分鐘以上車程。請先向豐泰確認 Fortuner 是否直接進 Safari Park，或需另搭園區遊覽車。',emoji:'🦓',place:'Safari World Bangkok'},
      {time:'11:30',title:'園內午餐＋補水',desc:'讓孩子好好坐下休息，不用趕每一場表演。',emoji:'🍱'},
      {time:'12:30',title:'Marine Park',desc:'挑 1–2 場適合孩子的活動；表演時間依園區當日公告。',emoji:'🐬',place:'Safari World Bangkok'},
      {time:'16:30–18:00',title:'回程車上休息，返回 Sindhorn Midtown',desc:'預計 17:30～18:00 到飯店，視實際離園時間和塞車調整。包車 08:30 起算 10 小時至 18:30，若超時依報價計費。',emoji:'🚗'},
      {time:'18:30–20:00',title:'晚餐候補：Velaa Sindhorn Village',desc:'如果孩子在車上睡過有精神，就在 Langsuan 附近吃晚餐、逛 Villa Market；不必跨區。',emoji:'🌿',place:'Velaa Sindhorn Village Bangkok',optional:true},
      {time:'替代',title:'Central Embassy · Eathai 泰國美食',desc:'孩子精神很好才去：在有冷氣的 Eathai 吃各式泰國菜、看看伴手禮；也可順便逛百貨。',emoji:'🍽️',place:'Eathai Central Embassy Bangkok',optional:true},
      {time:'替代',title:'ROAST CentralWorld 分店',desc:'妳先前收藏的 ROAST，不必專程跑 Thonglor；想吃西式晚餐時可取代其他晚餐選項。',emoji:'☕',place:'ROAST CentralWorld Bangkok',optional:true}
    ]},
    {date:'12/25',weekday:'五',short:'實際足跡',title:'寶可夢、恐龍與河濱煙火',subtitle:'CentralWorld · ROAST · Pokémon · Jurassic World · Asiatique',tone:'active',toneLabel:'已完成・實際旅程',illustration:'🎆',intro:'依 12/25 當晚回報記錄：上午 10 點領寶可夢號碼牌、ROAST 早午餐，12:30 入場；下午 15:30 前往 Asiatique、17:00 參加侏羅紀，晚上吃 Peppery Thai Bistro、逛 Big C、欣賞煙火後搭 Grab 回飯店。以下為實際已完成行程，不是待辦。',events:[
      {time:'10:00',title:'CentralWorld · 寶可夢領號碼牌',desc:'先領取 Pokémon Center 入場號碼，再安排早餐。',emoji:'🎫',place:'Pokemon Center Bangkok CentralWorld'},
      {time:'領券後',title:'ROAST CentralWorld · 早午餐',desc:'領完寶可夢號碼牌後，在 CentralWorld 吃 ROAST 早午餐。',emoji:'🥞',place:'ROAST CentralWorld Bangkok'},
      {time:'12:30',title:'Pokémon Center BANGKOK（6F）',desc:'實際 12:30 依號碼入場，帶小迪、小愛逛寶可夢。',emoji:'⚡',place:'Pokemon Center Bangkok CentralWorld'},
      {time:'下午',title:'CentralWorld 自由逛街',desc:'寶可夢結束後繼續逛 CentralWorld。',emoji:'🛍️',place:'CentralWorld Bangkok'},
      {time:'15:30',title:'出發前往 Asiatique',desc:'實際 15:30 離開 CentralWorld，前往河濱夜市的恐龍體驗場地。',emoji:'🚗',place:'Asiatique The Riverfront Bangkok'},
      {time:'17:00',title:'Jurassic World: The Experience · 已參加',desc:'已完成 17:00 預約場次。',emoji:'🦖',place:'Jurassic World The Experience Bangkok'},
      {time:'晚餐',title:'Peppery Thai Bistro',desc:'在 Asiatique 的 Peppery Thai Bistro 吃泰國料理。',emoji:'🍛',place:'Peppery Thai Bistro Asiatique Bangkok'},
      {time:'晚餐後',title:'Big C · 買伴手禮',desc:'實際採買泰國伴手禮、零食與日用品。',emoji:'🛒',place:'Big C Foodplace Asiatique Bangkok'},
      {time:'約21:00',title:'Asiatique · 欣賞煙火',desc:'逛到將近 21:00，特別留下來看完煙火。',emoji:'🎆',place:'Asiatique The Riverfront Bangkok'},
      {time:'煙火後',title:'Grab 返回 Sindhorn Midtown',desc:'煙火後搭 Grab 回飯店。',emoji:'🚕',place:'Sindhorn Midtown Hotel Bangkok'}
    ]},
    {date:'12/26',weekday:'六',short:'文創河岸',title:'船麵、Siam 選物與 ICONSIAM',subtitle:'勝利紀念碑船麵 · ODS · Gentlewoman · SOOKSIAM',tone:'medium',toneLabel:'最後完整一天・彈性',illustration:'👜',intro:'昨天已完成 CentralWorld、寶可夢、侏羅紀、Asiatique 與 Big C，今天不重複。睡飽後吃船麵，逛 Siam Discovery 的 ODS 與 Siam Square，下午前往 ICONSIAM 的 SOOKSIAM 和河岸；官方聖誕燈光活動已於 12/25 結束，不把聖誕燈光秀當作當日活動。若孩子累，減少購物並提早回飯店。',events:[
      {time:'08:30–10:00',title:'睡飽、飯店附近吃早餐',desc:'前晚看完煙火較晚休息，不用一早趕行程；可在附近咖啡店簡單吃，避免午餐吃不下。',emoji:'☕'},
      {time:'10:30–11:30',title:'Baan Kuay Tiew Ruathong · 船麵',desc:'勝利紀念碑船麵區；先點少量嘗試，孩子選不辣湯底。店家營業時間及當日供餐以現場為準。',emoji:'🍜',place:'Baan Kuay Tiew Ruathong 1/7 Thanon Ratchawithi Bangkok'},
      {time:'12:00–14:30',title:'Siam Discovery 3F · ODS 文創選物',desc:'ODS 在 Siam Discovery 三樓；順逛 Siam Square 的 Gentlewoman、鞋包及抹茶。',emoji:'🎨',place:'Siam Discovery Bangkok'},
      {time:'14:30–15:30',title:'前往 ICONSIAM',desc:'看當日路況可選 Grab；如果塞車嚴重可搭 BTS 轉金線，孩子在途中休息。',emoji:'🚗',place:'ICONSIAM Bangkok'},
      {time:'15:30–18:30',title:'ICONSIAM · SOOKSIAM 室內水上市場',desc:'G 樓逛泰式小吃與手作、河岸散步；12/25 聖誕燈光秀活動已結束，勿專程等該場表演。',emoji:'🏮',place:'ICONSIAM Bangkok'},
      {time:'18:30–19:30',title:'ICONSIAM 晚餐／河岸噴泉（視現場）',desc:'若想看晚間噴泉，先向現場確認當日場次；也可以直接提早返飯店。',emoji:'⛲',place:'ICONSIAM Bangkok',optional:true},
      {time:'約20:00',title:'回飯店、整理回程行李',desc:'隔天 12/27 16:05 從 BKK 搭 BR076 返台，今晚先整理行李。',emoji:'🧳',place:'Sindhorn Midtown Hotel Bangkok'},
      {time:'飯店後・可選',title:'DIORA Langsuan 按摩',desc:'僅在還有體力且確認有預約空位時安排，不影響明天機場接送。',emoji:'💆',place:'DIORA Langsuan Bangkok',optional:true}
    ]},
    {date:'12/27',weekday:'日',short:'回家',title:'裝滿回憶，慢慢回家',subtitle:'早餐 · 退房 · BKK 機場',tone:'easy',toneLabel:'輕鬆回程',illustration:'✈️',intro:'不安排景點，交通抓寬鬆，早點到機場準備回台灣。',events:[
      {time:'08:00–09:30',title:'飯店早餐（可選加購）／整理行李',desc:'唯一考慮加購飯店早餐的一天；Bangkok’78 官網公布每日 06:30～11:00 提供早餐，價格及兒童收費依訂房與現場規定確認。',emoji:'🧳'},
      {time:'11:00',title:'退房，前往 BKK',desc:'視車況調整；國際線以起飛前約 3 小時到機場為目標。',emoji:'🚗',place:'Suvarnabhumi Airport Bangkok'},
      {time:'16:05–20:40',title:'長榮 BR076｜曼谷 BKK → 桃園 T2',desc:'16:05 曼谷素萬那普機場起飛，20:40 抵達臺灣桃園國際機場第二航廈（各地當地時間）。飛行 3 小時 35 分，經濟艙、波音 777-300ER。',emoji:'✈️'}
    ]}
  ],
  categories:[
    {id:'all',label:'全部'}, {id:'food',label:'美食'}, {id:'shop',label:'選物・市集'}, {id:'matcha',label:'抹茶'}, {id:'relax',label:'按摩'}, {id:'play',label:'親子'}
  ],
  places:[
    {name:'Safari World 野生世界',category:'play',emoji:'🦒',tag:'確定必去',desc:'Safari Park 乘車遊園與 Marine Park；建議包車，整天只排這裡。',query:'Safari World Bangkok',day:'12/24'},
    {name:'CentralWorld 聖誕商圈',category:'shop',emoji:'🎄',tag:'確定必去',desc:'第一天散步拍聖誕裝置、逛百貨、吃晚餐。',query:'CentralWorld Bangkok',day:'12/23'},
    {name:'Baan Kuay Tiew Ruathong',category:'food',emoji:'🍜',tag:'12/26 想吃',desc:'勝利紀念碑船麵，排在最後完整一天的午餐。',query:'Baan Kuay Tiew Ruathong 1/7 Thanon Ratchawithi Bangkok',day:'12/26'},
    {name:'Mr. Joe 脆皮豬',category:'food',emoji:'🍖',tag:'有空再吃',desc:'脆皮豬與胡椒粿汁，非 12/26 必排；若想改吃可替換船麵。',query:'Kuay Jab Mr Joe 313/7 Thanon Chan Bangkok',day:'候補'},
    {name:'Siam Discovery · ODS',category:'shop',emoji:'🎨',tag:'12/26 文創',desc:'官方確認 ODS 位於 Siam Discovery 3F；明日與 Siam Square 一起逛。',query:'Siam Discovery Bangkok',day:'12/26'},
    {name:'Siam Square · Gentlewoman',category:'shop',emoji:'👜',tag:'12/26 選物',desc:'服飾、包包與設計小店，搭配 ODS 一起逛。',query:'Siam Square Bangkok',day:'12/26'},
    {name:'ICONSIAM 河畔',category:'shop',emoji:'🏮',tag:'12/26 室內水上市場',desc:'SOOKSIAM、河畔散步；2026 聖誕燈光活動 12/25 結束，不列入當天目標。',query:'ICONSIAM Bangkok',day:'12/26'},
    {name:'Asiatique 河濱夜市',category:'shop',emoji:'🎡',tag:'親子夜市',desc:'河畔散步、摩天輪與紀念品；和 Jurassic World 同區域。',query:'Asiatique The Riverfront Bangkok',day:'12/26'},
    {name:'Chatuchak 洽圖洽市集',category:'shop',emoji:'🧺',tag:'候補',desc:'週末尋寶、手作與包包；天熱人多，取代河畔日而非加塞。',query:'Chatuchak Weekend Market Bangkok',day:'候補'},
    {name:'Sanji Matcha Bar',category:'matcha',emoji:'🍵',tag:'抹茶拿鐵',desc:'CentralWorld 3 樓附近，第一天順路喝。',query:'Sanji Matcha Bar CentralWorld Bangkok',day:'12/23'},
    {name:'ChaEn Matcha',category:'matcha',emoji:'🍵',tag:'抹茶拿鐵',desc:'Siam 商圈抹茶選項；以實際店址與營業資訊為準。',query:'ChaEn Matcha Siam Square One Bangkok',day:'12/25'},
    {name:'CHAYA & CO.',category:'matcha',emoji:'🫖',tag:'茶具候補',desc:'找茶筅、茶碗、茶杓；如果距離太遠就不特地跑。',query:'CHAYA and CO Bangkok',day:'候補'},
    {name:'DIORA Langsuan',category:'relax',emoji:'💆',tag:'12/25 晚上',desc:'全家回 Sindhorn Midtown 後，媽媽再去按摩；建議預約 20:30～22:00，爸爸陪孩子睡覺。',query:'DIORA Langsuan 36 Soi Langsuan Bangkok',day:'12/25',url:'https://booking.dioraworld.com/'},
    {name:'Velaa Sindhorn Village',category:'shop',emoji:'🌿',tag:'12/24 晚餐候補',desc:'Safari World 回飯店後有體力才去；綠意生活商場、餐廳與 Villa Market。',query:'Velaa Sindhorn Village Langsuan Bangkok',day:'候補'},
    {name:'Eathai · Central Embassy',category:'food',emoji:'🍛',tag:'12/24 晚餐候補',desc:'室內泰國美食街，適合孩子想吃不同餐點時；精神好再出門。',query:'Eathai Central Embassy Bangkok',day:'候補'},
    {name:'ROAST CentralWorld',category:'food',emoji:'☕',tag:'12/25 已用餐',desc:'10:00 在 CentralWorld 領寶可夢號碼牌後於 ROAST 早午餐。',query:'ROAST CentralWorld Bangkok',day:'12/25'},
    {name:'Sarnies Bangkok',category:'food',emoji:'☕',tag:'12/26 可選',desc:'Charoen Krung 老宅咖啡廳，12/26 只當咖啡甜點候補，不影響脆皮豬和恐龍行程。',query:'Sarnies Bangkok Charoen Krung 44',day:'候補'},
    {name:'Pokémon Center BANGKOK',category:'shop',emoji:'⚡',tag:'12/25 已完成',desc:'12/25 10:00 領號碼牌，12:30 正式入場。',query:'Pokemon Center Bangkok CentralWorld',day:'12/25'},
    {name:'Peppery Thai Bistro',category:'food',emoji:'🍛',tag:'12/25 已用餐',desc:'在 Asiatique 吃晚餐。',query:'Peppery Thai Bistro Asiatique Bangkok',day:'12/25'},
    {name:'Big C Asiatique',category:'shop',emoji:'🛒',tag:'12/25 已採買',desc:'晚餐後到 Big C 買伴手禮，逛到約 21:00 等煙火。',query:'Big C Foodplace Asiatique Bangkok',day:'12/25'},
    {name:'Perception Blind Massage',category:'relax',emoji:'🌿',tag:'CP 值候補',desc:'若想找更平價的足部按摩可比較療程與分店位置。',query:'Perception Blind Massage Bangkok',day:'候補',url:'https://perceptionblindmassage.com/'},
    {name:'Copper Beyond Buffet',category:'food',emoji:'🍽️',tag:'需預約 · 可選',desc:'Gaysorn Amarin 分店。若確定吃，取代 12/25 午餐，不額外加塞。',query:'Copper Beyond Buffet Gaysorn Amarin Bangkok',day:'候補',url:'https://linktr.ee/copperbeyondbuffet'},
    {name:'Jurassic World: The Experience',category:'play',emoji:'🦖',tag:'12/25 已完成',desc:'Asiatique 沉浸式恐龍體驗，12/25 實際參加 17:00 場次。',query:'Jurassic World The Experience Bangkok',day:'12/25'},
  ],
  todos:[
    {title:'DIORA Langsuan 可選',note:'若 12/26 晚上返飯店後仍有體力，再視空位決定；尚未確認已預約'},
    {title:'確認 BKK 機場接送',note:'12/23 接機、12/27 送機'},
    {title:'請飯店備註 2 位兒童同行',note:'保留訂房經理確認免費共床的 Email'},
  ]
};
