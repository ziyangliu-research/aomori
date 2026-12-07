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
  artHotel: point('Art Hotel 弘前シティ', 'アートホテル弘前シティ', 40.59813, 140.48392, null, 'hotel'),
  hiraka: point('平贺站', '弘南鉄道 平賀駅', 40.58502, 140.56105, null, 'station'),
  appleLand: point(appleLand.name, appleLand.map, 40.58811, 140.56963, 'apple-land'),
  fujisaki: point('藤崎站', '藤崎駅 青森県', 40.65418, 140.49420, null, 'station'),
  swans: point('白鸟观赏广场', '白鳥ふれあい広場 藤崎町', 40.65194, 140.49031),
  castle: point('弘前城', '弘前城', 40.60742, 140.46413, 'castle'),
  blossoms: point('弘前公园外濠', '弘前市役所 追手門', 40.60335, 140.46419, 'blossoms'),
  goshogawara: point('五所川原站', '五所川原駅', 40.80813, 140.44802, null, 'station'),
  busStop: point('高山神社入口', '高山神社入口 バス停 つがる市', 40.95418, 140.36912, null, 'station'),
  torii: point('高山稻荷神社', '高山稲荷神社', 40.93857, 140.31244, 'torii'),
  nakasato: point('津轻中里站', '津軽中里駅', 40.96198, 140.44067, 'rail', 'station'),
  kawabe: point('川部站', '川部駅', 40.64612, 140.52242, null, 'station')
};

export const dayRoutes = [
  ['ueno','shinAomori','aomori','apa','hirota','nebuta','apa','factory','harbor'],
  ['aomori','shinAomori','shichinohe','oirase','shichinohe','shinAomori','aomori'],
  ['aomori','hakkoda','aomori','ship','shrine','apa'],
  ['aomori','hirosaki','artHotel','hirosaki','hiraka','appleLand','hiraka','hirosaki','castle','hirosaki','fujisaki','swans','fujisaki','hirosaki','artHotel','blossoms'],
  ['artHotel','hirosaki','goshogawara','busStop','torii','nakasato','goshogawara','kawabe','shinAomori','tokyo'],
];

export const routeColors = ['#9e4639', '#177969', '#315c82', '#7d527c', '#a86625'];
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
