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
    {date:'12/25',weekday:'五',short:'聖誕',title:'全家過聖誕，媽媽晚上按摩',subtitle:'船麵 · Siam · One Bangkok · 夜間 DIORA',tone:'medium',toneLabel:'先親子、後按摩',illustration:'🎁',intro:'白天全家同行，晚上逛 One Bangkok 聖誕市集。回飯店後，媽媽再單獨到 DIORA 按摩，爸爸陪小孩休息。',events:[
      {time:'09:00',title:'飯店附近自由早餐',desc:'房價不含早餐；找附近咖啡店、麵包店或便利商店，睡飽再慢慢出門。',emoji:'☀️'},
      {time:'11:00',title:'Baan Kuay Tiew Ruathong 船麵',desc:'勝利紀念碑附近；小孩可詢問不辣、清淡的湯底選項。',emoji:'🍜',place:'Baan Kuay Tiew Ruathong 1/7 Thanon Ratchawithi Bangkok'},
      {time:'12:30–15:30',title:'Siam Square & Siam Discovery',desc:'找泰國設計小物、Gentlewoman 包包、鞋子、ODS 選物，途中可喝抹茶；逛累隨時提早離開。',emoji:'👜',place:'Siam Discovery Bangkok'},
      {time:'15:30–16:30',title:'全家回飯店小休息',desc:'讓孩子喝水、換衣服、休息，再出發過聖誕。',emoji:'🏨',place:'Sindhorn Midtown Hotel Bangkok'},
      {time:'17:00–19:00',title:'One Bangkok 聖誕市集＋晚餐',desc:'One Bangkok Park 市集 12/25 最後一天，The Storeys Square 市集仍持續；看燈飾、逛設計小物，孩子累就提早回去。',emoji:'✨',place:'One Bangkok'},
      {time:'19:30–20:00',title:'全家回 Sindhorn Midtown',desc:'爸爸帶孩子洗澡、睡覺，媽媽準備出門按摩。',emoji:'🏨',place:'Sindhorn Midtown Hotel Bangkok'},
      {time:'20:30–22:00',title:'DIORA Langsuan · 媽媽按摩',desc:'建議先預約 90 分鐘；是否有 12/25 20:30 空位須官方確認。步行或短程叫車返回飯店。',emoji:'💆‍♀️',place:'DIORA Langsuan 36 Soi Langsuan Bangkok'},
      {time:'替代',title:'ICONSIAM 河岸燈飾',desc:'若想以河景＋聖誕樹為主，可替換 One Bangkok；不建議同晚跑兩處。',emoji:'🌟',place:'ICONSIAM Bangkok',optional:true}
    ]},
    {date:'12/26',weekday:'六',short:'河畔',title:'脆皮豬、恐龍與河畔晚風',subtitle:'Mr. Joe · Jurassic World · Asiatique',tone:'medium',toneLabel:'午後河畔散步',illustration:'🦖',intro:'把同區域景點放同一天；恐龍若太刺激可直接跳過，只逛河畔夜市。',events:[
      {time:'09:00',title:'自由早餐／飯店泳池',desc:'房價不含早餐；可買外帶、簡單吃，或視體力保留游泳時間。',emoji:'🏊'},
      {time:'11:30',title:'Mr. Joe 脆皮豬',desc:'313/7 Thanon Chan；招牌脆皮豬與胡椒粿汁，安排在中午。',emoji:'🍖',place:'Kuay Jab Mr Joe 313/7 Thanon Chan Bangkok'},
      {time:'13:00–14:30',title:'Sarnies Bangkok（可選）或直接去 Asiatique',desc:'若想看 Charoen Krung 老宅咖啡廳，可去 Sarnies 喝咖啡、吃甜點；若孩子累了，直接前往 Asiatique 休息，不硬塞。',emoji:'☕',place:'Sarnies Bangkok 101 103 Charoen Krung 44 Bangkok',optional:true},
      {time:'15:00',title:'Jurassic World: The Experience',desc:'預估約 60 分鐘，確認是否適合怕大聲音的小愛。',emoji:'🦕',place:'Jurassic World The Experience Bangkok',optional:true},
      {time:'16:30',title:'Asiatique 河濱夜市',desc:'紀念品、晚餐與摩天輪；約 19:00 返飯店。',emoji:'🎡',place:'Asiatique The Riverfront Bangkok'},
      {time:'候補',title:'洽圖洽週末市集',desc:'若取消恐龍與河濱日，可改上午逛手作與包包，下午回飯店休息；不和原行程硬塞。',emoji:'🛍️',place:'Chatuchak Weekend Market Bangkok',optional:true}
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
    {name:'Baan Kuay Tiew Ruathong',category:'food',emoji:'🍜',tag:'必吃',desc:'妳收藏的勝利紀念碑船麵，1/7 Ratchawithi Road。',query:'Baan Kuay Tiew Ruathong 1/7 Thanon Ratchawithi Bangkok',day:'12/25'},
    {name:'Mr. Joe 脆皮豬',category:'food',emoji:'🍖',tag:'必吃',desc:'313/7 Thanon Chan；招牌脆皮豬與胡椒粿汁。',query:'Kuay Jab Mr Joe 313/7 Thanon Chan Bangkok',day:'12/26'},
    {name:'Siam Discovery · ODS',category:'shop',emoji:'🎨',tag:'泰國設計',desc:'有質感的文創、選物、生活雜貨；和 Siam Square 一起逛。',query:'Siam Discovery Bangkok',day:'12/25'},
    {name:'Siam Square · Gentlewoman',category:'shop',emoji:'👜',tag:'包包鞋子',desc:'泰國設計服飾、托特包、鞋子與特色小店。',query:'Siam Square Bangkok',day:'12/25'},
    {name:'One Bangkok 聖誕市集',category:'shop',emoji:'🎁',tag:'聖誕限定',desc:'晚間燈飾與手作攤位；行前再確認活動與開放時間。',query:'One Bangkok',day:'12/25'},
    {name:'ICONSIAM 河畔',category:'shop',emoji:'✨',tag:'聖誕替代',desc:'漂亮河景與百貨燈飾；可取代 One Bangkok，不同晚都去才輕鬆。',query:'ICONSIAM Bangkok',day:'候補'},
    {name:'Asiatique 河濱夜市',category:'shop',emoji:'🎡',tag:'親子夜市',desc:'河畔散步、摩天輪與紀念品；和 Jurassic World 同區域。',query:'Asiatique The Riverfront Bangkok',day:'12/26'},
    {name:'Chatuchak 洽圖洽市集',category:'shop',emoji:'🧺',tag:'候補',desc:'週末尋寶、手作與包包；天熱人多，取代河畔日而非加塞。',query:'Chatuchak Weekend Market Bangkok',day:'候補'},
    {name:'Sanji Matcha Bar',category:'matcha',emoji:'🍵',tag:'抹茶拿鐵',desc:'CentralWorld 3 樓附近，第一天順路喝。',query:'Sanji Matcha Bar CentralWorld Bangkok',day:'12/23'},
    {name:'ChaEn Matcha',category:'matcha',emoji:'🍵',tag:'抹茶拿鐵',desc:'Siam 商圈抹茶選項；以實際店址與營業資訊為準。',query:'ChaEn Matcha Siam Square One Bangkok',day:'12/25'},
    {name:'CHAYA & CO.',category:'matcha',emoji:'🫖',tag:'茶具候補',desc:'找茶筅、茶碗、茶杓；如果距離太遠就不特地跑。',query:'CHAYA and CO Bangkok',day:'候補'},
    {name:'DIORA Langsuan',category:'relax',emoji:'💆',tag:'12/25 晚上',desc:'全家回 Sindhorn Midtown 後，媽媽再去按摩；建議預約 20:30～22:00，爸爸陪孩子睡覺。',query:'DIORA Langsuan 36 Soi Langsuan Bangkok',day:'12/25',url:'https://booking.dioraworld.com/'},
    {name:'Velaa Sindhorn Village',category:'shop',emoji:'🌿',tag:'12/24 晚餐候補',desc:'Safari World 回飯店後有體力才去；綠意生活商場、餐廳與 Villa Market。',query:'Velaa Sindhorn Village Langsuan Bangkok',day:'候補'},
    {name:'Eathai · Central Embassy',category:'food',emoji:'🍛',tag:'12/24 晚餐候補',desc:'室內泰國美食街，適合孩子想吃不同餐點時；精神好再出門。',query:'Eathai Central Embassy Bangkok',day:'候補'},
    {name:'ROAST CentralWorld',category:'food',emoji:'☕',tag:'西式料理候補',desc:'妳收藏 ROAST 的市中心分店，不必專程到 Thonglor。',query:'ROAST CentralWorld Bangkok',day:'候補'},
    {name:'Sarnies Bangkok',category:'food',emoji:'☕',tag:'12/26 可選',desc:'Charoen Krung 老宅咖啡廳，12/26 只當咖啡甜點候補，不影響脆皮豬和恐龍行程。',query:'Sarnies Bangkok Charoen Krung 44',day:'候補'},
    {name:'Perception Blind Massage',category:'relax',emoji:'🌿',tag:'CP 值候補',desc:'若想找更平價的足部按摩可比較療程與分店位置。',query:'Perception Blind Massage Bangkok',day:'候補',url:'https://perceptionblindmassage.com/'},
    {name:'Copper Beyond Buffet',category:'food',emoji:'🍽️',tag:'需預約 · 可選',desc:'Gaysorn Amarin 分店。若確定吃，取代 12/25 午餐，不額外加塞。',query:'Copper Beyond Buffet Gaysorn Amarin Bangkok',day:'候補',url:'https://linktr.ee/copperbeyondbuffet'},
    {name:'Jurassic World: The Experience',category:'play',emoji:'🦖',tag:'可選',desc:'Asiatique 沉浸式恐龍體驗，可能有吼叫和強烈聲光；先評估小愛接受度。',query:'Jurassic World The Experience Bangkok',day:'12/26'}
  ],
  todos:[
    {title:'確認豐泰旅遊 Safari World 訂位與門票',note:'12/24 08:30 飯店接；報價 NT$5,750。確認是否付訂金、兒童座椅及原車 Safari Park 入園'},
    {title:'Safari World 接送資訊確認',note:'7 人座 Fortuner、10 小時，08:30 起算至 18:30；超時 NT$150/小時，司機小費另計'},
    {title:'預約 DIORA Langsuan',note:'12/25 20:30～22:00，90 分鐘；確認聖誕夜是否可預約'},
    {title:'確認 Jurassic World 是否參加',note:'評估小愛是否怕恐龍聲光'},
    {title:'決定是否預約 Copper Buffet',note:'若要吃則替換船麵午餐；確認兒童身高收費'},
    {title:'確認 BKK 機場接送',note:'12/23 接機、12/27 送機'},
    {title:'請飯店備註 2 位兒童同行',note:'保留訂房經理確認免費共床的 Email'},
    {title:'查詢聖誕市集最新公告',note:'One Bangkok、CentralWorld、ICONSIAM'}
  ]
};
