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
        "detail": "11:11 抵达后换乘 JR 普通车。11:12 的特急つがる只差 1 分钟，赶不上，乘 11:37 → 11:43 青森，再下一班是 12:21。",
        "place": "ueno",
        "end": "shinAomori",
        "departure": true
      },
      {
        "time": "11:30 – 12:00",
        "title": "到达青森、寄存行李",
        "summary": "酒店一般 15:00 起入住，可以先寄存行李",
        "kind": "stay",
        "place": "aomori"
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
        "detail": "境内整修可能影响部分区域。",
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
        "title": "酒店入住",
        "summary": "住在青森站附近最方便",
        "kind": "stay",
        "place": "aomori"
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
        "detail": "あおもり灯りと紙のページェント，2026/12/11–2027/3/15，16:00–21:00；可以在海滨路标打卡。",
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
    "stay": "青森站附近"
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
        "summary": "Plan002 · 七户十和田站南口往返，解散后 50 分钟换乘",
        "kind": "visit",
        "status": [
          "book"
        ],
        "detail": "往返七戸十和田站南口。欣赏雪景和冰瀑，解散后距新干线发车 50 分钟。",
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
        "detail": "指定席要提前订。若旅游团严重晚点，候选为 19:22→19:37，需重新确认车票及接驳。",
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
    "stay": "青森站附近"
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
        "summary": "要提前预约 · 车上无洗手间",
        "kind": "transport",
        "status": [
          "book",
          "pass"
        ],
        "detail": "要提前预约；乘车出示预约确认及 JR Pass。JR EAST PASS 与 JAPAN RAIL PASS 可用，两种 South Hokkaido Rail Pass 不可用。车上无厕所。",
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
        "summary": "青森站附近",
        "kind": "food",
        "detail": "年末有些店不开，先查好营业的餐厅。",
        "place": "aomori",
        "dining": {
          "area": "aomori",
          "meal": "dinner"
        }
      },
      {
        "time": "18:00 – 22:45",
        "title": "回酒店休息",
        "summary": "跨年前先睡一会儿",
        "kind": "stay",
        "detail": "充电、洗澡、准备手套帽子等。",
        "place": "aomori"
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
    "stay": "青森站附近"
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
        "title": "退房",
        "summary": "带行李去青森站前",
        "kind": "stay",
        "place": "aomori"
      },
      {
        "time": "07:53 – 09:13",
        "title": "巴士 · 青森 → 五所川原",
        "summary": "弘南巴士，青森站前上车",
        "kind": "transport",
        "phone": "0173-35-3212",
        "place": "aomori",
        "end": "goshogawara",
        "departure": true
      },
      {
        "time": "09:13 – 09:38",
        "title": "五所川原站换巴士",
        "summary": "投币柜放不下大箱子",
        "kind": "food",
        "place": "goshogawara"
      },
      {
        "time": "09:45 – 10:31",
        "title": "巴士 · 五所川原 → 高山神社入口",
        "summary": "弘南巴士市浦庁舎线",
        "kind": "transport",
        "phone": "0173-35-3212",
        "place": "goshogawara",
        "end": "busStop",
        "departure": true
      },
      {
        "time": "10:31 – 10:40",
        "title": "出租车 · 去神社",
        "summary": "つがる交通 · 不用提前预约",
        "kind": "transport",
        "phone": "0173-56-2261",
        "place": "busStop",
        "end": "torii",
        "departure": true,
        "estimated": true
      },
      {
        "time": "10:40 – 12:40",
        "title": "高山稻荷神社",
        "summary": "千本鸟居、初诣",
        "kind": "visit",
        "url": "https://takayamainari.jp/access/",
        "place": "torii"
      },
      {
        "time": "12:45 – 13:00",
        "title": "出租车 · 神社 → 津轻中里",
        "summary": "约 15 分钟 · 不用提前预约",
        "kind": "transport",
        "phone": "0173-56-2261",
        "place": "torii",
        "end": "nakasato",
        "departure": true,
        "estimated": true
      },
      {
        "time": "13:37 – 14:21",
        "title": "暖炉列车 · 津轻中里 → 五所川原",
        "summary": "从津轻中里坐单程",
        "kind": "transport",
        "url": "https://tsutetsu.com/lp",
        "phone": "0173-34-2148",
        "place": "nakasato",
        "end": "tsugaru",
        "departure": true
      },
      {
        "time": "14:33 – 15:22",
        "title": "五所川原 → 弘前",
        "summary": "JR 五能线 · 直达弘前",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "url": "https://timetables.jreast.co.jp/",
        "place": "goshogawara",
        "end": "hirosaki",
        "backup": "stove",
        "departure": true
      },
      {
        "time": "15:25 – 16:15",
        "title": "酒店入住 · 弘前",
        "summary": "住在弘前站旁 · 放行李、暖和一下",
        "kind": "stay",
        "place": "hirosaki"
      },
      {
        "time": "16:30 – 17:30",
        "title": "弘前公园冬樱点灯",
        "summary": "打车到追手门 · 亮到 21:30",
        "kind": "visit",
        "status": [
          "suggest"
        ],
        "detail": "给司机看：弘前公園の追手門までお願いします。粉色的灯在追手门外的护城河边。叫不到车，就去弘前站坐往市役所方向的巴士，约 15 分钟，在「市役所前公園入口」下，元旦班次没查到。",
        "price": "免费",
        "url": "https://aomori-tourism.com/event/detail_8176.html",
        "place": "blossoms"
      },
      {
        "time": "17:45 – 19:40",
        "title": "打 maimai · GiGO 弘前",
        "summary": "看完灯直接打车去",
        "kind": "visit",
        "detail": "给司机看：GiGO弘前までお願いします。末広1-3-3です。平时开到 24:00，官网写节假日也一样。",
        "phone": "070-1458-4773",
        "url": "https://www.gigo.co.jp/shops/hirosaki",
        "place": "gigo",
        "backup": "mai"
      },
      {
        "time": "20:00 以后",
        "title": "晚餐",
        "summary": "弘前站附近",
        "kind": "food",
        "detail": "元日有些店不开，先打电话问。",
        "place": "hirosaki",
        "dining": {
          "area": "hirosaki",
          "meal": "dinner"
        }
      }
    ],
    "highlights": ["torii", "nakasato", "blossoms"],
    "keyTimes": "07:53 青森 · 09:45 五所川原 · 13:37 暖炉列车 · 14:33 回弘前",
    "stay": "弘前站附近"
  },
  {
    "date": "1/2",
    "week": "周六",
    "full": "2027-01-02",
    "title": "天鹅与归途",
    "image": "castle",
    "events": [
      {
        "time": "12:00 – 12:30",
        "title": "退房、去弘前站",
        "summary": "先看 JR 五能线和奥羽线开不开",
        "kind": "stay",
        "detail": "大雪天会减班。12:40 去、15:02 回，两班都开才坐火车去。",
        "url": "https://traininfo.jreast.co.jp/train_info/tohoku.aspx",
        "place": "hirosaki",
        "backup": "swans"
      },
      {
        "time": "12:40 – 12:59",
        "title": "弘前 → 藤崎",
        "summary": "JR 五能线 · 第 3 站下",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "在川部停 8 分钟，别下车。",
        "url": "https://timetables.jreast.co.jp/2701/train/050/051461.html",
        "place": "hirosaki",
        "end": "fujisaki",
        "backup": "swans",
        "departure": true
      },
      {
        "time": "13:10 – 14:40",
        "title": "白鸟观赏广场",
        "summary": "藤崎站步行约 10 分钟 · 14:40 往回走",
        "kind": "visit",
        "detail": "往年 12 月到 3 月末约有 300 只天鹅。旁边的观察小屋开到 16:00，冷了可以进去。",
        "url": "https://aomori-tourism.com/spot/detail_323.html",
        "place": "swans",
        "backup": "swans"
      },
      {
        "time": "15:02 – 15:22",
        "title": "藤崎 → 弘前",
        "summary": "JR 五能线 · 下一班 17:18",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "url": "https://timetables.jreast.co.jp/2701/train/050/051611.html",
        "place": "fujisaki",
        "end": "hirosaki",
        "backup": "swans",
        "departure": true
      },
      {
        "time": "15:22 – 16:05",
        "title": "取行李",
        "summary": "16:05 回到弘前站",
        "kind": "stay",
        "place": "hirosaki"
      },
      {
        "time": "16:16 – 17:04",
        "title": "弘前 → 青森",
        "summary": "JR 奥羽本线普通车 · 不用订座",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "detail": "16:57 经过新青森，不去青森站就在那里下。",
        "url": "https://timetables.jreast.co.jp/2701/train/030/034201.html",
        "place": "hirosaki",
        "end": "aomori",
        "backup": "return",
        "departure": true
      },
      {
        "time": "17:04 – 18:15",
        "title": "青森站前晚餐",
        "summary": "18:15 前回到车站",
        "kind": "food",
        "place": "aomori",
        "backup": "return",
        "dining": {
          "area": "aomori",
          "meal": "dinner"
        }
      },
      {
        "time": "18:24 – 18:29",
        "title": "青森 → 新青森",
        "summary": "JR 普通车 · 晚点就直接打车",
        "kind": "transport",
        "status": [
          "pass"
        ],
        "url": "https://timetables.jreast.co.jp/2701/timetable-v/258u2.html",
        "place": "aomori",
        "end": "shinAomori",
        "backup": "return",
        "departure": true
      },
      {
        "time": "18:29 – 19:15",
        "title": "新青森站买伴手礼",
        "summary": "1 楼旬味館",
        "kind": "visit",
        "url": "https://syunmikan-abc.com/",
        "place": "shinAomori",
        "backup": "return"
      },
      {
        "time": "19:32 – 22:52",
        "title": "はやぶさ98号",
        "summary": "全车指定席 · 回东京",
        "kind": "transport",
        "status": [
          "book",
          "pass",
          "fixed"
        ],
        "place": "shinAomori",
        "end": "tokyo",
        "departure": true
      }
    ],
    "highlights": ["swans", "hirosaki", "shinAomori"],
    "keyTimes": "12:40 看天鹅 · 15:02 回弘前 · 16:16 去青森 · 19:32 → 22:52 东京",
    "stay": null
  }
];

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

export const returnOptions = [
  { title: 'JR · 直达', arrival: '16:57', legs: ['16:16 弘前 → 16:57 新青森'], detail: 'JR Pass · 奥羽本线普通车，不用订座。' },
  { title: 'JR · 早一点', arrival: '13:42 / 14:25 / 16:09', legs: ['13:06 弘前 → 13:42 新青森', '13:45 弘前 → 14:25 新青森', '15:29 弘前 → 16:09 新青森'], detail: 'JR Pass · 大雪时可能停运，越早越稳。' },
  { title: 'JR · 最后一班', arrival: '18:13', legs: ['17:41 弘前 → 18:13 新青森'], detail: 'JR Pass · 之后赶不上 19:32 的新干线。' },
  { title: '出租车', legs: ['青森 → 新青森站'], detail: 'JR 停运或晚点时用，不用提前预约。', from: '青森駅', to: '新青森駅' },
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
    "detail": "改乘末班 5 号 15:03 → 15:58。若末班已过、满员或停运，请山脚站工作人员帮忙叫出租车。",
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
    "day": 4,
    "title": "看天鹅的火车不开",
    "detail": "坐弘南巴士浪冈线：弘前巴士总站 10:30 → 10:57 イオン藤崎店，走到天鹅那边估 10–15 分钟，回程 12:13 → 12:50。车上只能刷卡。新年开不开先打电话问。",
    "url": "https://www.navitime.co.jp/diagram/bus/00520535/00081209/1/",
    "phone": "0172-36-5061",
    "id": "swans"
  },
  {
    "day": 4,
    "title": "想泡苹果温泉",
    "detail": "弘南线 09:50 → 10:07 平贺，步行约 15 分钟。日归 10:30–14:30，大人 ¥630。回程 11:58 → 12:14，还赶得上 12:40 去看天鹅。",
    "url": "https://www.apple-land.co.jp/onsen.php",
    "phone": "0172-44-3711",
    "id": "bath"
  },
  {
    "day": 3,
    "title": "GiGO 弘前不开，打不了 maimai",
    "detail": "さくら野百货弘前店 4 楼也有，但百货店元旦只开 10:00–19:00，看完灯马上去才来得及。第二天还可以去ラウンドワン青森店（青森市浜田 3-1-1），1/1、1/2 都 24 小时营业。机台来自玩家整理的名单。",
    "url": "https://gamerch.com/maimai/533567",
    "id": "mai"
  },
  {
    "day": 3,
    "title": "14:33 的火车中途停了",
    "detail": "听站员安排。回弘前还有 JR 16:46 → 17:37、19:33 → 20:15，弘南巴士五所川原 15:20 → 16:35、18:30 → 19:40，都要先问开不开。",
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
