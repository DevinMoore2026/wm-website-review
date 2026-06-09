# WarmManHeating × VineHeat™ Greater China Master Hub — 官方门户 v2

> **项目代号:** `WM-VINEHEAT-GC-PORTAL-2026`
> **品牌定位:** 美国 TC 公司 VineHeat PTC-Circ™ 大中华区独家总代理 / 制造交付伙伴 / 商务中枢
> **本地合规主体:** 无锡霍曼智能环境科技有限公司（霍曼人智能供暖；WarmManHeating）

---

## 🎯 项目目标

构建一个**电影级双轨道**（B2B 工业 + B2C 消费）一体化企业官网，承担三大战略任务：

1. **B2B 工业枢纽** — 面向企业 CTO / 采购总监 / 床品家电品牌经理，输出 VineHeat PTC-Circ™ 自适应圆形 PTC 自控温加热线的技术权威 + 国内现货确定性。
2. **B2C 品牌生活馆** — 面向高端宠物用户 + 渠道合伙人，建立 VineHeat 智能宠物温控品牌资产，打造 Dyson 级简约高端心智。
3. **法律/认知防火墙** — 通过中国法人、本地税务、本地 ICP 与服务热线，与美国 TC 全球门户实现彻底的本地化隔离。

---

## 🔄 v2 優化重點 (2026 Rebuild)

| 頁面 | 核心改動 |
|------|---------|
| Page 1 Gateway | 重寫雙側文案為英文定位語 · 橙色邊框法律隔離 banner · 新增 pills 快速掃描 |
| Page 2 B2B Tech | 衝突利益規避聲明 · 聯名吊牌視覺展示 · CTA 改為 "Request Co-Branded Integration Blueprint" |
| Page 2 B2B Bedding | Section 01 重新定位為 OEM 成分品牌訴求 · 明確聲明不生產成品電熱毯 |
| Page 3 B2C Pet | 全幅 Hero Banner + 三大 VP 覆蓋文字 · 產品卡加入 Safety Metric 徽章 · 城市合伙人三核心利益擴展 |
| Page 4 Contact | 移除高摩擦"採購量"字段 → 換為"應用領域"下拉 · B2C 加入姓名字段 · SLA 即時標牌 · 套件內容清單 |

## ✅ 已完成功能

### 📄 5 个核心页面（5-Page Navigation Architecture）

| # | 路径 | 内容 |
|---|------|------|
| 1 | `/index.html` | **Gateway Landing Page** — 50/50 双门户分屏 Hero，hover 自动对侧 30% 调暗的互斥微交互 |
| 2 | `/b2b-tech.html` | **B2B 技术源头与本地交付** — 金质授权证书 + 制造良率计数器 + 交互式 PTC 自控温 SVG 模拟器 + 摧毁性测试数据 |
| 3 | `/b2b-bedding.html` | **B2B 柔性供暖整体方案** — ±0.3°C 10× 精度对比 + 4 阶段智能睡眠时间轴 + 节能曲线 + 联名成分品牌引擎 |
| 4 | `/b2c-pet.html` | **VineHeat 智能宠物温控生活馆** — 极致生命守护叙事 + 4 款产品矩阵 + 10000+ 信任锚 + 城市合伙人控价政策 |
| 5 | `/contact.html` | **双轨道线索行动中心** — B2B 企业邮箱验证 / B2C 零售商表单，全部接入 RESTful Table API |

### 🎨 设计系统

- **色彩绝对统一性**：Deep Obsidian Black `#0B0B0B` + Precision Orange `#FF6600` + Pure White `#FFFFFF` + Muted Platinum `#CCCCCC` + Gunmetal Divider `#222222`
- **字体栈**：Inter (display) + Noto Sans SC (中文) + JetBrains Mono (数据 / 仪表盘)
- **栅格规则**：严格 16:9，每个核心 section 强制 `height:100vh + scroll-snap-type:y mandatory + scroll-snap-align:start`
- **响应式**：在 ≤1100px 自动降级为单列；≤820px 完全栈叠并关闭 scroll-snap

### ⚡ 动态行为

- **动态导航上下文切换**（`js/nav.js`）
  - Gateway：显示全球企业名 + 双门户入口
  - B2B：仅显示 `技术源头与交付 / 柔性供暖方案 / 联名商业合作`
  - B2C：仅显示 `VineHeat 智能宠物科技 / 城市合伙人申请`
  - Contact (Page 5) 始终全局可达
- **[ZH / EN] 语言切换器**（右上角极简胶囊）
- **交互 SVG PTC 模拟器**（`js/simulator.js`）— 点击"异常折叠 / 厚被覆盖"按钮，被覆盖区域的电流路径从 `#FF6600` 发光态切换为哑光黑色，实时演示物理自限温
- **数据动画**：IntersectionObserver 驱动的数字 ease-out 计数 + 条形对比图表 + fade-up section 入场
- **企业邮箱合规验证**（`js/forms.js`）— 屏蔽 QQ/163/126/Gmail/Hotmail/Outlook/Live/Yahoo/Sina/Sohu/Aliyun/Foxmail/139/189 等 19 个公共域

### 🗄️ 数据持久化

**Table: `leads`**（13 字段统一表，区分 `track=b2b|b2c`）

| 字段 | 类型 | 用途 |
|------|------|------|
| `id` | text | UUID（系统自动生成） |
| `track` | enum | `b2b` / `b2c` 轨道标识 |
| `name`, `email`, `company`, `title`, `volume` | text/enum | B2B 表单字段 |
| `store`, `scale`, `first_order`, `phone` | text/enum | B2C 表单字段 |
| `submitted_at` | datetime | 客户端提交时间戳 |
| `status` | enum | `new` / `contacted` / `qualified` / `converted` / `archived` 漏斗状态 |

---

## 🌐 功能入口 URI 一览

| 功能 | 路径 / 锚点 |
|------|------------|
| 主门户登陆 | `/index.html` |
| B2B 工业枢纽入口 | `/b2b-tech.html` |
| B2B 床品 / HVAC 方案 | `/b2b-bedding.html` |
| B2C 宠物科技馆 | `/b2c-pet.html` |
| B2B 表单（企业测试盒） | `/contact.html#b2b` |
| B2C 表单（零售商授权） | `/contact.html#b2c` |
| 提交 B2B/B2C 线索（API） | `POST /tables/leads` |
| 查询 leads（管理端） | `GET /tables/leads?page=1&limit=50` |
| 单条 lead 详情 | `GET /tables/leads/{id}` |
| 更新 lead 状态 | `PATCH /tables/leads/{id}` body: `{ "status": "contacted" }` |

---

## 📂 项目结构

```
.
├── index.html              # Page 1 - Gateway 双门户登陆
├── b2b-tech.html           # Page 2 - B2B 技术源头与交付
├── b2b-bedding.html        # Page 3 - B2B 柔性供暖方案
├── b2c-pet.html            # Page 4 - B2C 智能宠物科技
├── contact.html            # Page 5 - 双轨道线索行动中心
├── css/
│   └── style.css           # 设计系统 + 所有页面样式（统一文件）
├── js/
│   ├── partials.js         # 共享 Nav + Footer 注入
│   ├── nav.js              # 动态导航 / 语言切换 / fade / counter
│   ├── simulator.js        # 交互式 PTC 自控温 SVG 模拟器
│   └── forms.js            # 表单验证 + RESTful Table 提交
└── README.md
```

---

## 🔧 技术亮点

- **零外部依赖**：仅使用 Google Fonts（CDN）；全部 SVG 数据可视化为手绘内联，加载极轻
- **scroll-snap 电影感**：桌面端每页 section 强制 viewport 对齐
- **A11y 友好**：semantic `<header>/<main>/<section>/<footer>`，所有交互元素 ARIA 标签齐全
- **法律/认知防火墙**：footer 三段式（中国主体 / ICP / 联系方式）+ 法律隔离声明
- **0 Console Error**：3 个核心页面经 Playwright 实测全部 clean

---

## 📋 尚未实现 / 后续优先级

| 项目 | 优先级 | 说明 |
|------|--------|------|
| EN 英文界面真正切换 | 🔴 高 | 当前为 ZH 单语 + UI 切换提示；需新增 i18n 词典 + lang attr 切换逻辑 |
| 管理后台 (Lead Dashboard) | 🟡 中 | 内部使用页面，列出 `leads` 表所有记录，可编辑 `status` |
| 工厂虚拟漫游（720°/3D） | 🟡 中 | 替代当前网格图，建议接入 Pannellum.js 或 Three.js |
| PDF 报告真实下载链接 | 🟢 低 | UL/CE/RoHS/TÜV/REACH 5 个 chip 当前为 `#` 占位 |
| 微信小程序入口 / 真实 QR | 🟢 低 | footer QR 当前为 SVG 占位，需替换企业微信真实二维码 |
| 反垃圾提交（reCAPTCHA / 频率限制） | 🟡 中 | 表单当前可被脚本快速重复提交 |
| SEO `<meta og:*>` + `sitemap.xml` | 🟢 低 | 当前仅 `title/description`，未配置 Open Graph |

---

## 🚀 推荐下一步开发

1. **Phase A · 内部上线（1 周内）**
   - 接入真实 ICP 备案号 + 工商主体全称
   - 替换 footer QR 为企业微信真实图
   - 完成 5 份认证 PDF 上传与 chip 链接
2. **Phase B · 海外拓展（1 个月内）**
   - 完成 EN 全站 i18n（用 `data-i18n` key 体系）
   - 增加日文 / 韩文（针对韩国床暖品牌如 Iljin、日本卧具品牌）
3. **Phase C · 数据闭环（2 个月内）**
   - 构建 `/admin.html` 内部 Lead Dashboard（基于 `tables/leads` API）
   - 接入飞书 / 企业微信 Webhook，新表单提交即时推送商务总监
4. **Phase D · 内容沉淀**
   - 增加博客模块 `/insights/`（白皮书、技术解读、行业洞察）
   - 公开工厂直播间链接（佐证 99.8% 良率）

---

## 🚢 部署

⚠️ 部署请前往 Genspark **Publish 标签页**，一键发布即可获得在线 URL。
本站建议使用**苏州/无锡境内云节点**部署以匹配 ICP 域内合规与最低延迟。

---

© 2026 无锡霍曼智能环境科技有限公司 · WarmManHeating × VineHeat™ Greater China Master Distribution Hub
