const placeRefs = {
  hotpot: {url:'https://you.ctrip.com/travels/jejuisland297/4094461.html',source:'携程游记',note:'作者提到饭点排队久、分量大。看菜品和排队体验即可，旧文地址已不同，请按下方旅游局资料找本店。'},
  hotel: {"url":"https://hotels.ctrip.com/hotels/8038735.html","source":"携程住客点评","note":"住客提到从酒店去宝健路吃饭方便，抵达当晚先放好行李再步行找晚餐。"},
  cju: {"url":"https://you.ctrip.com/travels/SouthKorea100042/4043828.html","source":"携程游记","note":"游记提到机场称重和免税取货，回程给两件事分别留时间，取货位置以凭证为准。"},
  port: {"url":"https://hk.trip.com/moments/detail/jeju-city-1446512-151650599","source":"Trip.com游记","note":"城山浦出发的船可能靠牛岛两个不同的港，买票时把回程港名和末班时间一起拍下来。"},
  udo: {"url":"https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=15155","source":"韩国旅游发展局","note":"城山到天津港的船程约一刻钟，排队、买票和候船时间要另算。"},
  market: {"url":"https://hk.trip.com/hotels/jeju-hotel-detail-8038735/air-city-hotel-jeju/","source":"Trip.com住客点评","note":"住客提到楼下有 7-Eleven，回酒店时就能补水和买明早的便携早餐。"},
  buffet: {"url":"https://hotels.ctrip.com/hotels/8038735.html","source":"携程酒店","note":"酒店资料列有收费自助早餐，若要赶去城山港，先算好吃完再出门的时间。"},
  soup: {"url":"https://www.visitjeju.net/cn/detail/view?contentsid=CNTS_000000000020974","source":"济州旅游官网","note":"总店主打牛肉醒酒汤，早上就有客人排队，想慢慢吃顿热早饭再来。"},
  rice: {"url":"https://sg.trip.com/moments/detail/jeju-city-1446512-11490281?locale=zh-SG","source":"Trip.com食记","note":"饭卷用鲍鱼内脏拌饭，配鸡蛋和海苔，喜欢浓一点的口味可以另点拌鱿鱼。"},
  noodle: {"url":"https://sg.trip.com/moments/poi-city-58257426/","source":"Trip.com食记","note":"游客把汤面和辣拌面放在一起试，怕辣的那位可以先选普通猪肉汤面。"},
  gas: {"url":"https://www.visitjeju.net/cn/detail/view?contentsid=CNTS_000000000018307&menuId=DOM_000001818000000000","source":"济州旅游官网","note":"除了汤面还有切片白煮猪肉，若后面要赶日出峰，先问等位时间再决定要不要加菜。"},
  udon: {"url":"https://world.nol.com/zh-CN/pois/ff2c9359-cb44-450c-aa0d-42268955ff28","source":"NOL中文指南","note":"这家海景餐厅在牛岛海岸路 814 号，适合逛下高水洞时吃午饭，别留到返航前才去。"},
  uni: {"url":"https://world.nol.com/zh-CN/content/pois/5c5ccc54-60b0-43d9-b5f4-0d560b680096","source":"NOL中文指南","note":"想喝热汤可以选海胆海带汤，店里有午休，下午到先核对下一轮开餐时间。"},
  sea: {"url":"https://www.visitjeju.net/cn/detail/view?contentsid=CNTS_000000000000991","source":"济州旅游官网","note":"同一家能吃到鲍鱼粥和水拌生鱼片，海边吹完风想吃热的就选粥。"},
  black: {"url":"https://tw.trip.com/moments/poi-sukseongdu-jeju-main-branch-151620776/","source":"Trip.com食记","note":"有食客提到店员会帮烤，晚到时部分肉品已售完，取号时可以顺便问清还有哪些部位。"},
  pork: {"url":"https://lilytogo.com/post-45560649/","source":"Lily探店","note":"本店食记里双人份黑猪肉有 600 克，两个人先看当日菜单的份量再加主食。"},
  fish: {"url":"https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=53053","source":"韩国旅游发展局","note":"这家乡土菜馆主打炖带鱼，连吃两顿烤肉后想换口味可以来这里。"},
  cafe: {"url":"https://www.visitjeju.net/cn/detail/view?contentsid=CNTS_000000000018299&menuId=DOM_700000000010799","source":"济州旅游官网","note":"室内也能看西边海面，若两人都没吃午饭，三层餐盘比单点甜品更合适。"},
  ice: {"url":"https://chinese.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=58890","source":"韩国旅游发展局","note":"除了花生冰淇淋还有花生奶油拿铁，两人可以各点一种试试。"},
  del: {"url":"https://tw.trip.com/restaurant/south-korea/jeju-city/detail/cafe-delmoondo-31337635/","source":"Trip.com点评","note":"有人觉得价格偏高，但看海的位置好，风大时先找二楼海景座再去点单。"},
  bread: {"url":"https://rockpin.ai/zh-tw/%E6%BF%9F%E5%B7%9E/%E5%92%96%E5%95%A1%E5%BB%B3/a-la-papa","source":"Rockpin中文指南","note":"想尝红茶牛奶果酱可以配盐面包，赶早到店时部分吐司可能还没出炉。"},
  olive: {"url":"https://chinese.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=211306","source":"韩国旅游发展局","note":"新光路 21 号这家列有现场和事后两种退税方式，结账时先看小票上是否已扣税。"},
  shilla: {"url":"https://hk.trip.com/blog/jeju-shoppingmall-sights/","source":"Trip.com购物指南","note":"以美妆为主可以先看化妆品楼层，攻略中的折扣只作参考，比较时用当天柜台实付价。"},
  lotte: {"url":"https://hk.trip.com/moments/poi-lotte-duty-free-shopjeju-downtown-store-148432045/","source":"Trip.com游记","note":"认准道令路 83 号的市区店，和宝健路顺路逛，化妆品套装先换算到每件再比价。"},
  nuwemaru: {"url":"https://you.ctrip.com/sight/jejucity1446512/132736.html","source":"携程点评","note":"步行街附近有多家 Olive Young，若某个色号售罄，可请店员帮查相邻门店。"},
  dong: {"url":"https://you.ctrip.com/travels/100042/4043828.html","source":"携程游记","note":"市场分成水产、果蔬和小吃等区域，岔路多，两人分开逛之前先拍下集合的门号。"},
  daiso: {"url":"https://world.nol.com/zh-CN/pois/20357a00-1a85-44ef-bfb6-2fb2a7eeac1c","source":"NOL中文指南","note":"这家在观德路 68 号，逛东门市场时顺路补旅行小物，记得核对门店名。"},
  innis: {"url":"https://chinese.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?menuSn=351&vcontsId=194259","source":"韩国旅游发展局","note":"这里有可购买的手工皂材料包，想亲手做一份纪念品，可以先问当天能否现场体验。"},
  osulloc: {"url":"https://you.ctrip.com/sight/seogwipo14755/63556.html","source":"携程点评","note":"茶田拍照和茶屋点心可以随兴安排，想上品茶课则要先查预约与费用。"},
  aewol: {"url":"https://hk.trip.com/blog/jejuisland-itinerary-3days","source":"Trip.com攻略","note":"约 1.2 公里的汉潭散步路沿途能看黑色玄武岩和海水，留一段路给两人边走边拍。"},
  ham: {"url":"https://you.ctrip.com/sight/jejucity1446512/77208.html","source":"携程点评","note":"西侧栈桥适合看海水的颜色层次，沿岸餐饮集中，天冷时容易找到室内歇脚处。"},
  peak: {"url":"https://you.ctrip.com/sight/seogwipo14755/13475.html","source":"携程点评","note":"登顶主要看火山口，台阶多且山风大，若只想拍山体轮廓可以留在山脚。"},
  seop: {"url":"https://you.ctrip.com/travels/JejuIsland297/3941514.html","source":"携程游记","note":"有游客觉得冬季的影视取景点看头有限，赶时间就把重点放在临海礁石和海岸步道。"},
  forest: {"url":"https://www.visitjeju.net/cn/detail/view?contentsid=CONT_000000000500270&menuId=DOM_000001917002000000","source":"济州旅游官网","note":"A 线约 2.2 公里，通常走 40 至 60 分钟，想避开 B 线的碎石路可以选它。"},
  aqua: {"url":"https://you.ctrip.com/sight/seogwipo14755/1407670.html","source":"携程点评","note":"主水槽和海底隧道都值得停留，想看喂食或表演就按当天场次安排顺序。"},
  beach: {"url":"https://you.ctrip.com/travels/jejuisland297/4092711.html","source":"携程游记","note":"白色滩面和蓝色海水的反差最上镜，阳光出来时从岸边拍一张广角合照。"},
  gwang: {"url":"https://www.visitjeju.net/cn/detail/view?contentsid=CONT_000000000500673","source":"济州旅游官网","note":"中文资料也写作「下古水洞」，这里的浅滩和细沙适合散步，与西滨白沙的颗粒滩很不同。"},
  jeol: {"url":"https://you.ctrip.com/travels/jejuisland297/4092696.html","source":"携程游记","note":"黑沙滩就在牛头峰下，站在高处可以把黑色沙岸和崖壁一起拍进画面。"},
  bong: {"url":"https://you.ctrip.com/travels/jejuisland297/4092711.html","source":"携程游记","note":"山顶白灯塔附近能俯看全岛，若云雾遮住远景，可以省下爬坡时间留给海边。"},
  dragon: {"url":"https://you.ctrip.com/travels/jejuisland297/3942328.html","source":"携程游记","note":"这里主要看黑色礁岩的龙头轮廓，适合作为沿海散步时的短停。"},
  yong: {"url":"https://hk.trip.com/moments/detail/jeju-1446512-121624987/","source":"Trip.com游记","note":"从吊桥上能同时看到峡谷岩壁和入海口，和龙头岩一起走最顺路。"},
  arb: {"url":"https://you.ctrip.com/travels/JejuIsland297/1545365.html","source":"携程游记","note":"除了户外树径还有温室，冷天可以先向入口工作人员确认当天开放的室内展区。"},
  dodu: {"url":"https://you.ctrip.com/travels/JejuIsland297/3942328.html","source":"携程游记","note":"彩色石墩是这段海岸路的拍照重点，挑一小段拍摄就能接着去看小马灯塔。"},
  iho: {"url":"https://you.ctrip.com/travels/JejuIsland297/3942328.html","source":"携程游记","note":"冬季海滩偏冷清，时间有限可以优先拍防波堤上的小马灯塔。"},
  rain: {"url":"https://you.ctrip.com/travels/JejuIsland297/1545365.html","source":"携程游记","note":"馆内同时展示岛上民俗和自然史，适合天气不好时用一站了解两类展览。"}
};

const shopOffers = [
  {
    "title": "新罗济州店 · 打车收据换 ₩10,000 购物金",
    "detail": "2026 年 12 月 25–28 日在活动期内。满 14 岁的自由行会员凭当天单程到店的出租车收据，到一楼服务台办理。每本护照每月一次，限当天本店使用，部分品牌及烟酒除外。两人同车先问一张收据可领几份，活动可能提前结束。",
    "url": "https://www.shilladfs.com/comm/kr/en/eventView?event_id=1970",
    "source": "新罗免税店官网"
  },
  {
    "title": "Olive Young · 银联指定门店立减 10%",
    "detail": "2026 年 12 月 25–28 日在活动期内，限名单内 137 店，莲洞店参与情况待确认。先从活动页查门店并报名，用韩国境外发行的 62 开头银联卡刷卡或手机闪付，最高减 ₩5,000。每卡每人限一次，名额有限，部分品牌除外。",
    "url": "https://www.unionpayintl.com/cardholderServ/serviceCenter/merchant/1243516533129?type=1",
    "source": "银联国际官网"
  },
  {
    "title": "乐天济州店 · 广发银联信用卡高额消费返现",
    "detail": "2026 年 12 月 25–28 日在活动期内。须先报名，持指定广发银联信用卡走银联线下支付。当月指定商户累计超过人民币 1 万元的部分才有机会返 10%，每卡每月上限 200 元，名额有限。预算未达门槛就跳过。",
    "url": "https://www.unionpayintl.com/cardholderServ/serviceCenter/merchant/1194632247155?type=1",
    "source": "银联国际官网"
  }
];
