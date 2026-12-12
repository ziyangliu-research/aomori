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

## 更新行程

- `src/itinerary.js` 包含日期、时间轴、住宿、景点介绍、预约、待办、备选和官方链接。每日事件按时间顺序维护，`place`、`via`、`end` 关联地点，`departure` 指定乘车段，`explore` 和 `backup` 关联周边和备选。
- `src/locations.js` 包含地图地点和每日停靠顺序。连接线展示行程顺序，步行、驾车路线从各地点打开 Google Maps。
- `src/trip.js` 按日本时间计算下一项，元旦 02:00 前仍显示跨年夜。手动进度优先，时间推移不标记完成。定位由用户触发，保留在内存中 10 分钟。
- 附近推荐基于 1.3 公里内的本地地点，`minutes` 为预计停留时间，`window` 是普通营业时段的分钟数，`closed` 是已知休业日。按直线距离乘 1.35、每分钟 60 米估算雪地步行，另留 10 分钟。特殊营业时间以店家公告为准。
- 1/1 新安排为上午在 Apple Land 日归入浴，随后游览弘前城、到藤崎看天鹅，傍晚回弘前看冬樱点灯。温泉接待时段与元日列车需要复核，时间轴标注的是计划时段。弘南巴士 1/2 09:45 正月班次、五所川原站投币柜容量和两段出租车预约列在行前准备。

## 部署至 GitHub Pages

`.github/workflows/pages.yml` 在 `main` 更新后运行测试、构建和部署，也支持从 Actions 手动运行。首次使用时在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，然后运行 **Actions → Deploy to GitHub Pages → Run workflow → main**。仓库可保留私有，前提是 GitHub 套餐支持私有仓库使用 Pages，且站点的访问权限设置为公开。若套餐不支持，仓库所有者可决定升级或将仓库改为公有。

成功部署后的地址由 Actions 和 Settings → Pages 显示。默认项目地址是 `https://ziyangliu-research.github.io/aomori/`。Vite 使用相对资源路径，站内页面用 URL hash 导航。

## 素材

- 摄影清单和原图链接见网站 [摄影来源](#摄影来源维护)。Amazing AOMORI 青森县官方旅游图库允许用于推广青森旅游的网站，条款见各原图详情。保留作者权利。照片以 WebP 优化。
- 首页八甲田树冰照片由 [Raita Futo](https://commons.wikimedia.org/wiki/File:Hakkoda_snow_monsters_(51885476927).jpg) 拍摄，采用 [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，已调整尺寸并在网站中裁切。雪中弘前城照片由 [Saalhaj](https://commons.wikimedia.org/wiki/File:Hirosaki-castle-winter.JPG) 提供，为公有领域。
- 底图来自日本国土地理院，离线海岸线取自公有领域的 Natural Earth 1:10m 国界数据。字体为 Noto CJK 简体中文子集，随带 SIL Open Font License。

### 摄影来源维护

上线后通过「更多」中的「摄影来源」查看。素材对应关系维护于 `src/practical.jsx` 的 `photoCredits`。
