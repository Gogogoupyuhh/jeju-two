const homeUI=(()=>{
 const shortName=p=>({han:'天城 HAN',deli:'天城精饼店',alice:'爱丽丝手作店',moiso:'MOISO',event0:'圣安圣诞村',event1:'天城灯光秀',event4:'树木园夜市',hyeop:'挟才海滩',geum:'金陵海滩',woljeong:'月汀里海滩',aewol:'涯月汉潭',column:'柱状节理带',museum:'ARTE 光影馆',olle:'偶来市场',london:'伦敦贝果',halla:'汉拿医院站',snow:'1100 高地',hotel:'航空城酒店',cju:'济州机场',market:'楼下便利店',port:'城山港',udo:'牛岛天津港',ice:'花生冰淇淋',olive:'Olive Young',dodu:'彩虹海岸路',black:'熟成到',noodle:'三无面馆',hotpot:'三姓穴海鲜锅',fish:'Yurine',nuwemaru:'宝健路',pork:'豚似豚',jeol:'黑沙滩',beach:'西滨白沙',gwang:'下高水洞',udon:'Seom Sonai',dong:'东门市场',buffet:'酒店早餐',aqua:'水族馆',osulloc:'雪绿茶博物馆'}[p.id]||p.name.split(' · ')[0])
 const link=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`
 function offers(){
  pop('购物优惠与比价',travelNotes.reward()+`<div class="checkout"><b>新罗、乐天和 Olive Young 怎么选？</b>
   <p>首晚先试色、拍货号和价格。次日比同款同容量的券后价，再决定去哪买。赠品看活动和库存，别按门店大小判断。</p>
   <div class="smallLinks"><button onclick="priceTool()">算每 10 mL 实付价</button><button onclick="travelNotes.payout()">退税币种比较</button></div>
   <details><summary>便利店买东西能退税吗？</summary><p>${travelNotes.store} 不保证固定退 ₩1,000。</p>${link(travelNotes.convenience,'韩国观光公社')}</details></div>
   <h3>其他优惠</h3><small>不同卡组织的活动分开比较，同一笔不能同时走两条卡网络。未到账的优惠不计入预算。</small>`+shopOffers.map(o=>`<article class="pick info"><h3>${esc(o.title)}</h3><p>${esc(o.detail)}</p>${link(o.url,o.source)}${o.title.includes("Olive Young")?"　"+link("https://www.kdocs.cn/l/crSwxKiK6jQX","银联门店表"):""}</article>`).join('')+
   `<button class="outline full" onclick="discover('deals')">其他活动与退税提醒</button>`)
  travelNotes.bindReward()
 }
 function weather(){
  const w=weatherFor(idx)
  $('homeWeather').innerHTML=`<button onclick="weatherDetail(idx)">${wxIcon(w.w)}<b>${w.area} · ${w.w}　${w.a}~${w.b}°</b><small>${weatherMode} ›</small></button>`
 }
 const categories=['美食','购物','景点','咖啡','活动','交通','全部']
 const category=p=>['早餐','午餐','晚餐'].includes(p.cat)?'美食':p.cat==='住宿'?'交通':p.cat
 const dayData=()=>report.days[idx]
 let query='',zone='全岛',focus=-1,adding=false,tab,sort='推荐',page=0,selected=0,items=[],signature='',mode='auto'
 function picture(p){return photographs[p.id]?.file||pics[mapBy[p.id]]||''}
 function caption(p){return photographs[p.id]?.caption||p.name}
 function thumbnail(p){
  const src=picture(p)
  if(!src)return `<span class="noPhoto">${ic(p.cat==='购物'?'money':p.cat==='活动'?'cal':'pin')}</span>`
  return `<span class="placeThumb"><img loading="lazy" src="${src}" alt="${esc(caption(p))}">${/示意|其他酒店|旧照|周边/.test(caption(p))?'<i>示意</i>':''}</span>`
 }
 function area(p){
  if(onUdo(p))return '牛岛'
  if(p.lng>126.69)return '东线'
  if(p.lat<33.32)return '南线'
  if(p.lng<126.39)return '西线'
  if(p.lat<33.44)return '山线'
  return '市区'
 }
 function resetSearch(){
  query='';zone='全岛'
  $('placeSearch').value='';$('placeArea').value='全岛'
 }
 function search(value){
  query=value.trim()
  tab=query?'全部':adding?'美食':category(P[day().items[focus].id])
  zone='全岛';$('placeArea').value=zone
  page=0;selected=0;rank()
 }
 function region(value){
  zone=value;page=0;selected=0
  if(zone!=='全岛'&&!query)tab='全部'
  rank()
 }
 function inspect(n){
  select(n)
  $('recommend').scrollIntoView()
 }
 function pair(){
  const x=preview(items[selected].p,mode)
  nextIdeas.begin(x.d,focus,!x.same||mode!=='keep')
 }
 function mapView(initial='near'){
  const d=dayData()
  function point(p,line,more,action){return {p,title:shortName(p),pic:picture(p),line,more,action}}
  const distance=(a,b)=>dist(a,b)<1?Math.round(dist(a,b)*1000)+' 米':dist(a,b).toFixed(1)+' 公里'
  const start=initialFrom=>point(initialFrom,'从这里出发','给司机看',()=>driver(initialFrom.id))
  const dayPoints=[start(d.rows[0].from),...d.rows.map((r,n)=>point(r.p,
    `${clock(r.arr)} 到 · ${r.leg.label} ${r.leg.time} 分 · ${fares.money(r.leg.fee)}`,
    r.end?'给司机看':'调整这站',()=>{if(r.end)driver(r.p.id);else{chooseSlot(n);$('homeTrip').scrollIntoView()}}))]
  const data={day:dayPoints,at:focus,choice:selected}
  if(items.length)data.near=[start(items[0].r.from),...items.map((x,n)=>point(x.p,
   `从${shortName(x.r.from)}出发 · 直线 ${distance(x.r.from,x.p)}\n${legName(x.r.leg)} ${x.r.leg.time} 分钟 · 双人交通 ${fares.money(x.r.leg.fee)}`,
   '看推荐理由',()=>inspect(n)))]
  islandMap.open(data,initial)
 }

 function slot(n,insert=false){
  resetSearch()
  focus=n;adding=insert||n===day().items.length
  tab=adding?'美食':category(P[day().items[n].id])
  sort='推荐';page=0;selected=0;mode='auto'
 }
 function draw(){
  itinerary.overview();dayPicker.align(idx);dayPicker.render();weather()
  const sig=[state.k,idx,...day().items.map(t=>t.id)].join('/')
  if(sig!==signature){
   signature=sig
   const first=day().items.findIndex(x=>idx===0?x.id!=='hotel':idx===3||['景点','购物','活动'].includes(P[x.id].cat))
   slot(first<0?day().items.length:first)
  }
  $('homeDays').innerHTML=dates.map((date,i)=>`<button aria-pressed="${idx===i}" onclick="setDay(${i})"><b>${date}</b><span>${['落地晚餐','第二天','第三天','早餐返程'][i]}</span></button>`).join('')
  renderTrip();rank(!adding&&!query&&zone==='全岛'&&category(P[day().items[focus].id])===tab)
 }
 function renderTrip(){
  const d=dayData(),boat=d.trail.some(onUdo)
  const tips=['17:45 落地。先放行李，免税店留到白天。',boat?'26 日上午海域预报浪高 2.5–6 米。先问船，备好陆路。':'选同一侧海岸，把户外行程留在日落前。',boat?'27 日可能有雨雪，下午海域预报浪高 1.5–4.5 米。先问返航。':'先比免税价格，再补美妆。今天确认明早提货。','11:35 起飞。建议 08:35 前到机场，预留退税和提货时间。']
  $('homeTrip').innerHTML=`<div class="dayPrompt"><p>${idx===1||idx===2?"当前草案 · "+dayTitle(d,idx)+"。":""}${d.trail.some(p=>p.id==="snow")?"上山前看道路和返程车实况。":tips[idx]} ${boat?`<button onclick="ferryCard()">查船况 ›</button>`:''}</p><button onclick="${idx===3?'airportCard()':'homeUI.themes()'}">${['晚到换线','选整日路线 ↓','选整日路线 ↓','退税提货'][idx]}</button></div>
  <div class="line tripCosts"><label>${['出机场','出酒店','出酒店','退房'][idx]} <input type="time" aria-label="首页出发时间" value="${day().start}" onchange="if(this.value)change(()=>day().start=this.value);else this.value=day().start"></label><button class="billLink" onclick="fares.showDay(idx)">双人 ${fares.rmb(d.total)} · 看费用明细</button>
  </div>
  <button class="dayBudget" onclick="fares.showDay(idx)">${fares.categories(d)}</button>
  <div class="rail" aria-label="点一站比较替换">${d.rows.slice(0,-1).map((r,n)=>`<button aria-pressed="${n===focus&&!adding}" onclick="homeUI.chooseSlot(${n})"><span>${clock(r.begin)}${r.msgs.length?' · !':''}</span>${shortName(r.p)}</button>`).join('')}<button aria-pressed="${adding&&focus===day().items.length}" onclick="homeUI.chooseSlot(${day().items.length},true)">＋ 加一站</button></div>
  <div class="underRail"><small>点站点可换</small>${d.alerts.length?`<button class="issue" onclick="homeUI.alerts()">${d.alerts.length} 条提醒 ›</button>`:''}<button onclick="homeUI.mapView('day')">路线地图</button><button onclick="undo()" ${historyStack.length?'':'disabled'}>撤销</button><a href="#go">按这天走</a></div>${nextIdeas.teaser(focus,adding)}`
  const rail=$('homeTrip').querySelector('.rail'),active=rail.querySelector('[aria-pressed=true]')
  if(active)rail.scrollLeft=active.offsetLeft-rail.clientWidth/2+active.offsetWidth/2
 }
 function alerts(){pop('当天需要留意',dayData().alerts.map(m=>'<p class="warn">'+esc(m)+'</p>').join(''))}
 function chooseSlot(n,add){slot(n,add);renderTrip();rank(!adding)}
 function preview(p,travel='auto'){
  const d=structuredClone(day()),same=!adding&&d.items[focus].id===p.id
  if(!same)d.items.splice(focus,adding?0:1,make(p.id))
  if(travel!=='keep')d.items[focus].mode=travel
  if(p.id==='event1'&&!same)nextIdeas.timed(d,focus)
  const result=calc(d,idx,state),r=result.rows[focus],next=result.rows[focus+1]
  const issues=[...new Set([...r.msgs,...result.alerts.filter(m=>!dayData().alerts.includes(m)&&!r.msgs.some(v=>m===p.name+' · '+v))])]
  return {d,p,r,result,next,issues,same}
 }
 function rank(showCurrent=false){
  const current=adding?null:P[day().items[focus].id],base=dayData().rows[focus]
  const list=PLACES.filter(p=>(tab==='全部'||category(p)===tab)&&(zone==='全岛'||area(p)===zone)&&(!query||itinerary.matches(p,query))).map(p=>{
   const x=preview(p,p===current?'keep':'auto')
   const meal=base.depart<610?'早餐':base.depart<960?'午餐':'晚餐'
   const wrongMeal=tab==='美食'&&p.cat!==meal&&p.id!=='noodle'
   const taken=day().items.some((t,i)=>t.id===p.id&&(i!==focus||adding))
   const penalty=(x.issues.length?500:0)+(taken?200:0)
   const score=x.r.leg.time+x.next.leg.time+(x.r.begin-x.r.arr)+(wrongMeal?85:0)+(!p.open&&tab==='美食'?20:0)
   x.score=sort==='最近'?dist(base.from,p):sort==='省钱'?x.result.total+(x.issues.length?1e7:0):penalty+score
   return x
  }).sort((a,b)=>a.score-b.score)
  if(query)list.sort((a,b)=>Number(b.p.name.includes(query))-Number(a.p.name.includes(query)))
  if(showCurrent){
   const i=list.findIndex(x=>x.same)
   page=Math.floor(i/4);selected=i%4
  }
  const count=Math.ceil(list.length/4)
  const heading=adding?'从'+shortName(base.from)+'出发，去哪儿？':tab==='美食'&&category(current)==='美食'?(base.depart<610?'早餐吃什么？':base.depart<960?'午餐吃什么？':'晚餐吃什么？'):'换一换 · '+shortName(current)
  items=list.slice(page*4,page*4+4)
  $('homeChoices').innerHTML=`<div class="decisionHeading"><h3>${heading}</h3>
  <button class="link" onclick="${adding&&focus===day().items.length?'editInPlan()':'homeUI.chooseSlot('+focus+','+!adding+')'}">${adding?focus===day().items.length?'调整顺序 ›':'返回替换':'在这站前加一站'}</button></div>
  <div class="filters">${categories.map(t=>`<button aria-pressed="${t===tab}" onclick="homeUI.filter('${t}')">${t}</button>`).join('')}</div>
  <div class="line compareBar"><span>从 <b>${shortName(base.from)}</b> · ${clock(base.depart)} 出发</span>
  ${items.length?`<button class="openMap" onclick="homeUI.mapView()">${ic('map')} 展开地图</button>`:''}</div>
  ${items.length?`<div id="shortlist"></div>
  <div class="line mapFoot"><select aria-label="排序" onchange="homeUI.order(this.value)">${['推荐','最近','省钱'].map((k,i)=>option(k,['推荐顺序','直线最近','全天省钱'][i],sort)).join('')}</select>
  <div><button aria-label="上一组" onclick="homeUI.flip(-1)" ${page?'':'disabled'}>‹</button> ${page+1} / ${count} <button aria-label="下一组" onclick="homeUI.flip(1)" ${page+1<count?'':'disabled'}>›</button></div></div>
  <div id="recommend"></div>`:'<div class="noResults">没有匹配的地点。<button onclick="homeUI.clear()">查看全部</button></div>'}`
  if(items.length)select(selected)
 }
 function filter(t){query='';$('placeSearch').value='';tab=t;page=0;selected=0;rank()}
 function order(t){sort=t;page=0;selected=0;rank()}
 function flip(step){page+=step;selected=0;rank()}
 const legName=l=>l.ship?'含船':l.label.includes('922 路')?'922 路':l.label.includes('111 路')?'111 路':l.label.split(' · ')[0]
 const costText=x=>x.p.cat==='购物'&&!x.r.charge?'购物另计':x.r.charge?fares.money(x.r.charge):'¥0'
 function select(n){
  selected=n;mode=items[n].same?'keep':'auto'
  $('shortlist').innerHTML=items.map((x,i)=>`<button aria-pressed="${i===n}" onclick="homeUI.inspect(${i})">${thumbnail(x.p)}<div><b>${shortName(x.p)} ${x.same?'<em>已选</em>':x.issues.length?'<em class="issue">留意</em>':''}</b><small class="tinyWhy">${esc(reasons[x.p.id].hook)}</small><small>${legName(x.r.leg)} ${x.r.leg.time} 分 · ${fares.money(x.r.leg.fee)}</small><small>${clock(x.r.arr)} 到 · ${x.p.cat==='购物'&&!x.r.charge?'购物另计':'双人 '+costText(x)}</small></div></button>`).join('')
  details()
 }
 function story(p){
  const why=reasons[p.id],g=galleries[p.id]
  const photo=photographs[p.id],img=photo?.file||pics[mapBy[p.id]]
  const attribution=photo||credits.find(c=>c.file===mapBy[p.id]+'.jpg')
  const caption=photo?.caption||attribution?.title
  return `<div class="reasonBox"><b>${esc(why.hook)}</b><p>${esc(why.why)}</p><p class="tradeoff">${esc(why.tradeoff)}</p>
   <div class="smallLinks">${why.url?link(why.url,why.source):''}${g?link(g.url,'本店实拍 · '+g.count+' 张'):''}${p.id==='snow'?link(roadCam,'看道路实况'):''}${p.cat==='购物'&&p.id!=='olive'?'<button onclick="homeUI.offers()">查优惠</button>':''}</div></div>
   ${travelNotes.forPlace(p)}
   ${img?`<figure class="scene"><button onclick="homeUI.photo('${p.id}')" aria-label="查看大图"><img loading="lazy" src="${img}" alt="${esc(caption)}"></button><figcaption>${esc(caption)} · 点图放大</figcaption></figure>`:''}`
 }
 function details(){
  const x=preview(items[selected].p,mode),{p,r,result,next,same,issues}=x
  const delta=Math.round(result.total)-Math.round(dayData().total),shift=result.t-dayData().t
  const distance=dist(r.from,p)
  const cost=costText(x),current=same&&mode==='keep'
  const legs=transportChoices(r.from,p)
  $('recommend').innerHTML=`<article class="recCard">
   <div class="line recTop"><h3>${p.name}</h3><button class="link" onclick="$('placeFind').scrollIntoView()">返回比较</button></div>
   ${['早餐','午餐','晚餐'].includes(p.cat)&&idx!==3?`<button class="afterLink" onclick="homeUI.pair()">${clock(r.leave)} 吃完这家，接着去哪？ <b>${idx===0?'看灯 / 选礼物':'看顺路推荐'}</b></button>`:''}
   ${fares.hotelLine(p,r,idx,result)}
   ${['hyeop','geum','aewol','bomnal'].includes(p.id)?`<button class="afterLink" onclick="itinerary.routes(${idx===2?2:1});dayPicker.filter('西岸')">挟才和涯月怎么串起来？<b>看西线安排</b></button>`:''}
   ${story(p)}
   <div class="recModes"><span>从${shortName(r.from)} · 直线 ${distance<1?Math.round(distance*1000)+' 米':distance.toFixed(1)+' 公里'}</span>
    <select aria-label="预览到这站的交通" onchange="homeUI.transport(this.value)">${(same?['keep',...legs]:legs).map(v=>option(v,v==='keep'?'当前交通':modes[v],mode)).join('')}</select>
    <span>${r.leg.label} ${r.leg.time} 分钟 · 本段交通 ${fares.money(r.leg.fee)}</span></div>
   <details class="compareLegs"><summary>比较到这站的交通费用</summary>${legs.slice(1).map(v=>{
    const alt=preview(p,v)
    return `<button onclick="homeUI.transport('${v}')"><b>${modes[v]}</b><span>${alt.r.leg.time} 分钟 · 两人 ${fares.money(alt.r.leg.fee)}</span><span>${alt.issues.length?'有提醒':'试选'} ›</span></button>`
   }).join('')}</details>
   <div class="recNums"><div>预计到达<b>${clock(r.arr)}</b></div><div>停留<b>${r.item.stay} 分钟</b></div><div>双人消费<b>${cost}</b></div><div>${idx===3?'到机场':'回酒店'}<b>${clock(result.t)}</b></div></div>
   <p>${r.begin>r.arr?'等到 '+clock(r.begin)+' 开始。':''}${clock(r.leave)} 离开 → ${next.leg.label} ${next.leg.time} 分 → ${clock(next.arr)} 到${shortName(next.p)}。</p>
   ${r.leg.detail?`<p>${r.leg.detail}</p>`:''}
   ${!p.open&&!['hyeop','geum','woljeong','aewol','beach','jeol','gwang','ham','dodu','iho','seop'].includes(p.id)?'<p class="unsure">营业或开放时间待核，先确认再出发。</p>':''}
   ${issues.length?`<div class="warn">${issues.map(esc).join('<br>')}</div>`:''}
   <div class="smallLinks">${link(mapLink(p),'Naver 地图')}<button onclick="driver('${p.id}')">给司机看</button></div>
   <details><summary>营业时间、韩文名与依据</summary>
    <p>${p.ko} · ${p.area}<br>${hours(p)}。${p.status}</p><p>${p.tip}</p>
    <p>两人消费 ${won(r.charge)}，交通 ${won(r.leg.fee)}。预算按 ¥1 ≈ ${won(state.rate)} 估算，未计排队、临时改道或额外购物。</p>
    <div class="smallLinks">${link(p.source,'查看地点资料')}<button onclick="driver('${p.id}')">给司机看</button><button onclick="settings()">改汇率</button></div>
    <small>推荐顺序考虑用餐时段、前后站路程和冲突。请核对分店和发帖日期。地图点位近似，连线只表示方向。</small>
   </details>
   <details class="draftBill"><summary>预览当天花费 · 交通 ${fares.money(result.costs[0])}</summary>${fares.summary(result)}${fares.receipt(result)}</details>
   <div class="recFooter"><div><b>当天约 ${fares.rmb(result.total)}</b><small>${delta?(delta>0?'多花 ':'减少 ')+yuan(Math.abs(delta)):'费用不变'} · ${shift?(shift>0?'晚 ':'早 ')+Math.abs(shift)+' 分钟':'结束时间不变'}</small></div>
   ${current?`<button class="primary" onclick="homeUI.nextStop()">${focus+1<day().items.length?'保留，选下一站':'查看行程单'}</button>`:`<button class="primary" onclick="homeUI.apply()">${issues.length?'查看提醒再选':adding?'加入行程':same?'改变交通':'换成这站'}</button>`}</div>
   </article>`
 }
 function nextStop(){
  if(focus+1===day().items.length){sheet();return}
  chooseSlot(focus+1);$('homeTrip').scrollIntoView()
 }
 function apply(confirmed=false){
  const x=preview(items[selected].p,mode)
  if(x.issues.length&&!confirmed){
   pop('先看看行程冲突',x.issues.map(t=>'<p class="warn">'+esc(t)+'</p>').join('')+`<button class="primary full" onclick="modal.close()">返回比较</button><button class="outline full" onclick="homeUI.apply(true)">保留提醒并加入</button>`)
   return
  }
  modal.close()
  const at=focus
  change(()=>state.plans[state.k].days[idx]=x.d)
  slot(at);renderTrip();rank(true);$('homeTrip').scrollIntoView();toast('已更新当天路线，可撤销')
 }
 function photo(id){
  const meta=photographs[id]||credits.find(c=>c.file===mapBy[id]+'.jpg')
  const img=photographs[id]?.file||pics[mapBy[id]]
  pop(P[id].name,`<img style="max-width:100%;max-height:66dvh;display:block;margin:auto" src="${img}" alt=""><p>${esc(meta.caption||meta.title)}</p><p>${link(meta.url,meta.credit||meta.by)} · ${link(meta.terms,meta.license)}</p><small>图片沿用原许可。部分照片缩放、压缩，页面预览有取景裁切。</small>`)
 }
 function themes(){
  if(idx===0){alternatives();return}
  itinerary.routes(idx)
 }
 return {draw,weather,story,photo,offers,clear:()=>{resetSearch();filter('全部')},search,region,inspect,pair,mapView,chooseSlot,alerts,filter,order,flip,select,apply,nextStop,themes,transport:m=>{mode=m;details()}}
})()
