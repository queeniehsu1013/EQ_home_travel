/* EQ Home Travel · 旅行資料。未來其他旅程可以複製本結構另建頁面。 */
window.EQ_TRIP = {
  title: '曼谷，聖誕節見！',
  days: [
    { date:'12/23',weekday:'三', short:'抵達', title:'初見曼谷，遇見聖誕夜', subtitle:'CentralWorld · 抹茶 · 聖誕燈飾',tone:'easy',toneLabel:'輕鬆啟程',illustration:'🎄',intro:'第一天以入住、拍聖誕樹與慢慢享受百貨商圈為主。',events:[
      {time:'09:45',title:'桃園出發',desc:'TPE 桃園機場第二航廈起飛；提前準備小孩零食與薄外套。',emoji:'✈️'},
      {time:'下午',title:'入境與入住飯店',desc:'抵達 BKK 後通關領行李，搭車前往 Sindhorn Midtown；依實際抵達時間休息。',emoji:'🏨',place:'Sindhorn Midtown Hotel Bangkok'},
      {time:'17:00',title:'CentralWorld 聖誕散步',desc:'拍聖誕樹、逛百貨、吃晚餐；人多時不勉強久留。',emoji:'🎄',place:'CentralWorld Bangkok'},
      {time:'順路',title:'Sanji Matcha Bar',desc:'有空再喝一杯抹茶拿鐵，不必特地繞路。',emoji:'🍵',place:'Sanji Matcha Bar CentralWorld Bangkok',optional:true},
      {time:'20:00',title:'回飯店休息',desc:'保留體力，準備明天的動物探險。',emoji:'🌙'}
    ]},
    {date:'12/24',weekday:'四',short:'動物園',title:'長頸鹿與小小探險家',subtitle:'Safari World · 一整天的動物時光',tone:'active',toneLabel:'今天較耗體力',illustration:'🦒',intro:'全程唯一的大型戶外景點。包車往返，表演挑喜歡的看就好。',events:[
      {time:'07:00–07:50',title:'早餐：Sip & Co.（飯店內）',desc:'房價不含早餐；在飯店 Lobby 咖啡廳單點，06:00 開門。08:30 包車接送，若孩子起得晚可改前晚買好的麵包。',emoji:'🥐',place:'Sip & Co Sindhorn Midtown Bangkok'},
      {time:'08:30',title:'豐泰旅遊包車 · 飯店接送',desc:'已選擇 7 人座 Toyota Fortuner，08:30 Sindhorn Midtown 接；10 小時包車，超時 NT$150／小時（最長 12 小時）。報價 NT$5,750，含包車 NT$3,000、成人票 2 張共 NT$1,900、兒童票 1 張 NT$850；不含司機小費、午餐、餵食。確認兒童座椅、票券資格及 Safari Park 是否搭原車入園。',emoji:'🚐',place:'Safari World Bangkok'},
      {time:'約09:30',title:'Safari Park · 乘車看動物',desc:'預留市區出發後約 60–90 分鐘以上車程。請先向豐泰確認 Fortuner 是否直接進 Safari Park，或需另搭園區遊覽車。',emoji:'🦓',place:'Safari World Bangkok'},
      {time:'11:30',title:'園內午餐＋補水',desc:'讓孩子好好坐下休息，不用趕每一場表演。',emoji:'🍱'},
      {time:'12:30',title:'Marine Park',desc:'挑 1–2 場適合孩子的活動；表演時間依園區當日公告。',emoji:'🐬',place:'Safari World Bangkok'},
      {time:'16:30–18:00',title:'回程車上休息，返回 Sindhorn Midtown',desc:'預計 17:30～18:00 到飯店，視實際離園時間和塞車調整。包車 08:30 起算 10 小時至 18:30，若超時依報價計費。',emoji:'🚗'},
      {time:'18:30–20:00',title:'有精神才去：One Bangkok Park 戶外聖誕市集',desc:'Safari World 回飯店後，如果孩子在車上補眠、精神不錯，再前往逛戶外市集與吃晚餐；戶外市集至12/25。若累就直接休息。',emoji:'🎄',place:'One Bangkok',optional:true},
      {time:'替代',title:'晚餐候補：Velaa Sindhorn Village',desc:'如果孩子在車上睡過有精神，就在 Langsuan 附近吃晚餐、逛 Villa Market；不必跨區。',emoji:'🌿',place:'Velaa Sindhorn Village Bangkok',optional:true},
      {time:'替代',title:'Central Embassy · Eathai 泰國美食',desc:'孩子精神很好才去：在有冷氣的 Eathai 吃各式泰國菜、看看伴手禮；也可順便逛百貨。',emoji:'🍽️',place:'Eathai Central Embassy Bangkok',optional:true},
      {time:'替代',title:'ROAST CentralWorld 分店',desc:'妳先前收藏的 ROAST，不必專程跑 Thonglor；想吃西式晚餐時可取代其他晚餐選項。',emoji:'☕',place:'ROAST CentralWorld Bangkok',optional:true}
    ]},
    {date:'12/25',weekday:'五',short:'聖誕',title:'ICONSIAM 河岸聖誕節',subtitle:'附近早餐 · 船麵 · Siam · ICONSIAM · 夜間 DIORA',tone:'medium',toneLabel:'聖誕河岸日',illustration:'🎄',intro:'白天吃船麵、逛 Siam 後直接前往 ICONSIAM，不回飯店午休。若 12/24 沒逛到 One Bangkok Park、又更想逛市集，則用 One Bangkok 取代 ICONSIAM。',events:[
      {time:'08:30–09:30',title:'附近早餐：CRAFT（或 The Coffee Academics）',desc:'CRAFT 在 Kimpton Maa-Lai，07:00 起營業，有咖啡、麵包與全天早餐；或到 Velaa Sindhorn Village 的 The Coffee Academics。請以當天營業時間為準。',emoji:'☕',place:'CRAFT Kimpton Maa-Lai Bangkok'},
      {time:'11:00–12:00',title:'Baan Kuay Tiew Ruathong 船麵',desc:'勝利紀念碑附近，早餐不用吃太飽。',emoji:'🍜',place:'Baan Kuay Tiew Ruathong 1/7 Thanon Ratchawithi Bangkok'},
      {time:'12:30–15:00',title:'Siam Square／Siam Discovery 文創購物',desc:'ODS、Gentlewoman、鞋包與抹茶，不安排中途回飯店休息。',emoji:'👜',place:'Siam Discovery Bangkok'},
      {time:'15:00–16:00',title:'Siam → ICONSIAM',desc:'Grab 或 BTS 轉乘接駁，預留聖誕交通緩衝。',emoji:'🚗',place:'ICONSIAM Bangkok'},
      {time:'16:00–18:20',title:'ICONSIAM／SOOKSIAM、晚餐、河岸聖誕樹',desc:'室內市集、泰式小吃、河岸拍照，孩子可以穿插坐下休息。',emoji:'🎁',place:'ICONSIAM Bangkok'},
      {time:'18:30',title:'ICONSIAM 聖誕燈光秀（行前確認）',desc:'以 18:30 場為目標，實際日期與時段以官方公告為準。看完後直接回飯店。',emoji:'✨',place:'ICONSIAM Bangkok'},
      {time:'約19:45–20:30',title:'全家回 Sindhorn Midtown',desc:'聖誕夜尖峰車流可能延後，爸爸帶孩子洗澡、準備睡覺。',emoji:'🏨',place:'Sindhorn Midtown Hotel Bangkok'},
      {time:'建議21:30–22:30',title:'DIORA Langsuan · 媽媽夜間按摩',desc:'因 ICONSIAM 較晚回，建議詢問 21:30 開始、60 分鐘療程。若已訂 20:30，需提前離開 ICONSIAM 或調整預約。',emoji:'💆‍♀️',place:'DIORA Langsuan 36 Soi Langsuan Bangkok'},
      {time:'替代',title:'One Bangkok Park 戶外聖誕市集',desc:'如果 12/24 太累沒去，且更想逛文創攤位，12/25 改用 One Bangkok 取代 ICONSIAM；戶外市集最後一天是12/25。',emoji:'🎄',place:'One Bangkok',optional:true}
    ]},
    {date:'12/26',weekday:'六',short:'河畔',title:'脆皮豬、恐龍與河畔晚風',subtitle:'Mr. Joe · Jurassic World · Asiatique',tone:'medium',toneLabel:'午後河畔散步',illustration:'🦖',intro:'把同區域景點放同一天；恐龍若太刺激可直接跳過，只逛河畔夜市。',events:[
      {time:'08:30–09:45',title:'Sarnies Bangkok 老宅早午餐（可選）',desc:'之前收藏的 Charoen Krung 44 老宅咖啡館，有酸種麵包、早餐三明治、咖啡。若想睡晚一點，可改飯店附近早餐並保留泳池。',emoji:'🥐',place:'Sarnies Bangkok 101 103 Charoen Krung 44 Bangkok',optional:true},
      {time:'11:30',title:'Mr. Joe 脆皮豬',desc:'313/7 Thanon Chan；招牌脆皮豬與胡椒粿汁，安排在中午。',emoji:'🍖',place:'Kuay Jab Mr Joe 313/7 Thanon Chan Bangkok'},
      {time:'13:00–14:30',title:'前往 Asiatique、休息',desc:'若早上已去 Sarnies，就直接到 Asiatique 休息，不重複排咖啡廳。',emoji:'🌊',place:'Asiatique The Riverfront Bangkok'},
      {time:'15:00',title:'Jurassic World: The Experience',desc:'預估約 60 分鐘，確認是否適合怕大聲音的小愛。',emoji:'🦕',place:'Jurassic World The Experience Bangkok',optional:true},
      {time:'16:30',title:'Asiatique 河濱夜市',desc:'紀念品、晚餐與摩天輪；約 19:00 返飯店。',emoji:'🎡',place:'Asiatique The Riverfront Bangkok'},
      {time:'候補',title:'洽圖洽週末市集',desc:'若取消恐龍與河濱日，可改上午逛手作與包包，下午回飯店休息；不和原行程硬塞。',emoji:'🛍️',place:'Chatuchak Weekend Market Bangkok',optional:true}
    ]},
    {date:'12/27',weekday:'日',short:'回家',title:'裝滿回憶，慢慢回家',subtitle:'早餐 · 退房 · BKK 機場',tone:'easy',toneLabel:'輕鬆回程',illustration:'✈️',intro:'不安排景點，交通抓寬鬆，早點到機場準備回台灣。',events:[
      {time:'08:00–09:30',title:'飯店早餐（可選加購）／整理行李',desc:'唯一考慮加購飯店早餐的一天；Bangkok’78 官網公布每日 06:30～11:00 提供早餐，價格及兒童收費依訂房與現場規定確認。',emoji:'🧳'},
      {time:'11:00',title:'退房，前往 BKK',desc:'視車況調整；國際線以起飛前約 3 小時到機場為目標。',emoji:'🚗',place:'Suvarnabhumi Airport Bangkok'},
      {time:'16:05',title:'從曼谷飛回桃園',desc:'旅程結束，下一趟見。',emoji:'✈️'}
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
    {name:'One Bangkok Park 戶外聖誕市集',category:'shop',emoji:'🎁',tag:'12/24 有精神才去',desc:'戶外市集到 12/25；12/24 Safari World 回程後有精神才去。若錯過且更想逛市集，12/25 取代 ICONSIAM。',query:'One Bangkok',day:'12/24 候補'},
    {name:'ICONSIAM 河畔',category:'shop',emoji:'✨',tag:'12/25 主要行程',desc:'Siam 購物後直達 ICONSIAM，SOOKSIAM、河岸聖誕燈飾與晚餐；若更想補逛 One Bangkok Park 則二選一。',query:'ICONSIAM Bangkok',day:'12/25'},
    {name:'Asiatique 河濱夜市',category:'shop',emoji:'🎡',tag:'親子夜市',desc:'河畔散步、摩天輪與紀念品；和 Jurassic World 同區域。',query:'Asiatique The Riverfront Bangkok',day:'12/26'},
    {name:'Chatuchak 洽圖洽市集',category:'shop',emoji:'🧺',tag:'候補',desc:'週末尋寶、手作與包包；天熱人多，取代河畔日而非加塞。',query:'Chatuchak Weekend Market Bangkok',day:'候補'},
    {name:'Sanji Matcha Bar',category:'matcha',emoji:'🍵',tag:'抹茶拿鐵',desc:'CentralWorld 3 樓附近，第一天順路喝。',query:'Sanji Matcha Bar CentralWorld Bangkok',day:'12/23'},
    {name:'ChaEn Matcha',category:'matcha',emoji:'🍵',tag:'抹茶拿鐵',desc:'Siam 商圈抹茶選項；以實際店址與營業資訊為準。',query:'ChaEn Matcha Siam Square One Bangkok',day:'12/25'},
    {name:'CHAYA & CO.',category:'matcha',emoji:'🫖',tag:'茶具候補',desc:'找茶筅、茶碗、茶杓；如果距離太遠就不特地跑。',query:'CHAYA and CO Bangkok',day:'候補'},
    {name:'DIORA Langsuan',category:'relax',emoji:'💆',tag:'12/25 夜間',desc:'ICONSIAM 回飯店後，建議詢問 21:30 的 60 分鐘療程；若已訂 20:30 需提前離開或改預約。',query:'DIORA Langsuan 36 Soi Langsuan Bangkok',day:'12/25',url:'https://booking.dioraworld.com/'},
    {name:'Velaa Sindhorn Village',category:'shop',emoji:'🌿',tag:'12/24 晚餐候補',desc:'Safari World 回飯店後有體力才去；綠意生活商場、餐廳與 Villa Market。',query:'Velaa Sindhorn Village Langsuan Bangkok',day:'候補'},
    {name:'Eathai · Central Embassy',category:'food',emoji:'🍛',tag:'12/24 晚餐候補',desc:'室內泰國美食街，適合孩子想吃不同餐點時；精神好再出門。',query:'Eathai Central Embassy Bangkok',day:'候補'},
    {name:'ROAST CentralWorld',category:'food',emoji:'☕',tag:'西式料理候補',desc:'妳收藏 ROAST 的市中心分店，不必專程到 Thonglor。',query:'ROAST CentralWorld Bangkok',day:'候補'},
    {name:'Sarnies Bangkok',category:'food',emoji:'☕',tag:'12/26 可選',desc:'Charoen Krung 老宅咖啡廳，12/26 只當咖啡甜點候補，不影響脆皮豬和恐龍行程。',query:'Sarnies Bangkok Charoen Krung 44',day:'候補'},
    {name:'Sip & Co.（飯店內早餐）',category:'food',emoji:'🥐',tag:'12/24 早餐首選',desc:'06:00 開門、單點早餐，08:30 Safari World 包車前最省時。',query:'Sip and Co Sindhorn Midtown Bangkok',day:'12/24'},
    {name:'CRAFT at Kimpton Maa-Lai',category:'food',emoji:'☕',tag:'12/25 早餐首選',desc:'07:00 開門，有全天早餐和咖啡；距飯店相對近，不用跨區。',query:'CRAFT Kimpton Maa-Lai Bangkok',day:'12/25'},
    {name:'The Coffee Academics · Velaa',category:'food',emoji:'🥯',tag:'12/25 早餐替代',desc:'Langsuan 周邊的特色咖啡與早餐餐點，營業時間行前確認。',query:'The Coffee Academics Velaa Sindhorn Village Bangkok',day:'候補'},
    {name:'Sarnies Bangkok 早餐',category:'food',emoji:'🥪',tag:'12/26 早餐候補',desc:'Charoen Krung 44 老宅早午餐，若想睡晚或玩泳池則不勉強。',query:'Sarnies Bangkok Charoen Krung 44 Bangkok',day:'12/26'},
    {name:'Perception Blind Massage',category:'relax',emoji:'🌿',tag:'CP 值候補',desc:'若想找更平價的足部按摩可比較療程與分店位置。',query:'Perception Blind Massage Bangkok',day:'候補',url:'https://perceptionblindmassage.com/'},
    {name:'Copper Beyond Buffet',category:'food',emoji:'🍽️',tag:'需預約 · 可選',desc:'Gaysorn Amarin 分店。若確定吃，取代 12/25 午餐，不額外加塞。',query:'Copper Beyond Buffet Gaysorn Amarin Bangkok',day:'候補',url:'https://linktr.ee/copperbeyondbuffet'},
    {name:'Jurassic World: The Experience',category:'play',emoji:'🦖',tag:'可選',desc:'Asiatique 沉浸式恐龍體驗，可能有吼叫和強烈聲光；先評估小愛接受度。',query:'Jurassic World The Experience Bangkok',day:'12/26'}
  ],
  todos:[
    {title:'確認豐泰旅遊 Safari World 訂位與門票',note:'12/24 08:30 飯店接；報價 NT$5,750。確認是否付訂金、兒童座椅及原車 Safari Park 入園'},
    {title:'Safari World 接送資訊確認',note:'7 人座 Fortuner、10 小時，08:30 起算至 18:30；超時 NT$150/小時，司機小費另計'},
    {title:'確認 DIORA Langsuan 預約',note:'12/25 ICONSIAM 後建議 21:30～22:30 的 60 分鐘療程；若已訂 20:30 須提前離開或改預約'},
    {title:'確認 Jurassic World 是否參加',note:'評估小愛是否怕恐龍聲光'},
    {title:'決定是否預約 Copper Buffet',note:'若要吃則替換船麵午餐；確認兒童身高收費'},
    {title:'確認 BKK 機場接送',note:'12/23 接機、12/27 送機'},
    {title:'請飯店備註 2 位兒童同行',note:'保留訂房經理確認免費共床的 Email'},
    {title:'確認聖誕市集／燈光場次',note:'12/24 One Bangkok Park 有體力才逛；12/25 ICONSIAM 主要行程，若要補逛 One Bangkok 就二選一'}
  ]
};
