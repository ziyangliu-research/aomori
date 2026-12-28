import { locations } from './locations.js';

const digits = { 一:1, 二:2, 两:2, 三:3, 四:4, 五:5, 六:6, 七:7, 八:8, 九:9 };
function number(text) {
  if (/^\d+$/.test(text)) return Number(text);
  const [, tens, ten, ones] = /^([一二两三四五六七八九])?(十)?([一二三四五六七八九])?$/.exec(text) || [];
  return (ten ? (digits[tens] || 1) * 10 : digits[tens] || 0) + (digits[ones] || 0);
}
export function minutesIn(text) {
  if (/一个半小时/.test(text)) return 90;
  if (/半个?小时|半个钟/.test(text)) return 30;
  const hours = /(\d+|[一二两三])个?小时/.exec(text);
  if (hours) return number(hours[1]) * 60;
  if (/[一1]刻钟?/.test(text)) return 15;
  const found = /(\d+|[一二两三四五六七八九十]+)\s*分/.exec(text);
  return found ? number(found[1]) : null;
}

const spoken = { 天鹅:'swans', 苹果温泉:'appleLand', 温泉:'appleLand', 酒店:null, 青森站:'aomori', 新青森:'shinAomori', 弘前站:'hirosaki', 弘前城:'castle', 睡魔:'nebuta', 稻荷:'torii', 八甲田丸:'ship', 缆车:'hakkoda', 广田神社:'hirota', 五所川原:'goshogawara', 藤崎:'fujisaki', 津轻中里:'nakasato' };
function placeIn(text) {
  const word = Object.keys(spoken).filter(key => spoken[key] && text.includes(key)).sort((a, b) => b.length - a.length)[0];
  return word ? spoken[word] : Object.keys(locations).find(id => text.includes(locations[id].name)) || null;
}

export function understand(raw) {
  const text = raw.replace(/[\s，。？！,.?!]/g, '');
  const min = minutesIn(text);
  // A refusal must not be read as the command it refuses.
  if (/(别|不要|不用|不能|先不|不想)(跳过|取消|推迟|撤销)/.test(text)) return { type:'unknown' };
  if (/撤销|撤回|恢复|改回/.test(text)) return { type:'undo' };
  if (/错过|赶不上|没赶上|备选/.test(text)) return { type:'backup' };
  if (/推迟|延后|多待|多玩|再待|再玩|迟到|晚点|晚了|延误/.test(text) || (/晚/.test(text) && min)) return { type:'late', min: Math.min(240, min || 15) };
  if (/跳过|不去了?|取消/.test(text)) return { type:'skip' };
  if (/导航|怎么走|带我去|路线/.test(text)) return { type:'navigate', place: placeIn(text) };
  if (/推荐|不知道去|没地方去|去哪里?玩|哪里好玩|来得及去|无聊/.test(text)) return { type:'ideas' };
  if (/吃|饿|餐|美食/.test(text)) return { type:'food' };
  if (/车|多久|来得及|动身|出发|几点/.test(text)) return { type:'departure' };
  if (/到了|下一项|下一个|下一站|完成|结束了|走了/.test(text)) return { type:'done' };
  if (/在哪|位置|定位/.test(text)) return { type:'locate' };
  if (/安排|行程|接下来|现在|今天|去哪|干什么|做什么/.test(text)) return { type:'now' };
  return { type:'unknown' };
}

export const Recognition = globalThis.SpeechRecognition || globalThis.webkitSpeechRecognition;

export function speak(text) {
  if (!globalThis.speechSynthesis) return false;
  speechSynthesis.cancel();
  const line = new SpeechSynthesisUtterance(text.replace(/→/g, '到').replace(/(\d{1,2}):(\d{2})/g, (_, h, m) => Number(h) + '点' + (m === '00' ? '整' : m + '分')));
  line.lang = 'zh-CN';
  line.rate = .95;
  speechSynthesis.speak(line);
  return true;
}
