# miraduo · Brand Visual Identity (VI) & Flagship UI

本仓库为 **miraduo（以变现为核心的 AI 内容智能体）** 官方定稿版 **品牌视觉识别手册（VI）与旗舰官网（UI）** 纯前端交互工程，零构建依赖，可直接本地启动预览或一键部署至 GitHub Pages / Cloudflare Pages。

## 核心页面入口

| 页面路径 | 说明 |
| :--- | :--- |
| [`index.html`](./index.html) | **miraduo 旗舰品牌官网（Flagship UI）**：Apple 灵动岛 × ColorOS 流体云悬浮胶囊顶栏、100% 原色真人实拍视频首屏、重工拉丝钢银与 OLED 曜石黑交替场域、Apple Bento `2×2` 主导卡片网格与巨型粉银过渡宣言铭牌 |
| [`vi.html`](./vi.html) | **miraduo 官方视觉识别总册（VI System）**：涵盖 3D 重电镀铬银棱角×斜切玫瑰粉芯 Logo 系统、`70% / 26% / 4%` 材质色彩架构、`Saira` × `阿里妈妈数黑体` 几何双字体规范、灵动岛与 Bento 栅格法则、原片百搭实证与全平台社交矩阵 |
| [`index-v4.html#studio`](./index-v4.html) | **miraduo 分镜创作工作台（Storyboard Studio 原型）**：支持镜头脚本编辑、`9:16 / 3:4 / 16:9` 画幅切换与 JSON 导出 |
| [`palette.html`](./palette.html) | **色彩与光学材质实验室（Palette Lab）**：多组重金属与娱乐撞色配比对照 |

## 最终定稿视觉基因（Locked Design Tokens）

1. **色彩与光学材质配比（`70% + 26% + 4%`）**
   - **`70%` 重工电镀铬银 & OLED 曜石舞台黑**：拉丝冷钢银折光底盘（`#6E7B90 ↔ #E4ECF6`）与纯净深黑舞台（`#06070C → #0E111A`）交替压舱，配合 16 节点暗枪铬高反差倒角环（`#202634 ↔ #FFFFFF`）。
   - **`26%` 冷调冰晶阳极钛粉 × 液态铂银大面板**：左段冷调冰莓钛粉（`#F6D0EB → #E594CA`）经炽白高光脊（`#FFFFFF`）过渡至液态铂银（`#DCE6F5 → #AAB8CE`），专用于 `2×2 / 2×1` Bento 主卡与 `MONETIZE.` 巨型宣言铭牌；首屏主召唤键采用冷光冰晶科技粉（`.btn-cyber-pink`）。
   - **`4%` 冰钻渐变蓝（Ice-Diamond Blue）**：`#E4F8FF → #7CE0FF → #3594FF`，严格仅赋予顶栏灵动岛「`✦ 立即生成`」等核心生成入口与 `6–8px` 精密指示星点。
2. **中英同源几何字体系统**
   - **西文展示 / 导航 / 指标数字**：`Saira`（`600 / 700 / 800` + Italic，全大写几何方肩骨骼）。
   - **中文核心展示巨标**：`阿里妈妈数黑体 Alimama ShuHeiTi`（方硬几何外框 + 45° 机械微折角，与 `Saira` 骨骼 1:1 咬合，纯矢量零描边）。
   - **中文正文与辅助阅读**：`PingFang SC` / `Noto Sans SC`（`400 / 500`）。
3. **3D 重铬银棱角 × 玫瑰粉芯官方字标引擎（[`cyber-logo-3d.js`](./cyber-logo-3d.js)）**
   - 100% 锁死 `assets/official/` 官方原版 `miraduo` 与艺术小写 `m` 矢量轮廓（一笔不改），基于精确二维欧氏距离场实时生成 8 切面 45° 钻石重铬倒角与斜切银光玫瑰粉芯。
4. **「图归图、字归字」原色影像保护**
   - 所有真人实拍视频、时尚穿搭、美妆与 AI 短剧成片 100% 原色直出，零竖百叶条纹遮罩、零半透明脏粉雾滤镜。

## 本地运行预览

```bash
python3 -m http.server 8901 --bind 127.0.0.1
```

启动后在浏览器访问：
- 旗舰官网：`http://127.0.0.1:8901/`
- 官方 VI 手册：`http://127.0.0.1:8901/vi.html`
