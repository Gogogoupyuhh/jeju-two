// Shared quick references. The homepage and the travel view open the same content.
const pocket=(()=>{
 const shortcuts={
  card:['万事达激活与购物优惠','homeUI.offers()'],
  tap:['行李与饮料乘车提醒','pocket.transfer(1)'],
  visa:['免签与签证提醒','pocket.entry()'],
  paper:['查看酒店韩文地址',"driver('hotel')"],
  hotel:['给司机看酒店地址',"driver('hotel')"],
  pudong:['比较三种去浦东的走法','pocket.transfer(0)'],
  carrier:['浦东出发流程','pocket.transfer(0)'],
  emergency:['拨号与应急处理','pocket.help()'],
  translate:['打开中韩对照','phrases()'],
  arrival:['从机场到酒店','pocket.transfer(1)'],
  airportbus:['365 路站台与回程','pocket.transfer(1)'],
  port:['去城山港的两种换乘走法','pocket.harbor()'],
  sailing:['问船、船期与停航备选','pocket.ferry()'],
  returnport:['回程码头与环岛巴士','pocket.ferry()'],
  shop:['购物优惠与比价','homeUI.offers()'],
  ridehome:['酒店去机场','pocket.transfer(2)'],
  home:['浦东落地后回家','pocket.transfer(3)'],
  pickup:['提货位置与时间','airportCard()'],
  inspection:['查看退税与托运顺序','airportCard()'],
  refund:['比较退款币种','travelNotes.payout()']
 }
 function linkFor(id){
  const action=shortcuts[id]
  return action?`<button class="link" onclick="${action[1]}">${action[0]}</button>`:''
 }
 function entry(){
  pop('直飞济州 · 入境核对',`<div class="reference">
    <h3>两本普通护照，上海直飞济州</h3><p>${textFor('visa')} 曾有拒签、拒绝入境或逾期记录，出发前联系领馆核实。已有韩国单次签证时，也要确认入境是否会用掉这次签证。</p>
    <h3>12 月 25 日 · 纸质入境卡</h3><p>${textFor('paper')} 随手备好护照、航班号、酒店地址和返程订单。</p>
    <p>走外国人通道，按现场要求采集指纹和照片，如实说明旅游安排。入境后取行李，按需申报。是否放行由入境审查官决定。</p>
    <button class="outline full" onclick="driver('hotel')">酒店韩文地址</button>
    <div class="smallLinks">${sourceFor('visa')}${sourceFor('paper')}${sourceLink('https://overseas.mofa.go.kr/cn-shanghai-zh/brd/m_492/view.do?seq=760820','单次签证提醒')}</div>
   </div>`)
 }
 const tasks=new Map(tripPrep.flatMap(g=>g.items).map(t=>[t.id,t]))
 const textFor=id=>esc(tasks.get(id).detail)
 const sourceFor=id=>sourceLink(tasks.get(id).url,tasks.get(id).source)
 function transfer(section){
  const names=['去浦东','到酒店','去济州机场','回上海']
  const phase=section<2?0:3
  const day=report.days[phase]
  const sh=day.sh
  const timing=[
   `<b>${state.home} 出门 · ${clock(minutes(state.home)+sh[1])} 预计到浦东</b><p>已选${sh[0]}，两人约 ${yuan(sh[2])}。15:10 起飞，目标 12:10 前到国际出发大厅。</p>`,
   `<b>17:45 落地 · ${state.plans[state.k].days[0].start} 计划出机场</b><p>${textFor('arrival')}</p>`,
   `<b>${state.plans[state.k].days[3].start} 退房 · ${clock(day.t)} 预计到机场</b><p>11:35 起飞，建议 08:35 前到三层国际出发厅。遇到雨雪或有多笔退税，再提前半小时。</p>`,
   `<b>12:10 抵达上海 · ${clock(795+sh[1])} 预计到家</b><p>按上海时间，预计 13:15 从到达厅出发。已选${sh[0]}，两人约 ${yuan(sh[2])}。</p>`
  ][section]
  let body
  if(section===0||section===3){
   const outbound=section===0
   const ways=outbound?[
    '按机票上的 T1 或 T2 叫车，行李多时少换乘。遇到高峰或雨雪提早出门。',
    '先打车到三林南站，乘市域机场线往浦东1号2号航站楼方向，预留换乘和找柜台的时间。可用 Metro 大都会乘车码。',
    '8 号线往市光路方向，在人民广场换乘开往浦东机场的 2 号线。换乘步行较多。'
   ]:[
    '取完行李，按网约车平台指引到对应上车区。',
    '坐市域机场线往虹桥 2 号航站楼方向，确认停靠三林南，再换出租车回家。',
    '乘 2 号线到人民广场，再转 8 号线往沈杜公路方向，到住处附近下车。'
   ]
   body=`<p>按闵行区出发或返回估算，费用为两人合计。</p>${ways.map((way,i)=>`<section><b>${shOptions[i][0]} · ${shOptions[i][1]} 分 · ${yuan(shOptions[i][2])}${i===state.sh[+!outbound]?'（当前）':''}</b><p>${way}</p></section>`).join('')}
   <section>${outbound?'<b>到浦东后</b><p>看航显找承运航司柜台，办值机和托运，收好行李条。按指示过海关、边检和安检。卫星厅另留捷运时间，争取 14:10 前到登机口，以登机牌为准。</p>':'<b>取行李时</b><p>入境、取箱、过海关。如有破损或遗失，在离开行李提取区前拿行李条到航司柜台登记。</p>'}</section>
   <div class="smallLinks">${sourceLink('https://www.shanghaiairport.com/pudong/dmjt/index.html','浦东机场交通')}${sourceLink('https://www.shhqcbd.gov.cn/ywdt/mtjj/627749048553541.html','机场线票价')}${sourceLink('https://jtw.sh.gov.cn/xwfb2/20241226/a5c8290243d047b7b8d0d078e332708f.html','乘车说明')}</div>`
  }else{
   const arrival=section===1
   body=`<section><b>出租车 · 约 20 分钟</b><p>${arrival?'按 1 层出租车标识排队，上车出示酒店韩文地址。':'请酒店前台叫车，目的地选济州机场国际出发层。'} 两人同车估 ₩6,000–10,000，候车时间另留。</p>
    <button class="outline full" onclick="driver('${arrival?'hotel':'cju'}')">给司机看${arrival?'酒店地址':'机场名称'}</button></section>
    <section><b>365 路 · 含等车和步行约 40 分钟</b><p>${arrival?'到达层 5 号门外找 ⑥ 站台（노형·연동），坐往 제주한라대학교 方向的车。在 은남동 下车，步行去酒店。':'在 은남동 站找往 도호동、제주국제공항 方向的一侧，确认途经济州机场，在 제주국제공항 下车，上三层。'}</p><p>刷卡两人约 ₩2,300。核对现场站台、方向与到站时间。</p></section>
    ${travelNotes.airportRide()}
    <div class="smallLinks">${sourceFor('hotel')}${sourceFor('airportbus')}${sourceLink('https://www.airport.co.kr/jeju/cms/frCon/index.do?CONTENTS_NO=1&MENU_ID=140','机场公交线路')}</div>
    ${arrival?'<button class="outline full" onclick="pocket.entry()">入境手续</button>':'<button class="outline full" onclick="airportCard()">退税和提货顺序</button>'}`
  }
  pop('机场交通',`<div class="transitNav">${names.map((n,i)=>`<button aria-pressed="${i===section}" onclick="pocket.transfer(${i})">${n}</button>`).join('')}</div><div class="wave">${timing}</div>
    <div class="reference">${body}</div><button class="primary full" onclick="modal.close();setDay(${phase});editInPlan()">调整这天的时间与交通</button>`)
 }
 function harbor(date=idx===2?2:1){
  pop('酒店到城山港',`<div class="reference">
   <p>以下为参考班次。先核实当天往返都通航，再选出发方式。</p>
   <section><b>经济州巴士总站 · 211 或 212 路</b><p>07:05 从酒店打车到 제주버스터미널。参考 07:45 的 212 路，09:05 到城山港。错过可查 08:20 的 211 路。接驳打车预留 20–25 分钟，双人普通车费估 ₩2,300，打车另计。</p></section>
   <section><b>经济州机场 · 111 路</b><p>07:20 打车去机场到达层，找 ① 站台往城山的 111 路。参考 08:00 出发，09:26 抵达终点 성산포항 종합여객터미널。预留 35 分钟买票候船，按半点估算可接 10:30 的船。</p><p>往返都别把城山日出峰入口当作码头。回程可查城山港 16:05、16:50、18:00、19:00 发往机场的车，再换短途车。</p></section>
   <div class="smallLinks">${sourceLink('https://bus.jeju.go.kr/mobile/schedule/detailSchedule?scheduleId=2302','总站去程')}${sourceLink('https://bus.jeju.go.kr/mobile/schedule/detailSchedule?scheduleId=2303','总站回程')}${sourceFor('port')}${sourceLink('https://bus.jeju.go.kr/mobile/schedule/detailSchedule?scheduleId=1976','111 回程')}</div>
   <button class="primary full" onclick="ferryCard(${date})">看船况和环岛交通</button></div>`)
 }
 function ferry(){
  const booked=report.days.findIndex((d,i)=>[1,2].includes(i)&&d.rows.some(r=>r.leg.ship))
  ferryCard([1,2].includes(idx)?idx:booked===2?2:1)
 }
 function help(){
  pop('紧急求助',`<div class="reference">
   <div class="callGrid"><a href="tel:112">报警 <b>112</b></a><a href="tel:119">急救消防 <b>119</b></a><a href="tel:1330">旅游咨询 <b>1330</b></a><a href="tel:1345">出入境 <b>1345</b></a></div>
   <div class="wave"><b lang="ko">중국어 통역 부탁드립니다.</b><p>请提供中文翻译。接通后报出地图上的韩文地址。</p></div>
   <p>酒店前台　${phone('064-720-5000')}</p>
   <p>中国驻济州总领馆　${phone('064-722-8802')}</p>
   <p>全球领保热线　<a href="tel:+861012308">+86 10 12308</a></p>
   <section><b>护照遗失</b><p>向当地警方报案，联系总领馆咨询补办旅行证件。</p></section>
   <section><b>航班取消或延误</b><p>找承运航司确认改签，保留航变证明和收据。如果改经韩国本土，先核实入境资格。晚到记得通知酒店。</p></section>
   <div class="smallLinks">${sourceFor('emergency')}${sourceLink('https://jeju.china-consulate.gov.cn/chn/lsfw/lsbh/lstx/202606/t20260605_11938282.htm','领事提醒')}</div></div>`)
 }
 function library(){
  pop('随身资料',`<div class="reference">
   <div class="grid2"><button class="outline" onclick="pocket.transfer(${idx===3?2:0})">机场交通</button><button class="outline" onclick="pocket.ferry()">牛岛船况</button>
   <button class="outline" onclick="airportCard()">退税与提货</button><button class="outline" onclick="phrases()">中韩对照</button>
   <button class="outline" onclick="homeUI.offers()">购物优惠</button><button class="outline" onclick="pocket.help()">紧急求助</button></div>
   <section><b>离线参考</b><p>出门前保存一份。文件是固定版本，不会跟着你们的修改变化。</p>
    <div class="dayTools"><a href="./guide.pdf">随身 PDF</a><button onclick="imageView()">手册长图</button><a href="./read.html">轻量阅读</a></div></section>
   <button class="primary full" onclick="sendPic([0,1,2,3])">保存当前行程长图</button>
   <button class="link" onclick="pocket.sources()">估算方式、来源和照片授权</button></div>`)
 }
 function sources(){
  const all=[...credits,...Object.values(photographs)]
  pop('资料与授权',`<div class="reference"><p>入境和海况资料于 12 月 21 日整理，公交与提货信息以当天公告为准。各项原文链接在对应清单、路线和地点详情内。</p>
   <details open><summary>时间与费用怎么算</summary>
    <p>按两人、当地时间和自设汇率计算，当前 ¥1 ≈ ${won(state.rate)}。额外购物和已填到各站的消费请勿重复计算。</p>
    <p>路程按直线距离的 1.31–1.39 倍估算。步行按约 4 公里每小时，长途出租车按约 43 公里每小时并留叫车时间，公交包含候车换乘。航班、天气、营业时间和通航情况请临行复核。</p>
    <p>上岛前留 35 分钟，离岛前留 20 分钟，再按半小时估算衔接。船程约 15 分钟，返航时间以码头为准。</p>
    <div class="smallLinks">${sourceLink('https://bus.jeju.go.kr/publicTrafficInformation/taxiInfo','出租车运价')}${sourceLink('https://bus.jeju.go.kr/publicTrafficInformation/generalBusSchedule','公交票价')}${sourceLink('https://kr.lauttainfo.com/seongsanpo-udo/','船期参考')}${sourceLink('https://www.timeanddate.com/sun/south-korea/jeju?month=12&year=2026','日出日落')}</div></details>
   <details><summary>地图与照片 · ${all.length} 张</summary><p>地图连线只表示方向。${sourceLink('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors')} · ${sourceLink('https://github.com/southkorea/southkorea-maps','岛形数据 KOSTAT 2013')} · ${sourceLink('https://leafletjs.com/','Leaflet')}</p>
    <p>图片拍摄季节各异，部分作了压缩或取景裁切，沿用原许可。店铺周边、示意图与实拍按图注区分。</p>
    ${all.map(c=>`<p>${sourceLink(esc(c.url),esc(c.title||c.caption))} · ${esc(c.by||c.credit)} · ${sourceLink(esc(c.terms),esc(c.license))} ${c.source?sourceLink(esc(c.source),'原站'):''}</p>`).join('')}</details>
   <div class="smallLinks"><a href="sources.html">短片音乐与镜头</a><button onclick="pocket.library()">随身资料</button></div></div>`)
 }
 return {linkFor,entry,transfer,harbor,ferry,help,library,sources}
})()
