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
 {title:'12/25（五）｜船麵 → Siam → ICONSIAM → 飯店 → DIORA',subtitle:'下午不回飯店，取消聖誕市集安排',legs:[
  {a:'hotel',b:'noodles',name:'飯店 → 船麵',mode:'driving',icon:'🚗',label:'Grab',time:'約20–45分鐘',note:'勝利紀念碑附近。'},
  {a:'noodles',b:'siam',name:'船麵 → Siam Discovery',mode:'transit',icon:'🚆',label:'BTS＋步行',time:'約20–35分鐘',note:'Victory Monument 到 Siam。'},
  {a:'siam',b:'iconsiam',name:'Siam → ICONSIAM',mode:'driving',icon:'🚗',label:'Grab／BTS轉船',time:'約25–60分鐘',note:'下午從 Siam 直達河岸，安排 SOOKSIAM 和聖誕燈飾。'},
  {a:'iconsiam',b:'hotel',name:'ICONSIAM → 飯店',mode:'driving',icon:'🚗',label:'Grab',time:'約30–70分鐘',note:'依 DIORA 實際預約時段調整返程。'},
  {a:'hotel',b:'diora',name:'飯店 → DIORA',mode:'walking',icon:'🚶',label:'步行',time:'約10–20分鐘',note:'媽媽夜間按摩；時段需預約確認。'}
 ]},
 {title:'12/26（六）｜ROAST 早午餐 → 寶可夢 → Jurassic World → Asiatique',subtitle:'10:00 先吃 ROAST，接著去 CentralWorld 六樓寶可夢，再依入場情況前往 Asiatique',legs:[
  {a:'hotel',b:'central',name:'飯店 → CentralWorld',mode:'walking',icon:'🚶',label:'步行',time:'約12–18分鐘',note:'10:00 先到 ROAST 吃早午餐，之後上六樓 Pokémon Center；若需整理券則依現場規定。'},
  {a:'central',b:'asiatique',name:'CentralWorld → Asiatique',mode:'driving',icon:'🚗',label:'Grab',time:'約30–60分鐘',note:'依寶可夢實際入場時間調整出發。'},
  {a:'asiatique',b:'jurassic',name:'Asiatique → Jurassic World',mode:'walking',icon:'🚶',label:'園區內步行',time:'約3–10分鐘',note:'確認入場票券時間。'},
  {a:'asiatique',b:'hotel',name:'Asiatique → 飯店',mode:'driving',icon:'🚗',label:'Grab',time:'約25–60分鐘',note:'晚餐後直接回飯店。'}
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
