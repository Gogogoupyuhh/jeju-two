const snowNotice='https://www.ijto.or.kr/korean/Bd/view.php?bno=1626&btable=notice&lcate=&p=1'
const roadCam='https://www.jejuits.go.kr/jido/mainView.do?DEVICE_KIND=CCTV'
const highland=[
 {id:'halla',name:'汉拿医院公交站',ko:'한라병원',area:'莲洞',lat:33.4895,lng:126.4856,cat:'交通',mins:0,cost:0,open:'',close:'',why:'从航空城酒店步行到这里上山，不用绕去总站。',tip:'去程找 영실지소 方向，回程往 제주버스터미널。上下车刷同一张卡。',status:'点位取两侧车站之间，站牌方向请现场核对。',source:snowNotice},
 {id:'snow',name:'1100 高地湿地',ko:'1100고지휴게소',area:'汉拿山 1100 路',lat:33.3578,lng:126.4627,cat:'景点',mins:65,cost:0,open:'',close:'',why:'雪后枝条会结出白色雾凇。去休息站对面看高山湿地，不用爬到山顶。',tip:'只走开放的木栈道。风雪大、结冰、路段管制或回程车不确定就取消。',status:'示意点在湿地附近。出门先查 1100 道路管制、实况和返程车。',source:'https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_000000000021772'}
]
// Jeju Tourism Organization, 1100 weekend worksheet for Dec 19 2026 through Jan 3 2027.
// Column D to G in both directions, minutes after midnight.
const winterRuns=[[[482,517],[532,567],[572,607],[592,627],[642,677],[672,707],[717,752],[747,782],[772,807],[805,842],[847,882],[862,897],[902,937],[947,982],[962,997],[992,1027]],[[559,594],[609,644],[644,679],[664,699],[709,744],[750,785],[784,819],[814,849],[839,874],[849,884],[859,894],[874,909],[909,944],[929,964],[969,1004],[979,1014],[983,1020],[1015,1050],[1029,1064],[1059,1104]]]
const isWinterBus=(a,b)=>a.id==='halla'&&b.id==='snow'||a.id==='snow'&&b.id==='halla'
function winterLeg(a,t,i){
 const run=winterRuns[+(a.id==='snow')].find(([departure])=>departure>=t+10)
 if(!run||i===3)return {label:'1100 路无可用班次',time:0,fee:0,msgs:['没有可接的雪花巴士，这段无法完成，之后的时间不能使用。']}
 const [dep,arr]=run
 return {label:'1100 路 '+clock(dep)+' → '+clock(arr),time:arr-t,fee:2300,msgs:[],detail:'含候车 '+(dep-t)+' 分钟。周末参考班表，双人刷卡估算。路况、满员和临时停驶以当天为准。'}
}
const dayPicker=(()=>{
 let date=1,region='全部'
 const wakeByDate=['','07:30','08:15']

 const dur=m=>Math.floor(m/60)+'小时'+(m%60?m%60+'分':'')
 const stopName=p=>p.id==='udo'?'牛岛天津港':fares.short(p)
 const tooLate=r=>r.alerts.some(m=>/店休|闭馆|已过 .*末次|无法完成|回港，已晚|返程已晚|晚于建议|已无可衔接|超过参考闭店/.test(m))
 function options(){
  const wake=wakeByDate[date],start=clock(minutes(wake)+45)
  const early=wake==='06:15',late=wake>='08:15',veryLate=wake==='09:30'
  const build=(id,title,photo,why,trade,items,tag,from=start)=>{
   const d={items:buildList(items),start:from,endMode:'auto'}
   const r=calc(d,date,state)
   const boats=r.rows.filter(x=>x.leg.ship)
   const unsafe=tooLate(r)
   const shot=morePhotos[photo]||(photo==='museum'?photographs.noodle:null)
   const img=shot?shot.file:pics[photo]
   const caption=shot?shot.caption+' · '+shot.credit:photo==='snow'?'1100 高地湿地冬季实拍 · 2016 年 12 月 24 日 · Aleksandr Tsarev':'景点实拍，非当天画面'
   return {id,title,img,caption,why,trade,d,r,tag,boats,unsafe}
  }
  const udo=early?'port/0 udo/10 jeol/25 ice/20 udon/50 beach/25 port/0':late?'port/0 udo/10 jeol/30 ice/20 port/0 gas/45':'port/0 udo/10 jeol/25 ice/20 udon/50 port/0'
  return [
   build(0,'牛岛 · 坐船去看黑沙','udo','在黑色火山崖下看浪，再去吃花生冰淇淋。'+(early?'还能绕到西滨白沙看浅色海湾，两种海岸反差最大。':late?'短线只玩黑沙滩一带，回到城山再吃猪肉面。':'留在岛上吃海鲜汤面，放弃西滨白沙，给回程留余量。'),'海上约 15 分钟，真正花时间的是往返城山港、候船和岛内换车。只想拍海又怕冷，东岸更省心。',udo+' olive/55 black/65','打车到港 + 船'),
   build(1,'1100 高地 · 看雪后雾凇','snow','有积雪时，树枝裹着冰晶，木栈道穿过白色湿地。比登顶轻松，适合两个人慢慢拍雪景。','没有雪时只剩冬季湿地和枯草；大雾时看不远。看实时画面再决定，不为一条降雪预报特地上山。','halla/0/walk snow/65/bus halla/0/bus noodle/45 shilla/85 olive/50 black/65','步行 + 雪花巴士',early?'07:30':start),
   build(2,'东岸 · 看火山和海崖','peak','在城山看海边火山锥和海湾，再到涉地可支走草坡海岸。想看济州独有的地形，又不想等船，选这条。','两段海边都很迎风。风太大就跳过海崖，改到水族馆。',early?'market/10 peak/85 gas/55 seop/60 ham/35 black/65':'peak/85 gas/55 seop/60 olive/45 black/65','打车直达'),
   build(3,'西岸轻松版 · 涯月邑与咖啡','aewol','沿汉潭步道看海浪打在玄武岩上，冷了就进临海咖啡馆。想拍两个人的冬日海边照，路程比去城山短。','天气阴时海色偏灰。想多留购物时间，可以只走半小时再回城。','aewol/55 cafe/60 uni/55 lotte/65 olive/45 black/65','打车 + 步行',early?'08:00':start),
   build(4,'市区 · 美妆和市场','market','先在新罗看套装价，再去 Olive Young 试色。逛到东门市场分着买热食，把时间留给吃和逛。','自然风景最少。适合风雪天或不想赶车的早晨；露天市场也要防雨。','noodle/45 shilla/80 olive/45 rain/65 dong/70 daiso/40 pork/65','步行 + 短途车',start<'08:45'?'08:45':start),
   build(5,'西岸 · 挟才海滩和涯月邑','hyeop','把飞扬岛和白沙拍进同一张合照，再去涯月喝咖啡。先到更远的挟才，再沿汉潭海岸慢慢往酒店方向走。想多看一处，可以把金陵加在挟才之后。'+(veryLate?'晚起时先吃海胆饭再散步，避开午休。':''),'比只去涯月多一段车。晴天选这条，灰天想省时间可直接去涯月。',veryLate?'hyeop/45 uni/55 aewol/45 cafe/50 lotte/60 olive/45 black/65':'hyeop/45 cafe/60 aewol/55 uni/55 lotte/65 olive/45 black/65','打车 + 步行',early?'08:00':start),
   build(6,'西南 · 山茶花和圣诞市集','camellia','上午在花径给彼此拍照，午后去红屋顶市集挑一件圣诞挂饰。茶园与美妆店在一起，可以坐下喝热茶。','花量看天气，市集摊位可能提前收摊。中午在茶园一带用简餐，餐费另计。当地叫车可能要等，返程要留余量。','camellia/85 osulloc/70 innis/40 event5/55 black/70 olive/45','打车 + 步行',start<'09:00'?'09:00':start),
   build(7,'南岸 · 柱状节理和正房瀑布','column','从观景台看六角岩柱，再到偶来市场吃午饭，下午去看瀑布落入海湾。适合想看更多地貌，又不想等船的那一天。','横穿济州岛路程长，风浪大时观景台和瀑布都可能封闭。市区大额购物建议另留半天。','column/45 olle/75 waterfall/50 olive/45 pork/65','打车 + 步行',start<'08:30'?'08:30':start),
   build(8,'东岸 · 月汀里和史努比庭园','woljeong','在月汀里看白浪和风车，再去平岱里吃鲍鱼饭，下午逛庭园。想多拍双人照、少爬坡可以选这一条。','餐馆排队和户外庭园都需要时间。雨大时花园体验打折，改选室内线。','woljeong/50 myeongjin/70 snoopy/120 olive/50 black/65','打车 + 步行',start<'08:35'?'08:35':start),
   build(9,'西岸避风 · 光影展和热汤面','museum','在室内看巨幅海浪和森林投影，回到莲洞吃猪肉面，下午集中逛免税店。','这家展馆在涯月内陆，坐车要花时间。只想逛街时选市区线更划算。','museum/90 noodle/45 shilla/90 lotte/60 olive/45 black/60','打车 + 步行',start<'09:15'?'09:15':start)
  ]
 }
 function render(){
  const wake=wakeByDate[date],opts=options()
  const collections={'全部':date===1?[5,0,1,3,6,4,2,7,8,9]:[1,4,5,0,6,3,9,2,7,8],'西岸':[5,3,6,9],'东岸':[0,2,8],'南线':[6,7],'看雪':[1],'避风':[4,9]}
  const ordered=collections[region]
  const msg=date===1?'26 日先留陆路。上午济州海域预报浪高 2.5–6 米，牛岛等船方确认往返后再定。':'27 日有雨雪可能。早上先看山路实况，有积雪且通车就去高地，否则留城购物。'
  $('dayBoard').innerHTML=`<div class="line"><h2>这一天去哪儿？</h2><button class="link" onclick="dayPicker.stops()">回到逐站选择</button></div>
    <div class="daySwitch">${[1,2].map(i=>`<button aria-pressed="${i===date}" onclick="dayPicker.date(${i})">第${i===1?'二':'三'}天 · ${dates[i]}</button>`).join('')}</div>
    <p class="dayAdvice">${msg} <button class="link" onclick="weatherDetail(${date})">看预报</button></p>
    <div class="line"><b>最早愿意几点起？</b><small>洗漱与早餐留 45 分钟</small></div>
    <div class="wake">${['06:15','07:30','08:15','09:30'].map(t=>`<button aria-pressed="${t===wake}" onclick="dayPicker.wake('${t}')">${t}</button>`).join('')}</div>
    <p class="dayNote">${wake==='06:15'?'早起能在牛岛多看一处白沙滩。':wake==='07:30'?'牛岛可玩黑沙滩、吃岛上午餐，不必赶首班船。':wake==='08:15'?'牛岛只留黑沙滩一带，想轻松一点可选西岸。':'晚起更适合西岸和购物。牛岛返程余量小，建议放弃。'} 时间均为韩国时间。</p>
    <button class="coastLink" onclick="travelNotes.beaches(${date},'${wake}')"><b>海边只去一处，怎么选？</b><span>挟才 · 咸德 · 月汀里 · 牛岛</span></button>
    <div class="routeRegions">${Object.keys(collections).map(name=>`<button aria-pressed="${name===region}" onclick="dayPicker.filter('${name}')">${name}</button>`).join('')}</div>
    <div class="dayOptions">${ordered.map(i=>{
     const x=opts[i],a=fares.approach(x)
     const extra=i===0?(x.unsafe||wake==='09:30'?'不建议赶船':'先确认通航'):i===1?'有雪再去':i===3&&date===1?'想休息选这条':''
     return `<article class="routeChoice"><button class="dayOpt" onclick="dayPicker.open(${i})"><div><img loading="lazy" src="${x.img}" alt="${esc(x.caption)}"></div>
       <div><strong>${x.title}</strong>${extra?`<em>${extra}</em>`:''}
       <p>${x.why.split('。')[0]}。</p>
       <b>${clock(minutes(x.d.start)-45)} 起 · ${x.d.start} 从酒店出发</b>
       ${i===0?`<div class="toFirst">到牛岛码头 ${fares.duration(x.boats[0].arr-minutes(x.d.start))} · ${clock(x.boats[0].arr)} 下船</div>`:''}
       <div class="toFirst">到${a.name}　${a.time} · ${a.fee}</div>
       <small>${x.tag} · ${a.arr} 抵达${a.pause?'，含途中停留 '+a.pause+' 分钟':''}</small>
       </div></button>
       <div class="routeBill"><div><b>双人全天 ${fares.rmb(x.r.total)}</b><small>${fares.categories(x.r)}</small></div><button type="button" onclick="dayPicker.open(${i},false,true)" aria-label="看费用明细 · ${x.title}">看费用明细</button></div>
      </article>`
    }).join('')}</div>
    <small>费用为双人估算，已含去程。选定路线后再点“用这条路线”，当天安排才会更改。</small>`
 }
 function quote(i,saver){
  const x=options()[i]
  if(saver){
   const k=x.d.items.map(t=>t.id).lastIndexOf('port')+1
   x.d.items[x.d.items[k].id==='olive'?k:0].mode='coach'
   x.r=calc(x.d,date,state)
   x.boats=x.r.rows.filter(y=>y.leg.ship)
   x.unsafe=tooLate(x.r)
  }
  return x
 }
 function open(i,saver=false,billOnly=false){
  const compareTop=modal.open&&i===0&&!!modal.querySelector('.priceRecap:first-child')===billOnly?modal.querySelector('.tripCompare')?.getBoundingClientRect().top:null
  const x=quote(i,saver),r=x.r,boat=x.boats[0],back=x.boats[1],a=fares.approach(x)
  let switcher=''
  if(i===0&&wakeByDate[date]!=='09:30'){
   const standard=saver?quote(0,false):x,alternative=saver?x:quote(0,true)
   const leg=alternative.r.rows.find(y=>y.item.mode==='coach')
   const later=alternative.r.t-standard.r.t
   const saving=(standard.r.costs[0]-alternative.r.costs[0])/state.rate
   const caption=leg.from.id==='port'?'回程换公交':'去程换公交'
   switcher=`<section class="tripCompare"><h3>往返城山港怎么走？</h3>
    <div><button aria-pressed="${!saver}" onclick="dayPicker.open(0,false,${billOnly})">默认打车<b>交通 ${fares.money(standard.r.costs[0])}</b>${clock(standard.r.t)} 回酒店</button>
    <button aria-pressed="${saver}" onclick="dayPicker.open(0,true,${billOnly})">${caption}<b>交通 ${fares.money(alternative.r.costs[0])}</b>${clock(alternative.r.t)} 回酒店</button></div>
    <p>${caption}省 ${fares.rmb(saving)}，${later?'回酒店'+(later>0?'晚 ':'早 ')+fares.duration(Math.abs(later)):'预计回酒店时间相同'}。<br>${leg.leg.label}，含换乘共 ${leg.leg.time} 分钟。</p>
    </section>`
  }
  if(billOnly){
   pop(dates[date]+' · '+x.title.split(' · ')[0]+'费用明细',`${fares.summary(r)}${fares.receipt(r)}${switcher}
    <button class="primary full" onclick="dayPicker.open(${i},${saver})">查看这条路线与时间</button>
    <button class="outline full" onclick="modal.close()">返回比较</button>`)
   if(compareTop!=null)modal.scrollTop=modal.querySelector('.tripCompare').getBoundingClientRect().top-compareTop
   return
  }
  const extra=i===0?`<section class="decisionTip"><b>要不要为牛岛早起？</b>
   <p>城山出发冬季首班参考 08:00，回城山末班参考 17:00。按打车 90 分钟和提前 45 分钟到港估算，赶首班得 05:00 起床、05:45 出门。建议争取 10:00–10:30 上船，14:30 前回到岛上码头。</p>
   <p>这次估算 ${clock(boat.leg.ship)} 上船，${clock(boat.arr)} 下船，${clock(back.leg.ship)} 返航。船期按半小时估算，靠港、班次和停航以现场为准。</p>

   <button onclick="ferryCard(${date})" class="link">问船、班次和备用路线</button></section>`:i===1?`<section class="decisionTip">
    <b>先看有没有雪，再看车通不通</b><p>汉拿医院站首班参考 08:02。上山看 영실지소 方向，下山坐往 제주버스터미널 方向。先查 1100 道路监控，再确认双向公交。结冰、停驶或不能确认回程时改市区线。</p>
    <div class="smallLinks">${sourceLink(roadCam,'济州交通实况')}${sourceLink(snowNotice,'本季雪花巴士班表')}${sourceLink(P.snow.source,'湿地照片')}</div></section>`:''
  const blocked=x.unsafe||i===0&&wakeByDate[date]==='09:30'
  pop(dates[date]+' · '+x.title,`<figure class="scene"><img src="${x.img}" alt="${esc(x.caption)}"><figcaption>${esc(x.caption)}</figcaption></figure>
   <h3>${clock(minutes(x.d.start)-45)} 起床 · ${x.d.start} 出门 · ${clock(r.t)} 回酒店</h3>
   <p>${x.why}</p>
   <section class="journeyLead"><div class="line"><b>酒店 → ${a.name}</b><strong>${a.time}</strong></div>
   <p>双人去程 ${a.fee} · 已含在全天交通里</p>
   ${a.legs.map(y=>`<div class="accessLine"><time>${clock(y.arr)}</time><span>到${fares.short(y.p)}<small>${fares.describe(y.leg)}</small></span><b>${fares.money(y.leg.fee)}</b></div>`).join('')}
   ${a.pause?`<small>去程总耗时含途中停留 ${a.pause} 分钟。</small>`:''}</section>
   ${fares.summary(r)}
   ${switcher}
   ${fares.receipt(r)}
   <p><b>需要取舍</b>　${x.trade}</p>
   ${i===3||i===5?westCompare(i):''}
   ${extra}
   <div class="dayRoute"><h3>全天行程 · 在途与候车 ${dur(r.road)}</h3>${r.rows.map(y=>`<div><time>${clock(y.depart)}</time><span>${y.leg.label} · ${y.leg.time} 分 · ${fares.money(y.leg.fee)}<br><b>${clock(y.arr)} 到${stopName(y.p)}</b>${y.end?'':y.begin>y.arr?' · 等到 '+clock(y.begin):y.item.stay?' · 停 '+y.item.stay+' 分':' · 换乘'}${y.charge?' · 消费 '+fares.money(y.charge):''}</span></div>`).join('')}</div>
   ${r.alerts.map(m=>`<p class="warn">${m}</p>`).join('')}
   <p>${blocked?'这个起床时间太赶，建议选早一点或换一条。':'采用后仅替换 '+dates[date]+'，可以撤销。'}</p>
   <button class="primary full" onclick="dayPicker.use(${i},${saver})" ${blocked?'disabled':''}>用这条路线</button>
   <button class="outline full" onclick="modal.close()">返回比较</button>`)
  if(compareTop!=null)modal.scrollTop=modal.querySelector('.tripCompare').getBoundingClientRect().top-compareTop
 }
 function westCompare(i){
  const list=options(),slow=list[3],beach=list[5]
  const diff=beach.r.t-slow.r.t
  return `<div class="decisionTip"><b>这两个地方是同一条西线吗？</b><p>涯月邑看黑岩步道和海景咖啡馆，挟才在更西边的翰林邑，看白沙与飞扬岛。两地分开，202 路途经这一带，具体站点和班次当天查。</p>
   <p>按当前起床时间，含挟才的安排预计${diff>=0?'晚':'早'} ${Math.abs(diff)} 分钟回酒店，双人多花 ${fares.rmb(beach.r.total-slow.r.total)}。</p>
   <div class="smallLinks">${sourceLink(reasons.hyeop.url,'挟才实拍')}${sourceLink('https://www.visitjeju.net/zh/detail/view?contentsid=CNTS_000000000020159','汉潭步道')}${sourceLink('https://bus.jeju.go.kr/mobile/schedule/detailSchedule?scheduleId=2534','202 路')}</div>
   <button class="outline full" onclick="dayPicker.open(${i===3?5:3})">${i===3?'看看加挟才的路线':'看看只逛涯月的路线'}</button></div>`
 }
 function stops(){itinerary.jump(date)}
 function use(i,saver=false){
  const x=quote(i,saver)
  modal.close()
  change(()=>{selectDate(date);state.plans[state.k].days[date]=x.d})
  $('stationPlan').scrollIntoView();toast('已选 '+x.title+'，可撤销')
 }
 function udoBill(){
  region='全部';date=1
  render()
  open(0,false,true)
 }
 return {render,open,use,stops,udoBill,filter:name=>{region=name;render()},wake:t=>{wakeByDate[date]=t;render()},date:i=>{date=i;region='全部';render()},align:i=>{if((i===1||i===2)&&date!==i){date=i;region='全部'}}}
})()
