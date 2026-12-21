const travelNotes=(()=>{
 const rewardPage='https://mtr.mastercardservices.com/zh-CH/offers/fc7dff30-d345-4710-9604-b180ed57fd51'
 const terms='https://www.mcomp.com.cn/offerh5/showOfferH5OfferListDetail?offerid=7196'
 const convenience='https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?dataSetId=132&menuSn=929&vcontsId=1597175'
 const airportDirectory='https://www.data.go.kr/data/15119335/fileData.do?recommendDataYn=Y'
 const luggage='https://view.asiae.co.kr/article/2026112416522827652'
 const drinks='https://www.jejudomin.co.kr/news/articleView.html?idxno=300944'
 const cafe='离店前看一眼「반납대 / RETURN」。有回收台和自助标识时，按标识送回杯子和托盘。'
 const bus='开口饮料可能被拒载，上车前尽量喝完，密封杯能否携带请问司机。大箱能否上车取决于车型和拥挤程度。'
 const store='先看店门有没有 Immediate Tax Refund 标识。单笔满 ₩15,000，结账前出示护照，确认哪些商品能即退。退多少看小票。'
 const refund='先问韩元和人民币各能实拿多少，算上手续费和换汇差价。后面用不完韩元，也要把换回人民币的成本算进去。'
 const amount=90000,back=10000
 function reward(){
  return `<section class="mcDeal">
   <small>Olive Young 韩国实体店 · 2026.10.01–12.31</small>
   <h3>万事达卡单笔满 ₩90,000 返 ₩10,000</h3>
   <p>中国大陆发行的指定卡须先激活。每卡限一次，合资格交易完成后 30 天内返原卡。</p>
   <p><b>在店里刷实体卡，选韩元，走万事达网络。</b>网上购买、数字钱包、聚合支付和支付宝或微信绑卡不参与。</p>
   <p>活动页未逐店列名，莲洞店能否返现取决于卡片资格和交易识别。先按原价做预算。</p>
   <a class="primary" href="${rewardPage}" target="_blank" rel="noopener noreferrer">去万事达官网核对并激活</a>
   <div class="smallLinks">${sourceLink(terms,'查看大陆卡条款')}</div>
   <details><summary>怎么判断这单够不够？</summary>
    <p>看用券、即时退税后实际刷卡的单笔金额，不按商品标价凑单。退货或取消可能撤回返现。</p>
    <label>最终刷卡金额（韩元）<input type="number" min="0" step="1" inputmode="numeric" id="mcPaid" placeholder="如 90000"></label>
    <div id="mcResult" class="noteResult" aria-live="polite"></div>
    <small>按 ¥1 ≈ ${won(state.rate)} 试算。只输入金额，无需卡号。不会改动行程预算。</small>
   </details></section>`
 }
 function bindReward(){
  const input=$('mcPaid')
  input.oninput=()=>{
   const v=input.valueAsNumber
   $('mcResult').textContent=input.value===''?'':!input.validity.valid?'请填非负整数。':v<amount?
    '离门槛还差 '+won(amount-v)+'。只买需要的东西，不必为了返现凑单。':
    '达到金额门槛。若符合全部条款，返现后约 '+won(v-back)+'（'+fares.money(v-back)+'），预计省 '+fares.money(back)+'。'
  }
 }
 function payout(){
  pop('退税选哪种币？',`<div class="reference"><p>济州机场人工柜台列有韩元、人民币等方式。以你的退税单和当班柜台可选项为准。</p>
   <p>${refund}</p>
   <form id="refundForm">
    <div class="fields"><label>韩元实退 ₩<input required id="returnWon" type="number" step="1" min="1" inputmode="numeric" placeholder="填退款额"></label>
    <label>人民币实退 ¥<input required id="returnCny" type="number" step="0.01" min="0.01" inputmode="decimal" placeholder="填柜台报价"></label></div>
    <label>参考汇率 · ¥1 可换韩元<input required id="refundRate" type="number" min="1" step="any" inputmode="decimal" value="${state.rate}"></label>
    <button class="primary full">比较两种退款</button><div id="refundResult" class="noteResult" aria-live="polite"></div>
   </form>
   <small>只填退税单上的退款额，不要填购物总额。参考汇率可单独改，不会改变行程预算。</small>
   <div class="smallLinks">${sourceLink(flightLinks.refund,'韩国观光公社退税指南')}${sourceLink('https://www.boc.cn/cn/common/whpj.html','查看参考牌价')}</div>
   <button class="outline full" onclick="airportCard()">济州机场退税和提货顺序</button></div>`)
  $('refundForm').oninput=()=>{$('refundResult').textContent=''}
  $('refundForm').onsubmit=e=>{
   e.preventDefault()
   const krw=$('returnWon').valueAsNumber,cny=$('returnCny').valueAsNumber
   const value=krw/$('refundRate').valueAsNumber,diff=value-cny
   $('refundResult').textContent=won(krw)+' 约合 '+fares.rmb(value)+'。'+(Math.abs(diff)<.005?'两种退款基本相同。':(diff>0?'领韩元':'领人民币')+'折合多 '+fares.rmb(Math.abs(diff))+'。')
  }
 }
 function airportRide(){
  return `<details class="rideRules"><summary>大箱子、咖啡和免费接送</summary>
    <p>你们住在新济州莲洞，酒店地址本身不能证明含免费接送。先看订单是否写明机场、人数、预约时限和行李额度，没确认就保留车费。</p>
    <p>济州市内公交通常以 20 英寸及以下登机箱为参考。带大箱或遇到拥挤的低地板车，建议直接打车。跨区游玩先把大箱寄存在酒店。</p>
    <p>${bus}</p><div class="smallLinks">${sourceLink(luggage,'济州公交部门受访说明')}${sourceLink(drinks,'济州当地乘车报道')}<a href="tel:+82647205000">酒店前台 064-720-5000</a></div>
   </details>`
 }
 function forPlace(p){
  if(p.id==='olive')return `<button class="afterLink" onclick="homeUI.offers()">万事达满 ₩90,000 返 ₩10,000 <b>先激活</b></button>`
  if(p.id==='market')return `<details><summary>便利店结账前，先看退税标识</summary><p>${store} 酒店楼下这家是否参与待确认。</p>${sourceLink(convenience,'查看便利店即退说明')}</details>`
  if(p.cat==='咖啡')return `<details><summary>离店和搭公交的小提醒</summary><p>${cafe}</p><p>${bus}</p>${sourceLink(drinks,'当地乘车报道')}</details>`
  if(p.id==='shilla'||p.id==='lotte')return '<button class="afterLink" onclick="priceTool()">跟 Olive Young 比同款实付价 <b>算单价</b></button>'
  return ''
 }
 function forJourney(row){
  const ride=row.leg.kind==='bus'||row.item.mode==='coach'?`<small>${bus}</small>`:''
  return ride+forPlace(row.p)
 }
 function airportShopping(){
  return `<section><b>补货美妆尽量在 27 日完成</b><p>机场商户名录把 Olive Young 列在国内线一层。你们从国际线离境，别把它当作安检后的补货点。先值机、办退税和提货，再看还剩多少时间。</p><div class="smallLinks">${sourceLink(airportDirectory,'韩国机场公社商户名录')}</div></section>`
 }
 function beaches(date,wake){
  const t=minutes(wake)+45
  const options=[
   ['hyeop','西岸 · 挟才','想拍白沙和飞扬岛，接着去涯月喝咖啡。跟金陵相邻，时间紧选一处即可。',5],
   ['ham','东北 · 咸德','想少坐车又想看浅海和栈桥，选咸德。可以顺路进 Delmoondo 喝咖啡。',null],
   ['woljeong','东岸 · 月汀里','想看风车、在海边咖啡馆坐一会儿，跟平岱鲍鱼饭放同一天。',8],
   ['jeol','牛岛 · 黑沙滩','适合想坐船、看黑岩海崖的那天。含候船和岛内接驳，先确认能返航。',0]
  ]
  pop('海边留哪一处？',`<div class="reference"><p>${dates[date]}，按 ${clock(t)} 离开酒店比较。时间和金额为双人单程估算，只算到海边，未含回程、餐饮与购物。</p>`+options.map(([id,title,note,route])=>{
   const p=P[id]
   const draft={start:clock(t),items:id==='jeol'?buildList('port/0 udo/10 jeol/25'):[make(id)],endMode:'auto'}
   const day=calc(draft,date,state)
   const outbound=day.rows.slice(0,-1),last=outbound.at(-1),fee=outbound.reduce((v,x)=>v+x.leg.fee,0)
   const img=photographs[id]?.file||pics[mapBy[id]]
   const boatNote=id==='jeol'&&wake==='09:30'?' 这个起床时间返程余量较少，建议改看本岛海滩。':''
   return `<section class="coastChoice"><div><img loading="lazy" src="${img}" alt="${esc(p.name)}"><div><b>${title}</b><br>${id==='jeol'?'车船':'打车'} ${fares.duration(last.arr-t)} · ${fares.money(fee)}</div></div><p>${note}${boatNote}</p><div class="smallLinks"><button onclick="detailsFor('${id}')">看地点资料</button>${route===null?'<button onclick="travelNotes.findHam('+date+')">在当天选咸德</button>':'<button onclick="dayPicker.open('+route+')">看整日方案</button>'}</div></section>`
  }).join('')+'</div>')
 }
 function findHam(i){
  modal.close()
  setDay(i)
  $('placeSearch').value='咸德海水浴场'
  homeUI.search($('placeSearch').value)
  $('placeFind').scrollIntoView()
 }
 return {beaches,findHam,reward,bindReward,payout,airportRide,forPlace,forJourney,airportShopping,store,convenience,refund}
})()
