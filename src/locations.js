import { restaurants } from './restaurants.js';
import { appleLand } from './itinerary.js';

const point = (name, query, lat, lng, image, kind = 'place') => ({ name, query, lat, lng, image, kind });

export const locations = {
  tokyo: point('东京站', '東京駅', 35.68125, 139.76713, null, 'station'),
  ueno: point('上野站', '上野駅', 35.71376, 139.77704, null, 'station'),
  shinAomori: point('新青森站', '新青森駅', 40.82730, 140.69348, null, 'station'),
  aomori: point('青森站', '青森駅', 40.82850, 140.73475, null, 'station'),
  apa: point('APA 青森駅東', 'アパホテル 青森駅東', 40.82774, 140.73945, null, 'hotel'),
  hirota: point('广田神社', '廣田神社 青森市', 40.82275, 140.74321),
  nebuta: point('睡魔之家', 'ねぶたの家 ワ・ラッセ', 40.82922, 140.73624, 'nebuta'),
  factory: point('A-FACTORY', 'A-FACTORY 青森', 40.83003, 140.73493, 'factory'),
  harbor: point('青森海滨', '青森ベイエリア', 40.82975, 140.73538, 'harbor'),
  shichinohe: point('七户十和田站南口', '七戸十和田駅 南口', 40.71940, 141.15434, null, 'station'),
  oirase: point('奥入濑溪流', '奥入瀬渓流 雲井の滝', 40.54060, 140.97829, 'river'),
  hakkoda: point('八甲田缆车山脚站', '八甲田ロープウェー', 40.68071, 140.83182, 'mountain'),
  ship: point('八甲田丸', '青函連絡船メモリアルシップ八甲田丸', 40.83171, 140.73649, 'ship'),
  shrine: point('金生稻荷神社', '廣田神社 金生稲荷神社 青森市', 40.82275, 140.74321),
  hirosaki: point('弘前站', '弘前駅', 40.59870, 140.48501, null, 'station'),
  artHotel: point('Art Hotel 弘前シティ', 'アートホテル弘前シティ', 40.59824, 140.48525, null, 'hotel'),
  hiraka: point('平贺站', '弘南鉄道 平賀駅', 40.58502, 140.56105, null, 'station'),
  appleLand: point(appleLand.name, appleLand.map, 40.58811, 140.56963, 'apple-land'),
  fujisaki: point('藤崎站', '藤崎駅 青森県', 40.65418, 140.49420, null, 'station'),
  swans: point('白鸟观赏广场', '白鳥ふれあい広場 藤崎町', 40.65194, 140.49031),
  castle: point('弘前城', '弘前城', 40.60742, 140.46413, 'castle'),
  blossoms: point('弘前公园外濠', '弘前市役所 追手門', 40.60335, 140.46419, 'blossoms'),
  // Centre of the 末広1 block. Navigation searches by name.
  gigo: point('GiGO 弘前', 'GiGO弘前 弘前市末広1-3-3', 40.60861, 140.50047),
  goshogawara: point('五所川原站', '五所川原駅', 40.80813, 140.44802, null, 'station'),
  busStop: point('高山神社入口', '高山神社入口 バス停 つがる市', 40.95418, 140.36912, null, 'station'),
  torii: point('高山稻荷神社', '高山稲荷神社', 40.93857, 140.31244, 'torii'),
  nakasato: point('津轻中里站', '津軽中里駅', 40.96198, 140.44067, 'rail', 'station'),
  tsugaru: point('津轻五所川原站', '津軽五所川原駅', 40.80900, 140.44849, 'rail', 'station'),
  uto: point('善知鸟神社', '善知鳥神社 青森市', 40.82589, 140.74193),
  kawabe: point('川部站', '川部駅', 40.64612, 140.52242, null, 'station')
};

export const dayRoutes = [
  ['ueno','shinAomori','aomori','apa','hirota','nebuta','apa','factory','harbor'],
  ['aomori','shinAomori','shichinohe','oirase','shichinohe','shinAomori','aomori'],
  ['aomori','hakkoda','aomori','ship','shrine','apa'],
  ['aomori','goshogawara','busStop','torii','nakasato','tsugaru','goshogawara','hirosaki','artHotel','blossoms','gigo','artHotel'],
  ['artHotel','hirosaki','hiraka','appleLand','hiraka','hirosaki','fujisaki','swans','fujisaki','hirosaki','shinAomori','tokyo'],
];

export const routeColors = ['#e0653a', '#1c9a86', '#3b82c4', '#a566b5', '#c98a1e'];
const shinkansen = [[35.9119,139.6241],[36.559,139.898],[37.398,140.388],[37.754,140.46],[38.26,140.88],[39.701,141.137],[40.269,141.291],[40.509,141.432],[40.719,141.154]];

export function routeLine(ids) {
  const coordinates = ({ lat, lng }) => [lat, lng];
  return ids.flatMap((id, index) => {
    const start = ids[index - 1];
    if (id === 'shinAomori' && start === 'ueno') return [...shinkansen, coordinates(locations[id])];
    if (id === 'tokyo' && start === 'shinAomori') return [...shinkansen.slice().reverse(), coordinates(locations[id])];
    return [coordinates(locations[id])];
  });
}

// Hours are ordinary winter hours, in Japan time. Special closures override them.
const tourism = id => 'https://aomori-tourism.com/spot/detail_' + id + '.html';
const jr = 'https://timetables.jreast.co.jp/';
const tsutetsu = 'https://tsutetsu.com/';
const info = {
  tokyo: { text: '返程新干线终点，1 月 2 日 22:52 抵达。' },
  ueno: { text: '东北新干线出发站，站内跟随「新幹線」标识前往地下站台。' },
  aomori: { text: '东口一侧通往站前市场、海滨和睡魔之家。前往八甲田时在站前巴士乘车点候车。', url: 'https://www.jreast.co.jp/estation/station/info.aspx?StationCd=25' },
  shinAomori: { text: '奥羽本线与东北新干线换乘站。1 楼有餐饮和土产，2 楼设旅游信息中心。' },
  apa: { text: '青森市安方 1-11-2 · 连住三晚。', hours: '12/29 15:00 起入住，1/1 10:00 前退房' },
  artHotel: { text: '弘前站中央口旁，弘前市大町 1-1-2。', hours: '1/1 14:00 起入住，次日上午退房', url: 'https://www.art-hirosaki-city.com/' },
  hirota: { text: '金生稻荷神社也在境内，参拜区域以现场整修围挡为准。', url: 'https://hirotajinja.or.jp/' },
  nebuta: { text: '展厅保留青森睡魔祭使用的大型灯车。沿侧面绕行，可以近看和纸、彩绘和骨架。', hours: '冬季 09:00–18:00 · 12/31、1/1 休馆', url: 'https://www.nebuta.jp/warasse/' },
  factory: { text: '青森站旁的苹果酒工房。短暂停留可买苹果汁、甜点和果酱，餐厅通常 11:00–18:00。', hours: '商店 10:00–19:00', url: 'https://afactory-abc.com/' },
  harbor: { text: '沿 A-FACTORY 与睡魔之家之间的海滨看和纸灯饰，低角度可把贝桥和雪面灯光一起拍入画面。', hours: '12/11–3/15 点灯 16:00–21:00', url: 'https://aomori-tourism.com/event/detail_6836.html' },
  shichinohe: { text: '奥入濑冬季团在南口环岛集合和解散。候车期间可到站旁的道之驿。' },
  oirase: { text: '冬の奥入瀬デイタイムツアー。溪流从十和田湖流出。马门岩沿线常见冰柱，云井之瀑可拍到水流和雪覆岩壁。游览点由当日团行程决定。', url: 'https://frozen-oirase.com/plan002.html' },
  hakkoda: { text: '缆车越过山毛榉林，接近山顶站时可看青森冷杉上逐渐形成的树冰。晴天可把树冰、山脊和缆车一同取景。', hours: '冬季通常上行末班 15:40，下行 16:00 · 强风可能停运', url: 'https://hakkoda-ropeway.jp/' },
  ship: { text: '「2027 八甲田丸カウントダウン」在昔日往返青森、函馆的青函联络船旁举行。在港边听汽笛、看烟火，免费参加。', url: 'https://www.city.aomori.aomori.jp/bunka_sports_kankou/bunka_geijutsu/events/1009345.html' },
  shrine: { text: '广田神社境内的稻荷神社，参拜 24 小时可行，社务所 12/31 23:00 至次日 02:00 开放。', url: 'https://hirotajinja.or.jp/' },
  uto: { text: '位于青森市中心，可作为深夜初诣备选。' },
  hirosaki: { text: '中央口一侧是酒店与市区巴士。去平贺乘弘南铁道，去藤崎查停靠藤崎的 JR 班次。' },
  hiraka: { text: '弘南铁道弘南线，前往 Apple Land 步行约 15 分钟。', url: 'https://konantetsudo.jp/' },
  appleLand: { text: '位于平川市南田温泉，特色浴池漂着当地苹果。弘前站免费接送车仅供预约住宿的客人使用。', phone: appleLand.phone, hours: '日归 10:30–14:30，最晚 14:00 入场，大人 ¥630 · 12/31、1/5、1/6 休', url: 'https://www.apple-land.co.jp/onsen.php' },
  swans: { text: '藤崎站步行约 10 分钟，冬季可在河边观察越冬天鹅。', hours: '12/1–3/31 观赏设施 09:00–16:00', url: tourism(323) },
  fujisaki: { text: 'JR 五能线车站。步行至白鸟观赏广场约 10 分钟。往弘前 15:02 后下一班 17:18。' },
  castle: { text: '天守内部因保存修缮暂停开放。白天可沿城门、石垣和本丸散步，外濠市役所一侧适合拍冬樱倒影。', url: tourism(205) },
  blossoms: { text: '冬に咲くさくらライトアップ。沿追手门一带的外濠，粉色灯光投在积雪的樱树上。', hours: '12/1–2/28 日落至 21:30 · 免费', url: 'https://aomori-tourism.com/event/detail_8176.html' },
  goshogawara: { text: 'JR 站与津轻铁道站相邻。回弘前的 JR 是 14:33、16:46 和 19:33。' },
  busStop: { text: '在「高山神社入口」巴士站下车后换预约出租车，步行到神社超过 40 分钟。', url: 'https://www.konanbus.com/1352.html' },
  torii: { text: '穿过朱红鸟居，在尽头高处回望，可拍到鸟居沿雪中庭园曲折延伸的全景。正月参拜可能排队。', url: 'https://takayamainari.jp/access/' },
  gigo: { text: '街机厅，有 maimai でらっくす。在国道 7 号线边，烤肉店ひがしやま后面。弘前市末広 1-3-3。', hours: '平时 10:00–24:00 · 元旦未确认', url: 'https://www.gigo.co.jp/shops/hirosaki' },
  nakasato: { text: '津轻铁道起点之一，先到窗口买暖炉列车票。车厢内使用达磨煤炉，常可买鱿鱼干烤着吃。', url: tsutetsu },
  tsugaru: { text: '暖炉列车到站后步行换至相邻的 JR 五所川原站。', url: tsutetsu },
  kawabe: { text: '五能线转奥羽本线。往弘前方向的列车在此下车，换乘往新青森方向的列车。' },
};
for (const [id, loc] of Object.entries(locations)) {
  if (loc.kind === 'station') loc.url = jr;
  Object.assign(loc, info[id]);
}

export const areas = ['aomori','harbor','hirosaki','castle','shichinohe','goshogawara','nakasato','shinAomori','appleLand','swans','hakkoda','torii','oirase','kawabe','ueno','tokyo'];

function localPoint(name, query, lat, lng, text, extra) {
  return { ...point(name, query, lat, lng), kind:'amenity', text, ...extra };
}

// Shared by Leaflet and place details. Only restaurants appear on the dining page.
Object.assign(locations, restaurants, {
  aspam: localPoint('ASPAM 物产馆', '青森県観光物産館アスパム', 40.82979, 140.74096, '青森港三角形大楼，一层有土产和苹果派，展望台另收费。', { hours: '冬季 08:30–18:00 · 12/31 休馆', url: tourism(4) }),
  stationInfo: localPoint('青森站东口信息中心', '青森市観光交流情報センター', 40.82870, 140.73523, '站前室内停留点，可查巴士与观光资料。', { hours: '开馆 06:00–22:00 · 12/31、1/1 咨询至 17:00', url: tourism(6762) }),
  michi: localPoint('七户町文化村物产馆', '道の駅しちのへ 七戸町文化村', 40.71669, 141.15509, '站旁道之驿，时间短可买当地食品带走。', { hours:'冬季 09:00–18:00 · 12/31、1/1 休',url:tourism(332) }),
  tachi: localPoint('立佞武多之馆', '立佞武多の館', 40.81094, 140.44330, '巨型立佞武多灯车展览。只适合在五所川原有较长停留时参观。', { hours:'冬季 09:00–17:00 · 元日休馆',url:tourism(300) }),
  goshoInfo: localPoint('五所川原站旁问讯处', '五所川原市観光案内所', 40.80898, 140.44760, '可查询站前餐饮、行李及换乘。', { hours:'08:30–17:00 · 12/31、1/1 休',url:tourism(6772) }),
  nakasatoHall: localPoint('津轻中里站候车厅', '津軽中里駅 駅ナカにぎわい空間', 40.96198, 140.44067, '先买暖炉车票，利用站内候车时间吃自备便当。', {url:tsutetsu}),
  yurapark: localPoint('中泊汤乐公园', '中泊町 湯らぱ～く',40.96751,140.43804, '津轻中里站步行约 8 分钟的温浴休息点，适合长时间候车。',{hours:'通常 08:00–21:00 · 周四至 19:00',url:tourism(9532)}),
  lovina: localPoint('LOVINA 站楼', '青森駅ビル ラビナ', 40.82832, 140.73508, '青森站楼里的商店街，有土产和咖啡，适合取暖。', { hours:'10:00–20:00 · 12/31、1/1 至 17:00，1/2 至 19:00', url:'https://lovina-abc.com/' }),
  shipInside: localPoint('八甲田丸船内', '青函連絡船メモリアルシップ八甲田丸', 40.83171, 140.73649, '退役的青函渡轮，可看驾驶台、机房和运列车的甲板。', { hours:'冬季 09:00–17:00，16:30 停止入场 · 周一、12/31、1/1 休', url:tourism(3) }),
  shunmikan: localPoint('あおもり旬味館', 'あおもり旬味館 新青森駅', 40.82745, 140.69360, '新青森站一层，有海鲜、拉面、咖啡和土产。', { hours:'12/31、1/1 09:00–18:00 · 1/2 至 20:00', url:'https://syunmikan-abc.com/' }),
  neputaMura: localPoint('津轻藩睡魔村', '津軽藩ねぷた村', 40.61050, 140.46640, '弘前公园东北角，看大型灯车，听津轻三味线。', { hours:'09:00–17:00 · 全年无休', url:tourism(211) }),
  shinInfo: localPoint('新青森旅游信息中心', 'あおもり観光情報センター 新青森駅',40.82836,140.69349, '新青森站二层检票口附近，查列车接驳和站内餐饮。',{hours:'08:30–19:00',url:tourism(6765)}),
});
