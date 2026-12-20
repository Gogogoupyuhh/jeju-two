const tripPrep = [
  {
    name: '证件与入境',
    items: [
      { id: 'passport', title: '检查两本护照', detail: '按两人都持中国普通护照安排。逐本查有效期、破损和证件号，对照机票核准姓名拼音。', urgent: true },
      { id: 'visa', title: '确认上海与济州直飞往返', detail: '符合条件的游客可免签停留最多 30 天，限济州道。若改经首尔或釜山入境，接受改签前先核实签证。', urgent: true, url: 'https://overseas.mofa.go.kr/cn-shenyang-zh/brd/m_572/view.do?seq=714963', source: '韩国驻沈阳总领馆' },
      { id: 'paper', title: '12 月 25 日各填一张纸质入境卡', detail: '电子系统公告维护期为 2026/12/14 至 2027/1/6。带笔，在机上或落地后领表，各自填写签名。出发前再看公告。', urgent: true, url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=177&vcontsId=1660126', source: '韩国观光公社中文公告' },
      { id: 'quarantine', title: '按近期行程核对健康申报', detail: '上海未列入本季重点区。到过或经停江苏、安徽等重点区，或到过一般检疫区且有疑似症状，入境须交 Q-CODE 或健康调查表。', urgent: true, url: 'https://www.kdca.go.kr/bbs/kdca/50/309849/download.do#page=1', source: '韩国疾管厅中文名单' },
      { id: 'keta', title: '认准官方入境手续', detail: '按本次护照和直飞济州免签行程，无需另办 K-ETA。遇到收费代填页面，别上传护照或付款。', url: 'https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251&locale=EN', source: '韩国 K-ETA 官网' },
      { id: 'documents', title: '两部手机各存一份入境材料', detail: '下载 28 日返程机票、三晚酒店订单和四天行程，断网也能打开。入境时如实说明旅游安排，放行由边检决定。', url: 'https://cs.mfa.gov.cn/lgk1/202303/t20230329_11050798.shtml', source: '中国领事服务网' },
      { id: 'hotel', title: '存好济州航空城酒店地址', detail: 'Hotel Air City Jeju · 56 Sammu-ro, Jeju-si · 064-720-5000。填表可照抄，给司机看 호텔에어시티제주，제주시 삼무로 56。', url: 'https://www.hotelaircityjeju.com/homepage/CHN/index/index', source: '酒店中文官网' }
    ]
  },
  {
    name: '航班与保险',
    items: [
      { id: 'flights', title: '核对两程航班和当地时间', detail: '12/25 浦东 15:10 → 济州 17:45，12/28 济州 11:35 → 浦东 12:10。韩国快一小时，以最新客票为准。', urgent: true },
      { id: 'carrier', title: '查承运航司的值机截止时间', detail: '按实际航班号查浦东 T1 或 T2、两程截载和登机时间。打开航变通知，出门前再看一次。', url: 'https://www.shanghaiairport.com/ensh/flights/', source: '上海机场航班动态' },
      { id: 'baggage', title: '逐人查往返行李额度', detail: '分别记下手提和托运的件数、尺寸、重量。给回程购物留余量，缺额度先查预购价。' },
      { id: 'insurance', title: '核对两人的旅行保险', detail: '确认保障覆盖 25 至 28 日，查看境外医疗、航班延误和取消条款，保存保单与救援电话。' },
      { id: 'emergency', title: '把应急电话存到两部手机', detail: '韩国报警 112，急救消防 119，旅游咨询 1330。中国驻济州总领馆领保电话 +82-64-722-8802。', url: 'https://jeju.china-consulate.gov.cn/lsfw/lxwm/202608/t20260813_12003818.htm', source: '中国驻济州总领馆' },
      { id: 'pudong', title: '倒推 25 日去浦东的出门时间', detail: '建议 12:10 前到国际出发大厅。按当天路况预留换乘、找柜台的时间，若在卫星厅登机再留捷运时间。' }
    ]
  },
  {
    name: '支付与 App',
    items: [
      { id: 'card', title: '准备一张境外可用的实体卡', detail: '查境外消费开关、额度和手续费。两人分开放卡，遇到店家不收扫码支付时可直接刷卡。' },
      { id: 'cash', title: '换些小面额韩元', detail: '到银行或正规兑换点换汇，分出买交通卡、充值、坐船和临时打车的钱，避免私下换汇。' },
      { id: 'data', title: '安排两部手机的韩国流量', detail: '分别选漫游包或当地上网卡，确认生效时间覆盖四天。买 eSIM 前先查手机型号是否支持。' },
      { id: 'sms', title: '保留国内号码接收验证码', detail: '向运营商确认国际漫游和短信接收。用当地卡上网时，把移动数据指定给当地卡。' },
      { id: 'maps', title: '在 NAVER 地图收藏目的地', detail: '切到中文，存好酒店、机场、城山浦港和预订餐厅，截下韩文站名和步行路线。', url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1590038', source: '韩国观光公社交通 App 指南' },
      { id: 'taxi', title: '提前登录 k.ride', detail: '确认能选付款方式，试搜酒店地址时停在确认叫车前。叫不到车可请前台帮忙。' },
      { id: 'translate', title: '试一次韩文拍照翻译', detail: '用 Papago 或惯用翻译工具试读韩文菜单，另存酒店地址和食物过敏提示，方便直接出示。' }
    ]
  },
  {
    name: '穿搭与行李',
    items: [
      { id: 'battery', title: '把充电宝放进随身包', detail: '建议每人只带一个标识清晰、未召回且不超过 100 Wh 的充电宝。端口绝缘，严禁托运，机上全程收好不用。', urgent: true, url: 'https://www.caac.gov.cn/PHONE/SY/HLFW/GLZN/KP/', source: '中国民航局乘机指南' },
      { id: 'liquid', title: '分装随身洗护用品', detail: '液体、凝胶和喷雾每件容器不超过 100 mL，每人装进一个不超过 1 L 的透明可封袋。大瓶按航司规定托运。', url: 'https://www.caac.gov.cn/PHONE/SY/HLFW/GLZN/', source: '中国民航局' },
      { id: 'food', title: '检查两人的零食袋', detail: '肉干、香肠、肉松和鲜果留在家里。携带应申报物品时，入境主动向检疫或海关人员申报。', url: 'https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?cntntsId=5480&mi=10784', source: '韩国海关检疫清单' },
      { id: 'medicine', title: '核对自用药成分', detail: '处方药保留原包装和处方。涉及韩国管制成分，先向韩国食品医药品安全处核实携带许可。', url: 'https://www.mfds.go.kr/brd/m_74/view.do?seq=43906', source: '韩国食品医药品安全处' },
      { id: 'base', title: '带贴身保暖衣', detail: '海边风大，内层选透气快干的，室内有暖气时方便减衣。' },
      { id: 'mid', title: '备抓绒或薄羽绒', detail: '放在防风外套里面，等车、候船时保暖。' },
      { id: 'coat', title: '带帽防风防水外套', detail: '外层挡海风和雨雪，上船前把帽绳收好。' },
      { id: 'scarf', title: '围巾或保暖脖套', detail: '海边散步和候船时遮住颈部。' },
      { id: 'gloves', title: '两人各带一双手套', detail: '要用手机导航和拍照，触屏手套更方便。' },
      { id: 'shoes', title: '穿走惯的防滑鞋', detail: '鞋底抓地要稳。雨雪天远离结冰台阶和湿滑礁石。' },
      { id: 'socks', title: '随身放一双干袜子', detail: '每人各一双，用密封袋防潮，鞋袜湿了及时更换。' },
      { id: 'raincoat', title: '装好轻便雨衣', detail: '岛上风大，雨伞容易翻。雨衣放在背包外袋。' },
      { id: 'change', title: '按三晚备换洗衣物', detail: '各带贴身换洗衣物和睡衣，留出回程购物空间。' },
      { id: 'brush', title: '自带牙刷和牙膏', detail: '别依赖酒店提供。随身携带的牙膏放进液体袋。' },
      { id: 'charger', title: '装好充电器', detail: '核对手机、手表和相机各自的充电接口。' },
      { id: 'cable', title: '带齐两人的充电线', detail: '在家先试充，常用线放随身包。' },
      { id: 'pen', title: '随身包放一支黑色签字笔', detail: '便于机上填纸质入境卡，乘船时也可用。' },
      { id: 'adapter', title: '装好两圆脚转换插头', detail: '韩国用 220 V、60 Hz。核对充电器铭牌，两人同时充电要留足接口。', url: 'https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140041', source: '韩国观光公社用电指南' }
    ]
  },
  {
    name: '机场与公交',
    items: [
      { id: 'arrival', title: '给首日晚餐留出入境时间', detail: '17:45 落地后，入境、提行李和过海关预留 45–90 分钟。若航班延误，先联系酒店保留房间。' },
      { id: 'tmoney', title: '在便利店各买一张 T-money', detail: '卡费另计，建议先用韩元现金各充 ₩10,000。坐远程急行前查余额，牛岛船票和岛上巴士另备钱。', url: 'https://chinese.visitkorea.or.kr/svc/contents/infoBscView.do?menuSn=479&vcontsId=140878', source: '韩国观光公社交通卡指南' },
      { id: 'airportbus', title: '看清 365 路去酒店的方向', detail: '在机场坐往 제주한라대학교 方向的车，到 은남동 下。站台以现场为准，行李多可直接去出租车候车区。', url: 'https://bus.jeju.go.kr/search/realTimeBusLocation', source: '济州公交实时位置' },
      { id: 'tap', title: '每人用同一张卡上下车', detail: '上车刷卡，到站前按铃，下车再刷。换乘时继续用刚才那张卡，方便结算里程和换乘优惠。' },
      { id: 'service', title: '出发前查假日班次和停运公告', detail: '圣诞节和周末看假日时刻表，确认站牌方向和实时到站。遇风雪绕行，先重查路线再去等车。', url: 'https://bus.jeju.go.kr/', source: '济州公交信息系统' }
    ]
  },
  {
    name: '牛岛与船况',
    items: [
      { id: 'marine', title: '前一晚查城山风浪预报', detail: '选济州东部近海（제주도동부앞바다），同时看去程和下午回程的风浪、警报。次日早晨再查。', url: 'https://www.weather.go.kr/weather/special/special_summer_04.jsp?btmArea=12B10301&midArea=12B10300&topArea=12B30000', source: '韩国气象厅东部近海预报' },
      { id: 'sailing', title: '去码头前问清双向船况', detail: '请酒店前台拨城山浦港 064-782-5671，问去船、回船和末班时间。下午可能停航就留在济州本岛。', urgent: true, url: 'https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_000000000022377&menuId=DOM_000001718000000000', source: '济州观光公社客运站资料' },
      { id: 'fallback', title: '选好停航时的室内去处', detail: '提前收藏市区商场、博物馆或咖啡馆，查圣诞营业时间。遇大风警报，取消临海步道和骑行。' },
      { id: 'port', title: '确认 111 路坐到码头终点', detail: '从机场往城山，认准 성산포항 종합여객터미널。别在前一站日出峰入口提前下车。', url: 'https://bus.jeju.go.kr/mobile/schedule/detailSchedule?scheduleId=1975', source: '济州公交 111 路时刻表' },
      { id: 'ferryid', title: '两人都带护照原件去乘船', detail: '建议提前半小时到港，按现场要求填乘船申报单、出示证件买往返票，保管好回程票。', url: 'https://m.visitjeju.net/en/detail/view?contentsid=CNTS_300000000014703', source: '济州观光公社牛岛指南' },
      { id: 'returnport', title: '拍下回程码头和班次公告', detail: '核对从天津港（천진항）还是下牛木洞港（하우목동항）回城山。建议提前一两班返程，风浪变大就提早走。', urgent: true }
    ]
  },
  {
    name: '购物与退税',
    items: [
      { id: 'shop', title: '结账前确认能否退税', detail: '看 Tax Refund 标志，出示护照。参与门店符合条件的商品单笔满 ₩15,000 可申请，先问能否当场退。', url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=489&vcontsId=248765', source: '韩国观光公社退税指南' },
      { id: 'receipts', title: '把退税单按护照分开收', detail: '未当场退税的购物记得索取退税单，连同小票放好。已即时退税或免税购买的商品不用重复申请。' },
      { id: 'sealed', title: '待退税商品保持原封', detail: '离境前别拆封或试用。整理行李时放在容易拿出的地方，便于海关查验。' },
      { id: 'pickup', title: '截图保存免税店提货凭证', detail: '按订单确认提货点、时间和所需证件。标出需过安检和出境审查后再领取的订单，预留排队时间。' },
      { id: 'cncustoms', title: '按人核算回国购物总额', detail: '进境居民旅客境外购入的个人自用物品一般以每人 ¥5,000 为免税限额，烟酒等另有规定。保留票据，超限主动申报。', url: 'https://www.mofcom.gov.cn/zcfb/zgdwjjmywg/art/2025/art_1e3054b72cf8471abeed5b224eda0c8d.html', source: '国务院关税税则委员会公告' }
    ]
  },
  {
    name: '返程回沪',
    items: [
      { id: 'packing', title: '27 日晚称好两人的行李', detail: '给机场提货留空间，大瓶护肤品安排托运。护照、手机、充电宝和退税单留在随身包。' },
      { id: 'ridehome', title: '前一晚约好去机场的车', detail: '建议 08:00 打车，争取 08:30 前到济州机场三层国际出发厅。坐公交建议 07:20 出发，风雪或多笔退税再提前。', urgent: true },
      { id: 'checkout', title: '退房前两人交叉查房', detail: '检查保险箱、插座、浴室、冰箱和床头。取回寄存物，确认两本护照都在再交房卡。' },
      { id: 'inspection', title: '交运行李前办好退税查验', detail: '先向值机人员说明箱内有待退税商品。带护照、登机牌、退税单和实物，按三层 5 号门附近海关指引办完再交箱。', urgent: true, url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=489&vcontsId=248765', source: '济州机场退税位置指南' },
      { id: 'refund', title: '出境后领取待退税款', detail: '按单据和现场指示找三层 16 号登机口附近的退税柜台。核对退税金额和到账方式，保留回执。' },
      { id: 'boarding', title: '提货后再看一次登机口', detail: '11:35 起飞，争取 10:35 前到登机口。核对航显和登机牌，来不及购物或退税时优先登机。' },
      { id: 'home', title: '浦东取行李后按需申报', detail: '预计上海时间 12:10 落地。对照行李条取箱，有应申报物品走申报通道，出关后再叫车。' }
    ]
  }
];
