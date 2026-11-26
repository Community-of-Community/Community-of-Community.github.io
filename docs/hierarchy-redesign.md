# CoC 首页层级重构 v2

## 基线与范围

以 `753a6cc`（`Baseline: OpenRSI-informed polish before hierarchy redesign.`）为 Git 基线，不回滚已有 WIP。v2 开始时，`index.html`、`styles.css`、`main.js` 已有未提交的编辑式首屏、三幅不等宽故事图版、公开的 About、单列成员目录与折叠表单；同时新增了四张动画图、生成脚本、研究初稿和独立的 Palette 比较页。动效版本在 `prefers-reduced-motion: reduce` 下才回退到 JPG。实测 WIP 的 `#story` 底部没有内距：最后一条图注与 `#about` 标题之间只有约 64px（390px）或 97px（1280px）的空白，没有章界。

保留 Palette 0、CoC 标志、围炉及三幅故事插画、六位创始成员与原链接、EN/ZH、Discord、FormSubmit 与邮件后备。公益、非商业、社区自治的承诺不变。不改 `palette-compare.html`，不提交、不推送。

## 参考站走查：14 个实例

2026-11-26 搜索并实开原页；页面观察结合 Chromium 桌面首屏、滚动后的章界、标题和链接，另读原始设计案例及规范。下表区分可观察的排版与 CoC 的取舍；不是可用性评分，也不把实时首页内容当作永久设计规范。Menil 官网未能直接访问，以下采用设计方 AREA 17 的案例。

| 实看页面 | 所见与取舍 |
| --- | --- |
| [OpenRSI Index](https://index.openrsi.foundation/) | 大衬线站名独占首屏焦点；往下用 `Partnership`、`Advisors`、`Call for Contributors` 切换阅读任务。借用独立标题和贡献入口的位置，不照搬黑底星空、首屏媒体或并列的多条行动。 |
| [Wenhao Chai](https://wenhaochai.com/) | 照片和联络信息组成一列，姓名与简介有自己的阅读宽度；`Life`、`Blog`、`News`、`Experiments` 各自成段。借用「名单和标题本身就能组织内容」，不把首页做成密集履历。 |
| [Fondation Cartier](https://www.fondationcartier.com/en) | 主标题先点明当期展览，图像跟随；`Visit`、`Programme` 和 `Tickets` 保持独立入口。借用「一句话只承担一条主消息」，不复制展览流、票务菜单或媒体叠层。 |
| [AREA 17：The Menil Collection](https://area17.com/clients/the-menil-collection) | 2024–2025 案例把场馆的安静、自然光和非对称转成克制的色彩、编辑式文字与留白，让作品得到足够空间。最贴近 CoC：可以让画幅偏移，但图注跟随原图；章界用版心和间距，不靠阴影。 |
| [Good Things Foundation](https://www.goodthingsfoundation.org/) | 首屏说清数字鸿沟，导航另设 `Find support`，正文按社区服务、研究、伙伴关系交代怎么做。借用「使命＋实际任务」这对线索；CoC 的下一步是与同行认识，不是捐赠。 |
| [Don't Make It Ugly：Editorial Landing Page](https://dontmakeitugly.com/packs/editorial-landing-page/DESIGN.md) | 大衬线、约 640px 的正文栏、图像入网格、零阴影；章节靠空间、层级与底色组织。借用 17px / 1.65 的正文思路与平面构图，不替换 Palette 0，也不照搬示例的滚动淡入。 |
| [Serpentine](https://www.serpentinegalleries.org/) | `What's On` 图文之后用整幅色带和新标题进入 `Plan your free visit`；时间与地点不用挤在艺术品上。说明换底色应该对应任务变化。CoC 只把它用在成员目录，不给每一章都换底。 |
| [Ford Foundation](https://www.fordfoundation.org/) | `Our Next Chapter` 的更新流之后，整幅版面和大字把「我们是一家社会正义基金会」重新提到前景。CoC 同样需要让使命边界独立可扫读，但用一条线和留白完成，不把边界写成第二个首屏。 |
| [Data & Society](https://datasociety.net/) | 首屏大字说明面向公共利益的独立研究，插画围绕而不替代定位；最新研究另起一个色带。借用「研究对象与公共性先交代」和内容类型切换，不借用动态装饰或新闻卡片的密度。 |
| [Processing Foundation](https://processingfoundation.org/) | 软件、项目和社区是不同入口；明确的非营利使命之后还有 `What is Processing?` 和 `Join our community`。借用先答「这是做什么的」再邀请参与；创意编程的交互图有展示作品的任务，CoC 的围炉不需要演示功能。 |
| [Stripe Press](https://stripe.press/) | 大号书名与书封承担编辑层级，目录和交易功能有不同入口。借用一本书只需要一个清楚的图文配对；不照搬横向浏览、动态书封和购买流程。 |
| [The Creative Independent](https://thecreativeindependent.com/) | `People` 与 `Explore` 并列，编辑索引有采访、文章和指南等入口；名称与主题本身就是浏览线索。CoC 只有六个伙伴，借具体名称与短描述，不复制彩色磁贴、筛选器或人物排行。 |
| [Studio Airport：Work](https://www.studioairport.nl/work/) | 2024–2026 的出版、展览和数字项目通过作品尺度、留白及紧邻的标题／媒介／年份建立顺序。借用轻量元信息与不等宽图版，不让视频作品的动效变成整站语法。 |
| [Other Means：Selected Projects](https://othermeans.us/selected-projects) | 精选项目把图像与机构名直接配对；大型作品与空白交替也能形成结构。借用「名字就是目录定位」，不借黑底、悬停预览或把成员变成作品墙。 |

## 理论与应用：8 个来源

| 阅读依据 | 对 CoC 的设计要求 |
| --- | --- |
| [Steve Krug，《Don't Make Me Think, Revisited》，Pearson 样章](https://ptgmedia.pearsoncmg.com/images/9780321965516/samplepages/0321965515.pdf) | 样章第 4 章强调选择的不确定性比点击次数更值得关注，链接要给出明确的去向。`What we do` 直达有明确边界说明的 `#about`；`Join our Discord` 指明渠道，避免把不同目的地都写成 `Learn more`。 |
| [NN/g：The Layer-Cake Pattern of Scanning Content on the Web](https://www.nngroup.com/articles/layer-cake-pattern-scanning/) | 研究描述的是读者先扫清晰标题、再选段细读的行为，不是固定视线路径。标题必须真的概括下文、在视觉上靠近所属内容；靠三个小标题讲完故事后，About 自立为 `h2`，不沿用图注编号。 |
| [NN/g：5 Principles of Visual Design in UX](https://www.nngroup.com/articles/principles-visual-design/) | 用尺度、位置、色阶和间距组织重要性；让接近形成分组。不靠新色或容器堆层级：图和图注靠近，章与章有更大的间隔，线只标章界。 |
| [NN/g：5 Tips to Get Donations on Nonprofit and Charity Websites](https://www.nngroup.com/articles/donations-nonprofit-charity-online/) | 在公益捐赠场景中，访客在承诺行动前想先弄清组织做什么、怎么做。这里仅迁移「先解释、再邀请」，不把捐赠研究当作 Discord 转化的证据。边界和自治承诺不折叠。 |
| [GOV.UK：Identify user needs](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/plan-manage-content/identify-user-needs/) | 以访客任务而非内部分类建信息架构。顺序是「这是哪里／适合我吗」→「我们怎样相识、又各自保留什么」→「有哪些伙伴」→「在哪加入、怎样联系」。访客也可以直接去 About、成员或联系方式。 |
| [U.S. Web Design System：Typography](https://designsystem.digital.gov/components/typography/) | 正文行宽用约 66 字符作长文参考，不拿它衡量标题、图注、窄栏。CoC 保留 `--measure: 640px` 的英文正文上限；用实际断行校验，而非把 `ch` 当作字数。 |
| [W3C：Understanding Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) | 80 字符／40 个 CJK 字符是 AAA 的可调整行宽条件之一，不等于本站达到 AAA。中文长正文先以 28–36 字为目标（`--measure: 35em`），移动端自然变窄；不照搬英文紧字距。 |
| [W3C：Understanding Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) | 自动开始、持续超过五秒且与其他内容并列的非必要运动，需要可暂停、停止或隐藏。CoC 没有必须动起来的信息；火光、姿态和色彩已在 JPG 中表达温度。静态也让读者自主停留，不让图像与旁边文字争夺视线。 |

### 综合判断

- **尺度给阅读顺序，标签给行动顺序。** Krug 的明确去向与 NN/g 的扫读层级互补：大标题只能告诉人先看哪，不能代替「这个站是为谁的」或「点击后去哪」。首屏导语负责定位，章节和文字链接负责导航。
- **换任务才换节奏。** Menil 的留白足以框住图像，Ford 和 Serpentine 的换底则适合内容性质改变时。故事到 About 是叙事转向承诺，选版心内细线；About 到 Members 是正文转向目录，才使用现有的满宽 `--band`。
- **结构重复比装饰重复更有用。** 伙伴目录重复名称、简介和外链位置，不重复盒子；联系方式重复主行动，不复制第二套首屏。图注贴图、说明贴行动，章节按题义分组。
- **动效要有信息任务。** 交互图可示范创意软件，视频可呈现实验；这些不构成 CoC 循环播放的理由。现有四套动画素材约 4.06 MB；删去多余载荷，并让默认与减弱动态偏好看到同一套画面。

## 设计主张

把 CoC 首页做成一份可以扫读的社区刊物：**插画邀请人入座，文字说清独立社区怎样相连而不合并，名单让读者认出伙伴，Discord 指明下一步。** 先回答「适合我吗」再请访客行动；用排版和空间区分欢迎、承诺、目录和联系，而不是给每一章造卡片。

### `#story` → `#about`：必须读成两章

- 在**最后一条图注之后**留下收尾空白：`.story-section` 的 `padding-block-end: clamp(32px, 4.2vw, 60px)`。不要把线紧贴最后一张图或图注。
- 在 `.about-section` 顶部用 **版心全宽细线**（`color-mix(in srgb, var(--ink) 22%, var(--cream))`，比 `--line` 更可读）标章界；不另加 `<hr>` 或可聚焦元素。About 的 `h2` 再配一条与故事章首同款的珊瑚短刻线，让「承诺章」一眼可读成新开篇。
- 故事章末留白 `clamp(40px, 5vw, 72px)`，线后到 About 标题 `clamp(56px, 7vw, 96px)`。窄屏同样保留线与短刻线，不能只靠桌面双栏区分。
- 两章共用 `--cream`；不因为分章加面板、圆角、第三种底色或框住正文。About 底部维持 `--section-space`，之后由 Members 的满宽 `--band` 开始目录；Contact 回到 `--cream`，表单仍是唯一的卡。

### 字体、色彩与静态媒体

- 保留 `Source Serif 4`（600、`font-optical-sizing: auto`）和 `DM Sans`，以及 `Songti SC` / `Noto Serif CJK SC` 等系统中文回退。中文标题字距正常。桌面 `h1` 约 62–90px、`h2` 约 38–54px，移动标题按宽度缩放；正文约 17–19px、行高 1.7。允许中英文自然换行，不硬塞同一行数。
- Palette 0 原值不变：`--cream` 是底纸，`--paper` 是唯一表单面，`--frame` 托插画，`--band` 只标成员章节。`--ink` 承担标题和实底主按钮，`--muted` 承担说明，`--teal` 承担链接，`--coral` 只作短刻线和焦点等非正文点缀。`--line` 是弱装饰，不用来识别输入框或交互状态。
- **不用 GIF，也不用装饰性循环动效。** 围炉和三幅故事统一用有尺寸、双语替代文字的静态 JPG；保留主图优先加载、故事图延迟加载。删除旧资源、选择运动源的 `<picture>`、生成脚本、入场观察器及故事图悬停浮动。锚点也直接定位。后续若有必要用一次性过渡说明交互状态，再单独论证并尊重 `prefers-reduced-motion`；本次默认不加。

## 分章蓝图

| 章节 | 版式与任务 |
| --- | --- |
| **Header / 刊头** | 品牌、语言工具和任务导航；`What we do` 直达 `#about`，其次成员和联系。窄屏刊头与语言同排，导航下一行，保留键盘阅读顺序。 |
| **Hero / 首屏** | `h1` 跨列；左边简述「独立社区建设者」「公益、非商业」「互学与小型协作」，接实底 Discord 与文字表单链接；右边一幅完整围炉 JPG，图注外置。窄屏按标题、导语、行动、图文排列。 |
| **Story / 故事** | `h2` 和短导语开章；01–03 做成**漫画分镜**：三格等宽、统一 1:1 画框、墨色直角边、均匀 gutter；图注在框外同一条 baseline 上，编号用 `--coral`。窄屏改成竖向分镜（画框 4:3）。不是功能卡片，也不错落浮动。 |
| **About / 边界** | 细线和章首留白后，从「连接，但不合并」起新章；在「我们做什么／我们不做什么」下说明介绍、互学、公益协作、自治、非商业、自愿、隐私和署名。正文直接可见，不做 FAQ，不多包一层卡。 |
| **Members / 伙伴** | 满宽浅绿带容纳一条语义 `ul`，六个成员独立外链，不排名。名称＋简介＋箭头共用纵向对齐；窄屏简介换到下一行，仍可整行点击。 |
| **Contact / 参与** | 先说 Discord 与公开反馈去哪里，GitHub Issues、Discussions 和 Email 用文字链接；私人信息使用邮件或表单。唯一 `details` 卡展开后可填写，保留字段、校验、状态、`#collaboration-form` 直达、FormSubmit POST / `_next` 和邮件后备。窄屏先联系选项，后表单。 |
| **Footer / 页脚** | 一条细线收束品牌、简短落款、GitHub 源码及回到顶部；不用深色页脚或重复主行动。 |

### 行动梯度

1. **Primary：** `Join our Discord`／`加入 Discord`，只在首屏和 Contact 重现，同一 `--ink` 实底与目的地。读完或不读完都能找到。
2. **Secondary：** `Introduce your community`／`介绍你的社区`，首屏下划线文字链接直达可填写的表单；`summary` 是表单本身的展开控制，不是第二个实底 CTA。
3. **Utility：** 章节导航、成员、GitHub、邮箱和页脚各有明确去向。`Send introduction` 只在填写流程内负责提交，不与 Discord 并列竞争。链接和状态不只靠颜色表达。

## 做与不做

- **做：** 用标题标任务、给正文合适行宽、用图注就近解释、留够章末和章首空间；中英两种语言验证行序、焦点、触控和内容可见性。
- **不做：** 卡套卡、整屏贴纸、自动轮播、循环装饰、悬浮动效、等权按钮、仅 hover 可见的关键信息、用成员数量或排行当作营销证明。

## 实施检查

- [x] 先完成并落盘这份研究，再改站点；不重置 `753a6cc` 之后的 WIP。
- [x] 四幅插画都加载本地 JPG，无动画文件、运行时动画图源、动效观察器和旧生成脚本。
- [x] Chromium 的 390px 与 1280px、EN 与 ZH 均清楚看到「图注 → 留白 → 细线 → 留白 → About」；成员底色和 Contact 的表单层级不变，无横向溢出。
- [x] 确认语言记忆、图片替代文字、键盘／锚点焦点、Discord 及六个成员的原链接；普通模式和减弱动态偏好均为静态。
- [x] 确认表单直达、无效输入、邮件后备和 FormSubmit POST／成功返回；在本地拦截提交，未发真实邮件。无 JS 时仍可读英文、展开表单并使用原生提交路径。
- [x] 检查差异仅覆盖本次内容，`palette-compare.html` 校验值不变；未提交、未推送。
