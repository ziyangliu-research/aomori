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

生产构建输出到 `dist/`。用 `npm run preview` 测试离线访问，先在线打开一次并等待 Service Worker 激活。日程、图片、字体、地点及简化海岸线会缓存。国土地理院的详细底图和外部导航需要联网。待办和备注由浏览器的 localStorage 保存，同一浏览器重新打开后可继续使用。

## 更新行程

- `src/itinerary.js` 包含日期、时间轴、住宿、景点介绍、预约、待办、备选和官方链接。每日事件按时间顺序维护，`eventExtras` 补充原始事件的链接与价格。
- `src/locations.js` 包含地图地点和每日停靠顺序。连接线展示行程顺序，精确路线从各地点打开 Google Maps。
- 弘南巴士 1/2 09:45 正月运行、1/1 藤崎接驳、五所川原站投币柜容量和两段出租车预约仍按原方案列为复核事项。1/1 的 12:00 午餐时段和 12:01 列车到达时间重叠，实际到站后开始午餐和寄存行李。12/31 跨年活动与 1/2 的 19:32 返程保留原定安排。

## 部署至 GitHub Pages

`.github/workflows/pages.yml` 在 `main` 更新后运行测试、构建和部署，也支持从 Actions 手动运行。首次使用时在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，然后运行 **Actions → Deploy to GitHub Pages → Run workflow → main**。仓库可保留私有，前提是 GitHub 套餐支持私有仓库使用 Pages，且站点的访问权限设置为公开。若套餐不支持，仓库所有者可决定升级或将仓库改为公有。

成功部署后的地址由 Actions 和 Settings → Pages 显示。默认项目地址是 `https://ziyangliu-research.github.io/aomori/`。Vite 使用相对资源路径，站内页面用 URL hash 导航。

## 素材

- 摄影清单和原图链接见网站 [摄影来源](#摄影来源维护)。Amazing AOMORI 青森县官方旅游图库允许用于推广青森旅游的网站，条款见各原图详情。保留作者权利。照片以 WebP 优化。
- 首页八甲田树冰照片由 [Raita Futo](https://commons.wikimedia.org/wiki/File:Hakkoda_snow_monsters_(51885476927).jpg) 拍摄，采用 [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/)，已调整尺寸并在网站中裁切。雪中弘前城照片由 [Saalhaj](https://commons.wikimedia.org/wiki/File:Hirosaki-castle-winter.JPG) 提供，为公有领域。
- 底图来自日本国土地理院，离线海岸线取自公有领域的 Natural Earth 1:10m 国界数据。字体为 Noto CJK 简体中文子集，随带 SIL Open Font License。

### 摄影来源维护

上线后通过页脚「摄影来源」查看。素材对应关系维护于 `src/practical.jsx` 的 `photoCredits`。
