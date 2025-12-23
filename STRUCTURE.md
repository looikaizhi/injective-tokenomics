项目结构（当前）

```text
src/
├─ assets/                       # 静态资源（品牌与社区 Logo 等）
│  ├─ injective-inj-logo.svg
│  └─ community_logo.jpg
├─ components/                   # UI 组件与样式
│  ├─ Navbar.tsx/.css            # 顶部导航，含锚点跳转与 Get INJ 外链
│  ├─ Hero.tsx/.css              # 首屏主视觉，标题/副标题/按钮与统计数据
│  ├─ IntroduceCard.tsx/.css     # 核心功能与代币经济设计卡片
│  ├─ BurnStats.tsx/.css         # 燃烧拍卖区块：标题、两张数据卡、一张说明卡
│  ├─ DistributionSection.tsx/.css  # 发行与分配：饼图 + 解锁计划 + 里程碑卡片
│  ├─ FutureAndValue.tsx/.css    # INJ 3.0 升级与价值说明，时间线与价值要点卡片
│  ├─ UtilityFeatures.tsx/.css   # 效用亮点卡片及 CTA 外链
│  ├─ TokenChart.tsx/.css        # 代币分配饼图（自定义标签/指引线）
│  ├─ Footer.tsx/.css            # 页脚：品牌、社交链接、隐私/条款、社区 Logo
│  ├─ Icon.tsx                   # 社交图标路径集合（供 Footer 等使用）
│  └─ socialLinks.ts             # 社交链接数据（如存在）
├─ hooks/
│  └─ useBurnData.ts             # 获取/格式化燃烧与拍卖数据，返回数值型字段
├─ App.tsx                       # 页面组装，按顺序渲染各组件
└─ main.tsx                      # 应用入口
```

组件职责简述

- Navbar：固定顶栏，包含 Logo、锚点导航（概览/燃烧/代币模型/效用）以及 “Get INJ” 外链（helixapp）。
- Hero：主视觉区，展示 INJ 代币经济模型标题/副标题、按钮组合与底部统计数字。
- IntroduceCard：左右卡片介绍核心功能与代币经济设计逻辑（动态供应/燃烧系统）。
- BurnStats：燃烧拍卖区块，含标题说明、总燃烧量、本周拍卖金额（INJ）、为何燃烧的说明卡。
- DistributionSection：代币发行与分配，左侧饼图，右侧解锁计划列表与里程碑卡片。
- FutureAndValue：INJ 3.0 升级/时间线展示及 “为何重要” 价值卡片说明，含白皮书外链 CTA。
- UtilityFeatures：效用亮点卡片网格与 “进入 Injective Hub 参与质押” 外链按钮。
- TokenChart：自定义标签的代币分配饼图（指引线 + 标签文字/数值）。
- Footer：底部品牌信息、社交链接、隐私/条款外链，社区 Logo 与版权说明。
- Icon：封装社交 SVG 路径（Discord/X/Reddit/GitHub/YouTube/Telegram 等）。
- useBurnData（hooks）：异步获取并格式化拍卖数据，将金额/周次转换为数值返回给 BurnStats。
