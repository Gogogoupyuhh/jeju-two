const tripPrep = [
  {
    name: '证件与入境',
    items: [
      { id: 'passport', title: '护照有效期和姓名', detail: '按两人都持中国普通护照安排。逐本查有效期、破损和证件号，对照机票核准姓名拼音。', urgent: true },
      { id: 'visa', title: '确认济州直飞免签条件', detail: '符合条件的游客可免签停留最多 30 天，限济州道。若改经首尔或釜山入境，接受改签前先核实签证。', urgent: true, url: 'https://overseas.mofa.go.kr/cn-shenyang-zh/brd/m_572/view.do?seq=714963', source: '韩国驻沈阳总领馆' },
      { id: 'paper', title: '12 月 25 日填纸质入境卡', detail: '电子系统公告维护期为 2026/12/14 至 2027/1/6。带笔，在机上或落地后领表，各自填写签名。出发前再看公告。', urgent: true, url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=177&vcontsId=1660126', source: '韩国观光公社中文公告' },
      { id: 'quarantine', title: '核对健康申报要求', detail: '上海未列入本季重点区。到过或经停江苏、安徽等重点区，或到过一般检疫区且有疑似症状，入境须交 Q-CODE 或健康调查表。', urgent: true, url: 'https://www.kdca.go.kr/bbs/kdca/50/309849/download.do#page=1', source: '韩国疾管厅中文名单' },
      { id: 'keta', title: '确认是否需要 K-ETA', detail: '按本次护照和直飞济州免签行程，无需另办 K-ETA。遇到收费代填页面，别上传护照或付款。', url: 'https://www.k-eta.go.kr/portal/board/viewboarddetail.do?bbsSn=53251&locale=EN', source: '韩国 K-ETA 官网' },
      { id: 'documents', title: '离线保存入境材料', detail: '两人各存返程机票、三晚酒店订单、行程和保险，另带纸质备份。入境时如实说明旅游安排，放行由边检决定。', url: 'https://cs.mfa.gov.cn/lgk1/202303/t20230329_11050798.shtml', source: '中国领事服务网' },
      { id: 'hotel', title: '保存酒店韩文地址', detail: 'Hotel Air City Jeju · 56 Sammu-ro, Jeju-si · 064-720-5000。填表可照抄，给司机看 호텔에어시티제주，제주시 삼무로 56。', url: 'https://www.hotelaircityjeju.com/homepage/CHN/index/index', source: '酒店中文官网' }
    ]
  },
  {
    name: '航班与保险',
    items: [
      { id: 'flights', title: '核对两程航班', detail: '12/25 浦东 15:10 → 济州 17:45，12/28 济州 11:35 → 浦东 12:10。韩国快一小时，以最新客票为准。', urgent: true },
      { id: 'carrier', title: '确认航站楼和值机截止', detail: '按实际航班号查浦东 T1 或 T2、两程截载和登机时间。打开航变通知，出门前再看一次。', url: 'https://www.shanghaiairport.com/ensh/flights/', source: '上海机场航班动态' },
      { id: 'baggage', title: '查往返行李额度', detail: '分别记下手提和托运的件数、尺寸、重量。给回程购物留余量，缺额度先查预购价。' },
      { id: 'insurance', title: '旅行保险', detail: '确认保障覆盖 25 至 28 日，查看境外医疗、航班延误和取消条款，保存保单与救援电话。' },
      { id: 'emergency', title: '保存紧急电话', detail: '韩国报警 112，急救消防 119，旅游咨询 1330。中国驻济州总领馆领保电话 +82-64-722-8802。', url: 'https://jeju.china-consulate.gov.cn/lsfw/lxwm/202608/t20260813_12003818.htm', source: '中国驻济州总领馆' },
      { id: 'pudong', title: '定好去浦东的时间', detail: '建议 12:10 前到国际出发大厅。按当天路况预留换乘、找柜台的时间，若在卫星厅登机再留捷运时间。' }
    ]
  },
  {
    name: '支付、网络与 App',
    items: [
      { id: 'card', title: '境外可刷的实体卡', detail: '查境外消费开关、额度和手续费，刷卡优先选韩元结算。两人分开放卡。想用 Olive Young 的万事达返现，出发前在官方页面核对卡别并激活。' },
      { id: 'cash', title: '小面额韩元', detail: '两人可先备 ₩80,000–120,000，用于交通卡、市场和应急。通过银行或正规网点换汇。', url: 'https://www.boc.cn/cn/common/whpj.html', source: '中国银行牌价' },
      { id: 'data', title: '韩国上网流量', detail: '分别选漫游包或当地上网卡，确认生效时间覆盖四天。买 eSIM 前查手机型号、热点和通话支持。落地后切到正确的数据卡，关闭另一张卡的数据漫游和自动切换。' },
      { id: 'sms', title: '国内号码收验证码', detail: '向运营商确认国际漫游和短信接收。用当地卡上网时，把移动数据指定给当地卡。' },
      { id: 'maps', title: 'NAVER 地图收藏地点', detail: '切到中文，存好酒店、机场、城山浦港和预订餐厅，截下韩文站名和步行路线。两人先约好走散时在酒店大堂碰面。', url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1590038', source: '韩国观光公社交通 App 指南' },
      { id: 'taxi', title: '登录 k.ride', detail: '确认能选付款方式，试搜酒店地址时停在确认叫车前。叫不到车可请前台帮忙。' },
      { id: 'translate', title: '试用拍照翻译', detail: '提前下载离线语言包，用 Papago 或常用翻译工具试读韩文菜单，另存酒店地址和食物过敏提示，方便直接出示。' }
    ]
  },
  {
    name: '行李安检',
    items: [
      { id: 'battery', title: '充电宝随身带', detail: '建议每人只带一个标识清晰、未召回且不超过 100 Wh 的充电宝。端口绝缘，严禁托运，机上不用、不充电、不放头顶行李架，件数和要求再核承运航司。', urgent: true, url: 'https://www.caac.gov.cn/PHONE/SY/HLFW/GLZN/KP/', source: '中国民航局乘机指南' },
      { id: 'liquid', title: '分装随身液体', detail: '液体、凝胶和喷雾每件容器不超过 100 mL，每人装进一个不超过 1 L 的透明可封袋。大瓶按航司规定托运。', url: 'https://www.caac.gov.cn/PHONE/SY/HLFW/GLZN/', source: '中国民航局' },
      { id: 'food', title: '检查零食', detail: '肉干、香肠、肉松和鲜果留在家里。携带应申报物品时，入境主动向检疫或海关人员申报。', url: 'https://www.customs.go.kr/incheon/cm/cntnts/cntntsView.do?cntntsId=5480&mi=10784', source: '韩国海关检疫清单' },
      { id: 'medicine', title: '核对自用药', detail: '处方药保留原包装和处方。涉及韩国管制成分，先向韩国食品医药品安全处核实携带许可。', url: 'https://www.mfds.go.kr/brd/m_74/view.do?seq=43906', source: '韩国食品医药品安全处' },
    ]
  },
  {
    name: '冬装与随身用品',
    items: [
      { id: 'base', title: '贴身保暖衣', detail: '海边风大，内层选透气快干的，室内有暖气时方便减衣。' },
      { id: 'mid', title: '抓绒或薄羽绒', detail: '放在防风外套里面，等车、候船时保暖。' },
      { id: 'coat', title: '防风防水外套', detail: '出发前两天查逐时预报。贴身保暖衣加抓绒或薄羽绒，外面套防风防水外套。大风天避开礁石和高处。' },
      { id: 'scarf', title: '围巾或脖套', detail: '海边散步和候船时遮住颈部。' },
      { id: 'gloves', title: '手套', detail: '要用手机导航和拍照，触屏手套更方便。' },
      { id: 'shoes', title: '防滑鞋', detail: '鞋底抓地要稳。雨雪天远离结冰台阶和湿滑礁石。' },
      { id: 'socks', title: '备用干袜', detail: '每人各一双，用密封袋防潮，鞋袜湿了及时更换。' },
      { id: 'raincoat', title: '轻便雨衣', detail: '岛上风大，雨伞容易翻。雨衣放在背包外袋。' },
      { id: 'change', title: '三晚换洗衣物', detail: '各带贴身换洗衣物和睡衣，留出回程购物空间。' },
      { id: 'brush', title: '牙刷牙膏', detail: '别依赖酒店提供。随身携带的牙膏放进液体袋。' },
      { id: 'charger', title: '充电器', detail: '核对手机、手表和相机各自的充电接口。' },
      { id: 'cable', title: '充电线', detail: '在家先试充，常用线放随身包。' },
      { id: 'pen', title: '黑色签字笔', detail: '便于机上填纸质入境卡，乘船时也可用。' },
      { id: 'adapter', title: '两圆脚转换插头', detail: '韩国用 220 V、60 Hz。核对充电器铭牌，两人同时充电要留足接口。', url: 'https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=140041', source: '韩国观光公社用电指南' }
    ]
  },
  {
    name: '机场与公交',
    items: [
      { id: 'arrival', title: '给入境留足时间', detail: '17:45 落地后，入境、提行李和过海关预留 45–90 分钟。若航班延误，先联系酒店保留房间。' },
      { id: 'tmoney', title: '每人一张 T-money', detail: '卡费另计，建议先用韩元现金各充 ₩10,000。坐远程急行前查余额，牛岛船票和岛上巴士另备钱。', url: 'https://chinese.visitkorea.or.kr/svc/contents/infoBscView.do?menuSn=479&vcontsId=140878', source: '韩国观光公社交通卡指南' },
      { id: 'airportbus', title: '确认 365 路方向', detail: '在机场坐往 제주한라대학교 方向的车，到 은남동 下。先查订单有没有含接送机，未确认就按自费安排。带大箱优先打车，站台以现场为准。', url: 'https://bus.jeju.go.kr/search/realTimeBusLocation', source: '济州公交实时位置' },
      { id: 'tap', title: '上下车刷同一张卡', detail: '开口饮料先喝完。上车刷卡，到站前按铃，下车再刷。换乘用同一张卡。急行车下车可能补里程差价，上车前查余额。' },
      { id: 'service', title: '查假日班次与停运', detail: '圣诞节和周末看假日时刻表，确认站牌方向和实时到站。遇风雪绕行，先重查路线再去等车。', url: 'https://bus.jeju.go.kr/', source: '济州公交信息系统' }
    ]
  },
  {
    name: '牛岛与船况',
    items: [
      { id: 'marine', title: '查城山风浪', detail: '选济州东部近海（제주도동부앞바다），同时看去程和下午回程的风浪、警报。次日早晨再查。', url: 'https://www.weather.go.kr/weather/special/special_summer_04.jsp?btmArea=12B10301&midArea=12B10300&topArea=12B30000', source: '韩国气象厅东部近海预报' },
      { id: 'sailing', title: '出发前问清往返船况', detail: '请酒店前台拨城山浦港 064-782-5671，问去船、回船和末班时间。下午可能停航就留在济州本岛。', urgent: true, url: 'https://www.visitjeju.net/kr/detail/view?contentsid=CNTS_000000000022377&menuId=DOM_000001718000000000', source: '济州观光公社客运站资料' },
      { id: 'fallback', title: '准备停航备选', detail: '提前收藏市区商场、博物馆或咖啡馆，查圣诞营业时间。遇大风警报，取消临海步道和骑行。' },
      { id: 'port', title: '确认 111 路终点', detail: '从机场往城山，认准 성산포항 종합여객터미널。别在前一站日出峰入口提前下车。', url: 'https://bus.jeju.go.kr/mobile/schedule/detailSchedule?scheduleId=1975', source: '济州公交 111 路时刻表' },
      { id: 'ferryid', title: '乘船带护照原件', detail: '建议至少提前 35 分钟到港，按现场要求填乘船申报单、出示证件买往返票，保管好回程票。', url: 'https://m.visitjeju.net/en/detail/view?contentsid=CNTS_300000000014703', source: '济州观光公社牛岛指南' },
      { id: 'returnport', title: '拍下返航码头和班次', detail: '核对从天津港（천진항）还是下牛木洞港（하우목동항）回城山。建议提前一两班返程，风浪变大就提早走。', urgent: true }
    ]
  },
  {
    name: '购物与退税',
    items: [
      { id: 'shop', title: '结账问退税', detail: '结账前出示护照。便利店先找 Immediate Tax Refund 标识。参与门店符合条件的商品单笔满 ₩15,000 可申请。门店即退须单笔低于 ₩1,000,000，整趟累计不超过 ₩5,000,000。', url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=489&vcontsId=248765', source: '韩国观光公社退税指南' },
      { id: 'receipts', title: '分开收好退税单', detail: '未当场退税的购物记得索取退税单，连同小票放好。已即时退税或免税购买的商品不用重复申请。' },
      { id: 'sealed', title: '待退税商品不拆封', detail: '离境前别拆封或试用。整理行李时放在容易拿出的地方，便于海关查验。' },
      { id: 'pickup', title: '保存免税提货凭证', detail: '按订单确认提货点、时间和所需证件。标出需过安检和出境审查后再领取的订单，预留排队时间。' },
      { id: 'cncustoms', title: '核算个人购物额', detail: '进境居民旅客境外购入的个人自用物品一般以每人 ¥5,000 为免税限额，烟酒等另有规定。韩国免税品也计入，两人的额度不能合并抵一件商品。保留票据，超限主动申报。', url: 'https://www.mofcom.gov.cn/zcfb/zgdwjjmywg/art/2025/art_1e3054b72cf8471abeed5b224eda0c8d.html', source: '国务院关税税则委员会公告' }
    ]
  },
  {
    name: '返程回沪',
    items: [
      { id: 'packing', title: '27 日晚称行李', detail: '给机场提货留空间，大瓶护肤品安排托运。确认酒店账单和叫车时间，按韩国时间设好闹钟。护照、手机、充电宝和退税单留在随身包。' },
      { id: 'ridehome', title: '约好去机场的车', detail: '建议 08:00 打车，争取 08:30 前到济州机场三层国际出发厅。坐公交建议 07:20 出发，风雪或多笔退税再提前。', urgent: true },
      { id: 'checkout', title: '退房前交叉查房', detail: '检查保险箱、插座、浴室、冰箱和床头。取回寄存物，确认两本护照都在再交房卡。' },
      { id: 'inspection', title: '托运前办退税查验', detail: '先向值机人员说明箱内有待退税商品。带护照、登机牌、退税单和实物，按三层 5 号门附近海关指引办完再交箱。', urgent: true, url: 'https://chinese.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=489&vcontsId=248765', source: '济州机场退税位置指南' },
      { id: 'refund', title: '出境后领退款', detail: '按单据找三层 16 号登机口附近的退税柜台。比较两种币的净退款，核对到账方式，保留回执。' },
      { id: 'boarding', title: '提货后核对登机口', detail: '11:35 起飞，争取 10:35 前到登机口。核对航显和登机牌，来不及购物或退税时优先登机。' },
      { id: 'home', title: '浦东取行李、申报', detail: '预计上海时间 12:10 落地。切回北京时间。丢失、破损要在离开提取区前登记。鲜果、肉制品不要带回国，需申报就走申报通道。' }
    ]
  }
];
