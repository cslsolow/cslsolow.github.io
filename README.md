# Silin Chen · Academic homepage

个人学术主页，默认琥珀配色，布局参考 https://v587su.github.io/ 。提供十二套配色：原有雾蓝、松绿、陶土、灰紫、黑白、深夜，以及新增酒红、青瓷、琥珀、蔷薇、靛蓝、墨绿夜。

## 预览

在项目目录运行：

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

- 主页：http://127.0.0.1:8765/index.html
- 全部配色：http://127.0.0.1:8765/colors.html
- 新增六套：http://127.0.0.1:8765/colors.html?set=new
- 指定配色：`index.html?theme=mist`；其他值为 `pine`、`clay`、`mauve`、`ink`、`midnight`、`wine`、`celadon`、`amber`、`rose`、`indigo`、`forest`。

默认配色为琥珀 Amber（2026-10-20 确定）。主页右下角可以即时切换；明确给定的 URL 配色优先于浏览器保存的配色。浏览器存储不可用时，切换和链接仍然有效。对比页中的 iframe 固定传入配色，不会改写保存的偏好。

## 更新内容

- `index.html`：个人信息、简介、接收动态和论文。论文直接写入 HTML，不依赖 JavaScript 渲染。
- `styles.css`：每套主题的 CSS 变量，以及桌面／手机布局。
- `theme-init.js`、`app.js`：初始配色和语言偏好、配色切换与论文筛选。
- `language.js`：中英文切换；中文简介模板位于 `index.html` 的 `#about-zh`，英文简介仍保留在正文中。
- `colors.html`、`colors.css`、`colors.js`：配色对比与缩略图尺寸。
- `assets/avatar.png`：用户提供的主页头像，源文件为工作区根目录的 `大头照.png`；保留原始图片，网页用圆形样式展示。
- `content.json`：本轮整理的论文数据快照，作为内容参考；页面运行不读取它。修改快照不会自动更新 HTML。

共 13 条论文，原有 11 条来自用户指定的 Google Scholar；RSIHub 于 2026-10-30 按用户提供的 arXiv 链接添加，作者、首发日期和 Workshop 状态依据 arXiv 元数据、摘要页注释及 PDF 首页。完整作者优先使用 arXiv 元数据，其余使用 Scholar 详情。SeeRepo、AdverTest 的会议状态另经会议官网核对；Context Compression 的 EMNLP 状态另见作者主页。LLMs as Continuous Learners 使用会议官网正式标题，按 2024-11-21 首发日期归入 2024 年，venue 保留 Internetware 2026；IP&M 记录按 2026 年 8 月线上发表时间分组，venue 保留 2027 年卷期年份。共同一作：SeeRepo 依据论文正文，LLMs as Continuous Learners 依据用户 Scholar 的明确星号标记；筛选包含第一作者及共同第一作者。论文元数据仍建议在正式发布前由作者确认。

源记录位于工作区 `docs/research/`，不需要随网站发布。身份、单位、实验室、科研经历和邮箱采用用户于 2026-10-19 提供的简介；CV 尚未提供。三位导师姓名链接至各自主页。Kaggle 地址使用 GitHub 个人资料中链接的 chensilin 账户。Survey 的标题、Paper 按钮与 News 链接均使用用户于 2026-11-10 指定的 ACL Anthology 正式地址：https://aclanthology.org/2026.emnlp-main.2396/ 。首发日期的依据仍保留原 Preprints.org 来源。

## 部署

这是纯静态网页，无需安装依赖或构建。发布目标为 GitHub Pages：`https://cslsolow.github.io/`。`127.0.0.1` 地址仅用于本机开发预览。

GitHub Pages 配置步骤，主页地址为 `https://cslsolow.github.io/`：

1. 在 `cslsolow` 账号下创建公开仓库 `cslsolow.github.io`。
2. 将本站文件放到仓库根目录，确保 `index.html` 位于根目录；上传 `styles.css`、`theme-init.js`、`app.js`、`assets/avatar.png`、`assets/favicon.svg`，以及需要保留的配色对比页。根目录的 `.nojekyll` 用于直接托管静态页面。
3. 在仓库的 Settings → Pages 中选择 Deploy from a branch，再选 `main` 分支和 `/ (root)`，保存。
4. 等待部署成功，访问公开地址并检查头像、琥珀色和论文链接，随后即可分享。电脑无需持续运行本地服务器。

只发布 `academic-homepage` 中的网站文件；上级目录的 `docs/research`、研究证据、截图和原始头像不属于发布内容。`.gitignore` 排除旧头像与 macOS 文件。

官方步骤：https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## 本轮验证

- JavaScript 语法检查。
- 两个 HTML 页面的资源、锚点和重复 ID 检查。
- 本地 HTTP 200 检查。
- 六套主题正文、次要文字、链接与选中标签的颜色对比度检查（至少 4.5:1）。
- 浏览器检查：配色切换与 URL、存储恢复、论文分类／年份组合、无结果与重置；桌面和窄屏布局。

## News

News 位于 About 和 Publications 之间，列出 Information Processing & Management 的期刊正式上线消息，以及 ASE、ISSTA、EMNLP 和 Internetware 2026 的四条会议接收消息，加上 SWE-Exp 于 2025 年 7 月在 SWE-bench 榜单的开源模型中排名第 1 的消息（榜单链接：https://www.swebench.com/），另有 RSIHub 于 2026-09-03 被 Meta-Agents Workshop at NeurIPS 2026 接收的消息，另有 CrossSWE-Bench 月下载量达到 21k 的消息（2026-11），加上 SWE-at-Scale 的 SFT 模型与数据开源进展（Dec 2026），以及 SkillForge、Know Before Fix 被 ICSE 2027 录用的合并消息（Dec 2026），共十条。SWE-Exp 的排名及日期、RSIHub 的接收状态及日期均采用用户提供的信息。RSIHub 标题和 Paper 链接使用 https://arxiv.org/abs/2610.32253 ，Code 链接保留 https://github.com/simple-agent-lab/RSIHub 。News 显示年月，按事件日期倒序；接收与正式上线分别表述。消息链接至论文、出版社、会议官网或论文作者主页。已移除独立 Open source 栏；论文已有的 Code 链接保留。

Planning over Actions 的论文链接采用 DOI `10.1016/j.ipm.2026.105092`。出版社通知确认最终版本于 2026-08-14 上线，News 与 Publications 使用这一时间；其卷期为 2027 年 1 月，仍在 venue 中注明。7 月的邮件为小修，不作为接收证据。

## 年月与排序

Publications 按正式线上发表日期倒序；尚无正式日期的预印本按首发日期，LLMs as Continuous Learners 按 2024-11-21 的首发日期排序（2026-10-28 按用户要求修正），会议标签和接收 News 保留 Internetware 2026。每条论文展示月份，日期提示区分首发、正式上线和卷期。

News：EMNLP 为 Aug 2026（官方主会通知时间），IP&M 为 Aug 2026（出版社正式上线通知），ISSTA 为 Jul 2026（最终录用通知，不用六月 conditional acceptance），ASE 为 Jun 2026（官方通知时间与当月 arXiv 接收声明相符），Internetware 为 May 2026（各轮通知均在五月）。

公开目录内没有邮件正文、私有审稿链接或邮件附件。工作区 `docs/research/publication-date-evidence.json` 只记录日期结论、依据类型和公开来源。

## 浏览器缓存与预览更新

修改页面、CSS、JavaScript 或头像后，运行：

```sh
python3 scripts/refresh-preview-assets.py
```

脚本根据页面和资源内容生成同一个版本指纹，更新 HTML、iframe、CSS、JavaScript 和图片的本地链接。`asset-version.json` 中包含最新入口。重复运行不会无故改变版本。

这用于避免旧版只支持六个主题的 `theme-init.js` 被缓存后，把新配色回退为保存的松绿色。已用旧脚本和已有松绿偏好复现，再验证版本化后六个 iframe 内部的主题与实际背景色逐一匹配。回归证据在工作区 `docs/research/theme-cache-regression.json`。

## 标签页图标

`assets/favicon.svg` 使用黑底、金色 40 数字和细金边。数字由 SVG 路径绘制，不依赖外部字体。修改图标后同样运行资源版本脚本，避免浏览器继续显示旧图标。

## 论文类别图标

每篇论文标题前显示主题配色的内嵌 SVG 图标，年月旁有可见英文类别；鼠标悬停图标可查看说明，屏幕阅读器可读到类别名称。当前按主要贡献分为 Scaffold、Benchmark、Survey、Data synthesis、Self-improvement 和 Empirical study。分类为基于论文和项目说明的主要贡献进行的编辑归类，来源保存在 content.json 的 research_type_source。SkillForge 和 LLMs as Continuous Learners 的经验／技能改进归为 Self-improvement，不自动等同于参数训练；新论文如确有模型训练贡献，再添加 Training 类别。类别不改变原有作者、年份筛选和论文顺序。

## 中英文切换

导航栏的“中文 / English”按钮切换个人资料、简介、News 和配色界面文字。Publications 整栏（标题、作者、会议、日期、类别、筛选与论文链接）保留英文，并显式标记 lang=en。News 中的论文名称与会议名称同样保留英文。

默认英文；选择后保存在独立的 silin-homepage-language 浏览器存储中。URL 的 lang=zh 或 lang=en 优先于保存的偏好，适合直接分享中文版本：https://cslsolow.github.io/?lang=zh 。切换不重载页面，也不重置配色、年份或作者筛选；存储被禁用时仍可用 URL 切换。禁用 JavaScript 时保留静态英文页面。

英文简介在页面正文维护，中文简介在 #about-zh 模板维护；语言脚本克隆现有 News 链接与会议名称，只转换消息句式，接收和正式上线分开表述。修改脚本或翻译后仍须运行资源版本脚本。

语言初始化回归检查：node --test scripts/check-language-init.cjs。另需在浏览器验证中英往返、刷新记忆、URL 优先、配色保留、筛选保留及手机导航。

RSIHub 的首发日期为 2026-10-23，归入 2026 年并排在最前；venue 明确显示 NeurIPS 2026 · Meta-Agents Workshop。PDF 首页的共同贡献标记仅对应前四位作者，Silin Chen 为第五作者，因此本条不计入第一／共同第一作者筛选。

CrossSWE 于 2026-11-05 按用户提供的 arXiv 链接添加；首发日期为 2026-11-01，分类 Benchmark，保留官方作者顺序，PDF 首页标记 Silin Chen 和 Yuling Shi 为共同第一作者。Paper 链接为 https://arxiv.org/abs/2611.01484 ，Data 链接为 https://huggingface.co/datasets/CrossSWE/CrossSWE-Bench 。未见会议接收信息，暂标 arXiv 预印本，未增加接收 News。

## 通讯作者标记

作者姓名后的 † 表示通讯作者，* 仍表示共同贡献；Publications 图例对两种标记分别说明。每篇论文在 content.json 中记录 corresponding_authors、来源和核对依据。通讯作者于 2026-11-17 逐篇核对 PDF 首页；Planning over Actions、RSIHub、LLMs as Continuous Learners 的通讯作者另经用户明确确认。RSIHub 按用户确认只标 Xiaodong Gu、Zilong Zheng；首页其他 correspondence 联系人不自动视为通讯作者。更新不改变作者顺序、已有共同贡献标记或作者筛选。

## 研究关联图

About 与 News 之间展示研究主题网络，而非单归属树。现有全部 13 篇论文在 SVG 中各出现一次，可以有多个 topics：SkillForge 同时属于经验演进、数据合成和仓库知识；SWE-at-Scale 同时属于数据合成与评测；AdverTest 同时属于生成与鲁棒性。其余论文根据主要贡献放入经验学习与智能体演进、数据合成、仓库知识与上下文、规划与代码生成、评测与鲁棒性这五个簇。

research-map.json 维护 topics、唯一 nodes、双向主题关联 edges，并为全部论文记录 analysis、为每条边记录 reason。连线是编辑性的共享研究主题关系，不表示引用、技术依赖或先后继承。主归属决定节点摆放，彩色小点记录所有主题归属；虚线连接不同主归属的节点。SkillForge 位于经验与数据合成的交界，只有一个论文节点。

运行 python3 scripts/render-research-map.py 生成静态 SVG 与可展开的主题索引，再运行 python3 scripts/refresh-preview-assets.py。节点的作者文献、链接和 venue 从 content.json 读取。图无需外部绘图库，脚本关闭时仍可看图、访问论文和主题索引。

research-network.js 提供主题筛选、邻居高亮、键盘聚焦高亮和 Fit graph。语言切换只翻译 topics 与界面，论文简称和 venue 保留英文。小屏下图可在独立区域左右滑动，也可缩放全图；主题索引提供不依赖图形布局的阅读方式。

检查：python3 scripts/check-research-map.py；node --test scripts/check-language-init.cjs。另在浏览器核对主题筛选、SkillForge 的多归属、语言切换、键盘高亮、手机缩放与滑动，以及 Publications 内容保持不变。

关联图节点于 2026-11-17 添加 Silin Chen 的 First author / Co-first author 角标，并在图下提供身份图例；身份读取 content.json，而不以主题颜色区分。作者顺序第一时优先标 First author，即使共同贡献；仅非首位的共同一作标 Co-first author。SkillForge、Repo0、SchrödingerRepo 的共同贡献记录按已核对的 PDF 首页补齐，正文作者星号同步；第一／共同第一作者筛选仍包含 8 篇。

2026-11-19：关联图补充 Second author 角标、主题索引身份和聚焦说明。优先规则为署名第一→First author，非首位共同一作→Co-first author，其余署名第二→Second author。当前 Know Before Fix 为 Second author；SeeRepo、Continuous Learners 继续为 Co-first author。
\n2026-11-30：助教经历位于 Publications 下方的独立 Teaching Experience／教学经历栏，不再写入 About。英文正文在 #teaching-copy，中文模板在 #teaching-zh，支持原有中英文切换。\n

CrossSWE-Bench 月下载量取自 Hugging Face 数据集页面的 Downloads last month，保留 2026 年 11 月的动态位置，中英文均简写为 21k。

2026-12-01：中文姓名为陈思霖；中英文界面的个人资料姓名均显示 Silin Chen（陈思霖），页面标题、描述、头像替代文字和页脚同步包含中文姓名。

2026-12-03：个人资料的社交链接新增 Hugging Face：https://huggingface.co/Silin-Chen，中英文界面均可访问。

2026-12-06：按用户更正，将 SWE-Exp News 更新为 2025 年 7 月在 SWE-bench 榜单的开源模型中排名第 1；论文链接为 https://arxiv.org/abs/2507.23361，中英文同步。

2026-12-08：在 Teaching Experience 下方增加 Personal Interests／个人兴趣，展示健身及目前卧推 75 kg、继续努力的个人介绍；内容依据用户提供，中英文同步。标题与教学经历同为 20px。


2026-12-10：About 的中英文简介补充研究工作相关内容可在 GitHub 和 Hugging Face 找到，分别链接至 cslsolow 和 Silin-Chen 的个人主页。

2026-12-10：新增 SWE-at-Scale SFT 开源进展 News，展示随机 3k 子集、修复轨迹和 Qwen3.5-9B SFT。按用户要求使用核对模型卡后的精确 Pass@1：Verified 43.2%→57.0%（216/500→285/500），Pro v2 47.98%→55.45%（308/642→356/642）；采用 epoch 3 checkpoint-129，相较模型卡报告的 Base 参考评测，评测配置差异记录在 content.json 的来源说明中。月份为本次公告的 2026 年 12 月；附 HF 模型、合成 instances、轨迹数据集三个链接。中英文同步。

2026-12-10：将 SWE-at-Scale SFT 动态压缩为两句话，以模型与数据开源为主，保留 3k 规模、精确 Pass@1 和 Base 参考分数；省略逐项解决数和评测配置细节。

2026-12-10：按用户更正，SFT News 不再展示 Base 分数，明确说明从 SWE-at-Scale 合成的 instances 中随机采样 3k，收集修复轨迹用于 Qwen3.5-9B SFT，保留 57.0%／55.45% 两项 Pass@1 及开源链接。

2026-12-10：SFT News 以发布 SWE-at-Scale 合成的 SWE instances 开头，随后说明从该数据集随机采样 3k、收集修复轨迹进行 SFT 及两项成绩；任务、轨迹和模型各附链接。

2026-12-11：个人兴趣仅保留健身及卧推进展，中英文同步。

2026-12-19：根据用户提供的录用截图，SkillForge 与 Know Before Fix 标注为 ICSE 2027 · CCF-A、reviewed=true；研究关联图显示 ICSE 2027，新增两条中英文接收动态（Dec 2026）。Publications 保留预印本首发日期和既有排序，不将接收月份当作正式出版日期。

2026-12-19：按用户要求将 SkillForge 和 Know Before Fix 的 ICSE 2027 录用动态合并为一条，补充用户提供的中稿率 16.6%（396/2,375），中英文同步。

2026-12-19：Publications 为 ASE 2026、ISSTA 2026 补充 CCF-A，连同两篇 ICSE 共四篇 A 类论文。依据 https://ccf.atom.im/ 的 CCF 2026 第七版会议目录；EMNLP 和 IPM 为 B 类，Internetware 为 C 类；NeurIPS Workshop 不标主会等级。图谱保留简短会议名。

2026-12-19：News 中去掉 CCF-A 字样，保留论文列表的四篇 CCF-A 标注；合并接收动态和中稿率保持不变。

2026-12-19：中英文接收动态均将 acceptance rate／中稿率放在 ICSE 2027 后的括号内。

SeeRepo 的 ASE 2026 动态注明 Direct Accept，总录用率 20.17%（263/1,304）、直接录用率 8.82%（115/1,304），均由用户提供。Direct Accept 仅在中英文 News 中展示，Publications 保留 ASE 2026 · CCF-A 标签。
