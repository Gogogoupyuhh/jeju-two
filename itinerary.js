const itinerary=(()=>{
 const titles={
  port:'城山港',udo:'牛岛',jeol:'牛岛黑沙滩',beach:'牛岛西滨白沙',gwang:'下高水洞',bong:'牛岛峰',halla:'汉拿医院站',snow:'1100 高地',cju:'济州机场',
  hotel:'入住',market:'便利店早餐',buffet:'酒店早餐',noodle:'猪肉面',hotpot:'海鲜锅',black:'黑猪肉',pork:'黑猪肉',nuwemaru:'宝健路',olive:'美妆购物',shilla:'新罗免税',lotte:'乐天免税',dong:'东门市场',
  event0:'圣诞村',event1:'天城灯光秀',event2:'细花圣诞小巷',event3:'摄影展',event4:'树木园夜市',event5:'圣诞市集',han:'天城选礼物',moiso:'MOISO 礼物',alice:'爱丽丝礼物',deli:'天城甜点',
  peak:'城山日出峰',seop:'涉地可支',aqua:'海洋馆',aewol:'涯月邑',osulloc:'雪绿茶田',ham:'咸德海滩',iho:'梨湖海滩',rain:'民俗博物馆',dodu:'彩虹海岸',hyeop:'挟才海滩',geum:'金陵海滩',hallim:'翰林公园',woljeong:'月汀里',snoopy:'史努比庭园',camellia:'山茶花之丘',museum:'光影美术馆',saebyeol:'新星岳',cheonjeyeon:'天帝渊',column:'柱状节理带',waterfall:'正房瀑布',olle:'偶来市场',saryeoni:'思连伊森林',nexon:'电脑博物馆'
 }
 const aliases={hyeop:'挟才 协才 狭才 狭材 协材 挟材 侠才 夹才 翰林 Hyeopjae',geum:'金陵 Geumneung',aewol:'汉潭 涯月邑 雅月邑 雅月驿 涯月驿 涯月里 Aewol Handam',woljeong:'月汀里 月亭里 月丁里',event0:'礼物 集章 圣诞礼物',event1:'圣诞夜 灯光秀 追光',nuwemaru:'保健路 莲洞步行街',nexon:'游戏博物馆',snoopy:'史努比花园 Snoopy',museum:'沉浸式光影展 艺术博物馆',london:'伦敦贝果 London Bagel',saebyeol:'新星岳 晓星岳 晨星岳',saryeoni:'思连伊 沙连尼 森林',moiso:'伴手礼 礼物 纪念品',han:'礼物 设计 韩国品牌',alice:'礼物 伴手礼 文创',deli:'蛋糕 甜品 圣诞礼物',black:'熟成道 黑猪肉烤肉',hotpot:'三星穴 三姓穴海鲜汤',shilla:'新罗免税店 购物',snow:'雾凇 雪景 汉拿山 雪花巴士'}
 function matches(p,q){
  const text=[p.name,p.ko,p.area,p.cat,p.why,p.tip,aliases[p.id],titles[p.id],reasons[p.id].hook].join(' ').toLowerCase()
  return q.toLowerCase().trim().split(/\s+/).every(word=>text.includes(word))
 }
 const label=p=>titles[p.id]||p.name.split(' · ')[0]
 function summary(d,i){
  const visits=d.rows.filter(y=>!y.end).map(y=>y.p)
  if(i===3){
   const morning=visits.find(p=>p.cat==='早餐')
   return [morning?label(morning):'退房','济州机场','返沪'].join(' · ')
  }
  let stops=[],island=false
  for(const p of visits){
   if(onUdo(p)){
    if(!island)stops.push('牛岛')
    island=true
   }else if(p.cat==='景点'||p.cat==='活动'||p.cat==='购物'||i===0&&p.cat!=='交通')stops.push(label(p))
  }
  stops=[...new Set(stops)]
  if(!stops.length)stops=visits.filter(p=>p.cat!=='交通').map(label)
  if(!stops.length)return i===0?'抵达济州 · 待安排':'自由安排'
  if(stops.length>3){
   const occasion=visits.find(p=>p.cat==='活动'||['han','moiso','alice','deli'].includes(p.id))
   if(i===0&&occasion){const selected=stops.filter(t=>t!=='入住');stops=selected.length>3?[selected[0],label(occasion),selected.at(-1)]:selected;stops=[...new Set(stops)]}
   else stops=[stops[0],stops[1],stops.at(-1)]
  }
  return stops.join(' · ')
 }
 function visitsCover(d){
  const first=d.rows.find(y=>!y.end&&y.p.cat!=='住宿'&&photographs[y.p.id])
  return first?photographs[first.p.id].file:pics.airport
 }
 function cover(d,i){
  const first=d.rows.find(r=>!r.end&&['景点','活动','购物'].includes(r.p.cat))
  if(i===3)return pics.airport
  if(d.trail.some(onUdo))return pics.coast
  if(i===0)return visitsCover(d)
  if(first)return photographs[first.p.id]?.file||pics[mapBy[first.p.id]]||pics.market
  return pics.peak
 }
 function overview(){
  $('week').innerHTML=`<div class="line"><h2>四天总览</h2><button class="link" onclick="sheet()">完整行程单</button></div>
   <div class="weekRows">${report.days.map((d,i)=>`<div class="weekRow" data-day="${i}">
    <button class="weekMain" onclick="itinerary.jump(${i})" aria-label="第${i+1}天，${summary(d,i)}，逐站调整">
     <img src="${cover(d,i)}" alt=""><span><small>${dates[i]}　·　第${['一','二','三','四'][i]}天</small><b>${summary(d,i)}</b></span>
    </button>
    <button class="weekAction" onclick="itinerary.shortcut(${i})">${['过圣诞','选路线','选路线','看返程'][i]}</button>
   </div>`).join('')}</div>
   <div class="weekFoot"><span>点一天选吃喝玩乐</span><button onclick="itinerary.routes(${idx===2?2:1})">比较整日路线 ↓</button></div>`
 }
 function jump(i){
  setDay(i)
  $('stationPlan').scrollIntoView()
 }
 function routes(i){
  if(idx!==i)setDay(i)
  dayPicker.date(i)
  $('dayBoard').scrollIntoView()
 }
 function shortcut(i){
  if(i===1||i===2){routes(i);return}
  jump(i)
  if(i===0)nextIdeas.christmas()
  else airportCard()
 }
 return {overview,jump,routes,shortcut,matches,label,summary,cover}
})()
