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
 {title:'12/25（五）｜已完成：CentralWorld → Asiatique → 飯店',subtitle:'實際 10:00 領寶可夢號碼、ROAST、12:30 寶可夢；15:30 出發、17:00 侏羅紀；晚餐 Peppery、Big C、約 21:00 煙火，最後 Grab 返回',legs:[
  {a:'hotel',b:'central',name:'上午 → CentralWorld 寶可夢與 ROAST',mode:'walking',icon:'⚡',label:'實際已完成',time:'10:00 領號；12:30 入場',note:'領號後吃 ROAST 早午餐，入場後繼續逛 CentralWorld。'},
  {a:'central',b:'asiatique',name:'CentralWorld → Asiatique',mode:'driving',icon:'🚗',label:'實際已完成',time:'15:30 出發',note:'17:00 參加 Jurassic World: The Experience。'},
  {a:'asiatique',b:'hotel',name:'Asiatique → 飯店',mode:'driving',icon:'🚕',label:'Grab・實際已搭乘',time:'21:00 看煙火後',note:'先在 Peppery Thai Bistro 吃晚餐、Big C 採買，等到看完煙火再回飯店。'}
 ]},
 {title:'12/26（六）｜船麵 → Siam Discovery／ODS → ICONSIAM → 飯店',subtitle:'避免重複前一天 CentralWorld 與 Asiatique；最後完整一天以選物、泰式小吃和河岸為主',legs:[
  {a:'hotel',b:'noodles',name:'飯店 → 勝利紀念碑船麵',mode:'driving',icon:'🚗',label:'Grab',time:'約20–45分鐘',note:'睡飽後 10:30–11:30 午餐，依現場營業與排隊彈性調整。'},
  {a:'noodles',b:'siam',name:'船麵 → Siam Discovery 3F ODS',mode:'transit',icon:'🚆',label:'BTS＋步行',time:'約20–35分鐘',note:'順逛 Siam Square、Gentlewoman 和抹茶。'},
  {a:'siam',b:'iconsiam',name:'Siam → ICONSIAM SOOKSIAM',mode:'driving',icon:'🚗',label:'Grab／BTS轉金線',time:'約30–65分鐘',note:'下午至傍晚逛 G 樓 SOOKSIAM 與河岸，聖誕燈光秀已於 12/25 結束。'},
  {a:'iconsiam',b:'hotel',name:'ICONSIAM → 飯店',mode:'driving',icon:'🚗',label:'Grab',time:'約30–70分鐘',note:'晚餐後提早返飯店、整理 12/27 回台行李。'}
 ],alternate:[
  {a:'hotel',b:'diora',name:'飯店 → DIORA Langsuan（可選）',mode:'walking',icon:'💆',label:'步行',time:'約10–20分鐘',note:'晚間回飯店後還有體力、且確定可預約才去。'}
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
