export const appleLand = {
  name: 'Apple Land 苹果温泉',
  map: '青森のお宿 ホテルアップルランド 平川市',
  website: 'https://www.apple-land.co.jp/',
  tourism: 'https://aomori-tourism.com/spot/detail_9302.html',
  phone: '0172-44-3711',
};

export const days = [
  {
    "date": "12/29",
    "week": "周二",
    "full": "2026-12-29",
    "title": "初见青森",
    "image": "harbor",
    "events": [
      {
        "time": "07:56 – 11:11",
        "title": "上野 → 新青森",
        "summary": "新干线指定席 · 转 JR 普通车至青森站，约 5 分钟",
        "kind": "transport",
        "status": [
          "book",
          "pass"
        ],
        "detail": "乘已预约的新干线；抵达后换乘 JR 普通车去青森站（车程约 5 分钟，接驳班次灵活）。",
        "place": "ueno",
        "end": "shinAomori",
        "departure": true
      },
      {
        "time": "11:30 – 12:00",
        "title": "到达青森、寄存行李",
        "summary": "APA 青森駅東 · 15:00 起入住",
        "kind": "stay",
        "detail": "到酒店寄存行李（以酒店实际服务为准），然后午餐。",
        "place": "apa"
      },
      {
        "time": "12:00 – 13:00",
        "title": "青森午餐",
        "summary": "海鲜或乡土料理 · 鱼菜中心 12/29 照常营业",
        "kind": "food",
        "detail": "优先海鲜、当地料理。鱼菜中心平时周二休息，官方公告 12/29 照常营业，可以吃のっけ丼。",
        "place": "aomori",
        "dining": { "area": "aomori", "meal": "lunch" }
      },
      {
        "time": "13:00 – 14:00",
        "title": "广田神社",
        "summary": "参拜 · 境内部分区域整修",
        "kind": "visit",
        "detail": "原计划保留。境内整修可能影响部分区域。",
        "place": "hirota",
        "url": "https://hirotajinja.or.jp/"
      },
      {
        "time": "14:00 – 15:00",
        "title": "睡魔之家 ワ・ラッセ",
        "summary": "大型睡魔灯车 · 冬季 09:00–18:00",
        "kind": "visit",
        "status": [
          "suggest"
        ],
        "detail": "大型睡魔灯车展示；冬季通常 09:00–18:00。建议今天参观，避免跨年休馆。",
        "place": "nebuta",
        "url": "https://www.nebuta.jp/warasse/"
      },
      {
        "time": "15:00 – 15:30",
        "title": "APA 青森駅東 入住",
        "summary": "连住 3 晚 · 1/1 10:00 前退房",
        "kind": "stay",
        "status": [
          "book"
        ],
        "detail": "青森市安方 1-11-2；1/1 10:00 前退房。",
        "place": "apa"
      },
      {
        "time": "15:30 – 16:30",
        "title": "A-FACTORY",
        "summary": "苹果甜点、苹果酒与伴手礼",
        "kind": "visit",
        "detail": "年末餐厅服务可能缩减，今天优先安排。",
        "place": "factory",
        "url": "https://afactory-abc.com/"
      },
      {
        "time": "16:30 – 17:30",
        "title": "海滨与和纸灯饰",
        "summary": "海滨路标 · 点灯 16:00–21:00",
        "kind": "visit",
        "status": [
          "suggest"
        ],
        "detail": "あおもり灯りと紙のページェント，2026/12/11–2027/3/15，16:00–21:00；保留原定路标打卡点。",
        "place": "harbor",
        "price": "免费",
        "url": "https://aomori-tourism.com/event/detail_6836.html"
      },
      {
        "time": "18:00 以后",
        "title": "晚餐、自由活动",
        "summary": "青森站及海滨周边",
        "kind": "food",
        "detail": "根据当天体力和营业情况安排。",
        "place": "aomori",
        "dining": { "area": "aomori", "meal": "dinner" }
      }
    ],
    "highlights": [
      "hirota",
      "nebuta",
      "factory",
      "harbor"
    ],
    "keyTimes": "07:56 上野 → 11:11 新青森 · 转 JR 至青森",
    "stay": "apa"
  },
  {
    "date": "12/30",
    "week": "周三",
    "full": "2026-12-30",
    "title": "冬日奥入濑",
    "image": "river",
    "events": [
      {
        "time": "09:52 – 09:56",
        "title": "青森 → 新青森",
        "summary": "JR 普通车 · 换乘新干线 43 分钟",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "到站换乘新干线；普通车自由席，无需预约。",
        "place": "aomori",
        "end": "shinAomori",
        "departure": true
      },
      {
        "time": "10:39 – 10:53",
        "title": "新青森 → 七戸十和田",
        "summary": "はやぶさ · 指定席",
        "kind": "transport",
        "status": [
          "book",
          "pass"
        ],
        "detail": "提前 1 小时 37 分钟到集合车站，可用午餐。更早备选：青森 07:56→08:01 新青森，08:37→08:51 七戸十和田（出发前复核）。",
        "place": "shinAomori",
        "end": "shichinohe",
        "backup": "early",
        "departure": true
      },
      {
        "time": "10:53 – 12:30",
        "title": "午餐、集合",
        "summary": "可自备午餐 · 12:30 前到七戸十和田駅南口ロータリー",
        "kind": "food",
        "detail": "优先使用提前买好的食物，12:30 前到达南口ロータリー。",
        "place": "shichinohe",
        "dining": { "area": "shichinohe", "meal": "lunch" }
      },
      {
        "time": "12:30 – 17:35",
        "title": "奥入濑冬季一日游",
        "summary": "Plan002 · 4 人 · 七户十和田站南口往返，解散后 50 分钟换乘",
        "kind": "visit",
        "status": [
          "book"
        ],
        "detail": "往返七戸十和田站南口。欣赏雪景和冰瀑，解散后距预约新干线发车 50 分钟。",
        "url": "https://frozen-oirase.com/plan002.html",
        "place": "shichinohe",
        "end": "oirase",
        "backup": "tour"
      },
      {
        "time": "18:25 – 18:39",
        "title": "七戸十和田 → 新青森",
        "summary": "はやぶさ29号 · 指定席",
        "kind": "transport",
        "status": [
          "book",
          "pass"
        ],
        "detail": "已预约指定席。若旅游团严重晚点，候选为 19:22→19:37，需重新确认车票及接驳。",
        "place": "shichinohe",
        "end": "shinAomori",
        "backup": "tour",
        "departure": true
      },
      {
        "time": "18:52 / 19:10",
        "title": "新青森 → 青森",
        "summary": "JR 普通车 · 两班候选，回青森站",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "接驳班次以当日时刻表为准。回酒店或晚餐。",
        "place": "shinAomori",
        "end": "aomori",
        "departure": true,
        "estimated": true
      }
    ],
    "highlights": [
      "shichinohe",
      "oirase"
    ],
    "keyTimes": "09:52 青森出发 · 12:30 集合 · 17:35 解散",
    "stay": "apa"
  },
  {
    "date": "12/31",
    "week": "周四",
    "full": "2026-12-31",
    "title": "雪山与跨年",
    "image": "mountain",
    "events": [
      {
        "time": "09:20 – 10:45",
        "title": "はっこうだ号 · 去程4号",
        "summary": "出示确认邮件 · 车上无洗手间",
        "kind": "transport",
        "status": [
          "book",
          "pass"
        ],
        "detail": "已预约便指定券；乘车出示确认邮件及 JR Pass。JR EAST PASS 与 JAPAN RAIL PASS 可用，两种 South Hokkaido Rail Pass 不可用。车上无厕所。",
        "url": "https://www.jrbustohoku.co.jp/route/11/287/",
        "place": "aomori",
        "end": "hakkoda",
        "backup": "mountain",
        "departure": true
      },
      {
        "time": "10:45 – 13:15",
        "title": "八甲田缆车与雪景",
        "summary": "山顶站与树冰 · 13:15 前回山脚排队",
        "kind": "visit",
        "status": [
          "suggest"
        ],
        "detail": "往返票约 ¥2,500/人。冬季通常上行末班 15:40、下行 16:00，但巴士更早结束。13:15 目标回山脚站，给回程排队留余量。",
        "price": "约 ¥2,500/人",
        "url": "https://hakkoda-ropeway.jp/",
        "place": "hakkoda",
        "backup": "mountain"
      },
      {
        "time": "13:43 – 14:38",
        "title": "はっこうだ号 · 回程3号",
        "summary": "排队乘车 · 末班 5 号 15:03 → 15:58",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "无需预约，凭 Pass 排队乘车，满员可能拒载。末班5号 15:03→15:58，务必不要错过。",
        "url": "https://www.jrbustohoku.co.jp/route/11/287/",
        "place": "hakkoda",
        "end": "aomori",
        "backup": "bus",
        "departure": true
      },
      {
        "time": "14:38 – 16:00",
        "title": "青森市区自由活动",
        "summary": "A-FACTORY 或海滨 · ASPAM 当日休馆",
        "kind": "visit",
        "detail": "可沿海滨散步，或到 A-FACTORY 买苹果制品。",
        "place": "harbor"
      },
      {
        "time": "16:00 – 18:00",
        "title": "跨年晚餐",
        "summary": "青森站附近 · 四人晚餐",
        "kind": "food",
        "status": [
          "pending"
        ],
        "detail": "四人聚餐。选择营业的餐厅，具体地点未定。",
        "place": "aomori",
        "dining": { "area": "aomori", "meal": "dinner" }
      },
      {
        "time": "18:00 – 22:45",
        "title": "回酒店休息",
        "summary": "APA 青森駅東",
        "kind": "stay",
        "detail": "充电、洗澡、准备手套帽子等。",
        "place": "apa"
      },
      {
        "time": "23:15 – 23:30",
        "title": "前往八甲田丸",
        "summary": "从青森站西口步行约 5 分钟",
        "kind": "visit",
        "detail": "提前到达，寻找安全观赏位置。",
        "place": "ship",
        "backup": "fireworks"
      },
      {
        "time": "23:50 – 00:30",
        "title": "八甲田丸跨年",
        "summary": "汽笛、烟火与抽奖 · 跨至 1/1",
        "kind": "visit",
        "status": [
          "fixed"
        ],
        "detail": "免费，无需报名。跨越至 1/1。遇恶劣天气以活动公告为准。ASPAM 的圣诞烟火于 12/25 结束。",
        "price": "免费",
        "url": "https://www.city.aomori.aomori.jp/bunka_sports_kankou/bunka_geijutsu/events/1009345.html",
        "place": "ship",
        "backup": "fireworks"
      },
      {
        "time": "00:30 以后",
        "title": "新年初诣",
        "summary": "金生稻荷神社 · 参拜后回酒店",
        "kind": "visit",
        "detail": "金生稻荷神社在广田神社境内。神社官网：参拜 24 小时可行，社务所 12/31 23:00 至次日 02:00 开放。备选善知鸟神社。参拜后回酒店。",
        "place": "shrine",
        "alternative": "uto"
      }
    ],
    "highlights": [
      "hakkoda",
      "ship",
      "shrine"
    ],
    "keyTimes": "09:20 巴士上山 · 13:43 回程 · 23:50 跨年",
    "stay": "apa"
  },
  {
    "date": "1/1",
    "week": "周五 · 元日",
    "full": "2027-01-01",
    "title": "弘前的新年",
    "image": "blossoms",
    "events": [
      {
        "time": "早班车前",
        "title": "青森酒店退房",
        "summary": "APA 青森駅東 → 青森站",
        "kind": "stay",
        "status": [
          "book"
        ],
        "detail": "从 APA 青森駅東 提早退房，步行前往青森站。",
        "place": "apa"
      },
      {
        "time": "08:00 前后",
        "title": "青森 → 弘前",
        "summary": "JR 奥羽本线 · 目标 09:00 前后抵达",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "以 09:00 前后抵达弘前为目标。元日可乘 07:34 或 07:56 从青森发车的班次，约 45 分钟到弘前。",
        "url": "https://www.jreast.co.jp/estation/station/info.aspx?StationCd=25",
        "place": "aomori",
        "end": "hirosaki",
        "departure": true,
        "estimated": true
      },
      {
        "time": "抵达弘前后",
        "title": "酒店寄存行李",
        "summary": "Art Hotel 弘前シティ · 弘前站旁",
        "kind": "stay",
        "detail": "先到酒店寄存行李，下午回弘前后再办理入住。",
        "place": "artHotel"
      },
      {
        "time": "寄存后",
        "title": "弘前 → 平贺 → Apple Land",
        "summary": "弘南线约 15 分钟，另购票 · 步行约 15 分钟到温泉",
        "kind": "transport",
        "detail": "在弘前站换乘弘南线至平贺站，弘南铁道另购票。平日参考车次 08:38 → 08:53、09:50 → 10:07，两班之间空 72 分钟。衔接不便时从弘前站搭出租车直达。",
        "url": "https://konantetsudo.jp/",
        "place": "hirosaki",
        "end": "hiraka",
        "backup": "bath",
        "departure": true,
        "estimated": true
      },
      {
        "time": "10:00 – 11:15",
        "title": "Apple Land 苹果温泉",
        "summary": "日归 10:30 起，大人 ¥630 · 元日不在休馆日内",
        "kind": "visit",
        "detail": "招牌浴池里漂着苹果。官网日归时段为 10:30–14:30，最晚 14:00 入场，比计划的 10:00 晚半小时。官网公布的休馆日是 12/31、1/5、1/6，元日不在其中。",
        "url": "https://www.apple-land.co.jp/onsen.php",
        "place": "appleLand",
        "backup": "bath",
        "phone": "0172-44-3711"
      },
      {
        "time": "11:15 – 12:30",
        "title": "Apple Land → 弘前城",
        "summary": "弘南线转巴士或出租车 · 途中午餐",
        "kind": "transport",
        "detail": "从平贺站乘弘南线回弘前（平日参考 11:58 → 12:14），再搭市内巴士或出租车到弘前公园。午餐选站前或公园附近营业的店。入浴结束偏晚时，可从温泉直接搭车去弘前城。",
        "place": "appleLand",
        "end": "castle",
        "backup": "bath",
        "dining": { "area": "hirosaki", "meal": "lunch" },
        "departure": true,
        "estimated": true,
        "via": [
          "hiraka",
          "hirosaki"
        ],
        "leisure": 25
      },
      {
        "time": "12:30 – 13:30",
        "title": "弘前城、弘前公园",
        "summary": "雪中城郭 · 天守内部暂停开放",
        "kind": "visit",
        "detail": "冬季本丸、北之郭区域通常免费，天守内部因保存修理与抗震工程暂停开放；休息设施可能休馆。",
        "url": "https://aomori-tourism.com/spot/detail_205.html",
        "place": "castle"
      },
      {
        "time": "13:30 – 14:40",
        "title": "弘前城 → 藤崎",
        "summary": "白神4号 14:30 → 14:47，指定席需另订 · 或出租车",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "能对上 14:40 的是リゾートしらかみ4号，弘前 14:30 → 藤崎 14:47，全车指定席，需另订座位。前一班普通车是弘前 12:40 → 藤崎 13:00。没订到座位时，从弘前城搭出租车直达白鸟观赏广场。",
        "url": "https://timetables.jreast.co.jp/",
        "place": "castle",
        "end": "swans",
        "backup": "swans",
        "departure": true,
        "estimated": true,
        "via": [
          "hirosaki",
          "fujisaki"
        ]
      },
      {
        "time": "14:40 – 15:35",
        "title": "白鳥ふれあい広場",
        "summary": "看天鹅 · 室内观赏设施 16:00 关闭",
        "kind": "visit",
        "status": [
          "suggest"
        ],
        "detail": "藤崎站步行约 10 分钟。观赏设施冬季开放 09:00–16:00，安排在白天到访。",
        "url": "https://aomori-tourism.com/spot/detail_323.html",
        "place": "swans",
        "backup": "swans"
      },
      {
        "time": "15:35 以后",
        "title": "藤崎 → 弘前",
        "summary": "JR 15:02 后要等到 17:18 · 建议出租车",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "藤崎往弘前的 JR，15:02 之后下一班是 17:18（JR 1 月休日时刻表），接不上点灯。建议提前约出租车回酒店或前往弘前公园外濠。",
        "place": "fujisaki",
        "end": "hirosaki",
        "backup": "swans",
        "departure": true,
        "estimated": true
      },
      {
        "time": "16:15 左右",
        "title": "Art Hotel 弘前シティ 入住",
        "summary": "弘前站旁 · 次日清晨退房，最晚 11:00",
        "kind": "stay",
        "status": [
          "book"
        ],
        "detail": "弘前市大町 1-1-2。1/2 清晨提前退房，最晚退房时间 11:00。",
        "place": "artHotel"
      },
      {
        "time": "16:30 – 18:00",
        "title": "弘前公园冬樱点灯",
        "summary": "外濠冬樱点灯 · 日落至 21:30",
        "kind": "visit",
        "status": [
          "suggest"
        ],
        "detail": "2026/12/1–2027/2/28，日落至 21:30。粉色灯光照亮护城河边积雪的樱花树，免费。",
        "price": "免费",
        "url": "https://aomori-tourism.com/event/detail_8176.html",
        "place": "blossoms"
      },
      {
        "time": "18:00 以后",
        "title": "弘前晚餐、休息",
        "summary": "弘前站周边",
        "kind": "food",
        "detail": "翌日早起赶白神号。",
        "place": "hirosaki",
        "dining": { "area": "hirosaki", "meal": "dinner" }
      }
    ],
    "highlights": [
      "appleLand",
      "castle",
      "swans",
      "blossoms"
    ],
    "keyTimes": "约 08:00 青森出发 · 14:40 看天鹅 · 16:30 点灯",
    "stay": "artHotel"
  },
  {
    "date": "1/2",
    "week": "周六",
    "full": "2027-01-02",
    "title": "津轻冬日铁道",
    "image": "torii",
    "events": [
      {
        "time": "07:45 – 08:25",
        "title": "退房、早餐",
        "summary": "弘前站旁 · 提前准备午餐",
        "kind": "stay",
        "status": [
          "book"
        ],
        "detail": "酒店在弘前站旁，早起退房；行李尽量轻便。",
        "place": "artHotel"
      },
      {
        "time": "08:48 – 09:26",
        "title": "白神号 · リゾートしらかみ2号",
        "summary": "全车指定席",
        "kind": "transport",
        "status": [
          "book",
          "pass"
        ],
        "detail": "全车指定席，已预约。停运备选 06:47→07:31 JR 普通车（出发前复核）。",
        "place": "hirosaki",
        "end": "goshogawara",
        "backup": "konan",
        "departure": true
      },
      {
        "time": "09:26 – 09:45",
        "title": "寄存行李、换巴士",
        "summary": "19 分钟 · 站内投币柜，转站前巴士",
        "kind": "transport",
        "detail": "投币柜容量未确认。建议轻装或提前考虑寄送行李。分工取放行李；错过巴士再考虑出租车。",
        "place": "goshogawara",
        "backup": "konan"
      },
      {
        "time": "09:45 – 10:31",
        "title": "弘南巴士 · 市浦庁舎线",
        "summary": "五所川原站前乘车，下车换预约车",
        "kind": "transport",
        "status": [
          "pending"
        ],
        "detail": "从五所川原站前乘市浦庁舎线，到站后衔接第一段出租车。",
        "price": "¥1,000 多/人",
        "url": "https://www.konanbus.com/1352.html",
        "place": "goshogawara",
        "end": "busStop",
        "backup": "konan",
        "departure": true
      },
      {
        "time": "10:31 – 10:40",
        "title": "出租车①",
        "summary": "提前电话预约",
        "kind": "transport",
        "status": [
          "pending"
        ],
        "detail": "つがる交通 0173-56-2261。预约配合巴士到达、4人，确认晚点时如何处理。步行需约40分钟以上，雪天更久。",
        "price": "¥1,000 多/车",
        "place": "busStop",
        "end": "torii",
        "backup": "taxi",
        "departure": true,
        "phone": "0173-56-2261"
      },
      {
        "time": "10:40 – 12:25",
        "title": "高山稻荷神社",
        "summary": "千本鸟居、初诣 · 自备午餐，12:25 离开",
        "kind": "visit",
        "detail": "正月参拜可能排队，约1小时45分钟。境内午餐营业未确认，自备简单食物。12:25 目标离开。",
        "url": "https://takayamainari.jp/access/",
        "place": "torii",
        "backup": "taxi"
      },
      {
        "time": "12:25 – 约13:00",
        "title": "出租车②",
        "summary": "提前电话预约",
        "kind": "transport",
        "status": [
          "pending"
        ],
        "detail": "与第一段一起预约。向司机确认冬季车程，尽量在13:00左右到达，预留购票排队时间。",
        "price": "约 ¥4,000–5,000/车",
        "place": "torii",
        "end": "nakasato",
        "backup": "taxi",
        "departure": true,
        "phone": "0173-56-2261"
      },
      {
        "time": "13:00 – 13:37",
        "title": "窗口买票、排队",
        "summary": "津轻中里站 · 现金购票，暖炉车厢排队",
        "kind": "transport",
        "detail": "提前准备现金；13:37 容易拥挤，满员时可尝试普通车厢或备选方案。",
        "place": "nakasato",
        "backup": "stove"
      },
      {
        "time": "13:37 – 14:21",
        "title": "津轻铁道暖炉列车",
        "summary": "另购票",
        "kind": "transport",
        "status": [
          "suggest"
        ],
        "detail": "冬季限定；不在 JR Pass 内。天气可能导致晚点、停运。",
        "price": "约 ¥1,900/人",
        "url": "https://tsutetsu.com/",
        "place": "nakasato",
        "end": "tsugaru",
        "backup": "stove",
        "departure": true
      },
      {
        "time": "14:21 – 14:33",
        "title": "取行李、换乘 JR",
        "summary": "12 分钟 · 步行换站，取回行李",
        "kind": "transport",
        "detail": "两站相邻。若来不及，直接切换16:46免费备选。",
        "place": "tsugaru",
        "end": "goshogawara",
        "backup": "return"
      },
      {
        "time": "14:33 – 15:05",
        "title": "JR 五能线",
        "summary": "下车换乘，间隔 33 分钟",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "在川部下车，换乘奥羽本线往新青森。",
        "place": "goshogawara",
        "end": "kawabe",
        "backup": "return",
        "departure": true
      },
      {
        "time": "15:38 – 16:09",
        "title": "JR 奥羽本线 661M",
        "summary": "",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "本方案按此前核查时刻整理，出发前复核实际日期。",
        "place": "kawabe",
        "end": "shinAomori",
        "backup": "return",
        "departure": true
      },
      {
        "time": "16:09 – 19:32",
        "title": "新青森站休息、晚餐",
        "summary": "站内用餐、购买伴手礼 · 预留 3 小时 23 分钟",
        "kind": "food",
        "detail": "购买伴手礼、吃饭，关注新干线运行状态。",
        "place": "shinAomori",
        "backup": "return",
        "dining": { "area": "shinAomori", "meal": "dinner" }
      },
      {
        "time": "19:32 – 22:52",
        "title": "はやぶさ98号",
        "summary": "指定席 · 固定返程",
        "kind": "transport",
        "status": [
          "book",
          "pass",
          "fixed"
        ],
        "detail": "固定已预约返程，不能为了多玩而错过。",
        "place": "shinAomori",
        "end": "tokyo",
        "departure": true
      }
    ],
    "highlights": [
      "torii",
      "nakasato",
      "shinAomori"
    ],
    "keyTimes": "08:48 白神号 · 13:37 暖炉列车 · 19:32 → 22:52 东京",
    "stay": null
  }
];

export const tasks = [
  { id: 'apple-land-day-use', title: '元日 Apple Land 日归入浴', detail: '官网日归 10:30–14:30，大人 ¥630，休馆日不含元日。出发前可电话 0172-44-3711 再确认。' },
  {
    "id": "day4-transit",
    "title": "元日藤崎往返交通",
    "detail": "去程订白神4号指定席（弘前 14:30 → 藤崎 14:47）或出租车。回程 15:02 后要等到 17:18，建议先约出租车。"
  },
  {
    "id": "taxi1",
    "title": "预约两段出租车 · 1/2",
    "detail": "つがる交通 0173-56-2261；10:31 高山神社入口接人、12:25 高山稻荷神社出发，4人。确认巴士晚点处理及雪天所需时间。"
  },
  {
    "id": "dinner",
    "title": "安排 12/31 跨年晚餐",
    "detail": "确认四人餐厅营业及是否需要预约；不是硬性待办。"
  },
  {
    "id": "bus",
    "title": "弘南巴士正月运行公告",
    "detail": "09:45 五所川原 → 高山神社入口。若官网仍无明确公告，可询问五所川原営業所 0173-35-3212。"
  },
  {
    "id": "jr",
    "title": "1/2 JR 接驳",
    "detail": "核对川部换乘和 16:46 备选。"
  },
  {
    "id": "onsen",
    "title": "浅虫温泉备选（可选）",
    "detail": "海景浴场维修中；如想泡汤才需确认其他日归温泉的年末营业。"
  },
  {
    "id": "bag",
    "title": "决定最后一天行李方式",
    "detail": "轻装、投币柜或提前寄送；取行李不应影响返程新干线。"
  },
  {
    "id": "weather",
    "title": "天气与运行信息",
    "detail": "查看八甲田缆车、JR 五能线、津轻铁道、跨年活动是否临时停运或调整。"
  },
  {
    "id": "cash",
    "title": "准备现金及保暖装备",
    "detail": "暖炉列车窗口现金买票，准备手套、帽子、防滑鞋、充电宝及备用食物。"
  }
]

export const sources = [
  { name: 'Apple Land 南田温泉', detail: '元日的日归入浴时段、收费及苹果浴', url: appleLand.website },
  { name: '弘南铁道 · 弘南线', detail: '弘前至平贺的元日班次', url: 'https://konantetsudo.jp/' },
  {
    "name": "JR 东日本",
    "detail": "时刻表、运行状态、车次复核",
    "url": "https://www.jreast.co.jp/"
  },
  {
    "name": "JR 东日本时刻表",
    "detail": "核对 1/1、1/2 具体班次",
    "url": "https://timetables.jreast.co.jp/"
  },
  {
    "name": "JR 巴士东北",
    "detail": "はっこうだ号冬季班次及 Pass 规则",
    "url": "https://www.jrbustohoku.co.jp/route/11/287/"
  },
  {
    "name": "奥入濑冬季团 Plan002",
    "detail": "12:30 集合、17:35 解散",
    "url": "https://frozen-oirase.com/plan002.html"
  },
  {
    "name": "八甲田缆车",
    "detail": "当天运行状态及票价",
    "url": "https://hakkoda-ropeway.jp/"
  },
  {
    "name": "青森市政府",
    "detail": "八甲田丸跨年活动公告",
    "url": "https://www.city.aomori.aomori.jp/bunka_sports_kankou/bunka_geijutsu/events/1009345.html"
  },
  {
    "name": "弘南巴士 · 市浦庁舎线",
    "detail": "重点：正月 09:45 班次尚待核实",
    "url": "https://www.konanbus.com/1352.html"
  },
  {
    "name": "弘南巴士 · 五所川原—青森线",
    "detail": "返程付费备选，待核实当天班次",
    "url": "https://www.konanbus.com/1367.html"
  },
  {
    "name": "弘南巴士官网",
    "detail": "查看年末年始公告",
    "url": "https://www.konanbus.com/"
  },
  {
    "name": "高山稻荷神社",
    "detail": "官方交通指引",
    "url": "https://takayamainari.jp/access/"
  },
  {
    "name": "津轻铁道",
    "detail": "暖炉列车时刻与运行状况",
    "url": "https://tsutetsu.com/"
  },
  {
    "name": "弘前市政府",
    "detail": "冬季活动、弘前公园开放信息",
    "url": "https://www.city.hirosaki.aomori.jp/"
  },
  {
    "name": "藤崎町",
    "detail": "白鸟观赏设施及当地公告",
    "url": "https://www.town.fujisaki.lg.jp/"
  },
  {
    "name": "ゆ～さ浅虫",
    "detail": "展望温泉维修及营业公告",
    "url": "https://www.yu-sa.jp/contents/"
  },
  {
    "name": "NAVITIME",
    "detail": "辅助查询；日期、票价以官方为准",
    "url": "https://www.navitime.co.jp/"
  }
]

export const taxiScript = "1月2日（土）に、4名でタクシーを2回予約したいのですが、可能でしょうか。\n1回目は10時31分ごろ、高山神社入口のバス停から高山稲荷神社までです。\n2回目は12時25分ごろ、高山稲荷神社から津軽中里駅までです。13時37分のストーブ列車に乗りたいので、雪道でも13時ごろに到着できるか確認したいです。バスが遅れた場合の対応も教えていただけますか。"

export const stays = [
  { name: 'APA 青森駅東', dates: '12/29 15:00 — 1/1 10:00 前', nights: '3 晚', address: '青森市安方 1-11-2', map: 'アパホテル 青森駅東' },
  { name: 'Art Hotel 弘前シティ', dates: '1/1 14:00 — 1/2 清晨', nights: '1 晚', address: '弘前市大町 1-1-2', map: 'アートホテル弘前シティ' },
];

export const returnOptions = [
  { title: 'JR · 主方案', arrival: '16:09', legs: ['14:33 五所川原 → 15:05 川部', '15:38 川部 → 16:09 新青森'], detail: 'JR Pass · 距新干线发车 3 小时 23 分钟。' },
  { title: 'JR · 后续班次', arrival: '18:13', legs: ['16:46 五所川原 → 17:23 川部', '17:47 川部 → 18:13 新青森'], detail: 'JR Pass · 余量 1 小时 19 分钟。大雪时留意列车延误。' },
  { title: '弘南巴士', arrival: '17:06 / 18:31', legs: ['五所川原駅前 → 新青森駅南口', '候选发车 16:13 / 17:38'], detail: '付费。按当天运行公告或现场信息复核这两班。', url: 'https://www.konanbus.com/1367.html' },
  { title: '出租车', legs: ['五所川原 → 新青森站'], detail: '铁路和巴士难以衔接时，直接联系车行确认车辆、雪天车程及到站时间。', from: '五所川原駅', to: '新青森駅' },
];

export const scenarios = [
  {
    "day": 2,
    "title": "八甲田缆车停运",
    "detail": "改去青森市区、海滨或当天开放的场馆。想去浅虫温泉时，先查其他日归温泉的营业时间；ゆ～さ浅虫展望浴场维修中。到浅虫温泉下车的青い森铁道区间一般需另付费。",
    "url": "https://www.yu-sa.jp/contents/",
    "id": "mountain"
  },
  {
    "day": 2,
    "title": "错过八甲田回程巴士，或 13:43 班满员",
    "detail": "改乘末班 5 号 15:03 → 15:58。若末班已过、满员或停运，向山脚站工作人员确认可叫到的出租车和等候时间，再返回青森站。",
    "url": "https://www.jrbustohoku.co.jp/route/11/287/",
    "id": "bus"
  },
  {
    "day": 2,
    "title": "跨年烟火遇恶劣天气",
    "detail": "看市政府最新公告。若取消，保留晚餐、酒店休息和开放神社初诣。",
    "url": "https://www.city.aomori.aomori.jp/bunka_sports_kankou/bunka_geijutsu/events/1009345.html",
    "id": "fireworks"
  },
  {
    "day": 3,
    "title": "Apple Land 上午入浴时段有变",
    "detail": "官网日归时段 10:30 开始。时间紧时可从温泉乘出租车直达弘前城，并尽量在 15:00 前抵达藤崎。若当天暂停接待日归客，可从弘前站直接前往弘前城。",
    "url": "https://www.apple-land.co.jp/",
    "phone": "0172-44-3711",
    "id": "bath"
  },
  {
    "day": 3,
    "title": "藤崎 JR 班次不便",
    "detail": "去程可订白神4号（弘前 14:30 → 藤崎 14:47，指定席），或从弘前城搭出租车直达白鸟观赏广场，室内观赏设施 16:00 关闭。返程 JR 在 15:02 后要等到 17:18，提前约车去酒店或外濠。",
    "id": "swans"
  },
  {
    "day": 4,
    "title": "白神号晚点，或弘南巴士停运",
    "detail": "白神号停运时，可复核 06:47 → 07:31 的早班 JR 普通车。错过 09:45 或巴士停运时，优先联系已约车行，改在五所川原接人并直达神社。若暖炉列车衔接不上，缩短在神社的停留或取舍两处行程。",
    "phone": "0173-56-2261",
    "id": "konan"
  },
  {
    "day": 4,
    "title": "未能约到两段出租车",
    "detail": "第一段步行约 40 分钟以上，雪地更慢。第二段缺乏衔接当日列车的直达公共交通。优先在神社和暖炉列车之间取舍，有雪地驾驶经验时再考虑租车。",
    "id": "taxi"
  },
  {
    "day": 4,
    "title": "暖炉列车满员或晚点",
    "detail": "先询问 13:37 同列车普通车厢能否乘坐。15:54 → 16:37 是暖炉班次候选，至 16:46 的 JR 仅 9 分钟且要取行李。若难以衔接，优先返回五所川原转往新青森，赶 19:32 新干线。",
    "url": "https://tsutetsu.com/",
    "id": "stove"
  },
  {
    "id": "early",
    "day": 1,
    "title": "提前前往七户十和田",
    "detail": "候选早班为青森 07:56 → 新青森 08:01，转 08:37 → 七户十和田 08:51。先查当日运行与指定席。",
    "url": "https://timetables.jreast.co.jp/"
  },
  {
    "id": "tour",
    "day": 1,
    "title": "奥入濑团返程延误",
    "detail": "赶不上 18:25 时，查询七户十和田 19:22 → 新青森 19:37 的指定席及后续普通车。",
    "url": "https://timetables.jreast.co.jp/"
  }
];
