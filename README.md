# 青森冬行

2026 年 12 月 29 日至 2027 年 1 月 2 日的青森旅行攻略。React、Vite、MapLibre GL JS 与 Leaflet 构建，静态托管，无需密钥、登录或后端。

## 实验版 experimental-v2

稳定快照为 `v1.0-stable`。实验分支独立预览，正式 GitHub Pages 仍从 `main` 发布。不要从实验分支手动运行正式部署工作流。

- 选择一天，拖动时间轴或点击节点，地图跟随地点或交通区间。点「全天」看完整时间表。「设为当前」单独记录实际进度，浏览不会更改它。手机上可上下拖动面板顶部，或用箭头切换高度。
- 地图可全屏、切换轻量模式及开启三维地形。美食地图编号对应当前排序。连线表示计划顺序，实际路线使用导航链接。
- `src/journey.jsx` 管理视图联动，`src/atlas.jsx` 管理地图生命周期，`src/geography.js` 计算路线和镜头范围，`src/journey.css` 定义面板布局。离线启动、省流量模式或 WebGL 不可用时使用 Leaflet。

### MapTiler 可选底图

在未跟踪的 `.env.local` 中设置 `VITE_MAPTILER_KEY`，重启开发服务器或重新构建。浏览器 Key 会出现在构建产物和网络请求中，应在 MapTiler Cloud 限制允许的来源。不要使用服务端凭据。正式 Pages 的构建配置保持不变。

配置后从图层按钮切换 Dataviz、Streets、Outdoor 三种 v4 样式，均跟随外观。样式由 [MapTiler](https://www.maptiler.com/copyright/) 提供，包含 [OpenStreetMap](https://www.openstreetmap.org/copyright) 数据。外部底图不进入 Service Worker 离线缓存。无 Key 或样式请求失败时使用国土地理院底图。轻量二维模式和地点详情仍使用 Leaflet。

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

- 外观默认随系统，页头的外观按钮可手动切换。主题偏好保存在 `aomori-theme`。初始配色见 `index.html`，主题切换见 `src/appearance.jsx`，色彩与布局见 `src/styles.css`。
- 时间线标记按日本当地计划时间移动，手动选择独立保存。倒计时基于计划发车时刻，切回前台时刷新。没有具体时刻的接驳不推算时间。
- [项目设计技能](.agents/skills/README.md) 附带来源和使用方式。验收时切换深浅色、减少动态效果，检查地图、抽屉、车次和窄屏换行。

## 更新行程

- `src/itinerary.js` 包含日期、时间轴、住宿、景点介绍、预约、待办、备选和官方链接。每日事件按时间顺序维护，`place`、`via`、`end` 关联地点，`departure` 指定乘车段，`dining` 指定用餐区域和餐别，`backup` 关联备选。
- `src/locations.js` 包含地图地点和每日停靠顺序。连接线展示行程顺序，步行、驾车路线从各地点打开 Google Maps。
- `src/trip.js` 按日本时间计算下一项，元旦 02:00 前仍显示跨年夜。手动进度优先，时间推移不标记完成。定位由用户触发，保留在内存中 10 分钟。
- 1/1 新安排为上午在 Apple Land 日归入浴，随后游览弘前城、到藤崎看天鹅，傍晚回弘前看冬樱点灯。温泉接待时段与元日列车需要复核，时间轴标注的是计划时段。弘南巴士 1/2 09:45 正月班次、五所川原站投币柜容量和两段出租车预约列在行前准备。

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
- 首页八甲田树冰照片由 [Raita Futo](https://commons.wikimedia.org/wiki/File:Hakkoda_snow_monsters_(51885476927).jpg) 拍摄，采用 [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，已调整尺寸并在网站中裁切。雪中弘前城照片由 [Saalhaj](https://commons.wikimedia.org/wiki/File:Hirosaki-castle-winter.JPG) 提供，为公有领域。
- 底图来自[日本国土地理院](https://maps.gsi.go.jp/development/ichiran.html)，区域采用 experimental_bvmap 矢量数据，街道采用 pale 栅格地图。青森周边地形由 dem 标高瓦片加工为 Terrarium PNG（z8–9，缺失值按 0 米处理，三维显示高度放大 1.55 倍）。可使用 `node scripts/elevation.mjs` 重新生成。离线海岸线取自公有领域的 Natural Earth 1:10m 国界数据。字体为 Noto CJK 简体中文子集和 [Inter](https://rsms.me/inter/) 拉丁字符可变字重版（@fontsource-variable/inter 5.2.5），随带 SIL Open Font License。

### 摄影来源维护

上线后通过「更多」中的「摄影来源」查看。素材对应关系维护于 `src/practical.jsx` 的 `photoCredits`。
