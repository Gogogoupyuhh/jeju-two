const nextIdeas=(()=>{
 const food=p=>['早餐','午餐','晚餐'].includes(p.cat)
 const christmasIds=['event1','event0','han','alice','moiso','deli','event4','nuwemaru','olive']
 const gifts=new Set(['han','alice','moiso','deli','olive'])
 const label=p=>itinerary.label(p)
 const hard=s=>/超过参考闭店|可能已过末次|无法完成|已过 .*末次入场|无可用班次|未完整覆盖|仅开放至|时间较紧|请勿安排|闭馆|休息日|店休|当日不|晚于 08:35|已不开放|回港，已晚|返程已晚|售票可能|不营业|闭店|休馆|提前收摊/.test(s)
 let plan,after,previewing,list,filter='all',isHoliday
 function dinner(d){
  return d.rows.map(y=>!y.end&&food(y.p)&&y.begin>=960).lastIndexOf(true)
 }
 function christmas(){
  const d=report.days[0],meal=dinner(d)
  begin(day(),meal>=0?meal:d.rows.findIndex(y=>!y.end&&y.p.id==='hotel'),false,true)
 }
 function timed(d,n){
  const item=d.items[n]
  if(item.id!=='event1')return
  const arr=calc(d,idx,state).rows[n].arr
  const start=Math.max(1140,Math.ceil((arr+5)/60)*60)
  item.after=start<=1320?clock(start-5):''
  item.stay=15
 }
 function suggest(base,n,p,earlier=false){
  const pos=earlier?n:n+1
  const d=structuredClone(base)
  d.items.splice(pos,0,make(p.id,earlier&&p.id==='moiso'?15:p.mins))
  timed(d,pos)
  const r=calc(d,idx,state),y=r.rows[pos]
  const current=calc(base,idx,state)
  const extra=r.alerts.filter(m=>!current.alerts.includes(m)&&!y.msgs.some(s=>m===p.name+' · '+s))
  const conflicts=[...y.msgs,...extra]
  const missed=conflicts.find(hard)
  const invalid=!!missed||y.begin-y.arr>60||y.leave>=1440
  return {p,d,y,r,pos,earlier,invalid,conflicts,missed}
 }
 function offers(base,n,holiday){
  const current=calc(base,idx,state),from=n<0?current.rows[0].from:current.rows[n].p
  const night=n>=0&&current.rows[n].leave>=1050
  const available=holiday?christmasIds.map(id=>P[id]):PLACES.filter(p=>
    (night?['活动','购物','咖啡']:['景点','活动','购物','咖啡']).includes(p.cat)&&onUdo(from)===onUdo(p)
    &&(p.id!=='event0'||idx===0)&&(!night||dist(from,p)<10)&&dist(from,p)<(onUdo(p)?5:22))
  return available.filter(p=>!base.items.some(x=>x.id===p.id)).map(p=>{
   let pick=suggest(base,n,p)
   if(holiday&&pick.invalid&&n>0&&['event0','moiso','deli','alice'].includes(p.id)){
    const pre=suggest(base,n,p,true)
    if(!pre.invalid&&pre.y.from.id==='hotel')pick=pre
   }
   const {y,invalid,conflicts,earlier}=pick
   pick.score=(invalid?2000:0)+(earlier?100:0)+(holiday?christmasIds.indexOf(p.id)*8:(conflicts.length?140:0)+dist(from,p))+y.leg.time+Math.min(y.begin-y.arr,90)*.2
   return pick
  }).sort((a,b)=>a.score-b.score)
 }
 function begin(base,n,preview=false,holiday=idx===0){
  plan=base;after=n;previewing=preview;isHoliday=holiday;filter='all'
  list=offers(plan,n,holiday)
  show()
 }
 function currentEnd(){
  const ref=calc(plan,idx,state)
  return after<0?[ref.rows[0].from,ref.rows[0].depart]:[ref.rows[after].p,ref.rows[after].leave]
 }
 const metric=(a,b)=>dist(a,b)<1?Math.round(dist(a,b)*1000)+' 米':dist(a,b).toFixed(1)+' 公里'
 function timing(x){
  const y=x.y
  if(x.invalid)return x.missed||'这个时间不合适，建议换个时段。'
  if(x.p.id==='event1'){
   const start=y.begin+5
   return `${clock(start)} 场 · 等约 ${start-y.arr} 分钟${start===1320?'，末场先问现场':''}`
  }
  if(x.earlier)return '饭后赶不及，先逛 '+y.item.stay+' 分钟再吃饭。'+(x.p.close?'参考 '+x.p.close+' 结束。':'')
  return x.p.close?'参考 '+x.p.close+' 结束，预留 '+y.item.stay+' 分钟':'停留 '+y.item.stay+' 分钟，营业情况出发前核实'
 }
 function eveningPlans(){
  const base=day()
  const hotel=base.items.findIndex(x=>x.id==='hotel')
  if(hotel<0)return []
  return [
   ['吃面后看灯','noodle/40 event1/15 nuwemaru/30','把晚餐放在酒店附近，吃完再去悦广场。灯光秀为常规节目，22:00 末场请先确认。'],
   ['先买礼物，再吃烤肉','moiso/15 black/70 nuwemaru/30','MOISO 与熟成到很近。20:00 关店，留 15 分钟挑小件，先确认圣诞当天营业。'],
   ['先去圣诞村，再回莲洞吃面','event0/40 noodle/45','12 月 25 日是最后一天。先去灯树合影，集齐七枚印章可各领一张圣诞卡。小吃区 19:00 结束。']
  ].map(([title,route,tip])=>{
   const d=structuredClone(base)
   d.items=[...d.items.slice(0,hotel+1),...buildList(route)]
   d.items.forEach((t,n)=>{if(n>hotel)timed(d,n)})
   const r=calc(d,0,state),start=r.rows[hotel].leave
   return {title,tip,d,r,start,rows:r.rows.slice(hotel+1),reason:r.alerts.find(hard)}
  })
 }
 function combos(){
  const proposals=eveningPlans()
  pop('圣诞夜 · 三种过法',`<p>按当前行程 ${clock(proposals[0].start)} 放好行李出发。只在点选后替换入住之后的安排，其他日期不变。</p>
   ${proposals.map(({title,tip,d,r,start,rows,reason},i)=>`<article class="afterIdea">
    <h3>${title}</h3><p>${tip}</p>
    <div class="dayRoute">${rows.map(y=>`<div><time>${clock(y.depart)}</time><span>${y.leg.label} ${y.leg.time} 分钟 · 直线 ${metric(y.from,y.p)} · ${fares.money(y.leg.fee)}<br><b>${clock(y.arr)} 到${fares.short(y.p)}</b>${y.p.id==='event1'?' · '+timing({p:y.p,y}):''}${y.charge?' · '+fares.money(y.charge):''}</span></div>`).join('')}</div>
    <p>双人全日 ${fares.rmb(r.total)}，含上海接送、入岛交通与已列消费。</p>
    ${r.alerts.map(m=>`<p class="warn">${esc(m)}</p>`).join('')}
    <button class="outline full" ${reason?'disabled':''} onclick="nextIdeas.useCombo(${i})">${reason?'按当前出发时间赶不上':'采用这份晚间安排'}</button></article>`).join('')}
    ${proposals.every(x=>x.reason)?'<button class="primary full" onclick="alternatives()">晚到改成酒店附近吃饭</button>':''}
    <button class="link" onclick="nextIdeas.christmas()">返回看灯和礼物</button>`)
 }
 function useCombo(i){
  const x=eveningPlans()[i]
  modal.close()
  change(()=>state.plans[state.k].days[0]=x.d)
  $('homeTrip').scrollIntoView();toast('已更新第一晚，可以撤销')
 }
 function show(){
  const [from,t]=currentEnd()
  const choices=list.filter(x=>filter==='all'||(filter==='gifts'?gifts.has(x.p.id):!gifts.has(x.p.id)))
  const baseline=previewing?calc(plan,idx,state).alerts:[]
  const existing=plan.items.map(x=>P[x.id]).filter(p=>christmasIds.includes(p.id))
  const title=isHoliday?'12.25 · 圣诞夜怎么过':food(from)?'吃完接着去哪？':'下一站去哪？'
  pop(title,`<div class="evening">
   <div class="eveningFrom"><b>${clock(t)} 从${fares.short(from)}出发</b><p>${previewing?'按预览的选择计算。加入时会同时采用这家店。':'保留原来的站点。选好后重新计算当天时间和费用。'}</p></div>
   ${isHoliday?`${!previewing&&day().items.some(t=>t.id==='hotel')?'<button class="comboEntry" onclick="nextIdeas.combos()"><b>还没定晚餐？比较三种过法</b><span>先集章 · 先买礼物 · 饭后看灯</span></button>':''}
   <div class="afterFilters">${[['all','全部'],['date','看灯散步'],['gifts','买礼物']].map(([v,name])=>`<button aria-pressed="${v===filter}" onclick="nextIdeas.category('${v}')">${name}</button>`).join('')}</div>
   <p class="afterNote">${filter==='gifts'?'MOISO 离熟成到很近，但 20:00 关门，25 日先致电确认。礼物预算仅供参考。':`圣诞村距酒店直线 ${metric(P.hotel,P.event0)}，集齐七枚章可各领一张卡。25 日最后一晚，想去就先去再吃饭。`}</p>
   ${existing.length?`<small>已安排 · ${existing.map(label).join('、')}</small>`:''}`:''}
   ${choices.slice(0,isHoliday?10:5).map(x=>{
    const {p,r,y,earlier,invalid}=x
    const extra=r.total-report.days[idx].total
    return `<article class="afterIdea">
     <div class="line"><h3>${p.name}</h3>${earlier?'<em>晚饭前</em>':invalid?'<em>时间不合适</em>':''}</div>
     <p>${p.why}</p>
     <div class="routeJump">${fares.short(y.from)}出发 · 直线 ${metric(y.from,p)}<br>${y.leg.label} ${y.leg.time} 分 · 双人交通 ${fares.money(y.leg.fee)} · ${clock(y.arr)} 到</div>
     <p class="${invalid?'issue':'afterNote'}">${timing(x)}${!invalid&&y.charge?' · 双人'+(p.cat==='购物'?'购物预留 ':'消费约 ')+fares.money(y.charge):''}</p>
     ${x.conflicts.filter(m=>m!==x.missed&&!m.startsWith('22:00 末场')).map(m=>`<small class="issue">${esc(m)}</small>`).join('')}
     <details><summary>${isHoliday?'地点、时间和来源':'怎么逛与地点资料'}</summary>
       <p>${p.tip}</p><p>${p.status}</p><p lang="ko">${p.ko}</p>
       <div class="smallLinks">${sourceLink(p.source,'地点资料')}${sourceLink(mapLink(p),'查看地图')}</div></details>
     ${invalid||baseline.some(hard)?'':`<div class="afterCommit"><span>${clock(r.t)} ${idx===3?'到机场':'回酒店'}<small>当天${extra>=0?'增加':'减少'} ${fares.rmb(Math.abs(extra))}</small></span><button class="primary" onclick="nextIdeas.add(${list.indexOf(x)})">${previewing?'采用两站':earlier?'排在饭前':'加到下一站'}</button></div>`}
    </article>`
   }).join('')||'<p>附近没有更多合适的选择，可以保留原计划。</p>'}
   <button class="outline full" onclick="modal.close()">保留原计划</button></div>`)
 }
 function add(i){
  const x=list[i]
  modal.close()
  change(()=>state.plans[state.k].days[idx]=x.d)
  homeUI.chooseSlot(x.pos)
  $('homeTrip').scrollIntoView()
  toast('已加入'+label(x.p)+'，可以撤销')
 }
 function teaser(focus,adding){
  const d=report.days[idx],n=dinner(d)
  if(idx!==0){
   if(adding||idx===3||!food(d.rows[focus].p))return ''
   const meal=d.rows[focus],next=d.rows[focus+1]
   return `<section class="yuletide afterMeal"><div class="line"><b>${fares.short(meal.p)}吃完去哪儿？</b><button onclick="nextIdeas.begin(day(),${focus})">附近推荐</button></div>
    <p>当前安排 · ${clock(meal.leave)} 出发，${next.leg.label} ${next.leg.time} 分钟到${fares.short(next.p)}。</p></section>`
  }
  const anchor=n<0?d.rows.findIndex(y=>y.p.id==='hotel'):n
  const row=d.rows[anchor],place=row?row.p:P.cju
  const last=row?row.leave:d.rows[0].depart
  const picks=offers(day(),anchor,true).filter(x=>!x.invalid&&!x.earlier)
  const light=picks.find(x=>x.p.id==='event1'),gift=picks.find(x=>gifts.has(x.p.id))
  return `<section class="yuletide"><div class="line"><b>${n<0?'圣诞夜去哪儿':'吃完'+fares.short(place)+'，接着去哪？'}</b><button onclick="nextIdeas.christmas()">看灯和礼物</button></div>
   <p>${clock(last)} 出发 · ${light?`去悦广场${light.y.leg.label} ${light.y.leg.time} 分，${timing(light)}。`:gift?`到${label(gift.p)}${gift.y.leg.label} ${gift.y.leg.time} 分。`:'查看已选活动和晚到备选。'}</p>${light&&gift&&gift.p.id==='han'?'<p>等灯时可进天城 3–4 楼看首饰和包袋。</p>':''}</section>`
 }
 return {teaser,christmas,begin,timed,combos,useCombo,category:v=>{filter=v;show()},add}
})()
