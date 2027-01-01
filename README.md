# 青森冬行

2026 年 12 月 29 日至 2027 年 1 月 2 日的青森旅行攻略。React、Vite 与 Leaflet 构建，静态托管，无需密钥、登录或后端。

## 本地开发

使用 Node.js 22.12 或更新版本。

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

生产构建输出到 `dist/`。用 `npm run preview` 测试离线访问，先在线打开一次并等待 Service Worker 激活。日程、图片、字体、地点及简化海岸线会缓存。国土地理院的详细底图和外部导航需要联网。待办、备注和手动选择的当前项目由浏览器的 localStorage 保存，同一浏览器重新打开后可继续使用。

## 界面维护

- 外观默认夜间，页头的外观按钮可切换浅色或跟随系统。主题偏好保存在 `aomori-theme`。初始配色见 `index.html`，主题切换见 `src/appearance.jsx`，色彩与布局见 `src/styles.css`。
- 时间线标记按日本当地计划时间移动，手动选择独立保存。倒计时基于计划发车时刻，切回前台时刷新。没有具体时刻的接驳不推算时间。
- 首页立体地形由 `src/terrain.jsx` 用离线海岸线绘制。山峰位置与海拔为真实值，坡面经过风格化处理。只在切换日期或拖动时重绘。
- 时间轴条目点开后显示说明与链接，当前项和深链接目标自动展开。左右滑动切换日期。
- [项目设计技能](.agents/skills/README.md) 附带来源和使用方式。验收时切换深浅色、减少动态效果，检查地图、抽屉、车次和窄屏换行。

## 更新行程

- `src/itinerary.js` 包含日期、时间轴、住宿、景点介绍、预约、待办、备选和官方链接。每日事件按时间顺序维护，`place`、`via`、`end` 关联地点，`departure` 指定乘车段，`dining` 指定用餐区域和餐别，`backup` 关联备选。
- `src/locations.js` 包含地图地点和每日停靠顺序。连接线展示行程顺序，步行、驾车路线从各地点打开 Google Maps。
- `src/trip.js` 按日本时间计算下一项，元旦 02:00 前仍显示跨年夜。手动进度优先，时间推移不标记完成。定位由用户触发，保留在内存中 10 分钟。
- 1/1、1/2 是风雪版：1/1 是实际走法，巴士去高山稻荷，打车到津轻中里坐暖炉列车，再坐 JR 回弘前，1/2 上午泡苹果温泉，下午坐五能线看天鹅，再去新青森。五能线不开时留在弘前，两条路线都在 `days` 里，用 `gate`、`outing`、`instead` 标记。两天的备选写在 `scenarios`。首页在这两天显示 JR 运行情报入口。

## 随行功能

- `src/reminders.js` 列出必须赶的时间，构建时生成 `reminders.ics`，每项两次提醒。改动车次时同时改这里，测试会核对两边时刻。`tentative` 表示还要另订的班次。
- `src/plan.js` 把临时改动叠加在原行程上：跳过、推迟、换地方。定时项不会移动，放不下的弹性项会略过。改动存在浏览器的 `aomori-plan`，通过 `#plan-…` 链接分享，不经过服务器。
- `src/voice.js` 把中文语句转成操作。会改动计划的语句要点按确认，15 秒不确认就作废。识别由浏览器提供，通常需要联网，音频由浏览器厂商处理。朗读使用系统语音。
- `src/live.jsx` 是首页，旅行期间默认打开，一眼看到下一个要赶的时间、现在和接下来、来得及去的地方。位置只留在手机内存中，动身时间按直线距离粗估，没有定位时按行程推算。
- `src/ideas.js` 列出可以临时去的地方，以及 12/29–1/2 每天的营业时间和出处。推荐会给下一个要赶的时间留出路程，`unsure` 的日期没能核实假期时间，页面标为「营业未核实」，不能直接换进计划。

## 美食资料

- `src/restaurants.js` 单独维护日文店名、地址、近似坐标、预估人均、菜品与来源。通过地点 ID 复用详情、地图和导航。点评、菜单和假期查询链接是外部检索入口。未找到可核实的时段时不填写时间。
- `hours` 为常规时段，`off` 和 `byDay` 按周日为 0，`annual` 保存明确的固定休业日。专门公告用 `notices` 按完整日期覆盖，包含 `url` 及 `closed: true` 或 `hours`。营业时段沿用 `11:00–14:00 / 17:00–21:00` 格式。`archive` 标记历史资料年份。
- `src/dining.js` 综合排序优先本地，再按地方特色、县旅游读者推荐、预算、营业安排和直线距离排序。推荐程度以编辑选店为主，不使用平台评分。时间预算和距离都不会筛掉店铺。
- `#food` 为独立入口，兼容 `#nearby`。用餐链接如 `#food-3-4` 对应第 3 天索引 4 的项目，带入餐别和日期。页面与餐饮数据随站点离线缓存。

## 部署至 GitHub Pages

`.github/workflows/pages.yml` 在 `main` 更新后运行测试、构建和部署，也支持从 Actions 手动运行。首次使用时在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，然后运行 **Actions → Deploy to GitHub Pages → Run workflow → main**。仓库可保留私有，前提是 GitHub 套餐支持私有仓库使用 Pages，且站点的访问权限设置为公开。若套餐不支持，仓库所有者可决定升级或将仓库改为公有。

成功部署后的地址由 Actions 和 Settings → Pages 显示。默认项目地址是 `https://ziyangliu-research.github.io/aomori/`。Vite 使用相对资源路径，站内页面用 URL hash 导航。

## 素材

- 摄影清单和原图链接见网站 [摄影来源](#摄影来源维护)。Amazing AOMORI 青森县官方旅游图库允许用于推广青森旅游的网站，条款见各原图详情。保留作者权利。照片以 WebP 优化。
- 雪中弘前城照片由 [Saalhaj](https://commons.wikimedia.org/wiki/File:Hirosaki-castle-winter.JPG) 提供，为公有领域。
- 底图来自日本国土地理院，离线海岸线取自公有领域的 Natural Earth 1:10m 国界数据。数字与拉丁字符使用 [Saira](https://github.com/Omnibus-Type/Saira) 可变字体（@fontsource-variable/saira 5.3.1）。中文优先使用系统字体，Noto CJK 简体中文子集作为后备。均随带 SIL Open Font License。

### 摄影来源维护

上线后通过「更多」中的「摄影来源」查看。素材对应关系维护于 `src/practical.jsx` 的 `photoCredits`。
