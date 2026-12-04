/* Bangkok 2026 · point-to-point transport guide. Approximate times are planning buffers, not live routing. */
(()=>{
'use strict';
const hotel='Sindhorn Midtown Hotel Bangkok, 68 Langsuan Road, Bangkok, Thailand';
const places={
 airport:'Suvarnabhumi Airport (BKK), Bangkok, Thailand',
 hotel,
 central:'CentralWorld, Bangkok, Thailand',
 safari:'Safari World Bangkok, Thailand',
 noodles:'Baan Kuay Tiew Ruathong, 1/7 Thanon Ratchawithi, Bangkok, Thailand',
 siam:'Siam Discovery, Bangkok, Thailand',
 diora:'DIORA Langsuan, 36 Soi Langsuan, Bangkok, Thailand',
 one:'One Bangkok, Bangkok, Thailand',
 iconsiam:'ICONSIAM, Bangkok, Thailand',
 joe:'Kuay Jab Mr Joe, 313/7 Thanon Chan, Bangkok, Thailand',
 asiatique:'Asiatique The Riverfront, Bangkok, Thailand',
 jurassic:'Jurassic World The Experience, Asiatique Bangkok, Thailand',
 sathorn:'Sathorn Pier, Bangkok, Thailand',
 taksin:'BTS Saphan Taksin Station, Bangkok, Thailand',
 copper:'Copper Beyond Buffet Gaysorn Amarin Bangkok, Thailand',
 chatuchak:'Chatuchak Weekend Market, Bangkok, Thailand',
 velaa:'Velaa Sindhorn Village, 87 Langsuan Road, Bangkok, Thailand',
 eathai:'Eathai Central Embassy, 1031 Phloen Chit Road, Bangkok, Thailand',
 roast:'ROAST CentralWorld, Bangkok, Thailand'
};
const days=[
 {title:'12/23（三）｜機場 → 飯店 → 聖誕商圈',subtitle:'第一天以接機、入住及步行為主',legs:[
  {a:'airport',b:'hotel',name:'BKK 機場 → Sindhorn Midtown',mode:'driving',icon:'🚗',label:'機場接送／Grab',time:'約 45–90 分鐘',note:'兩大兩小＋行李，優先預約適合的接送車；尖峰可能更久。BKK 國際航廈依預約指示到指定上車區。'},
  {a:'hotel',b:'central',name:'飯店 → CentralWorld',mode:'walking',icon:'🚶',label:'步行',time:'約 12–18 分鐘',note:'從 Langsuan 往 Chit Lom／Ratchaprasong，部分路段可使用空中步道；推車注意電梯與出入口。'},
  {a:'central',b:'hotel',name:'CentralWorld → 飯店',mode:'walking',icon:'🚶',label:'步行或短程 Grab',time:'步行約 12–18 分鐘',note:'聖誕人潮多，若孩子睡著或下雨就叫車，不必硬走。'}
 ]},
 {title:'12/24（四）｜08:30 豐泰包車 Safari World＋晚餐候補',subtitle:'7 人座 Fortuner，08:30 接；回飯店後才決定要不要再出門',legs:[
  {a:'hotel',b:'safari',name:'08:30 Sindhorn Midtown → Safari World',mode:'driving',icon:'🚐',label:'豐泰 7 人座 Fortuner',time:'約 60–100 分鐘',note:'08:30 飯店上車；10 小時包車至 18:30。確認車上兒童座椅、票券與原車是否可進 Safari Park。'},
  {a:'safari',b:'hotel',name:'Safari World → 飯店（預計約18:00前後）',mode:'driving',icon:'🚐',label:'原車接回',time:'約 60–110 分鐘',note:'依小孩體力安排約 16:00–16:30 離園。包車超時 NT$150／小時，另有司機小費；回飯店後再另行出門，不假設包車可加市區停靠點。'}
 ],alternate:[
  {a:'hotel',b:'velaa',name:'18:30 晚餐候補：Velaa Sindhorn Village',mode:'walking',icon:'🌿',label:'步行／短程Grab',time:'約 10–20 分鐘',note:'如果車上補眠、有精神再出門；可吃飯和買隔天早餐。'},
  {a:'hotel',b:'eathai',name:'18:30 晚餐候補：Eathai Central Embassy',mode:'driving',icon:'🍛',label:'Grab',time:'約 10–25 分鐘',note:'室內泰國料理選擇多，也適合買小點心。'},
  {a:'hotel',b:'roast',name:'晚餐候補：ROAST CentralWorld',mode:'walking',icon:'☕',label:'步行',time:'約 12–18 分鐘',note:'想吃西式早午餐風格料理時可選，無需去 Thonglor。'}
 ]},
 {title:'12/25（五）｜船麵 → Siam → 飯店休息 → 聖誕市集 → 晚上按摩',subtitle:'下午全家回飯店休息，逛完 One Bangkok 後媽媽再去 DIORA',legs:[
  {a:'hotel',b:'noodles',name:'飯店 → 船麵',mode:'driving',icon:'🚗',label:'Grab',time:'約 20–45 分鐘',note:'勝利紀念碑附近；小孩一同前往。'},
  {a:'noodles',b:'siam',name:'船麵 → Siam Discovery',mode:'transit',icon:'🚆',label:'BTS 三站＋步行',time:'約 20–35 分鐘',note:'Victory Monument 往 Kheha 方向到 Siam，再步行逛街。'},
  {a:'siam',b:'hotel',name:'Siam → 飯店（15:30小休息）',mode:'transit',icon:'🚆',label:'BTS 一站＋步行',time:'約 15–25 分鐘',note:'Siam → Chit Lom；回飯店喝水休息。'},
  {a:'hotel',b:'one',name:'飯店 → One Bangkok 聖誕市集',mode:'driving',icon:'🚗',label:'Grab',time:'約 15–35 分鐘',note:'全家 17:00 左右出發，逛市集和吃晚餐。'},
  {a:'one',b:'hotel',name:'One Bangkok → 飯店（全家）',mode:'driving',icon:'🚗',label:'Grab',time:'約 15–35 分鐘',note:'預計 19:30–20:00 回到飯店，爸爸陪孩子洗澡睡覺。'},
  {a:'hotel',b:'diora',name:'飯店 → DIORA（媽媽20:30預約）',mode:'walking',icon:'🚶',label:'步行',time:'約 10–20 分鐘',note:'預約 20:30～22:00 的 90 分鐘療程；須確認空位。'},
  {a:'diora',b:'hotel',name:'DIORA → 飯店',mode:'walking',icon:'🚶',label:'步行／短程叫車',time:'約 10–20 分鐘',note:'媽媽按摩後夜間回飯店。'}
 ],alternate:[
  {a:'hotel',b:'iconsiam',name:'替換 One Bangkok：ICONSIAM',mode:'driving',icon:'🚗',label:'Grab',time:'約 25–55 分鐘',note:'要趕上晚間按摩，需早點返回。'},
  {a:'hotel',b:'copper',name:'Copper Buffet 可替換午餐',mode:'walking',icon:'🚶',label:'步行',time:'約 10–20 分鐘',note:'需預約，只取代一餐，別額外加塞。'}
 ]},
 {title:'12/26（六）｜脆皮豬 → 河濱恐龍／夜市',subtitle:'兩個主要景點同區域，直接叫車最輕鬆',legs:[
  {a:'hotel',b:'joe',name:'飯店 → Mr. Joe 脆皮豬',mode:'driving',icon:'🚗',label:'Grab',time:'約 25–55 分鐘',note:'前往 Thanon Chan 的指定地址，午餐時段留意塞車。'},
  {a:'joe',b:'asiatique',name:'Mr. Joe → Asiatique',mode:'driving',icon:'🚗',label:'Grab',time:'約 10–25 分鐘',note:'到河濱後留時間坐著休息、吃點心；不必急著進恐龍體驗。'},
  {a:'asiatique',b:'jurassic',name:'Asiatique → Jurassic World',mode:'walking',icon:'🚶',label:'園區內步行',time:'約 3–10 分鐘',note:'就在 Asiatique 園區內，依預約入場時間報到；不參加恐龍也能直接逛夜市。'},
  {a:'asiatique',b:'hotel',name:'Asiatique → 飯店',mode:'driving',icon:'🚗',label:'Grab（推薦）',time:'約 25–60 分鐘',note:'帶兩個小孩、晚餐後直接回飯店最省體力。'}
 ],alternate:[
  {a:'asiatique',b:'sathorn',name:'想體驗搭船：Asiatique → Sathorn Pier',mode:'transit',icon:'⛴️',label:'免費接駁船（16:00 後）',time:'船程及候船約 20–45 分鐘',note:'官方公告約 16:00–23:30、25–30 分鐘一班；到 Sathorn Pier 後可步行至 BTS Saphan Taksin，再轉車到 Chit Lom。上船前核對當天船班。'},
  {a:'hotel',b:'chatuchak',name:'若整天改逛洽圖洽週末市集',mode:'transit',icon:'🚆',label:'BTS／Grab',time:'約 35–60 分鐘',note:'僅作為取代河濱日的方案，不與 Mr. Joe、Jurassic World 同天全塞。'}
 ]},
 {title:'12/27（日）｜飯店 → BKK 機場',subtitle:'返台日不排景點，預留國際線報到緩衝',legs:[
  {a:'hotel',b:'airport',name:'Sindhorn Midtown → BKK 機場',mode:'driving',icon:'🚗',label:'預約接送／Grab',time:'約 45–90 分鐘',note:'16:05 起飛，以 13:00 左右抵達機場為目標。建議 11:00 左右離飯店，依當日交通再提前。'}
 ]}
];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function directions(leg){const q=new URLSearchParams({api:'1',origin:places[leg.a],destination:places[leg.b],travelmode:leg.mode});return 'https://www.google.com/maps/dir/?'+q.toString();}
function render(){const root=document.getElementById('day-transport');if(!root)return;const selected=document.querySelector('#day-tabs [aria-selected="true"]');const i=Number(selected?.dataset.day||0);const day=days[i];if(!day)return;const legHtml=(leg)=>'<article class="transfer-card"><div class="transfer-icon" aria-hidden="true">'+esc(leg.icon)+'</div><div class="transfer-main"><strong>'+esc(leg.name)+'</strong><div class="transfer-meta"><span>'+esc(leg.label)+'</span><span>'+esc(leg.time)+'</span></div><p>'+esc(leg.note)+'</p><a href="'+esc(directions(leg))+'" target="_blank" rel="noopener noreferrer" class="transfer-link">開啟 Google Maps 點到點路線 ↗</a></div></article>';root.innerHTML='<section class="transport-panel" aria-label="當日點到點交通"><div class="transport-head"><span class="section-kicker">HOW TO GET THERE · DAY '+(i+1)+'</span><h3>🚏 點到點交通</h3><p>'+esc(day.subtitle)+'</p></div><div class="transfer-list">'+day.legs.map(legHtml).join('')+'</div>'+(day.alternate?.length?'<details class="transfer-alternates"><summary>🌿 展開替代路線／可選行程（'+day.alternate.length+'）</summary><div class="transfer-list">'+day.alternate.map(legHtml).join('')+'</div></details>':'')+'<p class="transport-caution">⏱️ 時間為規劃用的寬鬆估計，非即時路況或保證班次；按導航會顯示出發時的路線與交通狀況。交通方式可依孩子體力彈性改成 Grab。</p></section>';}
document.querySelector('#day-tabs')?.addEventListener('click',e=>{if(e.target.closest('[data-day]'))render()});
render();
})();
