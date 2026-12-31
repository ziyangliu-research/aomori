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
        "summary": "新干线指定席 · 转 11:37 普通车，11:43 到青森站",
        "kind": "transport",
        "status": [
          "book",
          "pass"
        ],
        "detail": "乘已预约的新干线；11:11 抵达后换乘 JR 普通车。11:12 的特急つがる只差 1 分钟，赶不上，乘 11:37 → 11:43 青森，再下一班是 12:21。",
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
        "summary": "はやぶさ31号 · 指定席",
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
    "title": "高山稻荷与暖炉列车",
    "image": "torii",
    "events": [
      {
        "time": "06:50 – 07:30",
        "title": "退房，打两个电话",
        "summary": "弘南巴士 0173-35-3212 · 出租车 0173-56-2261",
        "kind": "stay",
        "status": [
          "book"
        ],
        "detail": "问弘南巴士：07:53、09:45、12:12 今天开不开。约つがる交通：10:31 在高山神社入口接 4 个人，11:55 从神社送回来。有一个不行，或者没人接，就走备选，坐 09:04 去弘前。带上行李、现金、零钱和交通 IC 卡。",
        "phone": "0173-35-3212",
        "place": "apa",
        "backup": "planb"
      },
      {
        "time": "07:53 – 09:13",
        "title": "巴士 · 青森 → 五所川原",
        "summary": "弘南巴士，青森站前上车 · 上车前先打电话",
        "kind": "transport",
        "detail": "车头写「エルムの街」，在五所川原駅前下车。另付车费，不能用 JR Pass。班次来自 NAVITIME 的 1/1 时刻，风雪大时会停。",
        "phone": "0173-35-3212",
        "place": "aomori",
        "end": "goshogawara",
        "backup": "planb",
        "departure": true
      },
      {
        "time": "09:13 – 09:38",
        "title": "五所川原站换巴士",
        "summary": "有空的投币柜就存行李 · 买点吃的",
        "kind": "food",
        "detail": "换车有 32 分钟。投币柜够不够没有查到，没有就带着走。神社里不一定有吃的，先买好。",
        "place": "goshogawara",
        "backup": "planb"
      },
      {
        "time": "09:45 – 10:31",
        "title": "巴士 · 五所川原 → 高山神社入口",
        "summary": "弘南巴士市浦庁舎线 · ¥1,220",
        "kind": "transport",
        "detail": "在「高山神社入口」下车，出租车在那里接。",
        "phone": "0173-35-3212",
        "place": "goshogawara",
        "end": "busStop",
        "backup": "planb",
        "departure": true
      },
      {
        "time": "10:31 – 10:40",
        "title": "出租车 · 去神社",
        "summary": "つがる交通，提前电话约好 · 雪天别走路",
        "kind": "transport",
        "status": [
          "pending"
        ],
        "detail": "下车没看到车，就打 0173-56-2261。走路要 40 分钟以上。",
        "phone": "0173-56-2261",
        "place": "busStop",
        "end": "torii",
        "backup": "shrine",
        "departure": true,
        "estimated": true
      },
      {
        "time": "10:40 – 11:50",
        "title": "高山稻荷神社",
        "summary": "千本鸟居、初诣 · 11:55 坐出租车离开",
        "kind": "visit",
        "detail": "正月参拜可能排队。穿过朱红鸟居，在尽头高处回望，可以拍到全景。",
        "url": "https://takayamainari.jp/access/",
        "place": "torii",
        "backup": "shrine"
      },
      {
        "time": "11:55 – 12:05",
        "title": "出租车 · 回巴士站",
        "summary": "和去程一起约",
        "kind": "transport",
        "status": [
          "pending"
        ],
        "detail": "12:12 的巴士要是不开，就直接坐这辆车去津轻中里站，见备选。",
        "phone": "0173-56-2261",
        "place": "torii",
        "end": "busStop",
        "backup": "shrine",
        "departure": true,
        "estimated": true
      },
      {
        "time": "12:12 – 13:03",
        "title": "巴士 · 高山神社入口 → 五所川原",
        "summary": "元日开不开没查到 · 早上打电话问",
        "kind": "transport",
        "status": [
          "pending"
        ],
        "detail": "这班只看到 11 月的时刻。早上打 0173-35-3212 时一起问清楚。",
        "phone": "0173-35-3212",
        "place": "busStop",
        "end": "goshogawara",
        "backup": "shrine",
        "departure": true
      },
      {
        "time": "13:03 – 14:15",
        "title": "五所川原午餐",
        "summary": "买暖炉列车票 · 问 16:46 的 JR 开不开",
        "kind": "food",
        "detail": "风雪大，或者晚上回弘前的车说不准，就不坐暖炉列车，坐 14:33 的 JR 或 15:20 的巴士回弘前。暖炉列车不能预约，窗口现金买票，来回每人约 ¥3,740。",
        "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
        "place": "goshogawara",
        "backup": "stove",
        "dining": {
          "area": "goshogawara",
          "meal": "lunch"
        }
      },
      {
        "time": "14:40 – 15:24",
        "title": "暖炉列车 去程",
        "summary": "津轻五所川原 → 津轻中里 · 提前排队",
        "kind": "transport",
        "detail": "当天最后一趟来回。不能用 JR Pass，天气不好会停。",
        "price": "约 ¥1,870/人",
        "url": "https://tsutetsu.com/lp",
        "phone": "0173-34-2148",
        "place": "tsugaru",
        "end": "nakasato",
        "backup": "stove",
        "departure": true
      },
      {
        "time": "15:24 – 15:42",
        "title": "津轻中里站",
        "summary": "30 分钟 · 买回程票，别走远",
        "kind": "visit",
        "detail": "15:54 是最后一班暖炉列车，不能错过。",
        "place": "nakasato",
        "backup": "stove"
      },
      {
        "time": "15:54 – 16:37",
        "title": "暖炉列车 回程",
        "summary": "津轻中里 → 津轻五所川原",
        "kind": "transport",
        "detail": "到站后马上去相邻的 JR 五所川原站，只有 9 分钟换车。存了行李的话，9 分钟不够就坐 18:30 的巴士。",
        "price": "约 ¥1,870/人",
        "url": "https://tsutetsu.com/lp",
        "phone": "0173-34-2148",
        "place": "nakasato",
        "end": "tsugaru",
        "backup": "stove",
        "departure": true
      },
      {
        "time": "16:46 – 17:37",
        "title": "五所川原 → 弘前",
        "summary": "JR 五能线 · 没赶上就坐 18:30 巴士",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "JR 预告这条线一部分停运，没公布哪几班，要问窗口。巴士 18:30 → 19:40，在五所川原站前坐，终点弘前巴士总站，另付车费。",
        "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
        "place": "goshogawara",
        "end": "hirosaki",
        "backup": "stove",
        "departure": true
      },
      {
        "time": "17:45 – 18:20",
        "title": "Art Hotel 弘前シティ 入住",
        "summary": "弘前站旁",
        "kind": "stay",
        "status": [
          "book"
        ],
        "detail": "弘前市大町 1-1-2。会晚到的话，先给酒店打个电话。",
        "place": "artHotel"
      },
      {
        "time": "18:30 以后",
        "title": "弘前晚餐、点灯",
        "summary": "点灯到 21:30 · 累了或风雪大就不去",
        "kind": "food",
        "detail": "弘前公园外濠的冬樱点灯免费，坐巴士或出租车过去。元日有些店不开。明天 09:50 才坐车。",
        "place": "hirosaki",
        "alternative": "blossoms",
        "dining": {
          "area": "hirosaki",
          "meal": "dinner"
        }
      }
    ],
    "highlights": ["torii", "nakasato", "hirosaki"],
    "keyTimes": "07:53 青森 · 09:45 五所川原 · 12:12 神社入口 · 14:40 暖炉列车 · 16:46 回弘前",
    "stay": "artHotel"
  },
  {
    "date": "1/2",
    "week": "周六",
    "full": "2027-01-02",
    "title": "苹果温泉与归途",
    "image": "apple-land",
    "events": [
      {
        "time": "08:45 – 09:28",
        "title": "退房、寄存行李",
        "summary": "先看 JR 奥羽线 · 要停就马上去新青森",
        "kind": "stay",
        "status": [
          "book"
        ],
        "detail": "弘前到新青森照常开，才去泡温泉。已经有停运，或者说下午会停，就不泡了，有车马上走。行李寄存在站旁的酒店。",
        "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
        "place": "artHotel",
        "backup": "snow2"
      },
      {
        "time": "09:50 – 10:07",
        "title": "弘前 → 平贺",
        "summary": "弘南线，另购票 · 步行约 15 分钟到温泉",
        "kind": "transport",
        "detail": "班次来自 NAVITIME。出门前看一眼弘南铁道官网有没有停运公告。",
        "url": "https://konantetsudo.jp/",
        "place": "hirosaki",
        "end": "hiraka",
        "backup": "bath",
        "departure": true
      },
      {
        "time": "10:30 – 11:30",
        "title": "Apple Land 苹果温泉",
        "summary": "日归大人 ¥630 · 11:33 前离开去平贺站",
        "kind": "visit",
        "detail": "招牌浴池里漂着苹果。日归时段 10:30–14:30，1/2 不在官网公布的休馆日内。步行回平贺站约 15 分钟，雪地要多留时间。",
        "url": "https://www.apple-land.co.jp/onsen.php",
        "place": "appleLand",
        "backup": "bath",
        "phone": "0172-44-3711"
      },
      {
        "time": "11:58 – 12:14",
        "title": "平贺 → 弘前",
        "summary": "弘南线，另购票 · 每小时一班",
        "kind": "transport",
        "detail": "错过就坐 12:58 → 13:14，再接 13:45 的 JR。",
        "url": "https://konantetsudo.jp/",
        "place": "hiraka",
        "end": "hirosaki",
        "backup": "bath",
        "departure": true
      },
      {
        "time": "12:14 – 12:50",
        "title": "取行李、买午餐",
        "summary": "泡完就走，别拖到后面的车",
        "kind": "food",
        "detail": "行李在站旁的 Art Hotel。午餐可以带到新青森再吃。",
        "place": "artHotel",
        "backup": "return",
        "dining": {
          "area": "hirosaki",
          "meal": "lunch"
        }
      },
      {
        "time": "13:06 – 13:42",
        "title": "弘前 → 新青森",
        "summary": "JR 奥羽本线普通车 · 不用订座",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "后面还有 13:45、15:29、16:16，但 JR 预告全天都可能晚点或停运，越早越稳。",
        "url": "https://timetables.jreast.co.jp/",
        "place": "hirosaki",
        "end": "shinAomori",
        "backup": "return",
        "departure": true
      },
      {
        "time": "13:42 – 19:32",
        "title": "新青森站休息、晚餐",
        "summary": "站内用餐、购买伴手礼",
        "kind": "food",
        "detail": "到站先问窗口，有没有更早的新干线能改。JR 预告东北新干线 1/1 至 1/2 也可能晚点或停运。",
        "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
        "place": "shinAomori",
        "backup": "return",
        "dining": {
          "area": "shinAomori",
          "meal": "dinner"
        }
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
    "highlights": ["appleLand", "hirosaki", "shinAomori"],
    "keyTimes": "09:50 弘前 · 11:58 平贺 · 13:06 弘前 · 19:32 → 22:52 东京",
    "stay": null
  }
];

export const tasks = [
  { id: 'apple-land-day-use', title: '1/2 Apple Land 日归入浴', detail: '官网日归 10:30–14:30，大人 ¥630，1/2 不休馆。出发前可电话 0172-44-3711 再确认。' },
  {
    "id": "snow-check",
    "title": "1/1 早上 07:30 前打两个电话",
    "detail": "弘南巴士 0173-35-3212：07:53、09:45、12:12 开不开。つがる交通 0173-56-2261：10:31 神社入口接，11:55 从神社送回，4 个人。"
  },
  {
    "id": "cancel",
    "title": "退 1/2 白神 2 号的票",
    "detail": "1/2 的白神号全部停运。以前约过 1/2 出租车的话，也一起取消。"
  },
  {
    "id": "dinner",
    "title": "安排 12/31 跨年晚餐",
    "detail": "确认四人餐厅营业及是否需要预约；不是硬性待办。"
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
  { name: 'Apple Land 南田温泉', detail: '日归入浴时段、收费及苹果浴', url: appleLand.website },
  { name: '弘南铁道 · 弘南线', detail: '弘前至平贺的班次', url: 'https://konantetsudo.jp/' },
  {
    "name": "JR 东日本",
    "detail": "东北地区运行情报、停运预告",
    "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx"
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
    "name": "弘南巴士官网",
    "detail": "查看年末年始公告",
    "url": "https://www.konanbus.com/"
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

export const stays = [
  { name: 'APA 青森駅東', dates: '12/29 15:00 — 1/1 10:00 前', nights: '3 晚', address: '青森市安方 1-11-2', map: 'アパホテル 青森駅東' },
  { name: 'Art Hotel 弘前シティ', dates: '1/1 14:00 — 1/2 上午', nights: '1 晚', address: '弘前市大町 1-1-2', map: 'アートホテル弘前シティ' },
];

export const returnOptions = [
  { title: 'JR · 主方案', arrival: '13:42', legs: ['13:06 弘前 → 13:42 新青森'], detail: 'JR Pass · 距新干线发车 5 小时 50 分钟。' },
  { title: 'JR · 后续班次', arrival: '14:25 / 16:09', legs: ['13:45 弘前 → 14:25 新青森', '15:29 弘前 → 16:09 新青森'], detail: 'JR Pass · 大雪时可能停运，越早越稳。' },
  { title: 'JR · 最后补救', arrival: '16:57 / 18:13', legs: ['16:16 弘前 → 16:57 新青森', '17:41 弘前 → 18:13 新青森'], detail: 'JR Pass · 风雪天别等到这两班。' },
  { title: '出租车', legs: ['弘前 → 新青森站'], detail: 'JR 停运时联系车行，先确认车辆、雪天车程及到站时间。', from: '弘前駅', to: '新青森駅' },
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
    "title": "巴士或出租车有一个不行",
    "detail": "不去神社，改坐特急青森 09:04 → 09:38 弘前，有自由席。到弘前先问窗口：10:21 去、14:33 和 16:46 回，开不开？都行就坐 10:21 → 11:04 五所川原，暖炉列车 12:00 → 12:44、13:37 → 14:21，再坐 14:33 → 15:22 回弘前。暖炉列车也去不成，就坐 10:50 的弘南线去泡苹果温泉，12:58 → 13:14 回来。",
    "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
    "phone": "0173-34-2148",
    "id": "planb"
  },
  {
    "day": 3,
    "title": "神社出来，12:12 的巴士不开",
    "detail": "让出租车直接送到津轻中里站，往年约 35 分钟、¥4,000–5,000 一辆，雪天更久，先问司机。赶得上就坐 13:37 → 14:21 的暖炉列车回五所川原，再坐 14:33 的 JR 或 15:20 的巴士回弘前。叫不到车就在神社里等，打 0173-56-2261。",
    "phone": "0173-56-2261",
    "id": "shrine"
  },
  {
    "day": 4,
    "title": "早上说 JR 要停",
    "detail": "不去温泉，有车马上去新青森：08:04 → 08:45、08:56 → 09:39、09:51 → 10:29、10:57 → 11:36、11:39 → 12:19、12:24 → 13:02。",
    "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
    "id": "snow2"
  },
  {
    "day": 4,
    "title": "弘南线停运，或没赶上 09:50",
    "detail": "停运就不泡了，直接去新青森。没赶上时坐 10:50 → 11:07，泡到 12:30，坐 12:58 → 13:14 回来，再接 13:45 → 14:25 的 JR。",
    "url": "https://konantetsudo.jp/",
    "phone": "0172-44-3711",
    "id": "bath"
  },
  {
    "day": 4,
    "title": "昨天没坐成暖炉列车",
    "detail": "06:47、14:33、15:38 三班都确定开，才去：弘前 06:47 → 07:31 五所川原，暖炉列车 09:35 → 10:18、10:46 → 11:29，再坐 14:33 → 15:05 川部、15:38 → 16:09 新青森。有一班说不准，就直接去新青森。",
    "url": "https://tsutetsu.com/lp",
    "phone": "0173-34-2148",
    "id": "again"
  },
  {
    "day": 3,
    "title": "五所川原 → 弘前，怎么回",
    "detail": "JR：14:33 → 15:22、16:46 → 17:37、19:33 → 20:15，今天开不开都要问窗口。弘南巴士：15:20 → 16:35、18:30 → 19:40。都停了就打车，实在回不去就在五所川原住一晚。",
    "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
    "phone": "0173-35-3212",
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
