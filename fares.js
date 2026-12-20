// Every amount comes from the same day calculation as the itinerary. KRW is for two travelers.
const fares=(()=>{
 const rmb=n=>'¥'+n.toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2})
 const money=krw=>rmb(krw/state.rate)
 const duration=m=>m<60?m+' 分钟':Math.floor(m/60)+' 小时'+(m%60?' '+m%60+' 分':'')
 const short=p=>({hyeop:'挟才海滩',geum:'金陵海滩',woljeong:'月汀里',column:'柱状节理带',camellia:'山茶花之丘',museum:'ARTE 光影馆',olle:'偶来市场',han:'天城 HAN',alice:'爱丽丝手作店',event1:'天城灯光秀',hotel:'航空城酒店',cju:'济州机场',halla:'汉拿医院站',port:'城山港',udo:'牛岛天津港',jeol:'黑沙滩',beach:'西滨白沙',shilla:'新罗免税店',olive:'莲洞 Olive Young',ice:'花生冰淇淋',udon:'Seom Sonai',market:'酒店便利店',aewol:'涯月汉潭步道',buffet:'酒店早餐'}[p.id]||p.name.split(' · ')[0])
 function describe(l){
  if(!l.ship)return l.label+' · '+l.time+' 分钟'
  const wait=l.time-l.landTime-15
  const parts=l.landTime?'接驳 '+l.landTime+' 分 + ':''
  return parts+'预留与候船 '+wait+' 分 + 航行 15 分'
 }
 const labels=['交通','吃喝','门票及其他','购物']
 const categories=d=>d.costs.map((v,i)=>v||!i?labels[i]+' '+money(v):'').filter(Boolean).concat(d.sh?['上海接送 '+rmb(d.sh[2])]:[]).join(' · ')
 const split=leg=>leg.parts||[leg]
 const taxiPart=t=>t.kind==='taxi'||t.label==='出租车接驳'||t.label==='机场出租车接驳'
 function breakdown(leg){
  if(leg.parts)return leg.parts.map(x=>x.label+' '+money(x.fee)).join(' + ')
  if(leg.kind==='taxi')return '两人合乘一辆车'+(leg.km>5?' · 估计 '+Math.round(leg.km)+' 公里':'')
  if(leg.kind==='isle')return leg.fee?'双人环岛票，只计一次':'已计入环岛票'
  if(leg.fee)return won(leg.fee/2)+' × 2 人'
  return '不另收费'
 }
 function total(rows){
  return rows.reduce((v,y)=>v+y.leg.fee,0)
 }
 function approach(x){
  const rows=x.r.rows
  const target=['jeol','snow','peak','aewol','shilla','hyeop','camellia','column','woljeong','museum'][x.id]
  const n=rows.findIndex(y=>y.p.id===target)
  const stop=rows[n],start=rows[0].depart,legs=rows.slice(0,n+1)
  const arrival=stop.arr-start
  const road=legs.reduce((v,y)=>v+y.leg.time,0)
  return {name:short(stop.p),time:duration(arrival),fee:money(total(legs)),arr:clock(stop.arr),pause:arrival-road,legs}
 }
 function hotelLine(p,row,i,d){
  if(p.id==='hotel')return ''
  const same=row.from.id==='hotel',isSnow=p.id==='snow',isUdo=onUdo(p)
  let from=row.depart,arr=row.arr,cost=row.leg.fee,mode=row.leg.label
  const route=d.rows.slice(0,d.rows.indexOf(row)+1)
  const via=!same&&route[0].from===P.hotel&&route.slice(0,-1).every(y=>y.p.cat==='交通'||dist(y.p,P.hotel)<.02)
  if(via){
   from=route[0].depart;cost=total(route)
   mode='按所选路线，经'+route.slice(0,-1).map(y=>short(y.p)).join('、')
  }else if(!same){
   // Compare an independent trip from the hotel, without charging it to the selected day.
   const d=state.plans[state.k].days[i]
   from=i===0?report.days[0].rows.find(y=>y.p.id==='hotel'&&!y.end)?.leave??minutes(d.start):minutes(d.start)
   const ctx={date:i,pass:false}
   const transfer=isSnow?P.halla:isUdo?P.port:null
   let a=P.hotel,t=from
   cost=0
   if(transfer){
    const l=trip(a,transfer,'auto',t,ctx)
    t+=l.time;cost+=l.fee;a=transfer
   }
   const leg=trip(a,p,'auto',t,ctx)
   if(leg.msgs.some(m=>m.includes('无法完成')))return `<p class="fareWarning">酒店 ${clock(from)} 出发已无法按参考班次抵达，请提前或换线。</p>`
   arr=t+leg.time;cost+=leg.fee
   mode=isSnow?'步行 + 雪花巴士':isUdo?'打车 + 候船及轮渡'+(p.id==='udo'?'':' + 岛内交通'):leg.label
  }
  const fee=money(cost)
  return `<div class="hotelFare"><b>酒店 → ${short(p)}</b><strong>${duration(arr-from)} · ${fee}</strong>
   <small>${clock(from)} 出发 · ${mode} · ${clock(arr)} 到达</small>
   <small>${same||via?'已计入当天交通':'单独从酒店出发的参考，不另加到预算'} · 双人单程${isUdo&&!same&&!via?'，不含靠港后的额外停留':''}</small></div>`
 }
 function summary(d){
  const taxi=d.rows.flatMap(y=>split(y.leg)).filter(taxiPart).reduce((s,l)=>s+l.fee,0)
  return `<section class="priceRecap">
   <div class="line"><strong>双人全天估算</strong><strong>${rmb(d.total)}</strong></div>
   <div class="priceParts">${d.costs.map((v,i)=>v||!i?`<span>${labels[i]} <b>${money(v)}</b></span>`:'').join('')}${d.sh?`<span>上海接送 <b>${rmb(d.sh[2])}</b></span>`:''}</div>
   ${taxi?`<p>其中打车约 ${money(taxi)}，按两人同车计算。</p>`:''}
   <small>按 ¥1 ≈ ${won(state.rate)} 换算，不含机酒及未填的购物消费。</small>
  </section>`
 }
 function receipt(d){
  const parts=d.rows.flatMap(y=>split(y.leg))
  const taxi=parts.some(taxiPart)
  const ferry=d.rows.some(y=>y.leg.ship)
  const transit=d.rows.filter(y=>y.leg.fee).map(y=>{
   const l=y.leg
   return `<div class="receiptRow"><div><b>${short(y.from)} → ${short(y.p)}</b>
    <small>${clock(y.depart)}–${clock(y.arr)}　${describe(l)}</small>
    <small>${breakdown(l)}</small></div><div><b>${money(l.fee)}</b><small>${won(l.fee)}</small></div></div>`
  }).join('')
  const other=d.rows.filter(y=>y.charge).map(y=>`<div class="receiptRow"><div><b>${short(y.p)}</b><small>${labels[y.cat]} · ${won(y.item.cost)} × 2 人</small></div><b>${money(y.charge)}</b></div>`).join('')
  return `<section class="receipt">
   <div class="line"><h3>济州交通明细</h3><b>${money(d.costs[0])}</b></div>
   ${transit||'<p>没有另外计费的车船。</p>'}
   <small>${won(d.costs[0])} ÷ ${state.rate} ≈ ${money(d.costs[0])}。步行和已计票的路段不再收费。</small>
   ${d.sh?`<div class="receiptRow"><div><b>上海接送 · ${d.sh[0]}</b><small>单独计入全天合计</small></div><b>${rmb(d.sh[2])}</b></div>`:''}
   ${other?`<details><summary>吃喝、门票和其他消费　${money(d.local-d.costs[0])}</summary>${other}</details>`:''}
   <details><summary>车费怎么算？</summary>
   ${taxi?`<p>打车按一辆车估算。一般路段用直线距离加约三至四成估算车程距离，2 公里内 ₩4,300，之后每 126 米约 ₩100，超过 20 公里的部分按 ₩120。另留 ₩1,500 给慢行和叫车，向上取整到 ₩500。机场、总站接驳按单段预留。</p><p>实际按表、夜间加价和路况结算。${sourceLink('https://bus.jeju.go.kr/publicTrafficInformation/taxiInfo','济州出租车运价')}</p>`:''}
   ${ferry?`<p>成人往返票按每人 ₩11,000 预留，含相关入岛费用。账上分为去程每人 ₩6,000、返程 ₩5,000，不要再加一张往返票。观光巴士按每人 ₩8,000 预留一次；选择村巴时按乘次估算。</p><p>${sourceLink(shipURL,'船班与票价')}　${sourceLink('https://bus.jeju.go.kr/mobile/schedule/detailSchedule?scheduleId=2303','回程公交班表')}</p>`:''}
   <p>公交按两位成人估算，含候车时间。除列明的参考班次外，时间按距离估算。请按当天站牌、船班和实际票种核对。${sourceLink('https://bus.jeju.go.kr/publicTrafficInformation/generalBusSchedule','公交票价')}</p>
   </details></section>`
 }
 function showDay(i){
  const r=report.days[i]
  pop(dates[i]+' · 双人费用',summary(r)+receipt(r)+'<button class="outline full" onclick="settings()">调整汇率和预算</button>')
 }
 return {money,rmb,duration,short,categories,summary,receipt,approach,hotelLine,showDay,describe}
})()
