const homeUI=(()=>{
 const shortName=p=>({hotel:'航空城酒店',cju:'济州机场',market:'楼下便利店',port:'城山港',udo:'牛岛天津港',ice:'花生冰淇淋',olive:'Olive Young',dodu:'彩虹海岸路',black:'熟成到',noodle:'三无面馆',hotpot:'三姓穴海鲜锅',fish:'Yurine',nuwemaru:'宝健路',pork:'豚似豚',jeol:'黑沙滩',beach:'西滨白沙',gwang:'下高水洞',udon:'Seom Sonai',dong:'东门市场',buffet:'酒店早餐',aqua:'水族馆',osulloc:'雪绿茶博物馆'}[p.id]||p.name.split(' · ')[0])
 const link=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`
 const done=()=>new Set(state.prepared)
 const allTasks=()=>tripPrep.flatMap(g=>g.items)

 function progress(){
  const list=allTasks(),checked=done(),left=list.filter(t=>t.urgent&&!checked.has(t.id))
  $('prepHead').innerHTML=`<div class="line"><h2>出发清单</h2><b>${checked.size} / ${list.length}</b></div>
   <progress value="${checked.size}" max="${list.length}" aria-label="出发准备进度"></progress>
   <div class="line"><small>${left.length?'还有 '+left.length+' 项重点待办':'重点已完成'}</small><button class="link" onclick="homeUI.tasks(-1)">${left.length?'先看重点':'全部清单'} ›</button></div>`
  $('prepGroups').innerHTML=tripPrep.map((g,i)=>`<button onclick="homeUI.tasks(${i})"><span>${g.name}</span><small>${g.items.filter(t=>checked.has(t.id)).length} / ${g.items.length}　›</small></button>`).join('')
 }

 function tasks(i){
  const urgentOnly=i===-1&&allTasks().some(t=>t.urgent&&!done().has(t.id))
  const list=i<0?allTasks().filter(t=>!urgentOnly||t.urgent):tripPrep[i].items
  const checked=done()
  pop(i<0?urgentOnly?'先办这几件事':'全部清单':tripPrep[i].name,`<div class="taskFilters"><button onclick="homeUI.tasks(-2)">全部</button>${tripPrep.map((g,j)=>`<button aria-pressed="${j===i}" onclick="homeUI.tasks(${j})">${g.name}</button>`).join('')}</div>
   <p class="muted">勾选已完成的事项，点标题看做法。记录保存在本机。</p>`+
   list.map(t=>`<div class="taskRow"><input type="checkbox" aria-label="${esc(t.title)}" ${checked.has(t.id)?'checked':''} onchange="homeUI.tick('${t.id}',this.checked)">
   <details><summary>${t.urgent?'<em>重点</em>':''}${esc(t.title)}</summary><p>${esc(t.detail)}</p>${t.url?link(t.url,t.source):''}</details></div>`).join('')+
   `<button class="primary full" onclick="modal.close()">完成</button>`)
 }
 function tick(id,value){
  const list=done();if(value)list.add(id);else list.delete(id)
  state.prepared=[...list];save();progress()
 }
 function offers(){
  pop('购物优惠与比价',`<p>先核门店、日期、支付方式和名额。折扣按结账结果算，预算暂按原价。</p>`+shopOffers.map(o=>`<article class="pick info"><h3>${esc(o.title)}</h3><p>${esc(o.detail)}</p>${link(o.url,o.source)}${o.title.includes("Olive Young")?"　"+link("https://www.kdocs.cn/l/crSwxKiK6jQX","银联门店表"):""}</article>`).join('')+
   `<button class="primary full" onclick="priceTool()">同款美妆算单价</button><button class="outline full" onclick="discover('deals')">其他活动与退税提醒</button>`)
 }
 function weather(){
  const w=weatherFor(idx)
  $('homeWeather').innerHTML=`<button onclick="weatherDetail(idx)">${wxIcon(w.w)}<b>${w.area} · ${w.w}　${w.a}~${w.b}°</b><small>${weatherMode} ›</small></button>`
 }
 const categories=['美食','购物','景点','咖啡','活动','交通','全部']
 const category=p=>['早餐','午餐','晚餐'].includes(p.cat)?'美食':p.cat==='住宿'?'交通':p.cat
 const dayData=()=>report.days[idx]
 let focus=-1,adding=false,tab,sort='推荐',page=0,selected=0,items=[],signature='',mode='auto'
 function slot(n,insert=false){
  focus=n;adding=insert||n===day().items.length
  tab=adding?'美食':category(P[day().items[n].id])
  sort='推荐';page=0;selected=0;mode='auto'
 }
 function draw(){
  progress();weather()
  const sig=[state.k,idx,...day().items.map(t=>t.id)].join('/')
  if(sig!==signature){
   signature=sig
   const first=day().items.findIndex(x=>idx===0?x.id!=='hotel':idx===3||['景点','购物','活动'].includes(P[x.id].cat))
   slot(first<0?day().items.length:first)
  }
  $('homeDays').innerHTML=dates.map((date,i)=>`<button aria-pressed="${idx===i}" onclick="setDay(${i})"><b>${date}</b><span>${['落地晚餐',dayTitle(report.days[1],1),dayTitle(report.days[2],2),'早餐返程'][i]}</span></button>`).join('')
  renderTrip();rank()
 }
 function renderTrip(){
  const d=dayData(),boat=d.trail.some(onUdo)
  const tips=['17:45 落地。放好行李先吃饭，免税店留到白天。',boat?'26 日上午海域预报浪高 2.5–6 米。先问船，备好陆路。':'选同一侧海岸，把户外行程留在日落前。',boat?'27 日可能有雨雪，下午海域预报浪高 1.5–4.5 米。先问返航。':'先比免税价格，再补美妆。今天确认明早提货。','11:35 起飞。建议 08:35 前到机场，预留退税和提货时间。']
  $('homeTrip').innerHTML=`<div class="dayPrompt"><p>${tips[idx]} ${boat?`<button onclick="ferryCard()">查船况 ›</button>`:''}</p><button onclick="${idx===3?'airportCard()':'homeUI.themes()'}">${['晚到怎么办','选当天路线','选当天路线','退税提货'][idx]} ›</button></div>
  <div class="line tripCosts"><label>${['出机场','出酒店','出酒店','退房'][idx]} <input type="time" aria-label="首页出发时间" value="${day().start}" onchange="if(this.value)change(()=>day().start=this.value);else this.value=day().start"></label><button onclick="settings()">当天双人约 ${yuan(d.total)} ›</button>
  <button onclick="editInPlan()">调顺序 ›</button></div>
  <div class="rail" aria-label="点一站比较替换">${d.rows.slice(0,-1).map((r,n)=>`<button aria-pressed="${n===focus&&!adding}" onclick="homeUI.chooseSlot(${n})"><span>${clock(r.begin)}${r.msgs.length?' · !':''}</span>${shortName(r.p)}</button>`).join('')}<button aria-pressed="${adding&&focus===day().items.length}" onclick="homeUI.chooseSlot(${day().items.length},true)">＋ 加一站</button></div>
  <div class="underRail"><small>点上方站点比较或替换</small>${d.alerts.length?`<button class="issue" onclick="homeUI.alerts()">${d.alerts.length} 条提醒 ›</button>`:''}<button onclick="undo()" ${historyStack.length?'':'disabled'}>撤销</button><a href="#go">按这天走 ›</a></div>`
  const rail=$('homeTrip').querySelector('.rail'),active=rail.querySelector('[aria-pressed=true]')
  if(active)rail.scrollLeft=active.offsetLeft-rail.clientWidth/2+active.offsetWidth/2
 }
 function alerts(){pop('当天需要留意',dayData().alerts.map(m=>'<p class="warn">'+esc(m)+'</p>').join(''))}
 function chooseSlot(n,add){slot(n,add);renderTrip();rank()}
 function preview(p,travel='auto'){
  const d=structuredClone(day()),same=!adding&&d.items[focus].id===p.id
  if(!same)d.items.splice(focus,adding?0:1,make(p.id))
  if(travel!=='keep')d.items[focus].mode=travel
  const result=calc(d,idx,state),r=result.rows[focus],next=result.rows[focus+1]
  const issues=[...new Set([...r.msgs,...result.alerts.filter(m=>!dayData().alerts.includes(m)&&!r.msgs.some(v=>m===p.name+' · '+v))])]
  return {d,p,r,result,next,issues,same}
 }
 function rank(showCurrent=false){
  const current=adding?null:P[day().items[focus].id],base=dayData().rows[focus]
  const list=PLACES.filter(p=>tab==='全部'||category(p)===tab).map(p=>{
   const x=preview(p,p===current?'keep':'auto')
   const meal=base.depart<610?'早餐':base.depart<960?'午餐':'晚餐'
   const wrongMeal=tab==='美食'&&p.cat!==meal&&p.id!=='noodle'
   const taken=day().items.some((t,i)=>t.id===p.id&&(i!==focus||adding))
   const penalty=(x.issues.length?500:0)+(taken?200:0)
   const score=x.r.leg.time+x.next.leg.time+(x.r.begin-x.r.arr)+(wrongMeal?85:0)+(!p.open&&tab==='美食'?20:0)
   x.score=sort==='最近'?dist(base.from,p):sort==='省钱'?x.result.total+(x.issues.length?1e7:0):penalty+score
   return x
  }).sort((a,b)=>a.score-b.score)
  if(showCurrent){
   const i=list.findIndex(x=>x.same)
   page=Math.floor(i/4);selected=i%4
  }
  const count=Math.ceil(list.length/4)
  items=list.slice(page*4,page*4+4)
  $('homeChoices').innerHTML=`<div class="decisionHeading"><h3>${adding?'从'+shortName(base.from)+'出发，去哪儿？':current.cat==='晚餐'||current.id==='noodle'&&base.depart>960?'晚餐吃什么？':'换一换 · '+shortName(current)}</h3>
  <button class="link" onclick="${adding&&focus===day().items.length?'editInPlan()':'homeUI.chooseSlot('+focus+','+!adding+')'}">${adding?focus===day().items.length?'调整顺序 ›':'返回替换':'在这站前加一站'}</button></div>
  <div class="filters">${categories.map(t=>`<button aria-pressed="${t===tab}" onclick="homeUI.filter('${t}')">${t}</button>`).join('')}</div>
  <div class="line compareBar"><span>从 <b>${shortName(base.from)}</b> · ${clock(base.depart)} 出发</span>
  <select aria-label="排序" onchange="homeUI.order(this.value)">${['推荐','最近','省钱'].map((k,i)=>option(k,['推荐顺序','直线最近','全天省钱'][i],sort)).join('')}</select></div>
  <div class="explore"><div id="nearMap"></div><div id="shortlist"></div></div>
  <div class="line mapFoot"><small>双人消费估算，交通另算</small><div><button aria-label="上一组" onclick="homeUI.flip(-1)" ${page?'':'disabled'}>‹</button> ${page+1} / ${count} <button aria-label="下一组" onclick="homeUI.flip(1)" ${page+1<count?'':'disabled'}>›</button></div></div>
  <div id="recommend"></div>`
  select(selected)
 }
 function filter(t){tab=t;page=0;selected=0;rank()}
 function order(t){sort=t;filter(tab)}
 function flip(step){page+=step;selected=0;rank()}
 const legName=l=>l.ship?'含船':l.label.includes('922 路')?'922 路':l.label.includes('111 路')?'111 路':l.label.split(' · ')[0]
 const costText=x=>x.p.cat==='购物'&&!x.r.charge?'购物另计':x.r.charge?yuan(x.r.charge/state.rate):'¥0'
 function select(n){
  selected=n;mode=items[n].same?'keep':'auto'
  $('shortlist').innerHTML=items.map((x,i)=>`<button aria-pressed="${i===n}" onclick="homeUI.select(${i})"><span>${i+1}</span><div><b>${shortName(x.p)} ${x.same?'<em>已选</em>':x.issues.length?'<em class="issue">留意</em>':''}</b><small>${legName(x.r.leg)} ${x.r.leg.time}分 · ${costText(x)}</small></div></button>`).join('')
  paintMap();details()
 }
function paintMap(){
  const map=$('nearMap'),from=items[0].r.from,pts=[from,...items.map(x=>x.p)]
  const w=map.clientWidth,h=map.clientHeight
  const mx=p=>(p.lng-126.49)*93000,my=p=>(33.49-p.lat)*111000
  const xs=pts.map(mx),ys=pts.map(my),mid=v=>(Math.min(...v)+Math.max(...v))/2,span=v=>Math.max(...v)-Math.min(...v)
  const scale=Math.min((w-86)/Math.max(500,span(xs)),(h-85)/Math.max(300,span(ys)))
  const ox=w/2-mid(xs)*scale,oy=h/2-mid(ys)*scale
  const xy=p=>[ox+mx(p)*scale,oy+my(p)*scale]
  const city=pts.every(p=>p.lng>=126.461&&p.lng<=126.503&&p.lat>=33.475&&p.lat<=33.496)
  const measure=[50,100,200,500,1000,2000,5000,10000,20000].filter(v=>v*scale<85).pop()||50
  const road=city?cityRoads.map((d,i)=>`<path d="${d}" stroke="${['#fff','#fff','#f6cc86'][i]}" stroke-width="${[2.8,4,5][i]}" vector-effect="non-scaling-stroke"/>`).join(''):''
  const dots=pts.map(xy),anchors=[]
  // Move overlapping labels only. Their leaders end at the original coordinates.
  const pins=dots.map(([x,y],i)=>{
   let px=x,py=y
   const free=()=>anchors.every(([a,b])=>Math.hypot(a-px,b-py)>39)
   for(let k=0;k<80&&!free();k++){
    let a=k*Math.PI/6,r=42+Math.floor(k/12)*27
    px=Math.min(w-22,Math.max(22,x+r*Math.cos(a)))
    py=Math.min(h-30,Math.max(22,y+r*Math.sin(a)))
   }
   anchors.push([px,py])
   return i?`<button style="left:${px}px;top:${py}px" aria-label="地图 · ${pts[i].name}" aria-pressed="${i===selected+1}" onclick="homeUI.select(${i-1})">${i}</button>`:`<span style="left:${px}px;top:${py}px">起点</span>`
  }).join('')
  const outline=coast.map(([lng,lat])=>xy({lng,lat})).join(' ')
  const [a,b]=dots[0],[c,d]=dots[selected+1]
  map.innerHTML=`<svg width="100%" height="100%" aria-hidden="true">
   <rect width="100%" height="100%" fill="${city?'#e3ece4':'#c2e6e8'}"/>
   ${city?`<g transform="translate(${ox} ${oy}) scale(${scale})" fill="none">${road}</g>`:`<polygon points="${outline}" fill="#e3eddc" stroke="#9dc5ae"/><g transform="translate(${ox} ${oy}) scale(${scale})"><path d="${udoShore}" fill="#e3eddc" stroke="#9dc5ae" vector-effect="non-scaling-stroke"/>${scale>.012?`<path d="${udoRoads}" stroke="#fff" stroke-width="1.8" vector-effect="non-scaling-stroke" fill="none"/>`:''}</g>`}
   <path d="M${a} ${b}L${c} ${d}" stroke="#c56628" stroke-dasharray="5 4" stroke-width="2.5"/>
   ${dots.map(([x,y],i)=>`<path d="M${x} ${y}L${anchors[i]}" stroke="#285b53" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="3.5" fill="#1b6058"/>`).join('')}
   <path d="M12 ${h-16}v5h${measure*scale}v-5" stroke="#345551" fill="none"/><text x="12" y="${h-18}" fill="#27443e" font-size="11">${measure<1000?measure+' m':measure/1000+' km'}</text>
   </svg>${pins}<b>↑ 北</b><small>${link('https://www.openstreetmap.org/copyright','© OpenStreetMap')} · ${city?'非导航':'方位示意'}</small>`
 }
 new ResizeObserver(()=>{if(items.length&&!$('home').hidden)paintMap()}).observe(document.getElementById('homeChoices'))
 function details(){
  const x=preview(items[selected].p,mode),{p,r,result,next,same,issues}=x
  const delta=Math.round(result.total)-Math.round(dayData().total),shift=result.t-dayData().t
  const ref=placeRefs[p.id],distance=dist(r.from,p)
  const search='济州岛 '+p.name.replace(' · ',' ')
  const angle=({noodle:'想早点逛街',black:'想吃招牌烤肉',hotpot:'想喝热汤',pork:'接受打车去吃肉',fish:'想试本地鱼料理',olive:'晚到也能逛',shilla:'适合对比套装',lotte:'适合补货比价',nuwemaru:'散步看街景',aqua:'风雨天备选',peak:'看火山海岸',rain:'室内避风'})[p.id]
  const cost=costText(x),current=same&&mode==='keep'
  const legs=transportChoices(r.from,p)
  $('recommend').innerHTML=`<article class="recCard">
   <div class="recLead"><div><h3>${p.name}</h3><p>${angle?`<b class="angle">${angle}</b> · `:''}${p.why}</p></div>${mapBy[p.id]?`<img alt="${p.name}" src="${pics[mapBy[p.id]]}">`:''}</div>
   <div class="recModes"><span>直线 ${distance<1?Math.round(distance*1000)+' 米':distance.toFixed(1)+' 公里'}</span>
    <select aria-label="预览到这站的交通" onchange="homeUI.transport(this.value)">${(same?['keep',...legs]:legs).map(v=>option(v,v==='keep'?'当前交通':modes[v],mode)).join('')}</select>
    <span>${r.leg.label} ${r.leg.time} 分钟 · 车船 ${yuan(r.leg.fee/state.rate)}</span></div>
   <details class="compareLegs"><summary>比较到这站的交通费用</summary>${legs.slice(1).map(v=>{
    const alt=preview(p,v)
    return `<button onclick="homeUI.transport('${v}')"><b>${modes[v]}</b><span>${alt.r.leg.time} 分钟 · 两人 ${yuan(alt.r.leg.fee/state.rate)}</span><span>${alt.issues.length?'有提醒':'试选'} ›</span></button>`
   }).join('')}</details>
   <div class="recNums"><div>预计到达<b>${clock(r.arr)}</b></div><div>停留<b>${r.item.stay} 分钟</b></div><div>双人消费<b>${cost}</b></div><div>${idx===3?'到机场':'回酒店'}<b>${clock(result.t)}</b></div></div>
   <p>${r.begin>r.arr?'等到 '+clock(r.begin)+' 开始。':''}${clock(r.leave)} 离开，${next.leg.time} 分钟后到${shortName(next.p)}。</p>
   ${r.leg.detail?`<p>${r.leg.detail}</p>`:''}
   ${!p.open?'<p class="unsure">营业或开放时间待核，先确认再出发。</p>':''}
   ${issues.length?`<div class="warn">${issues.map(esc).join('<br>')}</div>`:''}
   ${ref?`<p class="review">${link(ref.url,ref.source)}　${esc(ref.note)}</p>`:''}
   <div class="smallLinks">${link('https://www.xiaohongshu.com/search_result?keyword='+encodeURIComponent(search),'小红书搜实拍')}${link('https://www.baidu.com/s?wd='+encodeURIComponent(search+' 大众点评 携程'),'百度搜点评')}${link(mapLink(p),'Naver 地图')}${p.cat==='购物'?'<button onclick="homeUI.offers()">查优惠</button>':''}</div>
   <details><summary>营业时间、韩文名与依据</summary>
    <p>${p.ko} · ${p.area}<br>${hours(p)}。${p.status}</p><p>${p.tip}</p>
    <p>两人消费 ${won(r.charge)}，交通 ${won(r.leg.fee)}。预算按 ¥1 ≈ ${won(state.rate)} 估算，未计排队、临时改道或额外购物。</p>
    <div class="smallLinks">${link(p.source,'查看地点资料')}<button onclick="driver('${p.id}')">给司机看</button><button onclick="settings()">改汇率</button></div>
    <small>推荐顺序考虑用餐时段、前后站路程和冲突。小红书为关键词搜索，可能需登录。请核对分店和发帖日期。地图点位近似，连线只表示方向。</small>
   </details>
   <div class="recFooter"><div><b>当天约 ${yuan(result.total)}</b><small>${delta?(delta>0?'多花 ':'减少 ')+yuan(Math.abs(delta)):'费用不变'} · ${shift?(shift>0?'晚 ':'早 ')+Math.abs(shift)+' 分钟':'结束时间不变'}</small></div>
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
 function themes(){
  if(idx===0){alternatives();return}
  const choices=[
   ['牛岛看海','只有确认往返通航才选。早起换船，下午回城吃烤肉。',seed(3).days[1]],
   ['东岸看火山','想看海又不想坐船，去城山和涉地可支。风大改室内。',seed(1).days[1]],
   ['免税店与海边','上午先逛新罗，午后去彩虹海岸，再去乐天比价。',seed(3).days[2]],
   ['西岸咖啡与老城','沿涯月散步，坐进海景咖啡馆。晚餐前留时间逛东门。',seed(0).days[2]],
   ['市内避风','博物馆、市场和美妆店，减少户外停留。',{items:buildList(rainy),start:'08:45',endMode:'auto'}]
  ]
  pop(dates[idx]+' · 今天更想做什么？',`<p>选中后替换当天，其他日期保留。可以逐站调整，也可以撤销。</p>`+choices.map(([name,why,d],i)=>{
   const r=calc(d,idx,state)
   return `<article class="pick"><h3>${name}</h3><p>${why}</p><b>${d.start}–${clock(r.t)} · 在途 ${Math.floor(r.road/60)} 小时 ${r.road%60} 分 · 双人约 ${yuan(r.total)}</b><p>${d.items.map(x=>shortName(P[x.id])).join(' → ')}</p>${r.alerts.map(m=>`<p class="warn">${m}</p>`).join('')}<button class="outline full" data-theme="${i}">采用「${name}」</button></article>`
  }).join('')+'<button class="outline full" onclick="alternatives()">更多应变方案与整天对调</button>')
  $('mb').querySelectorAll('[data-theme]').forEach(b=>b.onclick=()=>{
   modal.close();change(()=>state.plans[state.k].days[idx]=choices[b.dataset.theme][2]);toast('已更新当天，可撤销')
  })
 }
 return {draw,weather,tasks,tick,offers,chooseSlot,alerts,filter,order,flip,select,apply,nextStop,themes,transport:m=>{mode=m;details()}}
})()
