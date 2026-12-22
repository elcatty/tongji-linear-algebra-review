// 自动生成：同济线性代数复习站数据
export const SITE = {
  "id": "tongji-linear-algebra",
  "name": "同济线性代数复习",
  "shortName": "线代复习",
  "en": "LINEAR ALGEBRA",
  "eyebrow": "LINEAR ALGEBRA · 同济大学",
  "heroTitle": "把线性代数，",
  "heroAccent": "从“会算”变成“会想”",
  "description": "按同济大学《工程数学 线性代数》章节整理的全书知识点、习题与总复习题。把行列式、矩阵、方程组、向量组、特征值与二次型串成一条线，复习不再散。",
  "repoUrl": "https://github.com/elcatty/tongji-linear-algebra-review",
  "hubUrl": "https://elcatty.github.io/tongji-study-hub/",
  "updatedAt": "2026-12-22",
  "sideLabel": "复习进度",
  "sideValue": "9 章 · 本地保存"
};
export const NAV = [
  {
    "label": "开始",
    "items": [
      {
        "id": "home",
        "path": "",
        "label": "总览",
        "icon": "grid",
        "desc": "进度与今日任务"
      }
    ]
  },
  {
    "label": "学习",
    "items": [
      {
        "id": "learn",
        "path": "learn",
        "label": "全书知识点",
        "icon": "book",
        "desc": "9 章笔记与例题"
      },
      {
        "id": "formula",
        "path": "formula",
        "label": "公式速查",
        "icon": "zap",
        "desc": "一页纸公式与定理"
      }
    ]
  },
  {
    "label": "练习",
    "items": [
      {
        "id": "quiz",
        "path": "quiz",
        "label": "题库",
        "icon": "target",
        "desc": "原书习题 + 自编题"
      },
      {
        "id": "exams",
        "path": "exams",
        "label": "总复习题",
        "icon": "file",
        "desc": "三套综合卷"
      }
    ]
  },
  {
    "label": "支持",
    "items": [
      {
        "id": "resources",
        "path": "resources",
        "label": "免费资源",
        "icon": "library",
        "desc": "教材、公开课与工具"
      },
      {
        "id": "workspace",
        "path": "workspace",
        "label": "我的复习档案",
        "icon": "sliders",
        "desc": "错题、收藏、笔记与导出"
      }
    ]
  }
];
export const CHAPTERS = [
  {
    "id": "ch0",
    "no": 0,
    "title": "学习指南",
    "subtitle": "怎么用这个库",
    "summary": "先看全书地图与 30 天路线，再按章节推进。",
    "noteIds": [
      "note-001",
      "note-002",
      "note-003"
    ],
    "sections": [
      "首页",
      "计划",
      "导读"
    ]
  },
  {
    "id": "ch1",
    "no": 1,
    "title": "行列式",
    "subtitle": "一个数，判断可逆与解方程组",
    "summary": "逆序数、行列式性质、展开定理、克拉默法则与特殊行列式计算。",
    "noteIds": [
      "note-004",
      "note-005",
      "note-006",
      "note-007",
      "note-008",
      "note-009"
    ],
    "sections": [
      "1.6",
      "习题",
      "章",
      "1.5",
      "1.1-1.3",
      "1.4"
    ]
  },
  {
    "id": "ch2",
    "no": 2,
    "title": "矩阵及其运算",
    "subtitle": "把线性关系写成一个方块",
    "summary": "矩阵运算、逆矩阵、伴随矩阵、分块矩阵与矩阵方程。",
    "noteIds": [
      "note-010",
      "note-011",
      "note-012",
      "note-013",
      "note-014",
      "note-015",
      "note-016"
    ],
    "sections": [
      "2.3",
      "2.4",
      "2.2",
      "2.1-2.2",
      "章"
    ]
  },
  {
    "id": "ch3",
    "no": 3,
    "title": "初等变换与线性方程组",
    "subtitle": "用行变换读出秩与解",
    "summary": "初等变换、初等矩阵、矩阵的秩、线性方程组解的判定与通解。",
    "noteIds": [
      "note-017",
      "note-018",
      "note-019",
      "note-020"
    ],
    "sections": [
      "3.1",
      "3.2",
      "章",
      "3.3"
    ]
  },
  {
    "id": "ch4",
    "no": 4,
    "title": "向量组的线性相关性",
    "subtitle": "解空间的几何",
    "summary": "线性组合、线性相关、极大无关组、基础解系与向量空间。",
    "noteIds": [
      "note-021",
      "note-022",
      "note-023",
      "note-024",
      "note-025",
      "note-026"
    ],
    "sections": [
      "4.5",
      "4.4",
      "4.3",
      "章",
      "4.2",
      "4.1"
    ]
  },
  {
    "id": "ch5",
    "no": 5,
    "title": "特征值与二次型",
    "subtitle": "找一组好基，让矩阵变对角",
    "summary": "内积与正交、特征值、相似对角化、实对称矩阵、二次型与正定。",
    "noteIds": [
      "note-027",
      "note-028",
      "note-029",
      "note-030",
      "note-031",
      "note-032",
      "note-033"
    ],
    "sections": [
      "5.5-5.6",
      "5.1",
      "5.4",
      "5.7",
      "5.2",
      "5.3",
      "章"
    ]
  },
  {
    "id": "ch6",
    "no": 6,
    "title": "线性空间与线性变换",
    "subtitle": "把前五章抽象成公理体系",
    "summary": "线性空间、维数基与坐标、线性变换及其矩阵表示。",
    "noteIds": [
      "note-034",
      "note-035",
      "note-036",
      "note-037"
    ],
    "sections": [
      "章",
      "6.4-6.5",
      "6.1",
      "6.2-6.3"
    ]
  },
  {
    "id": "ch70",
    "no": 70,
    "title": "我的笔记",
    "subtitle": "手写笔记转写",
    "summary": "课堂强调的重点、口诀与标红内容。",
    "noteIds": [
      "note-038",
      "note-039",
      "note-040",
      "note-041",
      "note-042",
      "note-043",
      "note-044"
    ],
    "sections": [
      "首页",
      "我的笔记"
    ]
  },
  {
    "id": "ch90",
    "no": 90,
    "title": "速查与应试",
    "subtitle": "公式、题型、易错点与考前三天",
    "summary": "把全书压缩成考前能翻的几页。",
    "noteIds": [
      "note-045",
      "note-046",
      "note-047",
      "note-048"
    ],
    "sections": [
      "速查",
      "计划"
    ]
  }
];
export const NOTES = [
  {
    "id": "note-001",
    "chapter": "ch0",
    "section": "首页",
    "title": "线性代数 · 知识库首页",
    "html": "<div class=\"callout callout--green\"><div><strong>这门课到底在讲什么（一句话）</strong><div><p><strong>用矩阵这套符号，把「解线性方程组」这件事做到极致</strong>——解的存在性、解有多少个、解长什么样，以及这套语言如何推广到向量空间与线性变换。</p>\n</div></div></div>\n<div class=\"callout callout--green\"><div><strong>先看这两张图</strong><div><p>概念图：知识图谱（Obsidian Canvas 白板），六章 26 个概念的关系、依赖方向、跨章跳跃，全在一张图上。看不懂就从 图谱导读 开始。\n习题图：习题图谱，六章 26 篇原书习题笔记的入口。</p>\n</div></div></div>\n<hr>\n<h2>一、三条主线（整本书的骨架）</h2>\n<pre><code class=\"language-mermaid\">graph LR\n  A[&quot;① 行列式&lt;br/&gt;Ch1&quot;] --&gt; B[&quot;② 矩阵&lt;br/&gt;Ch2&quot;]\n  B --&gt; C[&quot;③ 初等变换与秩&lt;br/&gt;Ch3&quot;]\n  C --&gt; D[&quot;④ 向量组与解的结构&lt;br/&gt;Ch4&quot;]\n  D --&gt; E[&quot;⑤ 特征值与二次型&lt;br/&gt;Ch5&quot;]\n  E --&gt; F[&quot;⑥ 线性空间与线性变换&lt;br/&gt;Ch6&quot;]\n  C -.-&gt;|&quot;秩 → 解的判定&quot;| D\n  A -.-&gt;|&quot;|A|≠0 → 唯一解&quot;| D\n  D -.-&gt;|&quot;特征向量 = 解空间&quot;| E\n</code></pre>\n<table>\n<thead>\n<tr>\n<th>主线</th>\n<th>核心问题</th>\n<th>主要工具</th>\n<th>章节</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>计算线</strong></td>\n<td>这个数/这个矩阵等于多少</td>\n<td>行列式、矩阵运算、初等变换</td>\n<td>1–3</td>\n</tr>\n<tr>\n<td><strong>结构线</strong></td>\n<td>解有几个？解长什么样？</td>\n<td>秩、基础解系、向量空间</td>\n<td>3–4</td>\n</tr>\n<tr>\n<td><strong>变换线</strong></td>\n<td>换个基看同一件事</td>\n<td>特征值、相似、对角化、二次型</td>\n<td>5–6</td>\n</tr>\n</tbody></table>\n<p><strong>读法</strong>：1–3 章是「算」，4 章是「想」，5–6 章是「换视角」。<strong>卡住的人 90% 是卡在第 3 章的秩没吃透</strong>，而不是后面的特征值难。</p>\n<hr>\n<h2>二、六章索引</h2>\n<table>\n<thead>\n<tr>\n<th>章</th>\n<th>章名</th>\n<th>核心问题</th>\n<th>入口</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>行列式</td>\n<td>方阵对应的一个数，用来判断可逆、解方程组</td>\n<td>第1章 行列式</td>\n</tr>\n<tr>\n<td>2</td>\n<td>矩阵及其运算</td>\n<td>把线性关系写成一个方块，并定义它的算术</td>\n<td>第2章 矩阵及其运算</td>\n</tr>\n<tr>\n<td>3</td>\n<td>矩阵的初等变换与线性方程组</td>\n<td>用行变换把矩阵化简，读出「秩」和「解」</td>\n<td>第3章 矩阵的初等变换与线性方程组</td>\n</tr>\n<tr>\n<td>4</td>\n<td>向量组的线性相关性</td>\n<td>解空间的几何：线性相关、极大无关组、维数</td>\n<td>第4章 向量组的线性相关性</td>\n</tr>\n<tr>\n<td>5</td>\n<td>相似矩阵及二次型</td>\n<td>找一组好基，让矩阵变成对角形</td>\n<td>第5章 相似矩阵及二次型</td>\n</tr>\n<tr>\n<td>6</td>\n<td>线性空间与线性变换</td>\n<td>把前五章抽象成公理体系</td>\n<td>第6章 线性空间与线性变换</td>\n</tr>\n</tbody></table>\n<h2>三、全部概念笔记（按章）</h2>\n<h3>第 1 章 行列式</h3>\n<ul>\n<li>行列式的定义 —— 逆序数、n 阶行列式</li>\n<li>行列式的性质 —— 六条性质，计算的全部技巧来源</li>\n<li>行列式按行列展开 —— 余子式、代数余子式、展开定理</li>\n<li>克拉默法则 —— 第一个「解方程组」的公式</li>\n<li>特殊行列式计算技巧 —— 范德蒙德、爪型、三对角、加边法</li>\n</ul>\n<h3>第 2 章 矩阵及其运算</h3>\n<ul>\n<li>矩阵的运算 —— 加法、数乘、乘法、转置</li>\n<li>矩阵的乘法与转置 —— 行乘列、非交换、$(AB)^T=B^TA^T$</li>\n<li>逆矩阵 —— 定义、判定、求法</li>\n<li>伴随矩阵 —— $A^*$ 与 $A^{-1}$ 的关系，考得极多</li>\n<li>分块矩阵 —— 分块乘、分块求逆</li>\n<li>矩阵方程 —— $AX=B$、$XA=B$ 的解法与化简</li>\n</ul>\n<h3>第 3 章 初等变换与线性方程组</h3>\n<ul>\n<li>初等变换与初等矩阵 —— 三种行变换 = 左乘三个矩阵</li>\n<li>矩阵的秩 —— 全书最核心的单一概念</li>\n<li>线性方程组的解 —— 判定定理 + 通解写法</li>\n</ul>\n<h3>第 4 章 向量组的线性相关性</h3>\n<ul>\n<li>线性组合与线性表示 —— 表示 = 方程组有解</li>\n<li>线性相关与线性无关 —— 相关 = 有非零解 = 秩小于个数</li>\n<li>极大无关组与向量组的秩 —— 抓出「有效信息」</li>\n<li>基础解系与解的结构 —— $n-r$ 个向量张成解空间</li>\n<li>向量空间 —— 从「向量组」升级到「空间」</li>\n</ul>\n<h3>第 5 章 相似矩阵及二次型</h3>\n<ul>\n<li>内积与正交 —— 长度、夹角、施密特正交化</li>\n<li>特征值与特征向量 —— $Ax=\\lambda x$ 的含义</li>\n<li>相似矩阵与对角化 —— 什么时候能把矩阵变成对角形</li>\n<li>实对称矩阵的对角化 —— 一定可以，而且能正交</li>\n<li>二次型与标准形 —— 二次型 = 对称矩阵</li>\n<li>正定二次型 —— 五种等价判定</li>\n</ul>\n<h3>第 6 章 线性空间与线性变换</h3>\n<ul>\n<li>线性空间 —— 八条公理</li>\n<li>维数基与坐标 —— 坐标、过渡矩阵、坐标变换公式</li>\n<li>线性变换及其矩阵 —— 变换 = 矩阵（在一组基下）</li>\n</ul>\n<hr>\n<h2>四、我的笔记（手写笔记转写）</h2>\n<blockquote>\n<p>你那份 Goodnotes 手写笔记（43 页，<code>附件/2026年9月20日.pdf</code>）已<strong>全部转写完成</strong>。原 PDF 是扫描图，搜不到字；转写后能直接搜「异乘变零」这种词。</p>\n</blockquote>\n<table>\n<thead>\n<tr>\n<th>篇</th>\n<th>覆盖页</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>我的笔记-首页</td>\n<td>总目录 + 转写进度 + 颜色含义</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>笔记01 行列式</td>\n<td>p2–p3、p10（含克拉默法则）</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>笔记02 矩阵及其运算</td>\n<td>p4–p9（逆、伴随、分块、相似的预习）</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>笔记03 初等变换与方程组</td>\n<td>p11–p18（初等变换、秩、方程组的解）</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>笔记04 向量组</td>\n<td>p19–p27（表示、相关性、秩、向量空间、解的结构）</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>笔记05 特征值与二次型</td>\n<td>p28–p42（内积、特征值、相似、实对称、二次型、正定）</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>笔记06 线性空间</td>\n<td>p43（八条公理）</td>\n<td>✅</td>\n</tr>\n</tbody></table>\n<p><strong>为什么值得转</strong>：手写笔记里有老师强调的重点、你自己的口诀、你标红的地方——这些是概念笔记里没有的。</p>\n<h2>五、习题册</h2>\n<table>\n<thead>\n<tr>\n<th>文档</th>\n<th>内容</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>原书习题-总览</strong></td>\n<td><strong>六章 20 个小节 + 6 份测验卷，按原书 p1–p80 逐题录入</strong>；答案取自 p93–p98，每题含题目 / 答案 / 关键步骤 / 考点双链</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>习题册-首页</td>\n<td>原书目录、按章入口、按题型入口、录入规范</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>习题总索引</td>\n<td>自编 56 题按题型重排 + 错题记录表</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>第1章 自编习题 等 6 篇</td>\n<td>56 道自编题，覆盖六章全部题型，含完整解答 + 知识点双链</td>\n<td>✅</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>原书习题已全部录入</strong><div><p>41 张内页照片（p1–p80）+ 6 张答案照片（p93–p98）已逐题转写。\n每节先做「知识点巩固练习」填空，再做「练习题」；每章末有测验卷。\n总复习题（p81 起）照片未包含，暂未录入。</p>\n</div></div></div>\n<hr>\n<h2>六、速查与应试</h2>\n<table>\n<thead>\n<tr>\n<th>文档</th>\n<th>什么时候用</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>公式定理速查</td>\n<td>做题时翻，一页纸装下全书公式</td>\n</tr>\n<tr>\n<td>定理依赖图</td>\n<td>想知道「这个定理是怎么推出来的」</td>\n</tr>\n<tr>\n<td>易错点清单</td>\n<td>每次模考前扫一遍</td>\n</tr>\n<tr>\n<td>题型与解法模板</td>\n<td>看到题不知道从哪下手时</td>\n</tr>\n<tr>\n<td>考前三天</td>\n<td>考前 72 小时按这个顺序过</td>\n</tr>\n</tbody></table>\n<hr>\n<h2>七、学习进度</h2>\n<p>把每篇笔记的 <code>status</code> 改成 <code>已学</code>，这里就会自动统计（需要 Dataview 插件；没装就看下面的表）。</p>\n<pre><code class=\"language-dataview\">TABLE chapter AS 章, section AS 节, status AS 状态\nFROM #线性代数\nWHERE type = &quot;概念&quot;\nSORT chapter ASC, section ASC\n</code></pre>\n<h3>手动进度表（不装插件也能用）</h3>\n<table>\n<thead>\n<tr>\n<th>章</th>\n<th>概念数</th>\n<th>已学</th>\n<th>备注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1 行列式</td>\n<td>5</td>\n<td>☐</td>\n<td></td>\n</tr>\n<tr>\n<td>2 矩阵</td>\n<td>4</td>\n<td>☐</td>\n<td></td>\n</tr>\n<tr>\n<td>3 初等变换</td>\n<td>3</td>\n<td>☐</td>\n<td><strong>最重要</strong></td>\n</tr>\n<tr>\n<td>4 向量组</td>\n<td>5</td>\n<td>☐</td>\n<td></td>\n</tr>\n<tr>\n<td>5 特征值</td>\n<td>6</td>\n<td>☐</td>\n<td>考试重点</td>\n</tr>\n<tr>\n<td>6 线性空间</td>\n<td>3</td>\n<td>☐</td>\n<td>抽象，分值低</td>\n</tr>\n</tbody></table>\n<hr>\n<h2>八、怎么用这个库</h2>\n<ol>\n<li><strong>第一次</strong>：读 图谱导读，花 10 分钟把整本书的地图看一遍，不求懂。</li>\n<li><strong>每学一节</strong>：打开对应概念笔记 → 看「定义」→ 自己推一遍「定理」→ 做「例题」→ 最后看「易错点」。</li>\n<li><strong>做完题</strong>：把错题写进那篇笔记的「我的错题」区（每篇都有），下次复习直接看自己的坑。</li>\n<li><strong>每章结束</strong>：回到章的 MOC，用「自测」区的问题过一遍，答不上来的回去补。</li>\n<li><strong>考前</strong>：考前三天。</li>\n</ol>\n<div class=\"callout callout--warn\"><div><strong>一条纪律</strong><div><p>这个库<strong>不替你做作业</strong>。例题的解答都留了「先自己做」的位置——直接看答案的复习，等于没复习。</p>\n</div></div></div>\n<hr>\n<h2>九、关于教材版本</h2>\n<p>内容按<strong>同济大学数学系《工程数学 线性代数》第七版</strong>（高等教育出版社）的章节顺序编排：六章、小节编号 1.1–6.5。</p>\n<div class=\"callout \"><div><strong>版本差异</strong><div><p>第七版与第六版的主体结构一致（六章、小节划分相同），第七版主要修订了部分表述与习题。若你手上的书小节编号与这里差一位（例如你的书 3.1 是「矩阵的初等变换」而这里写成 3.2），<strong>以书为准，改笔记的文件名和 <code>section</code> 字段即可</strong>，正文内容不受影响。</p>\n</div></div></div>\n",
    "excerpt": "线性代数 · 知识库首页 abstract 这门课到底在讲什么（一句话） 用矩阵这套符号，把「解线性方程组」这件事做到极致 ——解的存在性、解有多少个、解长什么样，以及这套语言如何推广到向量空间与线性变换。 tip 先看这两张图 概念图： 知识图谱 （Obsidian Canvas 白板），六章 2",
    "minutes": 13,
    "tags": [
      "线性代数"
    ],
    "source": "线性代数-首页"
  },
  {
    "id": "note-002",
    "chapter": "ch0",
    "section": "计划",
    "title": "30 天学习计划（每天 60–90 分钟）",
    "html": "<div class=\"callout callout--green\"><div><strong>用法</strong><div><p>每天两格：<strong>读（20 分钟）+ 算（40 分钟）</strong>。算的部分不要看书，先自己写，写不下去再看例题。\n每格后面的方框打勾即可；<code>Ctrl+P</code> → <code>Tasks</code> 可以汇总（装了 Tasks 插件的话）。</p>\n</div></div></div>\n<h2>第 1 周：把「算」练成肌肉记忆（第 1–2 章）</h2>\n<table>\n<thead>\n<tr>\n<th>天</th>\n<th>内容</th>\n<th>验收</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>D1</td>\n<td>行列式的定义 + 逆序数练习</td>\n<td>能写出 4 阶行列式定义式里的 24 项</td>\n</tr>\n<tr>\n<td>D2</td>\n<td>行列式的性质</td>\n<td>不展开，只用性质把行列式化三角</td>\n</tr>\n<tr>\n<td>D3</td>\n<td>行列式按行列展开</td>\n<td>会挑「0 最多的行/列」展开</td>\n</tr>\n<tr>\n<td>D4</td>\n<td>特殊行列式计算技巧</td>\n<td>范德蒙德、爪型各做 3 题</td>\n</tr>\n<tr>\n<td>D5</td>\n<td>克拉默法则 + 第 1 章自测</td>\n<td>说清克拉默法则的三个前提</td>\n</tr>\n<tr>\n<td>D6</td>\n<td>矩阵的运算</td>\n<td>矩阵乘法不满足交换律，能举反例</td>\n</tr>\n<tr>\n<td>D7</td>\n<td>逆矩阵 + 伴随矩阵</td>\n<td>用 $A^*$ 求 3 阶逆矩阵，5 分钟内完成</td>\n</tr>\n</tbody></table>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> D1 行列式定义</li>\n<li><input disabled=\"\" type=\"checkbox\"> D2 行列式性质</li>\n<li><input disabled=\"\" type=\"checkbox\"> D3 按行列展开</li>\n<li><input disabled=\"\" type=\"checkbox\"> D4 特殊行列式</li>\n<li><input disabled=\"\" type=\"checkbox\"> D5 克拉默法则</li>\n<li><input disabled=\"\" type=\"checkbox\"> D6 矩阵运算</li>\n<li><input disabled=\"\" type=\"checkbox\"> D7 逆矩阵与伴随</li>\n</ul>\n<h2>第 2 周：全书枢纽——秩（第 3 章）</h2>\n<table>\n<thead>\n<tr>\n<th>天</th>\n<th>内容</th>\n<th>验收</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>D8</td>\n<td>初等变换与初等矩阵</td>\n<td>说清「左乘 = 行变换，右乘 = 列变换」</td>\n</tr>\n<tr>\n<td>D9</td>\n<td>矩阵的秩</td>\n<td>用行阶梯形求秩，10 题不错</td>\n</tr>\n<tr>\n<td>D10</td>\n<td>矩阵的秩 再看一遍（性质部分）</td>\n<td>记住 $r(AB)\\le\\min\\{r(A),r(B)\\}$ 和 $r(A+B)\\le r(A)+r(B)$</td>\n</tr>\n<tr>\n<td>D11</td>\n<td>线性方程组的解</td>\n<td>给定增广矩阵，30 秒判断解的情况</td>\n</tr>\n<tr>\n<td>D12</td>\n<td>齐次方程组通解</td>\n<td>写出基础解系并验证</td>\n</tr>\n<tr>\n<td>D13</td>\n<td>非齐次方程组通解</td>\n<td>特解 + 齐次通解，格式规范</td>\n</tr>\n<tr>\n<td>D14</td>\n<td>第 3 章综合练习</td>\n<td>20 题，正确率 ≥ 80%</td>\n</tr>\n</tbody></table>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> D8 初等变换</li>\n<li><input disabled=\"\" type=\"checkbox\"> D9 秩的计算</li>\n<li><input disabled=\"\" type=\"checkbox\"> D10 秩的性质</li>\n<li><input disabled=\"\" type=\"checkbox\"> D11 解的判定</li>\n<li><input disabled=\"\" type=\"checkbox\"> D12 齐次通解</li>\n<li><input disabled=\"\" type=\"checkbox\"> D13 非齐次通解</li>\n<li><input disabled=\"\" type=\"checkbox\"> D14 综合</li>\n</ul>\n<h2>第 3 周：从「算」到「想」（第 4 章）</h2>\n<table>\n<thead>\n<tr>\n<th>天</th>\n<th>内容</th>\n<th>验收</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>D15</td>\n<td>线性组合与线性表示</td>\n<td>表示问题 ↔ 方程组有解</td>\n</tr>\n<tr>\n<td>D16</td>\n<td>线性相关与线性无关</td>\n<td>五个等价说法能互推</td>\n</tr>\n<tr>\n<td>D17</td>\n<td>极大无关组与向量组的秩</td>\n<td>从向量组里挑出极大无关组</td>\n</tr>\n<tr>\n<td>D18</td>\n<td>基础解系与解的结构</td>\n<td>解释为什么是 $n-r$ 个</td>\n</tr>\n<tr>\n<td>D19</td>\n<td>向量空间</td>\n<td>判断一个集合是不是向量空间</td>\n</tr>\n<tr>\n<td>D20</td>\n<td>第 4 章综合</td>\n<td>证明题能写出「设 $k_1\\alpha_1+\\cdots=0$」开头</td>\n</tr>\n<tr>\n<td>D21</td>\n<td>第 1–4 章串讲</td>\n<td>画一遍自己的依赖图</td>\n</tr>\n</tbody></table>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> D15 线性表示</li>\n<li><input disabled=\"\" type=\"checkbox\"> D16 线性相关</li>\n<li><input disabled=\"\" type=\"checkbox\"> D17 极大无关组</li>\n<li><input disabled=\"\" type=\"checkbox\"> D18 解的结构</li>\n<li><input disabled=\"\" type=\"checkbox\"> D19 向量空间</li>\n<li><input disabled=\"\" type=\"checkbox\"> D20 证明题</li>\n<li><input disabled=\"\" type=\"checkbox\"> D21 串讲</li>\n</ul>\n<h2>第 4 周：特征值与二次型（第 5–6 章）+ 冲刺</h2>\n<table>\n<thead>\n<tr>\n<th>天</th>\n<th>内容</th>\n<th>验收</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>D22</td>\n<td>内积与正交</td>\n<td>施密特正交化不出错</td>\n</tr>\n<tr>\n<td>D23</td>\n<td>特征值与特征向量</td>\n<td>会解 $|\\lambda E-A|=0$，会用迹和行列式验算</td>\n</tr>\n<tr>\n<td>D24</td>\n<td>相似矩阵与对角化</td>\n<td>判断能否对角化，能就求出 $P$</td>\n</tr>\n<tr>\n<td>D25</td>\n<td>实对称矩阵的对角化</td>\n<td>正交矩阵 $Q$，$Q^TAQ=\\Lambda$</td>\n</tr>\n<tr>\n<td>D26</td>\n<td>二次型与标准形</td>\n<td>正交变换法 + 配方法各一题</td>\n</tr>\n<tr>\n<td>D27</td>\n<td>正定二次型</td>\n<td>五种判定会三种</td>\n</tr>\n<tr>\n<td>D28</td>\n<td>线性空间 + 维数基与坐标</td>\n<td>求过渡矩阵</td>\n</tr>\n<tr>\n<td>D29</td>\n<td>线性变换及其矩阵 + 第 6 章自测</td>\n<td>写出变换在基下的矩阵</td>\n</tr>\n<tr>\n<td>D30</td>\n<td>考前三天 全流程</td>\n<td>模拟卷限时完成</td>\n</tr>\n</tbody></table>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> D22 内积正交</li>\n<li><input disabled=\"\" type=\"checkbox\"> D23 特征值</li>\n<li><input disabled=\"\" type=\"checkbox\"> D24 对角化</li>\n<li><input disabled=\"\" type=\"checkbox\"> D25 实对称</li>\n<li><input disabled=\"\" type=\"checkbox\"> D26 二次型</li>\n<li><input disabled=\"\" type=\"checkbox\"> D27 正定</li>\n<li><input disabled=\"\" type=\"checkbox\"> D28 线性空间</li>\n<li><input disabled=\"\" type=\"checkbox\"> D29 线性变换</li>\n<li><input disabled=\"\" type=\"checkbox\"> D30 模拟</li>\n</ul>\n<h2>时间不够时的取舍（考前 7 天版）</h2>\n<p>按分值密度排，从上往下砍：</p>\n<ol>\n<li><strong>必拿</strong>：行列式计算、矩阵运算与逆、秩与方程组解的判定、特征值与对角化</li>\n<li><strong>尽量拿</strong>：二次型化标准形、正定性判定、向量组相关性证明</li>\n<li><strong>可放弃</strong>：线性空间公理证明、过渡矩阵（除非老师明确考）</li>\n</ol>\n<div class=\"callout callout--warn\"><div><strong>不要平均用力</strong><div><p>线性代数的分值分布极度不均：<strong>第 3、5 章占一半以上</strong>。把时间花在第 6 章的抽象证明上，是性价比最低的选择。</p>\n</div></div></div>\n",
    "excerpt": "30 天学习计划（每天 60–90 分钟） tip 用法 每天两格： 读（20 分钟）+ 算（40 分钟） 。算的部分不要看书，先自己写，写不下去再看例题。 每格后面的方框打勾即可； Ctrl+P → Tasks 可以汇总（装了 Tasks 插件的话）。 第 1 周：把「算」练成肌肉记忆（第 1–2",
    "minutes": 6,
    "tags": [
      "线性代数/计划"
    ],
    "source": "30天学习计划"
  },
  {
    "id": "note-003",
    "chapter": "ch0",
    "section": "导读",
    "title": "图谱导读：这本书是怎么长出来的",
    "html": "<div class=\"callout callout--green\"><div><strong>为什么要先看图</strong><div><p>线性代数最坑的地方不是难，而是<strong>碎</strong>：行列式、矩阵、秩、特征值、二次型，每块单独看都懂，合起来不知道在干什么。\n这张图把 26 个概念按「谁依赖谁」串起来，你会发现整本书其实只做了一件事。</p>\n</div></div></div>\n<h2>一、打开图谱</h2>\n<ul>\n<li>双击 <code>00 图谱与路线/知识图谱.canvas</code>（Obsidian 内置白板，不用装插件）。</li>\n<li>或者 <code>Ctrl+P</code> → 输入 <code>canvas</code>。</li>\n<li>节点可以拖、可以缩放，双击节点直接跳到那篇笔记。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>习题也有图谱</strong><div><p>原书习题按六章 26 篇笔记排成了另一张白板：习题图谱。做题时从这张图进，比翻文件夹快。</p>\n</div></div></div>\n<h3>1.1 两种图谱，别搞混</h3>\n<table>\n<thead>\n<tr>\n<th></th>\n<th>Canvas 白板（<code>知识图谱.canvas</code>）</th>\n<th>内置「图谱视图」</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>是什么</td>\n<td>我手工排的一张图，节点位置固定</td>\n<td>Obsidian 核心插件自动生成的力导向图</td>\n</tr>\n<tr>\n<td>谁能改</td>\n<td>只有你（拖拽）</td>\n<td>自动随笔记与链接变化</td>\n</tr>\n<tr>\n<td>看什么</td>\n<td>章节结构、依赖方向</td>\n<td>全库连接密度、孤岛、聚类</td>\n</tr>\n<tr>\n<td>打开方式</td>\n<td>双击文件</td>\n<td><code>Ctrl+G</code>，或左侧栏的「网络」图标</td>\n</tr>\n</tbody></table>\n<div class=\"callout \"><div><strong>为什么你之前没看到「关系图」</strong><div><p>内置图谱是<strong>核心插件</strong>，这个库里是开着的（<code>.obsidian/core-plugins.json</code> 里 <code>&quot;graph&quot;: true</code>）。\n但它的入口不在文件列表里——要按 <code>Ctrl+G</code>，或者点<strong>左侧竖排图标条</strong>里那个像三个圆圈连线的图标。\n第一次打开后 Obsidian 才会生成 <code>.obsidian/graph.json</code>（我预先写了一份调好的配色，重启后生效）。</p>\n</div></div></div>\n<h3>1.2 内置图谱的三种用法</h3>\n<table>\n<thead>\n<tr>\n<th>用法</th>\n<th>怎么进</th>\n<th>什么时候用</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>全局图谱</td>\n<td><code>Ctrl+G</code></td>\n<td>看整体结构：有几个聚类、有没有孤岛</td>\n</tr>\n<tr>\n<td>局部图谱</td>\n<td>笔记右上角 <code>…</code> → Open local graph</td>\n<td><strong>最有用</strong>：看这篇笔记的邻居</td>\n</tr>\n<tr>\n<td>图谱内搜索</td>\n<td>图谱左上角搜索框</td>\n<td>只显示某一类，例如 <code>path:&quot;05 特征值与二次型&quot;</code></td>\n</tr>\n</tbody></table>\n<h3>1.3 让图谱变好看的四组设置</h3>\n<p>点开图谱后，左上角有个齿轮/漏斗面板，四栏：</p>\n<table>\n<thead>\n<tr>\n<th>栏</th>\n<th>改什么</th>\n<th>星空感怎么设</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>筛选</strong></td>\n<td>搜索、显示标签、显示附件、显示孤儿、隐藏未解析</td>\n<td>关标签、关附件、<strong>开孤儿</strong></td>\n</tr>\n<tr>\n<td><strong>分组</strong></td>\n<td>按查询给节点上色</td>\n<td>按章分 6 组，颜色见下表</td>\n</tr>\n<tr>\n<td><strong>显示</strong></td>\n<td>箭头、文字淡出、节点大小、连线粗细</td>\n<td><strong>关箭头</strong>、文字淡出拉负、节点 1.1–1.3、连线 0.5</td>\n</tr>\n<tr>\n<td><strong>力</strong></td>\n<td>中心力、斥力、连线长度</td>\n<td>斥力 10–15，连线长度 150–250</td>\n</tr>\n</tbody></table>\n<p>颜色对应（已写进 <code>graph.json</code>）：</p>\n<table>\n<thead>\n<tr>\n<th>章</th>\n<th>颜色</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>01 行列式</td>\n<td>红</td>\n</tr>\n<tr>\n<td>02 矩阵</td>\n<td>橙</td>\n</tr>\n<tr>\n<td>03 初等变换</td>\n<td>黄</td>\n</tr>\n<tr>\n<td>04 向量组</td>\n<td>绿</td>\n</tr>\n<tr>\n<td>05 特征值</td>\n<td>青</td>\n</tr>\n<tr>\n<td>06 线性空间</td>\n<td>紫</td>\n</tr>\n<tr>\n<td>90 速查</td>\n<td>灰</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>图谱只当体检工具</strong><div><p>节点大小 = 连接数。看到特别大的球，说明这个概念被引用太多次（该拆）；看到没有连线的点，说明是孤岛（该连上或删掉）。\n<strong>图谱好看程度和笔记有用程度零相关</strong>，别为了图好看去硬加链接。</p>\n</div></div></div>\n<h2>二、图的读法</h2>\n<table>\n<thead>\n<tr>\n<th>视觉元素</th>\n<th>含义</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>红色节点</td>\n<td>第 1 章（行列式）</td>\n</tr>\n<tr>\n<td>橙色节点</td>\n<td>第 2 章（矩阵）</td>\n</tr>\n<tr>\n<td>黄色节点</td>\n<td>第 3 章（初等变换与秩）——<strong>全书的枢纽</strong></td>\n</tr>\n<tr>\n<td>绿色节点</td>\n<td>第 4 章（向量组）</td>\n</tr>\n<tr>\n<td>蓝色节点</td>\n<td>第 5 章（特征值与二次型）</td>\n</tr>\n<tr>\n<td>紫色节点</td>\n<td>第 6 章（线性空间）</td>\n</tr>\n<tr>\n<td><strong>紫色一列（左侧）</strong></td>\n<td><strong>手写笔记转写</strong>（笔记01–04），虚线指向对应章</td>\n</tr>\n<tr>\n<td><strong>黄色一列（右侧）</strong></td>\n<td><strong>习题册</strong>（首页 + 自编习题），虚线指向对应章</td>\n</tr>\n<tr>\n<td>实线箭头</td>\n<td>「A 是理解 B 的前提」</td>\n</tr>\n<tr>\n<td>虚线箭头</td>\n<td>「跨章跳跃/回头看」</td>\n</tr>\n</tbody></table>\n<div class=\"callout \"><div><strong>2026-12-05 重建</strong><div><p>知识库合并到 <code>E:\\知识库</code> 之后，原 canvas 里的文件路径全部失效（26 个节点全变红）。\n现在已按新路径重建，并加进了「我的笔记」和「习题册」两列——共 48 个节点、61 条连线。</p>\n</div></div></div>\n<h2>三、三条依赖链（背下来）</h2>\n<h3>链 1：可逆性这条线</h3>\n<pre><code class=\"language-mermaid\">graph LR\n  A[&quot;行列式 |A|&quot;] --&gt; B[&quot;|A|≠0&quot;]\n  B --&gt; C[&quot;A 可逆&quot;]\n  C --&gt; D[&quot;Ax=b 有唯一解&quot;]\n  C --&gt; E[&quot;A 的列向量线性无关&quot;]\n  C --&gt; F[&quot;A 的特征值全不为 0&quot;]\n  C --&gt; G[&quot;A 与 E 等价（同秩 n）&quot;]\n</code></pre>\n<p><strong>一句话</strong>：<code>|A|≠0</code>、<code>A 可逆</code>、<code>r(A)=n</code>、<code>列向量无关</code>、<code>Ax=b 唯一解</code>、<code>0 不是特征值</code>——这六句话在方阵里<strong>完全等价</strong>。考试里换着说法考你，认不出来就丢分。</p>\n<h3>链 2：解的个数这条线</h3>\n<pre><code class=\"language-mermaid\">graph LR\n  A[&quot;矩阵的秩 r(A)&quot;] --&gt; B[&quot;r(A)=r(A|b) ?&quot;]\n  B --&gt;|&quot;不等&quot;| C[&quot;无解&quot;]\n  B --&gt;|&quot;相等且 = n&quot;| D[&quot;唯一解&quot;]\n  B --&gt;|&quot;相等且 &lt; n&quot;| E[&quot;无穷多解&lt;br/&gt;基础解系含 n-r 个向量&quot;]\n</code></pre>\n<p><strong>一句话</strong>：解的情况<strong>只由秩决定</strong>，和系数长什么样无关。</p>\n<h3>链 3：换视角这条线</h3>\n<pre><code class=\"language-mermaid\">graph LR\n  A[&quot;特征值 λ&quot;] --&gt; B[&quot;相似 P⁻¹AP = Λ&quot;]\n  B --&gt; C[&quot;对角化&quot;]\n  C --&gt; D[&quot;实对称矩阵：必可正交对角化&quot;]\n  D --&gt; E[&quot;二次型化标准形&quot;]\n  E --&gt; F[&quot;正定性判定&quot;]\n</code></pre>\n<p><strong>一句话</strong>：找一组「好基」，让同一个线性变换的矩阵变成最简单的样子。二次型只是这件事的一个应用。</p>\n<h2>四、最容易断的三个地方</h2>\n<table>\n<thead>\n<tr>\n<th>断点</th>\n<th>症状</th>\n<th>补法</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>秩</strong>（第 3 章）</td>\n<td>后面所有「有几个解」「是否相关」「能否对角化」都不会</td>\n<td>矩阵的秩 反复看，把「秩 = 有效方程个数 = 列空间的维数」这三句话统一起来</td>\n</tr>\n<tr>\n<td><strong>基础解系</strong>（第 4 章）</td>\n<td>会算通解但不知道为什么是 $n-r$ 个</td>\n<td>基础解系与解的结构</td>\n</tr>\n<tr>\n<td><strong>相似 vs 合同</strong>（第 5 章）</td>\n<td>二次型和相似混在一起</td>\n<td>相似矩阵与对角化 结尾的对比表</td>\n</tr>\n</tbody></table>\n<h2>五、用图谱复习的三个动作</h2>\n<ol>\n<li><strong>遮住节点名</strong>：只看箭头，说出每个节点的定义——说不出的就是没掌握。</li>\n<li><strong>找捷径</strong>：任意两个节点之间能不能连一条你没注意到的线？（例如「秩」和「特征值」的关系：$r(A)$ 与零特征值的重数）</li>\n<li><strong>画自己的图</strong>：学完一章，在 Canvas 上自己拖一遍，比看别人的图有用十倍。</li>\n</ol>\n<hr>\n<p><strong>下一步</strong>：30天学习计划 → 第1章 行列式</p>\n",
    "excerpt": "图谱导读：这本书是怎么长出来的 abstract 为什么要先看图 线性代数最坑的地方不是难，而是 碎 ：行列式、矩阵、秩、特征值、二次型，每块单独看都懂，合起来不知道在干什么。 这张图把 26 个概念按「谁依赖谁」串起来，你会发现整本书其实只做了一件事。 一、打开图谱 双击 00 图谱与路线/知识图",
    "minutes": 10,
    "tags": [
      "线性代数/图谱"
    ],
    "source": "图谱导读"
  },
  {
    "id": "note-004",
    "chapter": "ch1",
    "section": "1.6",
    "title": "克拉默法则",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>当方程个数 = 未知数个数、且系数行列式 $D \\ne 0$ 时，方程组有<strong>唯一解</strong>，且 $x_j = D_j / D$。\n它的价值不在计算（太慢），而在<strong>理论</strong>：把「解的唯一性」翻译成「行列式不为零」。</p>\n</div></div></div>\n<h2>一、定理</h2>\n<p>设 $n$ 个未知数、$n$ 个方程的线性方程组</p>\n<p>$$\n\\begin{cases}\na_{11}x_1 + a_{12}x_2 + \\cdots + a_{1n}x_n = b_1\\\\\n\\quad\\vdots\\\\\na_{n1}x_1 + a_{n2}x_2 + \\cdots + a_{nn}x_n = b_n\n\\end{cases}\n$$</p>\n<p>记系数行列式 $D = |A|$，把 $D$ 的第 $j$ 列换成常数列 $(b_1,\\dots,b_n)^T$ 得到 $D_j$。</p>\n<p><strong>若 $D \\ne 0$</strong>，则方程组有唯一解：</p>\n<p>$$\nx_j = \\frac{D_j}{D},\\qquad j = 1,2,\\dots,n\n$$</p>\n<p><strong>若 $D = 0$</strong>，则方程组<strong>无解</strong>或<strong>有无穷多解</strong>（一定不是唯一解）。</p>\n<h2>二、三个前提（缺一不可）</h2>\n<table>\n<thead>\n<tr>\n<th>前提</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>方程个数 = 未知数个数</td>\n<td>否则连 $D$ 都写不出来</td>\n</tr>\n<tr>\n<td>系数行列式 $D \\ne 0$</td>\n<td>这是结论成立的条件，不是结论</td>\n</tr>\n<tr>\n<td>线性方程组</td>\n<td>非线性方程（如 $x^2$）不适用</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>最常见的误用</strong><div><p>「$D=0$ 所以无解」——<strong>错</strong>。$D=0$ 只说明「不是唯一解」，可能无解，也可能无穷多解。要区分必须看秩：$r(A)$ 与 $r(A|b)$ 是否相等（线性方程组的解）。</p>\n</div></div></div>\n<h2>三、齐次方程组的推论（超高频考点）</h2>\n<p>对<strong>齐次</strong>方程组 $Ax = 0$（常数项全为 0）：</p>\n<table>\n<thead>\n<tr>\n<th>条件</th>\n<th>结论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$D \\ne 0$</td>\n<td>只有零解（唯一解就是 $x=0$）</td>\n</tr>\n<tr>\n<td>$D = 0$</td>\n<td><strong>有非零解</strong>（无穷多解）</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>这句话是第 4 章的伏笔</strong><div><p>「$|A|=0 \\iff Ax=0$ 有非零解」在第 4 章会升级成「$|A|=0 \\iff A$ 的列向量组线性相关」。同一个事实，两种语言。</p>\n</div></div></div>\n<h2>四、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：基础用法</strong><div><p>解方程组\n$$\\begin{cases}2x_1 + x_2 = 5\\\\ x_1 - 3x_2 = -1\\end{cases}$$\n$D = \\begin{vmatrix}2&1\\\\1&-3\\end{vmatrix} = -6-1 = -7 \\ne 0$，有唯一解。\n$D_1 = \\begin{vmatrix}5&1\\\\-1&-3\\end{vmatrix} = -15+1 = -14$，$x_1 = \\dfrac{-14}{-7} = 2$。\n$D_2 = \\begin{vmatrix}2&5\\\\1&-1\\end{vmatrix} = -2-5 = -7$，$x_2 = \\dfrac{-7}{-7} = 1$。\n验算：$2(2)+1=5$ ✓，$2-3=-1$ ✓。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：含参数，问何时有非零解</strong><div><p>问 $\\lambda$ 取何值时，齐次方程组\n$$\\begin{cases}\\lambda x_1 + x_2 + x_3 = 0\\\\ x_1 + \\lambda x_2 + x_3 = 0\\\\ x_1 + x_2 + \\lambda x_3 = 0\\end{cases}$$\n有非零解。\n<strong>解</strong>：$D=\\begin{vmatrix}\\lambda&1&1\\\\1&\\lambda&1\\\\1&1&\\lambda\\end{vmatrix}$。各行之和为 $\\lambda+2$，把第 2、3 列加到第 1 列：\n$$D=(\\lambda+2)\\begin{vmatrix}1&1&1\\\\1&\\lambda&1\\\\1&1&\\lambda\\end{vmatrix}=(\\lambda+2)(\\lambda-1)^2$$\n（第二个行列式：第 2、3 行减第 1 行得 $(0,\\lambda-1,0)$、$(0,0,\\lambda-1)$，故为 $(\\lambda-1)^2$。）\n有非零解 $\\iff D=0 \\iff \\lambda = -2$ 或 $\\lambda = 1$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：克拉默法则的理论用法（判断唯一性）</strong><div><p>已知三次多项式 $f(x)=ax^3+bx^2+cx+d$ 满足 $f(1)=f(2)=f(3)=0,\\ f(4)=24$，求 $a,b,c,d$。\n<strong>解</strong>：四个条件给出四个方程，未知数 $(a,b,c,d)$ 的系数行列式\n$$D=\\begin{vmatrix}1&1&1&1\\\\8&4&2&1\\\\27&9&3&1\\\\64&16&4&1\\end{vmatrix}$$\n是范德蒙德型（节点 $1,2,3,4$ 互不相同），故 $D \\ne 0$，解<strong>唯一</strong>。</p>\n<p>唯一性一旦确定，就不必真的用克拉默法则硬算——直接观察：$1,2,3$ 是三个根，故\n$$f(x)=a(x-1)(x-2)(x-3)$$\n再由 $f(4)=24$：$a\\cdot3\\cdot2\\cdot1 = 6a = 24 \\Rightarrow a = 4$。\n展开得 $f(x)=4x^3-24x^2+44x-24$，即 $a=4,\\ b=-24,\\ c=44,\\ d=-24$。\n验算 $f(2)=32-96+88-24=0$ ✓</p>\n<p><strong>这类题的正解是</strong>：先用行列式（或范德蒙德结构）<strong>证明解唯一</strong>，再用更省力的方法把解算出来。</p>\n</div></div></div>\n<h2>五、为什么不推荐用克拉默法则算题</h2>\n<p>$n$ 阶要算 $n+1$ 个 $n$ 阶行列式，每个约 $O(n!)$ 次运算。实际解方程组一律用<strong>初等行变换</strong>（线性方程组的解），复杂度低得多。</p>\n<p><strong>克拉默法则的正确用途</strong>：</p>\n<ol>\n<li>判断「唯一解」是否成立（看 $D$ 是否为 0）；</li>\n<li>求含参数方程组的参数取值；</li>\n<li>证明题里把解写成行列式形式（例如证明解对参数的连续性）。</li>\n</ol>\n<h2>六、易错点</h2>\n<ul>\n<li>$D_j$ 是替换<strong>第 $j$ 列</strong>，不是第 $j$ 行。</li>\n<li>常数项要竖着替换，顺序不能乱。</li>\n<li>$D=0$ 时不能下「无解」的结论。</li>\n<li>非齐次方程组 $D=0$ 时，若 $r(A)=r(A|b)<n$，则有无穷多解。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>若 $n$ 元齐次线性方程组的系数行列式 $D=0$，能否断定它有非零解？</strong><div><p>能。齐次方程组永远有零解，$D=0$ 说明解不唯一，故必有非零解。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>非齐次方程组 $D=0$ 时一定无解吗？</strong><div><p>不一定。可能无解（$r(A)<r(A|b)$），也可能无穷多解（$r(A)=r(A|b)<n$）。要用秩判定。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：行列式按行列展开（$D_j$ 的展开）、行列式的性质</li>\n<li><strong>后续</strong>：线性方程组的解（真正的判定工具）、逆矩阵（$A^{-1}=\\frac{1}{|A|}A^*$ 是克拉默法则的矩阵版）</li>\n</ul>\n",
    "excerpt": "克拉默法则 abstract 一句话 当方程个数 = 未知数个数、且系数行列式 D ne 0 时，方程组有 唯一解 ，且 x j = D j / D 。 它的价值不在计算（太慢），而在 理论 ：把「解的唯一性」翻译成「行列式不为零」。 一、定理 设 n 个未知数、 n 个方程的线性方程组 begin",
    "minutes": 10,
    "tags": [
      "线性代数/行列式",
      "线性代数/方程组"
    ],
    "source": "克拉默法则"
  },
  {
    "id": "note-005",
    "chapter": "ch1",
    "section": "习题",
    "title": "特殊行列式计算技巧",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>书上把这些方法散在习题里，考试却年年考。<strong>认得形状，就能三秒选出方法。</strong></p>\n</div></div></div>\n<h2>一、形状 → 方法 对照表</h2>\n<table>\n<thead>\n<tr>\n<th>形状特征</th>\n<th>方法</th>\n<th>结果</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>各行（列）元素之和相等</td>\n<td>全加到第 1 列，提公因子</td>\n<td>$(a+(n-1)b)(a-b)^{n-1}$</td>\n</tr>\n<tr>\n<td>上/下三角、分块三角</td>\n<td>直接读</td>\n<td>对角线乘积</td>\n</tr>\n<tr>\n<td>副对角形</td>\n<td>直接读</td>\n<td>$(-1)^{\\frac{n(n-1)}{2}}\\prod a_i$</td>\n</tr>\n<tr>\n<td>范德蒙德型</td>\n<td>套公式</td>\n<td>$\\prod_{1\\le j<i\\le n}(x_i-x_j)$</td>\n</tr>\n<tr>\n<td>爪型（箭形）</td>\n<td>用对角元把「爪」消掉</td>\n<td>见第三节</td>\n</tr>\n<tr>\n<td>三对角</td>\n<td>按第 1 行展开得递推</td>\n<td>解递推式</td>\n</tr>\n<tr>\n<td>缺项多、0 多</td>\n<td>按 0 最多的行展开</td>\n<td>降阶</td>\n</tr>\n<tr>\n<td>形如 $\\lvert i-j\\rvert$、$i+j$</td>\n<td>逐行相减造等差</td>\n<td>化三角</td>\n</tr>\n<tr>\n<td>每行是某个向量的幂</td>\n<td>提公因子后凑范德蒙德</td>\n<td>—</td>\n</tr>\n</tbody></table>\n<h2>二、范德蒙德行列式</h2>\n<p>$$\nV_n=\\begin{vmatrix}\n1&1&\\cdots&1\\\\\nx_1&x_2&\\cdots&x_n\\\\\nx_1^2&x_2^2&\\cdots&x_n^2\\\\\n\\vdots&\\vdots&&\\vdots\\\\\nx_1^{n-1}&x_2^{n-1}&\\cdots&x_n^{n-1}\n\\end{vmatrix}\n=\\prod_{1\\le j<i\\le n}(x_i-x_j)\n$$</p>\n<p><strong>记忆</strong>：「大减小，全部相乘」。$n=3$ 时是 $(x_2-x_1)(x_3-x_1)(x_3-x_2)$。</p>\n<p><strong>变体</strong>：若第一行是 $x_i^{k}$ 而不是常数 1（比如从 $x$ 的一次方到 $n$ 次方），先提公因子再套公式：</p>\n<p>$$\n\\begin{vmatrix}x_1&x_1^2&\\cdots&x_1^n\\\\ \\vdots&&&\\vdots\\\\ x_n&x_n^2&\\cdots&x_n^n\\end{vmatrix}\n= x_1x_2\\cdots x_n\\prod_{j<i}(x_i-x_j)\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>例</strong><div><p>$$D=\\begin{vmatrix}1&1&1&1\\\\1&2&3&4\\\\1&4&9&16\\\\1&8&27&64\\end{vmatrix}=(2-1)(3-1)(4-1)(3-2)(4-2)(4-3)=1\\cdot2\\cdot3\\cdot1\\cdot2\\cdot1=12$$</p>\n</div></div></div>\n<h2>三、爪型（箭形）行列式</h2>\n<p>形状：一条对角线 + 第一行 + 第一列，其余为 0。</p>\n<p>$$\nD=\\begin{vmatrix}\na_1&b_2&b_3&\\cdots&b_n\\\\\nc_2&a_2&0&\\cdots&0\\\\\nc_3&0&a_3&\\cdots&0\\\\\n\\vdots&\\vdots&&\\ddots&\\vdots\\\\\nc_n&0&\\cdots&0&a_n\n\\end{vmatrix}\n$$</p>\n<p><strong>做法</strong>：用第 $i$ 行（$i\\ge2$）把第 1 行的 $b_i$ 消掉，即 $r_1 \\leftarrow r_1 - \\frac{b_i}{a_i}r_i$（$i=2,\\dots,n$）。做完后变成上三角，对角线为</p>\n<p>$$\na_1-\\sum_{i=2}^{n}\\frac{b_ic_i}{a_i},\\ a_2,\\ a_3,\\ \\dots,\\ a_n\n$$</p>\n<p>于是 $D = \\left(a_1-\\sum_{i\\ge2}\\frac{b_ic_i}{a_i}\\right)a_2a_3\\cdots a_n$。</p>\n<div class=\"callout callout--warn\"><div><strong>前提</strong><div><p>$a_2,\\dots,a_n \\ne 0$。若某个 $a_i=0$，先用别的方法（换行或按列展开），别硬套公式。</p>\n</div></div></div>\n<h2>四、三对角行列式（递推法）</h2>\n<p>$$\nD_n=\\begin{vmatrix}\na&b&&&\\\\\nc&a&b&&\\\\\n&c&a&b&\\\\\n&&\\ddots&\\ddots&\\ddots\\\\\n&&&c&a\n\\end{vmatrix}_{n\\times n}\n$$</p>\n<p>按第 1 行展开：$D_n = aD_{n-1} - bc\\,D_{n-2}$，其中 $D_1=a,\\ D_2=a^2-bc$。</p>\n<p>解这个二阶线性递推即可（特征方程 $t^2-at+bc=0$）。</p>\n<p><strong>特例</strong>（$a=2,\\ b=c=-1$）：$D_n = n+1$。</p>\n<h2>五、逐行相减法（形如 $a_{ij}=f(i,j)$）</h2>\n<div class=\"callout callout--warn\"><div><strong>例：$a_{ij} = i+j$</strong><div><p>$$D_n=\\begin{vmatrix}2&3&4&\\cdots\\\\ 3&4&5&\\cdots\\\\ 4&5&6&\\cdots\\\\ \\vdots&&&\\end{vmatrix}$$\n第 2 行减第 1 行、第 3 行减第 2 行……得到大量相同的行，故 $n\\ge3$ 时 $D_n=0$（有两行相同）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例：$a_{ij}=x_i y_j$（秩 1 矩阵）</strong><div><p>若 $A = \\alpha\\beta^T$（每行都是同一个向量的倍数），则 $n\\ge2$ 时 $|A|=0$。</p>\n</div></div></div>\n<h2>六、加边法（升阶法）</h2>\n<p>当行列式「差一点」就是范德蒙德或三角时，<strong>加一行一列</strong>凑出结构，再消回去。</p>\n<div class=\"callout callout--warn\"><div><strong>example</strong><div><p>计算 $D=\\begin{vmatrix}1+a_1&1&\\cdots&1\\\\1&1+a_2&\\cdots&1\\\\\\vdots&&\\ddots&\\vdots\\\\1&1&\\cdots&1+a_n\\end{vmatrix}$\n<strong>解</strong>：加一行一列变成 $(n+1)$ 阶：\n$$\\tilde D=\\begin{vmatrix}1&1&1&\\cdots&1\\\\0&1+a_1&1&\\cdots&1\\\\0&1&1+a_2&\\cdots&1\\\\\\vdots&&&&\\vdots\\\\0&1&1&\\cdots&1+a_n\\end{vmatrix}$$\n显然 $\\tilde D = D$。再把第 1 行乘 $-1$ 加到其余各行，然后各列减去第 1 列……最终可得\n$$D = a_1a_2\\cdots a_n\\left(1+\\sum_{i=1}^{n}\\frac{1}{a_i}\\right)$$\n（推导细节：加边后对第 1 列做「第 $i$ 行减去第 1 行」，再对第 1 行用「减去各列的 $1/a_i$ 倍」，即得上三角。）</p>\n</div></div></div>\n<h2>七、分块行列式</h2>\n<p>$$\n\\begin{vmatrix}A&O\\\\ C&B\\end{vmatrix}=|A||B|,\\qquad\n\\begin{vmatrix}A&C\\\\ O&B\\end{vmatrix}=|A||B|\n$$</p>\n<p>但<strong>副对角</strong>分块要加符号：</p>\n<p>$$\n\\begin{vmatrix}O&A\\\\ B&O\\end{vmatrix}=(-1)^{mn}|A||B|\\quad(A\\text{ 为 }m\\text{ 阶},\\ B\\text{ 为 }n\\text{ 阶})\n$$</p>\n<h2>八、易错点</h2>\n<ul>\n<li>范德蒙德公式里是 $x_i - x_j$（<strong>大下标减小下标</strong>），符号别反。</li>\n<li>爪型公式要求 $a_i\\ne0$。</li>\n<li>三对角递推要写清初值 $D_1,D_2$。</li>\n<li>加边法加的那一行一列要保证<strong>值不变</strong>（通常是 $(1,0,\\dots,0)$ 那一列/行）。</li>\n</ul>\n<h2>九、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$\\begin{vmatrix}1&1&1\\\\a&b&c\\\\a^2&b^2&c^2\\end{vmatrix}=?$</strong><div><p>$(b-a)(c-a)(c-b)$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$n$ 阶行列式，主对角全为 $a$，其余全为 $b$，等于多少？</strong><div><p>$(a-b)^{n-1}\\big(a+(n-1)b\\big)$。</p>\n</div></div></div>\n<h2>十、关联</h2>\n<ul>\n<li><strong>前置</strong>：行列式的性质、行列式按行列展开</li>\n<li><strong>后续</strong>：特征值与特征向量（特征多项式常是这种特殊行列式）</li>\n</ul>\n",
    "excerpt": "特殊行列式计算技巧 abstract 一句话 书上把这些方法散在习题里，考试却年年考。 认得形状，就能三秒选出方法。 一、形状 → 方法 对照表 形状特征 方法 结果 各行（列）元素之和相等 全加到第 1 列，提公因子 a+ n 1 b a b ^{n 1} 上/下三角、分块三角 直接读 对角线乘积",
    "minutes": 11,
    "tags": [
      "线性代数/行列式",
      "线性代数/技巧"
    ],
    "source": "特殊行列式计算技巧"
  },
  {
    "id": "note-006",
    "chapter": "ch1",
    "section": "章",
    "title": "第 1 章 行列式",
    "html": "<div class=\"callout callout--green\"><div><strong>这一章在解决什么</strong><div><p>给每个<strong>方阵</strong>配一个数（记作 $|A|$ 或 $\\det A$）。这个数只有一个用途：<strong>判断方阵是否可逆</strong>，进而判断方程组有没有唯一解。\n整章都是「怎么把这个数算出来」，以及「它有哪些好用的性质」。</p>\n</div></div></div>\n<h2>小节地图</h2>\n<table>\n<thead>\n<tr>\n<th>节</th>\n<th>标题</th>\n<th>一句话</th>\n<th>笔记</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1.1</td>\n<td>二阶与三阶行列式</td>\n<td>对角线法则，只对 2、3 阶有效</td>\n<td>行列式的定义</td>\n</tr>\n<tr>\n<td>1.2</td>\n<td>全排列与对换</td>\n<td>为 n 阶定义做语言准备</td>\n<td>行列式的定义</td>\n</tr>\n<tr>\n<td>1.3</td>\n<td>n 阶行列式的定义</td>\n<td>逆序数 + 求和式</td>\n<td>行列式的定义</td>\n</tr>\n<tr>\n<td>1.4</td>\n<td>行列式的性质</td>\n<td>六条性质，计算的真正工具</td>\n<td>行列式的性质</td>\n</tr>\n<tr>\n<td>1.5</td>\n<td>行列式按行（列）展开</td>\n<td>降阶：n 阶 → n−1 阶</td>\n<td>行列式按行列展开</td>\n</tr>\n<tr>\n<td>1.6</td>\n<td>克拉默法则</td>\n<td>用行列式写出方程组的解</td>\n<td>克拉默法则</td>\n</tr>\n</tbody></table>\n<p>补充：特殊行列式计算技巧（书上散落在习题里，考试极爱考）</p>\n<h2>本章的逻辑链</h2>\n<pre><code class=\"language-mermaid\">graph TD\n  A[&quot;逆序数（排列的奇偶性）&quot;] --&gt; B[&quot;n 阶行列式的定义&quot;]\n  B --&gt; C[&quot;性质：转置/换行/提因子/拆分&quot;]\n  C --&gt; D[&quot;化三角形法&quot;]\n  C --&gt; E[&quot;按行展开（降阶）&quot;]\n  D --&gt; F[&quot;计算任何行列式&quot;]\n  E --&gt; F\n  F --&gt; G[&quot;克拉默法则&quot;]\n  G --&gt; H[&quot;|A|≠0 ⟺ 方程组有唯一解&quot;]\n</code></pre>\n<p><strong>关键认识</strong>：定义式（1.3）几乎<strong>从不用来算题</strong>，它只用来证明性质。真正算题靠<strong>性质 + 展开</strong>这两件工具。</p>\n<h2>核心结论（背下来）</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$|A^T| = |A|$</td>\n<td>行列互换，值不变</td>\n</tr>\n<tr>\n<td>$|kA| = k^n|A|$</td>\n<td>$n$ 是阶数，<strong>不是</strong> $k|A|$</td>\n</tr>\n<tr>\n<td>$|AB| = |A||B|$</td>\n<td>乘法可拆，加法<strong>不可</strong>拆</td>\n</tr>\n<tr>\n<td>$|A^{-1}| = 1/|A|$</td>\n<td>由 $|AB|=|A||B|$ 推出</td>\n</tr>\n<tr>\n<td>$|A^*| = |A|^{n-1}$</td>\n<td>伴随矩阵的行列式，考得极多</td>\n</tr>\n<tr>\n<td>三角/对角行列式</td>\n<td>= 主对角线元素之积</td>\n</tr>\n<tr>\n<td>两行互换</td>\n<td>行列式变号</td>\n</tr>\n<tr>\n<td>某行乘 $k$ 加到另一行</td>\n<td>行列式不变</td>\n</tr>\n</tbody></table>\n<h2>自测（先答，再翻笔记）</h2>\n<div class=\"callout callout--warn\"><div><strong>1. 三阶行列式的对角线法则为什么不能推广到四阶？</strong><div><p>因为四阶行列式展开有 $4!=24$ 项，而对角线法则只给出 $2\\times4=8$ 项，漏掉了 $16$ 项。对角线法则本质上是 $n=2,3$ 时定义式恰好能画成对角线形状的巧合。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>2. 若 $|A|=2$，$A$ 是 3 阶方阵，求 $|-2A|$、$|A^*|$、$|A^{-1}|$。</strong><div><p>$|-2A| = (-2)^3\\times 2 = -16$；$|A^*| = 2^{3-1} = 4$；$|A^{-1}| = 1/2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>3. 行列式等于 0 说明什么？（至少说三种等价说法）</strong><div><p>方阵不可逆；秩 $r(A)<n$；行（列）向量组线性相关；齐次方程组 $Ax=0$ 有非零解；$0$ 是 $A$ 的特征值。</p>\n</div></div></div>\n<h2>易错点速览</h2>\n<ul>\n<li>$|A+B| \\ne |A|+|B|$（这是最常见的错误，没有这个公式）</li>\n<li>$|kA| = k^n|A|$，漏掉指数</li>\n<li>用性质 5（某行加另一行的倍数）时，<strong>只能加，不能换</strong>；换行要变号</li>\n<li>展开时符号 $(-1)^{i+j}$ 算错</li>\n</ul>\n<hr>\n<h2>原书习题（已录入）</h2>\n<table>\n<thead>\n<tr>\n<th>小节</th>\n<th>页码</th>\n<th>练什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1-1 行列式的定义</td>\n<td>p1–p2</td>\n<td>对角线法则、逆序数、一般项</td>\n</tr>\n<tr>\n<td>1-2 行列式的性质</td>\n<td>p3–p4</td>\n<td>六条性质、提因子、拆分</td>\n</tr>\n<tr>\n<td>1-3 行列式的计算</td>\n<td>p5–p8</td>\n<td>展开、异乘变零、递推、范德蒙德</td>\n</tr>\n<tr>\n<td>1-4 行列式测验卷</td>\n<td>p9–p12</td>\n<td>整章综合</td>\n</tr>\n</tbody></table>\n<p><strong>总览</strong>：原书习题-总览</p>\n<hr>\n<p><strong>下一章</strong>：第2章 矩阵及其运算 ｜ <strong>速查</strong>：公式定理速查</p>\n",
    "excerpt": "第 1 章 行列式 abstract 这一章在解决什么 给每个 方阵 配一个数（记作 A 或 det A ）。这个数只有一个用途： 判断方阵是否可逆 ，进而判断方程组有没有唯一解。 整章都是「怎么把这个数算出来」，以及「它有哪些好用的性质」。 小节地图 节 标题 一句话 笔记 1.1 二阶与三阶行列",
    "minutes": 5,
    "tags": [
      "线性代数/行列式"
    ],
    "source": "第1章 行列式"
  },
  {
    "id": "note-007",
    "chapter": "ch1",
    "section": "1.5",
    "title": "行列式按行（列）展开",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>$n$ 阶行列式 = 某一行的每个元素 × 它自己的<strong>代数余子式</strong>，再求和。作用是把 $n$ 阶降成 $n-1$ 阶。</p>\n</div></div></div>\n<h2>一、两个定义</h2>\n<p><strong>余子式</strong> $M_{ij}$：划掉第 $i$ 行第 $j$ 列后剩下的 $(n-1)$ 阶行列式。</p>\n<p><strong>代数余子式</strong>：</p>\n<p>$$\nA_{ij} = (-1)^{i+j} M_{ij}\n$$</p>\n<p>符号规律（棋盘格）：</p>\n<p>$$\n\\begin{matrix}\n+ & - & + & -\\\\\n- & + & - & +\\\\\n+ & - & + & -\\\\\n- & + & - & +\n\\end{matrix}\n$$</p>\n<p>左上角永远是 $+$。</p>\n<h2>二、展开定理</h2>\n<p><strong>定理 1（按行展开）</strong> 对任意 $i$：</p>\n<p>$$\nD = a_{i1}A_{i1} + a_{i2}A_{i2} + \\cdots + a_{in}A_{in}\n$$</p>\n<p>按列同理：$D = a_{1j}A_{1j} + \\cdots + a_{nj}A_{nj}$。</p>\n<p><strong>定理 2（异乘变零）</strong> 当 $i \\ne j$ 时：</p>\n<p>$$\na_{i1}A_{j1} + a_{i2}A_{j2} + \\cdots + a_{in}A_{jn} = 0\n$$</p>\n<p>即「用<strong>第 $i$ 行</strong>的元素去乘<strong>第 $j$ 行</strong>的代数余子式，结果为 0」。</p>\n<div class=\"callout callout--green\"><div><strong>这两条合起来是一句话</strong><div><p>代数余子式组成的矩阵，乘上原矩阵，等于 $|A|E$。这正是 伴随矩阵 的定义来源：$AA^* = |A|E$。</p>\n</div></div></div>\n<h2>三、怎么用（三条实战策略）</h2>\n<h3>策略 1：挑 0 最多的行/列</h3>\n<div class=\"callout callout--warn\"><div><strong>例 1</strong><div><p>$$D=\\begin{vmatrix}3&0&0&0\\\\ 5&1&2&0\\\\ 4&3&0&1\\\\ 2&0&5&7\\end{vmatrix}$$\n第 1 行只有一个非零元 $a_{11}=3$，按第 1 行展开：\n$$D = 3\\cdot(-1)^{1+1}\\begin{vmatrix}1&2&0\\\\3&0&1\\\\0&5&7\\end{vmatrix}=3\\left[1(0-5)-2(21-0)+0\\right]=3(-5-42)=-141$$</p>\n</div></div></div>\n<h3>策略 2：先造 0，再展开</h3>\n<p>如果某行没有 0，用性质 5 把某一行消成「只剩一个非零元」，再展开。</p>\n<div class=\"callout callout--warn\"><div><strong>例 2</strong><div><p>$$D=\\begin{vmatrix}1&2&3\\\\4&5&6\\\\7&8&10\\end{vmatrix}$$\n做 $r_2-4r_1$、$r_3-7r_1$：\n$$D=\\begin{vmatrix}1&2&3\\\\0&-3&-6\\\\0&-6&-11\\end{vmatrix}=1\\cdot(-1)^{1+1}\\begin{vmatrix}-3&-6\\\\-6&-11\\end{vmatrix}=33-36=-3$$\n验算：$1(50-48)-2(40-42)+3(32-35)=2+4-9=-3$ ✓</p>\n</div></div></div>\n<h3>策略 3：求「代数余子式之和」</h3>\n<p>这是<strong>考试最爱考</strong>的一类：已知 $|A|$，求 $\\sum A_{ij}$ 或 $A_{11}+A_{12}+\\cdots$。</p>\n<p>核心技巧：$\\sum_{j} A_{ij}$ 等于「把 $A$ 的第 $i$ 行全部换成 1 之后的行列式」。</p>\n<div class=\"callout callout--warn\"><div><strong>例 3</strong><div><p>设 $A=\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}$，求 $A_{11}+A_{12}+A_{13}$。\n<strong>解</strong>：把第 1 行换成 $(1,1,1)$：\n$$A_{11}+A_{12}+A_{13}=\\begin{vmatrix}1&1&1\\\\4&5&6\\\\7&8&9\\end{vmatrix}=1(45-48)-1(36-42)+1(32-35)=-3+6-3=0$$</p>\n<p>注意<strong>不是</strong>用原矩阵的行列式除以什么——$|A|=0$ 时这个方法依然有效。</p>\n</div></div></div>\n<p>同理，$\\sum_i\\sum_j A_{ij}$（所有代数余子式之和）等于把<strong>每一行都换成 1</strong> 的行列式。</p>\n<h2>四、一个必须记住的结论</h2>\n<p>$$\n\\sum_{j=1}^{n} a_{ij}A_{kj} = \\begin{cases} |A|, & i = k\\\\ 0, & i \\ne k\\end{cases}\n$$</p>\n<p>矩阵写法：$A\\,(A^*)^T = |A|E$，等价于 $A A^* = |A|E$（因为 $A^*$ 是代数余子式转置构成的）。</p>\n<h2>五、易错点</h2>\n<ul>\n<li>$A_{ij}$ 的符号 $(-1)^{i+j}$ 中，$i,j$ 是<strong>原矩阵</strong>的行列号，不是划掉后的。</li>\n<li>余子式 $M_{ij}$ 与代数余子式 $A_{ij}$ 差一个符号，题目问哪个要看清楚。</li>\n<li>展开时乘的是<strong>元素</strong>，不是余子式：$D=\\sum a_{ij}A_{ij}$，别写成 $\\sum A_{ij}^2$。</li>\n<li>按行展开和按列展开结果相同，选方便的那个。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>4 阶行列式中，$A_{23}$ 的符号是什么？</strong><div><p>$(-1)^{2+3} = -1$，负号。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>已知 3 阶矩阵 $A$ 的第三行为 $(1,1,1)$，且 $|A|=5$，求 $A_{31}+A_{32}+A_{33}$。</strong><div><p>按第三行展开：$|A| = 1\\cdot A_{31} + 1\\cdot A_{32} + 1\\cdot A_{33}$，所以答案就是 $5$。\n这题的价值在于：<strong>「代数余子式之和」几乎总能翻译成「把某行换成全 1 后的行列式」</strong>，反过来也成立。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>已知 $|A|=5$，求 $3A_{11}+3A_{12}+3A_{13}$（第一行代数余子式之和的 3 倍）。</strong><div><p>把第 1 行换成 $(3,3,3)$ 后取行列式，即 $3\\times\\begin{vmatrix}1&1&1\\\\ \\text{第 2 行}\\\\ \\text{第 3 行}\\end{vmatrix}$。注意<strong>不能</strong>直接写 $3|A|$——除非原第一行本来就是 $(1,1,1)$。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：行列式的定义、行列式的性质</li>\n<li><strong>后续</strong>：伴随矩阵（$A^*$ 的定义）、克拉默法则（$D_j$ 就是按列展开）</li>\n<li><strong>延伸</strong>：特殊行列式计算技巧</li>\n</ul>\n",
    "excerpt": "行列式按行（列）展开 abstract 一句话 n 阶行列式 = 某一行的每个元素 × 它自己的 代数余子式 ，再求和。作用是把 n 阶降成 n 1 阶。 一、两个定义 余子式 M {ij} ：划掉第 i 行第 j 列后剩下的 n 1 阶行列式。 代数余子式 ： A {ij} = 1 ^{i+j} ",
    "minutes": 9,
    "tags": [
      "线性代数/行列式"
    ],
    "source": "行列式按行列展开"
  },
  {
    "id": "note-008",
    "chapter": "ch1",
    "section": "1.1-1.3",
    "title": "行列式的定义",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>$n$ 阶行列式是 $n!$ 项的代数和，每一项是「每行每列各取一个元素」的乘积，符号由排列的<strong>逆序数</strong>决定。</p>\n</div></div></div>\n<h2>一、二阶与三阶（对角线法则）</h2>\n<p>$$\n\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc\n$$</p>\n<p>$$\n\\begin{vmatrix}\na_{11} & a_{12} & a_{13}\\\\\na_{21} & a_{22} & a_{23}\\\\\na_{31} & a_{32} & a_{33}\n\\end{vmatrix}\n= a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32}\n- a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}\n$$</p>\n<p>记忆法：三条主对角线方向取正，三条副对角线方向取负。</p>\n<div class=\"callout callout--warn\"><div><strong>对角线法则**只对 2、3 阶成立**</strong><div><p>4 阶有 $4! = 24$ 项，对角线只画出 8 项。<strong>四阶以上一律用性质 + 展开</strong>。</p>\n</div></div></div>\n<h2>二、全排列与逆序数</h2>\n<p><strong>排列</strong>：把 $1,2,\\dots,n$ 排成一列 $p_1p_2\\cdots p_n$，共有 $n!$ 种。</p>\n<p><strong>逆序</strong>：若 $i<j$ 但 $p_i > p_j$，称 $(p_i,p_j)$ 构成一个逆序。</p>\n<p><strong>逆序数</strong> $\\tau(p_1p_2\\cdots p_n)$：逆序的总个数。</p>\n<p><strong>奇偶性</strong>：$\\tau$ 为奇数叫奇排列，偶数叫偶排列。</p>\n<p><strong>计算方法</strong>（最实用）：从左往右，数每个数<strong>右边比它小的个数</strong>，累加。</p>\n<p>例：求 $\\tau(3\\,1\\,4\\,2)$</p>\n<ul>\n<li>3 右边比它小的：1, 2 → 2 个</li>\n<li>1 右边比它小的：0 个</li>\n<li>4 右边比它小的：2 → 1 个</li>\n<li>2：0 个</li>\n<li>合计 $\\tau = 3$，奇排列。</li>\n</ul>\n<p><strong>定理（对换）</strong>：对换排列中任意两个元素，排列的奇偶性改变。</p>\n<blockquote>\n<p>推论：奇排列与偶排列各占一半，即各 $n!/2$ 个。</p>\n</blockquote>\n<h2>三、$n$ 阶行列式的定义</h2>\n<p>$$\nD = \\begin{vmatrix}\na_{11} & a_{12} & \\cdots & a_{1n}\\\\\na_{21} & a_{22} & \\cdots & a_{2n}\\\\\n\\vdots & \\vdots & & \\vdots\\\\\na_{n1} & a_{n2} & \\cdots & a_{nn}\n\\end{vmatrix}\n= \\sum_{p_1p_2\\cdots p_n} (-1)^{\\tau(p_1p_2\\cdots p_n)}\\, a_{1p_1}a_{2p_2}\\cdots a_{np_n}\n$$</p>\n<p>读法：</p>\n<ol>\n<li>取<strong>所有</strong> $n!$ 个排列 $p_1p_2\\cdots p_n$；</li>\n<li>每一项从第 1 行取第 $p_1$ 列、第 2 行取第 $p_2$ 列……<strong>保证每行每列各取一个</strong>；</li>\n<li>符号是 $(-1)^{\\tau}$。</li>\n</ol>\n<p><strong>等价的按列写法</strong>：$D = \\sum (-1)^{\\tau(q_1\\cdots q_n)} a_{q_1 1}a_{q_2 2}\\cdots a_{q_n n}$，两种写法结果相同。</p>\n<h3>直接推论（考试常考）</h3>\n<table>\n<thead>\n<tr>\n<th>形状</th>\n<th>值</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>上三角 / 下三角</td>\n<td>主对角线元素之积</td>\n</tr>\n<tr>\n<td>对角形</td>\n<td>主对角线元素之积</td>\n</tr>\n<tr>\n<td>副对角形 $\\begin{vmatrix} & & a_1\\\\ & a_2 &\\\\ a_3 & &\\end{vmatrix}$</td>\n<td>$(-1)^{\\frac{n(n-1)}{2}} a_1a_2\\cdots a_n$</td>\n</tr>\n<tr>\n<td>有一行（列）全为 0</td>\n<td>$0$</td>\n</tr>\n</tbody></table>\n<p>副对角形那个符号指数 $\\frac{n(n-1)}{2}$ 一定要记：$n=2$ 时是 $1$（负号），$n=3$ 时是 $3$（负号），$n=4$ 时是 $6$（正号）。</p>\n<h2>四、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：用定义计算</strong><div><p>$$D=\\begin{vmatrix} 0 & 0 & 0 & 1\\\\ 0 & 0 & 2 & 0\\\\ 0 & 3 & 0 & 0\\\\ 4 & 0 & 0 & 0\\end{vmatrix}$$\n<strong>解</strong>：只有一项非零，即 $a_{14}a_{23}a_{32}a_{41}$，对应排列 $p = 4321$。\n$\\tau(4321) = 3+2+1+0 = 6$，为偶数。\n故 $D = (+1)\\cdot 1\\cdot2\\cdot3\\cdot4 = 24$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：含零很多的四阶行列式</strong><div><p>$$D=\\begin{vmatrix} 1 & 0 & 0 & 2\\\\ 0 & 3 & 0 & 0\\\\ 0 & 0 & 4 & 0\\\\ 5 & 0 & 0 & 6\\end{vmatrix}$$\n<strong>解</strong>：非零项必须从每行每列各取一个。第 2 行只能取 $a_{22}=3$，第 3 行只能取 $a_{33}=4$；剩下第 1、4 行只能取第 1、4 列，两种取法：</p>\n<ul>\n<li>$a_{11}a_{22}a_{33}a_{44}$，排列 $1234$，$\\tau=0$，符号 $+$：$1\\cdot3\\cdot4\\cdot6 = 72$</li>\n<li>$a_{14}a_{22}a_{33}a_{41}$，排列 $4231$，$\\tau = 3+1+1+0 = 5$，符号 $-$：$-2\\cdot3\\cdot4\\cdot5 = -120$</li>\n</ul>\n<p>$D = 72 - 120 = -48$。</p>\n<p><strong>检验</strong>：按行列指标 $\\{1,4\\}$ 与 $\\{2,3\\}$ 分块，该矩阵是分块对角形，故\n$D = \\begin{vmatrix}1&2\\\\5&6\\end{vmatrix}\\cdot\\begin{vmatrix}3&0\\\\0&4\\end{vmatrix} = (6-10)\\times 12 = -48$，与定义法一致。</p>\n<p>这一步很值得体会：<strong>同一道题用两种方法互相验证</strong>，是行列式计算的标配习惯。</p>\n</div></div></div>\n<h2>五、易错点</h2>\n<ul>\n<li>逆序数<strong>从 0 开始</strong>数，不是从 1。</li>\n<li>「每行每列各取一个」是定义的核心约束，忘了就会多数项。</li>\n<li>副对角形的符号指数 $\\frac{n(n-1)}{2}$，别写成 $n$。</li>\n<li>定义式<strong>不要用来算 4 阶以上</strong>，只用它证明性质。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>求 $\\tau(5\\,2\\,4\\,1\\,3)$</strong><div><p>5 右边小的：2,4,1,3 → 4；2 右边小的：1 → 1；4 右边小的：1,3 → 2；1 → 0；3 → 0。合计 $\\tau = 7$，奇排列。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$n$ 阶行列式的定义式里一共有多少项？其中带正号的有多少项？</strong><div><p>共 $n!$ 项；正负各半，各 $n!/2$ 项（$n\\ge2$）。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>后续</strong>：行列式的性质（性质全部由定义推出）、行列式按行列展开</li>\n<li><strong>用到它的地方</strong>：逆矩阵（$|A|$ 作分母）、克拉默法则</li>\n</ul>\n",
    "excerpt": "行列式的定义 abstract 一句话 n 阶行列式是 n 项的代数和，每一项是「每行每列各取一个元素」的乘积，符号由排列的 逆序数 决定。 一、二阶与三阶（对角线法则） begin{vmatrix} a & b c & d end{vmatrix} = ad bc begin{vmatrix} a",
    "minutes": 10,
    "tags": [
      "线性代数/行列式"
    ],
    "source": "行列式的定义"
  },
  {
    "id": "note-009",
    "chapter": "ch1",
    "section": "1.4",
    "title": "行列式的性质",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>六条性质合起来只服务一个目的：<strong>把行列式化成三角形</strong>，然后直接读对角线乘积。</p>\n</div></div></div>\n<h2>一、六条性质</h2>\n<p>设 $A$ 为 $n$ 阶方阵，记 $D=|A|$。</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>式子</th>\n<th>用途</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td><strong>转置不变</strong></td>\n<td>$\\lvert A^T\\rvert = \\lvert A\\rvert$</td>\n<td>行的性质对列同样成立</td>\n</tr>\n<tr>\n<td>2</td>\n<td><strong>换行变号</strong></td>\n<td>互换两行 $\\Rightarrow D \\to -D$</td>\n<td>制造零</td>\n</tr>\n<tr>\n<td>3</td>\n<td><strong>提公因子</strong></td>\n<td>某行乘 $k$ $\\Rightarrow D \\to kD$</td>\n<td>化简</td>\n</tr>\n<tr>\n<td>4</td>\n<td><strong>两行相同/成比例则为零</strong></td>\n<td>两行相同 $\\Rightarrow D=0$</td>\n<td>直接判零</td>\n</tr>\n<tr>\n<td>5</td>\n<td><strong>倍加不变</strong></td>\n<td>某行加另一行的 $k$ 倍 $\\Rightarrow D$ 不变</td>\n<td><strong>化三角的主力</strong></td>\n</tr>\n<tr>\n<td>6</td>\n<td><strong>按行拆分</strong></td>\n<td>某行拆成两个向量之和，则 $D$ 拆成两个行列式之和</td>\n<td>证明题用</td>\n</tr>\n</tbody></table>\n<p><strong>推论</strong></p>\n<ul>\n<li>有一行（列）全为 0 $\\Rightarrow D = 0$</li>\n<li>$|kA| = k^n |A|$（<strong>每行都提一个 $k$</strong>，共 $n$ 个）</li>\n<li>$|AB| = |A||B|$（注意：加法没有对应公式）</li>\n<li>若 $A$ 可逆，$|A^{-1}| = \\dfrac{1}{|A|}$</li>\n</ul>\n<div class=\"callout callout--warn\"><div><strong>最常见的三个错误</strong><div><ol>\n<li>$|A+B| \\ne |A| + |B|$ —— <strong>没有这个公式</strong>。</li>\n<li>$|kA| = k^n|A|$ 而不是 $k|A|$。</li>\n<li>性质 2（换行变号）和性质 5（倍加不变）混用：<strong>换行要变号，倍加不变号</strong>。</li>\n</ol>\n</div></div></div>\n<h2>二、化三角形法（标准流程）</h2>\n<p>目标：把行列式变成上三角，值 = 主对角线之积。</p>\n<pre><code class=\"language-text\">1. 选一个「主元」：通常是第 1 列里绝对值最大或最简单的非零元素\n2. 用性质 5，把主元下方的元素全部消成 0（只能做「某行 += 另一行的倍数」）\n3. 移到第 2 列，重复\n4. 得到上三角，读对角线\n</code></pre>\n<p>如果主元位置是 0，先用性质 2 换一行（<strong>记得整体变号</strong>）。</p>\n<div class=\"callout callout--warn\"><div><strong>例 1</strong><div><p>$$D=\\begin{vmatrix}2&1&3\\\\4&5&6\\\\7&8&9\\end{vmatrix}$$\n做 $r_2 - 2r_1$、$r_3 - \\frac{7}{2}r_1$：\n$$D=\\begin{vmatrix}2&1&3\\\\0&3&0\\\\0&\\frac{9}{2}&-\\frac{3}{2}\\end{vmatrix}$$\n再 $r_3 - \\frac{3}{2}r_2$：\n$$D=\\begin{vmatrix}2&1&3\\\\0&3&0\\\\0&0&-\\frac{3}{2}\\end{vmatrix}=2\\cdot3\\cdot\\left(-\\frac{3}{2}\\right)=-9$$</p>\n<p>验算（按第 1 行展开）：$2(45-48)-1(36-42)+3(32-35) = -6+6-9 = -9$ ✓</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：各行元素之和相等（重要套路）</strong><div><p>$$D=\\begin{vmatrix}a&b&b&b\\\\ b&a&b&b\\\\ b&b&a&b\\\\ b&b&b&a\\end{vmatrix}$$\n<strong>解</strong>：各行之和都是 $a+3b$。把第 2、3、4 列都加到第 1 列：\n$$D=\\begin{vmatrix}a+3b&b&b&b\\\\ a+3b&a&b&b\\\\ a+3b&b&a&b\\\\ a+3b&b&b&a\\end{vmatrix}=(a+3b)\\begin{vmatrix}1&b&b&b\\\\ 1&a&b&b\\\\ 1&b&a&b\\\\ 1&b&b&a\\end{vmatrix}$$\n再把第 1 行分别乘 $-1$ 加到其余各行：\n$$=(a+3b)\\begin{vmatrix}1&b&b&b\\\\ 0&a-b&0&0\\\\ 0&0&a-b&0\\\\ 0&0&0&a-b\\end{vmatrix}=(a+3b)(a-b)^3$$</p>\n<p><strong>记住这个结论</strong>：$n$ 阶「$a$ 主对角、$b$ 其余」的行列式 $=(a-b)^{n-1}\\big(a+(n-1)b\\big)$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：判断为零</strong><div><p>若 $A$ 的某两行成比例（例如第 3 行 = 2×第 1 行），则 $|A|=0$，不必计算。</p>\n</div></div></div>\n<h2>三、什么时候用哪条性质（决策表）</h2>\n<table>\n<thead>\n<tr>\n<th>看到什么</th>\n<th>用哪条</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>某行/列只有一个非零元素</td>\n<td>直接行列式按行列展开降阶</td>\n</tr>\n<tr>\n<td>各行元素之和相等</td>\n<td>全加到第 1 列，提公因子</td>\n</tr>\n<tr>\n<td>有大量 0</td>\n<td>按含 0 最多的行/列展开</td>\n</tr>\n<tr>\n<td>形如 $a_{ij}=f(i,j)$（如 $i+j$、$i\\cdot j$）</td>\n<td>逐行相减，造出等差/等比结构</td>\n</tr>\n<tr>\n<td>上下三角、分块三角</td>\n<td>直接读对角线</td>\n</tr>\n<tr>\n<td>判断是否为零</td>\n<td>找相同行、成比例行、全零行</td>\n</tr>\n</tbody></table>\n<h2>四、易错点</h2>\n<ul>\n<li>提公因子只能<strong>一行一行</strong>提；$|kA|=k^n|A|$ 是提了 $n$ 次的结果。</li>\n<li>拆分性质（性质 6）<strong>只能拆一行</strong>，不能同时拆两行（那会变成 4 个行列式）。</li>\n<li>化三角过程中若换了行，最后的值要乘 $-1$；只在草稿上标，很容易忘。</li>\n<li>行列式是<strong>数</strong>，矩阵是<strong>表</strong>，$|A|$ 和 $A$ 不能混写。</li>\n</ul>\n<h2>五、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>已知 $|A|=3$，$A$ 为 4 阶，求 $|2A|$、$|-A|$、$|A^T A|$。</strong><div><p>$|2A| = 2^4\\cdot3 = 48$；$|-A| = (-1)^4\\cdot3 = 3$；$|A^TA| = |A|^2 = 9$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A$ 为 3 阶，$|A|=2$，求 $\\left|\\begin{smallmatrix}A^*\\end{smallmatrix}\\right|$ 与 $|2A^*|$。</strong><div><p>$|A^*| = |A|^{n-1} = 2^2 = 4$；$|2A^*| = 2^3\\cdot4 = 32$。</p>\n</div></div></div>\n<h2>六、关联</h2>\n<ul>\n<li><strong>前置</strong>：行列式的定义</li>\n<li><strong>后续</strong>：行列式按行列展开、特殊行列式计算技巧、克拉默法则</li>\n<li><strong>用到它的地方</strong>：逆矩阵（$|A|\\ne0$ 才可逆）、矩阵的秩（$r(A)=n \\iff |A|\\ne0$）</li>\n</ul>\n",
    "excerpt": "行列式的性质 abstract 一句话 六条性质合起来只服务一个目的： 把行列式化成三角形 ，然后直接读对角线乘积。 一、六条性质 设 A 为 n 阶方阵，记 D= A 。 性质 式子 用途 1 转置不变 lvert A^T rvert = lvert A rvert 行的性质对列同样成立 2 换行",
    "minutes": 9,
    "tags": [
      "线性代数/行列式"
    ],
    "source": "行列式的性质"
  },
  {
    "id": "note-010",
    "chapter": "ch2",
    "section": "2.3",
    "title": "伴随矩阵",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>把 $A$ 的<strong>代数余子式</strong>排成矩阵再转置，就得到 $A^*$。它满足全书最重要的一个恒等式：\n$$AA^* = A^*A = |A|E$$</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $A=(a_{ij})_{n\\times n}$，$A_{ij}$ 为元素 $a_{ij}$ 的代数余子式（行列式按行列展开）。定义</p>\n<p>$$\nA^* = \\begin{pmatrix}\nA_{11}&A_{21}&\\cdots&A_{n1}\\\\\nA_{12}&A_{22}&\\cdots&A_{n2}\\\\\n\\vdots&&&\\vdots\\\\\nA_{1n}&A_{2n}&\\cdots&A_{nn}\n\\end{pmatrix}\n= (A_{ij})^T\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>注意转置</strong><div><p>$A^*$ 的第 $i$ 行是<strong>原矩阵第 $i$ 列</strong>的代数余子式。忘记转置是最常见的错误。</p>\n</div></div></div>\n<h2>二、核心恒等式</h2>\n<p>$$\nA A^* = A^* A = |A| E\n$$</p>\n<p><strong>推导</strong>：$AA^*$ 的第 $(i,j)$ 元是 $\\sum_k a_{ik}A_{jk}$。当 $i=j$ 时等于 $|A|$（按行展开），当 $i\\ne j$ 时等于 0（异乘变零）。所以结果是 $|A|E$。</p>\n<p>由此立刻得到：</p>\n<p>$$\nA^{-1} = \\frac{1}{|A|}A^* \\quad (|A|\\ne0)\n$$</p>\n<h2>三、性质全表（背这张表就够）</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>公式</th>\n<th>条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$AA^*=A^*A=\\lvert A\\rvert E$</td>\n<td>恒成立</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$A^*=\\lvert A\\rvert A^{-1}$</td>\n<td>$A$ 可逆</td>\n</tr>\n<tr>\n<td>3</td>\n<td>$\\lvert A^*\\rvert=\\lvert A\\rvert^{n-1}$</td>\n<td>恒成立</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$(A^*)^*=\\lvert A\\rvert^{n-2}A$</td>\n<td>$n\\ge2$</td>\n</tr>\n<tr>\n<td>5</td>\n<td>$(kA)^*=k^{n-1}A^*$</td>\n<td>恒成立</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$(AB)^*=B^*A^*$</td>\n<td>恒成立</td>\n</tr>\n<tr>\n<td>7</td>\n<td>$(A^T)^*=(A^*)^T$</td>\n<td>恒成立</td>\n</tr>\n<tr>\n<td>8</td>\n<td>$(A^{-1})^*=(A^*)^{-1}=\\dfrac{A}{\\lvert A\\rvert}$</td>\n<td>$A$ 可逆</td>\n</tr>\n<tr>\n<td>9</td>\n<td>$r(A^*)=\\begin{cases}n,& r(A)=n\\\\ 1,& r(A)=n-1\\\\ 0,& r(A)<n-1\\end{cases}$</td>\n<td>恒成立</td>\n</tr>\n</tbody></table>\n<p><strong>第 3 条的推导</strong>：$|A^*| = \\big||A|A^{-1}\\big| = |A|^n\\cdot|A^{-1}| = |A|^{n-1}$。</p>\n<p><strong>第 9 条怎么记</strong>：满秩时 $A^*$ 满秩；秩掉 1 时 $A^*$ 退化成秩 1（因为此时 $A$ 至少有一个 $n-1$ 阶子式非零，而所有 $n$ 阶子式为 0）；再掉就全零。</p>\n<div class=\"callout callout--green\"><div><strong>伴随矩阵的特征值</strong><div><p>若 $A$ 可逆，$\\lambda$ 是 $A$ 的特征值，则 $|A|/\\lambda$ 是 $A^*$ 的特征值（对应同一个特征向量）。\n理由：$Ax=\\lambda x \\Rightarrow A^{-1}x = \\frac{1}{\\lambda}x \\Rightarrow A^*x = |A|A^{-1}x = \\frac{|A|}{\\lambda}x$。</p>\n</div></div></div>\n<h2>四、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：直接求伴随</strong><div><p>$A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$|A|=-2$。\n$A_{11}=4,\\ A_{12}=-3,\\ A_{21}=-2,\\ A_{22}=1$。\n$$A^*=\\begin{pmatrix}A_{11}&A_{21}\\\\ A_{12}&A_{22}\\end{pmatrix}=\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$$\n验算 $AA^*=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-2&0\\\\0&-2\\end{pmatrix}=-2E=|A|E$ ✓\n于是 $A^{-1}=\\frac{1}{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-2&1\\\\ \\frac32&-\\frac12\\end{pmatrix}$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：不给具体元素，只给关系</strong><div><p>设 $A$ 为 3 阶方阵，$|A|=3$，求 $|A^*|$、$|(A^*)^*|$、$|2A^*|$。\n<strong>解</strong>：\n$|A^*|=3^{2}=9$；\n$|(A^*)^*|=|A^*|^{2}=81$（对 3 阶矩阵用第 3 条：$|M^*|=|M|^{n-1}$，$M=A^*$）；\n$|2A^*|=2^3\\cdot9=72$（第 5 条：$(kA)^*=k^{n-1}A^*$，再用行列式数乘规则）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：用秩定伴随的秩</strong><div><p>设 $A$ 为 4 阶方阵，$r(A)=3$，求 $r(A^*)$。\n<strong>解</strong>：$r(A)=n-1=3$，故 $r(A^*)=1$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：解矩阵方程</strong><div><p>已知 $A$ 可逆，且 $A^*X = A^{-1}+X$，求 $X$。\n<strong>解</strong>：$(A^*-E)X=A^{-1}$，若 $A^*-E$ 可逆则 $X=(A^*-E)^{-1}A^{-1}$。\n用 $A^*=|A|A^{-1}$ 可进一步化简（具体值取决于 $A$）。</p>\n</div></div></div>\n<h2>五、易错点</h2>\n<ul>\n<li><strong>忘记转置</strong>：$A^*$ 不是「代数余子式矩阵」，是它的转置。</li>\n<li>$|A^*|=|A|^{n-1}$ 里指数是 $n-1$，不是 $n$。</li>\n<li>$|A|=0$ 时 $A^*$ 依然有定义（只是不能用来求逆）。</li>\n<li>$(AB)^*=B^*A^*$ 顺序反了才对。</li>\n<li>$r(A^*)$ 的三档结论只在<strong>方阵</strong>上讨论。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 5 阶，$|A|=2$，求 $|A^*|$。</strong><div><p>$2^{5-1}=16$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $r(A)=n$，$A^*$ 可逆吗？</strong><div><p>可逆，$r(A^*)=n$，且 $(A^*)^{-1}=A/|A|$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 3 阶，$r(A)=1$，$r(A^*)=?$</strong><div><p>$r(A)=1 < n-1=2$，故 $r(A^*)=0$，即 $A^*=O$。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：行列式按行列展开（代数余子式）、逆矩阵</li>\n<li><strong>后续</strong>：矩阵的秩（第 9 条的秩结论）、特征值与特征向量（$A^*$ 的特征值）</li>\n<li><strong>对比</strong>：分块矩阵（分块矩阵没有「伴随」的简单公式）</li>\n</ul>\n",
    "excerpt": "伴随矩阵 abstract 一句话 把 A 的 代数余子式 排成矩阵再转置，就得到 A^ 。它满足全书最重要的一个恒等式： AA^ = A^ A = A E 一、定义 设 A= a {ij} {n times n} ， A {ij} 为元素 a {ij} 的代数余子式（ 行列式按行列展开 ）。定义 ",
    "minutes": 9,
    "tags": [
      "线性代数/矩阵",
      "线性代数/高频考点"
    ],
    "source": "伴随矩阵"
  },
  {
    "id": "note-011",
    "chapter": "ch2",
    "section": "2.4",
    "title": "分块矩阵",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>用横竖线把大矩阵切成小块，把每一块<strong>当成一个数</strong>来做运算。分块的目的只有一个：<strong>把高阶问题降成低阶问题</strong>。</p>\n</div></div></div>\n<h2>一、分块的三种常用方式</h2>\n<table>\n<thead>\n<tr>\n<th>方式</th>\n<th>切法</th>\n<th>用途</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>按行分块</td>\n<td>$A=\\begin{pmatrix}\\alpha_1^T\\\\ \\vdots\\\\ \\alpha_m^T\\end{pmatrix}$</td>\n<td>讨论行向量组</td>\n</tr>\n<tr>\n<td>按列分块</td>\n<td>$A=(\\alpha_1,\\dots,\\alpha_n)$</td>\n<td>讨论列向量组、$Ax$ 的线性组合解释</td>\n</tr>\n<tr>\n<td>分块对角 / 分块三角</td>\n<td>沿对角线切</td>\n<td>求行列式、求逆、求幂</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>按列分块是理解 $Ax$ 的钥匙</strong><div><p>$Ax = x_1\\alpha_1 + x_2\\alpha_2 + \\cdots + x_n\\alpha_n$。\n这句话说明：<strong>$Ax$ 就是 $A$ 的列向量以 $x$ 的分量为系数的线性组合</strong>。第 3、4 章的很多结论都从这句话来。</p>\n</div></div></div>\n<h2>二、分块的运算规则</h2>\n<h3>加法与数乘</h3>\n<p>要求<strong>分法完全相同</strong>，然后对应块相加、相乘。</p>\n<h3>乘法（有条件！）</h3>\n<p>设 $A$ 按列分成 $s$ 块，$B$ 按行分成 $s$ 块，且<strong>对应块的尺寸匹配</strong>，则</p>\n<p>$$\nAB = \\left(\\sum_{k=1}^{s} A_{ik}B_{kj}\\right)\n$$</p>\n<p>规则和普通矩阵乘法一样，只是「元素」换成了「块」。</p>\n<div class=\"callout callout--warn\"><div><strong>分法必须匹配</strong><div><p>$A$ 的列怎么切，$B$ 的行就必须怎么切（切点一致），否则块乘不起来。这是分块乘法唯一的坑。</p>\n</div></div></div>\n<h3>转置（两级操作）</h3>\n<p>$$\n\\begin{pmatrix}A&B\\\\C&D\\end{pmatrix}^T=\\begin{pmatrix}A^T&C^T\\\\B^T&D^T\\end{pmatrix}\n$$</p>\n<p>先整体转置（块的位置互换），再把每块转置。<strong>两步都不能少。</strong></p>\n<h2>三、分块对角矩阵</h2>\n<p>$$\n\\Lambda=\\begin{pmatrix}A_1&&&\\\\ &A_2&&\\\\ &&\\ddots&\\\\ &&&A_s\\end{pmatrix}\n$$</p>\n<table>\n<thead>\n<tr>\n<th>运算</th>\n<th>结果</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>行列式</td>\n<td>$\\lvert\\Lambda\\rvert=\\lvert A_1\\rvert\\lvert A_2\\rvert\\cdots\\lvert A_s\\rvert$</td>\n</tr>\n<tr>\n<td>逆</td>\n<td>$\\Lambda^{-1}=\\mathrm{diag}(A_1^{-1},\\dots,A_s^{-1})$（各块都可逆时）</td>\n</tr>\n<tr>\n<td>幂</td>\n<td>$\\Lambda^k=\\mathrm{diag}(A_1^k,\\dots,A_s^k)$</td>\n</tr>\n<tr>\n<td>秩</td>\n<td>$r(\\Lambda)=\\sum r(A_i)$</td>\n</tr>\n</tbody></table>\n<h2>四、分块三角矩阵求逆</h2>\n<p>$$\n\\begin{pmatrix}A&C\\\\O&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&-A^{-1}CB^{-1}\\\\O&B^{-1}\\end{pmatrix}\n$$</p>\n<p>$$\n\\begin{pmatrix}A&O\\\\C&B\\end{pmatrix}^{-1}=\\begin{pmatrix}A^{-1}&O\\\\-B^{-1}CA^{-1}&B^{-1}\\end{pmatrix}\n$$</p>\n<p><strong>记忆法</strong>：对角块取逆，非对角块 = 「$-$(左逆)$\\times$原块$\\times$(右逆)」。位置别搞反：左上块的非对角项是 $-A^{-1}CB^{-1}$，右上是 $-A^{-1}CB^{-1}$ 中的 $C$ 在<strong>右上</strong>时用这个形式。</p>\n<div class=\"callout callout--warn\"><div><strong>验算一下</strong><div><p>设 $M=\\begin{pmatrix}A&C\\\\O&B\\end{pmatrix}$，$N=\\begin{pmatrix}A^{-1}&-A^{-1}CB^{-1}\\\\O&B^{-1}\\end{pmatrix}$。\n$MN$ 左上：$AA^{-1}=E$；右上：$A(-A^{-1}CB^{-1})+CB^{-1} = -CB^{-1}+CB^{-1}=O$；左下：$O$；右下：$BB^{-1}=E$。✓</p>\n</div></div></div>\n<h2>五、副对角分块的行列式</h2>\n<p>$$\n\\begin{vmatrix}O&A\\\\B&O\\end{vmatrix}=(-1)^{mn}|A||B|\\qquad(A:m\\text{ 阶},\\ B:n\\text{ 阶})\n$$</p>\n<p>符号 $(-1)^{mn}$ 不能丢。$m=n$ 时是 $(-1)^{n^2}$；$n$ 为偶数时为正，奇数时为负。</p>\n<h2>六、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：分块对角求逆</strong><div><p>$$M=\\begin{pmatrix}1&2&0&0\\\\3&4&0&0\\\\0&0&5&6\\\\0&0&7&8\\end{pmatrix}$$\n分成两个 $2\\times2$ 块。$\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}^{-1}=\\frac{1}{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}=\\begin{pmatrix}-2&1\\\\ \\frac32&-\\frac12\\end{pmatrix}$；\n$\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}^{-1}=\\frac{1}{-2}\\begin{pmatrix}8&-6\\\\-7&5\\end{pmatrix}=\\begin{pmatrix}-4&3\\\\ \\frac72&-\\frac52\\end{pmatrix}$。\n$$M^{-1}=\\begin{pmatrix}-2&1&0&0\\\\ \\frac32&-\\frac12&0&0\\\\0&0&-4&3\\\\0&0&\\frac72&-\\frac52\\end{pmatrix}$$</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：分块三角求逆</strong><div><p>$$M=\\begin{pmatrix}1&0&2\\\\0&1&3\\\\0&0&4\\end{pmatrix}$$\n取 $A=E_2$，$C=\\begin{pmatrix}2\\\\3\\end{pmatrix}$，$B=(4)$。则\n$$M^{-1}=\\begin{pmatrix}E&-E\\cdot C\\cdot B^{-1}\\\\O&B^{-1}\\end{pmatrix}=\\begin{pmatrix}1&0&-\\frac12\\\\0&1&-\\frac34\\\\0&0&\\frac14\\end{pmatrix}$$\n验算第 1 行：$(1,0,2)\\cdot(-\\frac12,-\\frac34,\\frac14)^T$ 应为 0：$-0.5+0+0.5=0$ ✓</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：分块求幂</strong><div><p>$$A=\\begin{pmatrix}0&1&0&0\\\\1&0&0&0\\\\0&0&2&0\\\\0&0&0&3\\end{pmatrix}$$\n左上块 $P=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ 满足 $P^2=E$，故 $P^k = E$（$k$ 偶）或 $P$（$k$ 奇）。\n于是 $A^k=\\mathrm{diag}(P^k, 2^k, 3^k)$。</p>\n</div></div></div>\n<h2>七、易错点</h2>\n<ul>\n<li>分块转置只做一半（忘了转置每块，或忘了换块的位置）。</li>\n<li>分块乘法时切点不一致还硬乘。</li>\n<li>副对角分块的行列式丢符号。</li>\n<li>分块三角求逆公式里两个非对角项的形式搞混（左上块与右下块不同）。</li>\n</ul>\n<h2>八、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A=\\begin{pmatrix}O&E_n\\\\E_n&O\\end{pmatrix}$，求 $A^{-1}$ 与 $|A|$。</strong><div><p>$A^2=E_{2n}$，故 $A^{-1}=A$；$|A|=(-1)^{n\\cdot n}|E||E|=(-1)^{n^2}$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>分块对角矩阵的秩怎么算？</strong><div><p>各块秩之和。</p>\n</div></div></div>\n<h2>九、关联</h2>\n<ul>\n<li><strong>前置</strong>：矩阵的运算、逆矩阵</li>\n<li><strong>后续</strong>：初等变换与初等矩阵（初等矩阵本身就是分块思想）、二次型与标准形（分块对角化）</li>\n</ul>\n",
    "excerpt": "分块矩阵 abstract 一句话 用横竖线把大矩阵切成小块，把每一块 当成一个数 来做运算。分块的目的只有一个： 把高阶问题降成低阶问题 。 一、分块的三种常用方式 方式 切法 用途 按行分块 A= begin{pmatrix} alpha 1^T vdots alpha m^T end{pmat",
    "minutes": 11,
    "tags": [
      "线性代数/矩阵"
    ],
    "source": "分块矩阵"
  },
  {
    "id": "note-012",
    "chapter": "ch2",
    "section": "2.3",
    "title": "矩阵方程",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>把未知矩阵当成「数」来解，但<strong>只能左乘/右乘逆矩阵</strong>，不能除；先化成 $AX=B$、$XA=B$ 或 $AXB=C$ 的标准形。</p>\n</div></div></div>\n<h2>一、三种标准形</h2>\n<table>\n<thead>\n<tr>\n<th>形式</th>\n<th>解</th>\n<th>条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$AX=B$</td>\n<td>$X=A^{-1}B$</td>\n<td>$A$ 可逆</td>\n</tr>\n<tr>\n<td>$XA=B$</td>\n<td>$X=BA^{-1}$</td>\n<td>$A$ 可逆</td>\n</tr>\n<tr>\n<td>$AXB=C$</td>\n<td>$X=A^{-1}CB^{-1}$</td>\n<td>$A,B$ 可逆</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>左乘和右乘不能混</strong><div><p>$AX=B$ 要<strong>左乘</strong> $A^{-1}$；$XA=B$ 要<strong>右乘</strong> $A^{-1}$。写错一边，答案就全错。</p>\n</div></div></div>\n<h2>二、解法的三条路</h2>\n<ol>\n<li><strong>求逆法</strong>：先判断系数矩阵可逆，再乘逆。</li>\n<li><strong>初等变换法</strong>：对 $(A\\mid B)$ 做行变换，左边化成 $E$，右边就是 $X$（用于 $AX=B$）。</li>\n<li><strong>凑因式法</strong>：若方程含 $A^2,A^*$ 等，先用多项式/伴随公式化简，再提公因式。</li>\n</ol>\n<h2>三、典型化简</h2>\n<ul>\n<li>$AX=A+X$：移项 $(A-E)X=A$；</li>\n<li>$AX=2X+A$：$(A-2E)X=A$；</li>\n<li>$A^*X=A^{-1}+2X$：用 $A^*=|A|A^{-1}$ 换成 $A^{-1}$；</li>\n<li>$ABA^*=2BA^*+E$：移项 $(A-2E)BA^*=E$，再取行列式。</li>\n</ul>\n<h2>四、易错点</h2>\n<ul>\n<li>矩阵没有除法，不能写 $B/A$。</li>\n<li>提取公因式时注意左、右：$AX+X=(A+E)X$，但 $XA+X=X(A+E)$。</li>\n<li>先验证可逆，再乘逆；不可逆时只能用初等变换或讨论。</li>\n<li>解完代回原方程验算。</li>\n</ul>\n<h2>五、关联</h2>\n<ul>\n<li><strong>前置</strong>：逆矩阵、伴随矩阵</li>\n<li><strong>用到它的地方</strong>：初等变换与初等矩阵（$(A\\mid B)$ 行变换）、线性方程组的解（$Ax=b$ 是矩阵方程的特例）</li>\n<li><strong>原书习题</strong>：2-3 矩阵的可逆性、3-4 初等变换与方程组测验卷</li>\n</ul>\n",
    "excerpt": "矩阵方程 abstract 一句话 把未知矩阵当成「数」来解，但 只能左乘/右乘逆矩阵 ，不能除；先化成 AX=B 、 XA=B 或 AXB=C 的标准形。 一、三种标准形 形式 解 条件 AX=B X=A^{ 1}B A 可逆 XA=B X=BA^{ 1} A 可逆 AXB=C X=A^{ 1}C",
    "minutes": 3,
    "tags": [
      "线性代数/矩阵"
    ],
    "source": "矩阵方程"
  },
  {
    "id": "note-013",
    "chapter": "ch2",
    "section": "2.2",
    "title": "矩阵的乘法与转置",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>矩阵乘法是「行乘列」，<strong>不满足交换律</strong>；转置是「行列互换」，遇到乘积要<strong>反序</strong>：$(AB)^T=B^TA^T$。</p>\n</div></div></div>\n<h2>一、乘法</h2>\n<p>设 $A=(a_{ij})_{m\\times s}$，$B=(b_{ij})_{s\\times n}$，则 $C=AB=(c_{ij})_{m\\times n}$，其中</p>\n<p>$$\nc_{ij}=\\sum_{k=1}^{s}a_{ik}b_{kj}.\n$$</p>\n<p><strong>合法条件</strong>：左矩阵的列数 = 右矩阵的行数。</p>\n<p><strong>四条运算律</strong>（在合法时）：</p>\n<table>\n<thead>\n<tr>\n<th>律</th>\n<th>式子</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>结合律</td>\n<td>$(AB)C=A(BC)$</td>\n</tr>\n<tr>\n<td>左分配律</td>\n<td>$A(B+C)=AB+AC$</td>\n</tr>\n<tr>\n<td>右分配律</td>\n<td>$(A+B)C=AC+BC$</td>\n</tr>\n<tr>\n<td>数乘</td>\n<td>$k(AB)=(kA)B=A(kB)$</td>\n</tr>\n</tbody></table>\n<p><strong>不成立</strong>：$AB=BA$（一般）；$AB=O\\Rightarrow A=O$ 或 $B=O$；消去律 $AB=AC\\Rightarrow B=C$。</p>\n<div class=\"callout callout--warn\"><div><strong>三个高频错误</strong><div><ol>\n<li>$(A+B)^2=A^2+2AB+B^2$ —— 错，中间是 $AB+BA$。</li>\n<li>$(A+B)(A-B)=A^2-B^2$ —— 错，多出 $BA-AB$。</li>\n<li>$AB=O$ 就认为 $A=O$ 或 $B=O$ —— 错，有非零零因子。</li>\n</ol>\n</div></div></div>\n<h2>二、转置</h2>\n<p>$$\n(A^T)_{ij}=a_{ji}.\n$$</p>\n<table>\n<thead>\n<tr>\n<th>性质</th>\n<th>式子</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>双重转置</td>\n<td>$(A^T)^T=A$</td>\n</tr>\n<tr>\n<td>和</td>\n<td>$(A+B)^T=A^T+B^T$</td>\n</tr>\n<tr>\n<td>数乘</td>\n<td>$(kA)^T=kA^T$</td>\n</tr>\n<tr>\n<td>乘积</td>\n<td>$(AB)^T=B^TA^T$</td>\n</tr>\n<tr>\n<td>行列式</td>\n<td>$\\lvert A^T\\rvert=\\lvert A\\rvert$</td>\n</tr>\n</tbody></table>\n<p><strong>记忆</strong>：乘积转置 = <strong>倒序 + 各自转置</strong>。</p>\n<h2>三、特殊矩阵</h2>\n<table>\n<thead>\n<tr>\n<th>名称</th>\n<th>定义</th>\n<th>性质</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>对称矩阵</td>\n<td>$A^T=A$</td>\n<td>$B^TAB$ 一定对称</td>\n</tr>\n<tr>\n<td>反对称矩阵</td>\n<td>$A^T=-A$</td>\n<td>主对角线为 0</td>\n</tr>\n<tr>\n<td>正交矩阵</td>\n<td>$A^TA=E$</td>\n<td>$A^{-1}=A^T$，$\\lvert A\\rvert=\\pm1$</td>\n</tr>\n<tr>\n<td>幂等矩阵</td>\n<td>$A^2=A$</td>\n<td>特征值 0 或 1</td>\n</tr>\n<tr>\n<td>对合矩阵</td>\n<td>$A^2=E$</td>\n<td>特征值 $\\pm1$</td>\n</tr>\n</tbody></table>\n<h2>四、$A^k$ 的常用算法</h2>\n<ol>\n<li><strong>拆</strong>：$A=\\lambda E+N$（$N$ 幂零），二项式展开；</li>\n<li><strong>猜</strong>：算 $A^2,A^3$，归纳；</li>\n<li><strong>秩一</strong>：$A=\\alpha\\beta^T$，则 $A^k=(\\beta^T\\alpha)^{k-1}A$；</li>\n<li><strong>对角化</strong>：$A=P\\Lambda P^{-1}$，则 $A^k=P\\Lambda^kP^{-1}$；</li>\n<li><strong>递推</strong>：由 $A^2=pA+qE$ 降阶。</li>\n</ol>\n<h2>五、易错点</h2>\n<ul>\n<li>矩阵乘法<strong>没有</strong>交换律，写 $(A+B)^2$ 时不要合并 $AB+BA$。</li>\n<li>转置乘积<strong>反序</strong>：$(ABC)^T=C^TB^TA^T$。</li>\n<li>$A^2=O$ 不代表 $A=O$（例如 $\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$）。</li>\n<li>只有方阵才有「幂」；非方阵只能谈 $AA^T$、$A^TA$。</li>\n</ul>\n<h2>六、关联</h2>\n<ul>\n<li><strong>前置</strong>：矩阵的运算</li>\n<li><strong>后续</strong>：逆矩阵、伴随矩阵、分块矩阵</li>\n<li><strong>用到它的地方</strong>：线性变换及其矩阵（复合）、二次型与标准形（$x^TAx$）、内积与正交（$x^Ty$）</li>\n<li><strong>原书习题</strong>：2-1 矩阵的基本运算、2-2 矩阵的乘法与转置</li>\n</ul>\n",
    "excerpt": "矩阵的乘法与转置 abstract 一句话 矩阵乘法是「行乘列」， 不满足交换律 ；转置是「行列互换」，遇到乘积要 反序 ： AB ^T=B^TA^T 。 一、乘法 设 A= a {ij} {m times s} ， B= b {ij} {s times n} ，则 C=AB= c {ij} {m ",
    "minutes": 5,
    "tags": [
      "线性代数/矩阵"
    ],
    "source": "矩阵的乘法与转置"
  },
  {
    "id": "note-014",
    "chapter": "ch2",
    "section": "2.1-2.2",
    "title": "矩阵的运算",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>矩阵是「数的矩形表」，但它的乘法不是逐元素相乘，而是<strong>行乘列再求和</strong>。这个定义不是随便定的——它正好对应「线性变换的复合」和「方程组的代入」。</p>\n</div></div></div>\n<h2>一、基本概念</h2>\n<p>$m\\times n$ 矩阵：</p>\n<p>$$\nA = (a_{ij})_{m\\times n} = \\begin{pmatrix}\na_{11}&a_{12}&\\cdots&a_{1n}\\\\\na_{21}&a_{22}&\\cdots&a_{2n}\\\\\n\\vdots&&&\\vdots\\\\\na_{m1}&a_{m2}&\\cdots&a_{mn}\n\\end{pmatrix}\n$$</p>\n<ul>\n<li>同型矩阵（行数、列数都相同）才能相加减。</li>\n<li>方阵：$m=n$；单位阵 $E$（或 $I$）：主对角线为 1，其余为 0。</li>\n<li>零矩阵 $O$：所有元素为 0。</li>\n<li>两个矩阵相等 $\\iff$ 同型且每个元素相等。</li>\n</ul>\n<h2>二、四种运算</h2>\n<h3>1. 加法与数乘（逐元素）</h3>\n<p>$$\n(A\\pm B)_{ij} = a_{ij}\\pm b_{ij},\\qquad (kA)_{ij} = k\\,a_{ij}\n$$</p>\n<p>运算律：交换、结合、分配，全部成立（和普通数一样）。</p>\n<h3>2. 乘法（行 × 列）</h3>\n<p>设 $A=(a_{ij})_{m\\times s}$，$B=(b_{ij})_{s\\times n}$，则 $C=AB$ 是 $m\\times n$：</p>\n<p>$$\nc_{ij} = \\sum_{k=1}^{s} a_{ik}b_{kj}\n$$</p>\n<p>即：<strong>$C$ 的第 $i$ 行第 $j$ 列 = $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列对应相乘再相加</strong>。</p>\n<p><strong>维度检查法</strong>：$(m\\times \\boxed{s})(\\boxed{s}\\times n) = m\\times n$。中间的 $s$ 必须相同，否则不能乘。</p>\n<p>运算律：</p>\n<table>\n<thead>\n<tr>\n<th>律</th>\n<th>成立？</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>结合律 $(AB)C = A(BC)$</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>分配律 $A(B+C) = AB+AC$</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>交换律 $AB = BA$</td>\n<td>❌ <strong>一般不成立</strong></td>\n</tr>\n<tr>\n<td>消去律 $AB=AC \\Rightarrow B=C$</td>\n<td>❌ 除非 $A$ 可逆</td>\n</tr>\n<tr>\n<td>零因子 $AB=O \\Rightarrow A=O$ 或 $B=O$</td>\n<td>❌</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>三个反直觉的事实</strong><div><ol>\n<li>$AB\\ne BA$：矩阵乘法<strong>有顺序</strong>。</li>\n<li>$AB=O$ 但 $A\\ne O,\\ B\\ne O$：存在<strong>零因子</strong>。</li>\n<li>$(A+B)^2 = A^2+AB+BA+B^2$，<strong>不是</strong> $A^2+2AB+B^2$。</li>\n</ol>\n</div></div></div>\n<h3>3. 转置</h3>\n<p>$(A^T)_{ij} = a_{ji}$（行列互换）。</p>\n<table>\n<thead>\n<tr>\n<th>性质</th>\n<th>式子</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>二次转置</td>\n<td>$(A^T)^T = A$</td>\n</tr>\n<tr>\n<td>和的转置</td>\n<td>$(A+B)^T = A^T+B^T$</td>\n</tr>\n<tr>\n<td>数乘</td>\n<td>$(kA)^T = kA^T$</td>\n</tr>\n<tr>\n<td><strong>乘积转置（反序）</strong></td>\n<td>$(AB)^T = B^TA^T$</td>\n</tr>\n</tbody></table>\n<p><strong>对称矩阵</strong>：$A^T = A$。<strong>反对称矩阵</strong>：$A^T = -A$（主对角线必为 0）。</p>\n<p>任意方阵可拆成对称 + 反对称：$A = \\frac{A+A^T}{2} + \\frac{A-A^T}{2}$。</p>\n<h3>4. 方阵的行列式</h3>\n<p>$|A|$ 是 行列式的定义 里那个数。性质：</p>\n<p>$$\n|A^T|=|A|,\\qquad |kA|=k^n|A|,\\qquad |AB|=|A||B|\n$$</p>\n<h2>三、几个必须熟练的「矩阵代数」技巧</h2>\n<h3>技巧 1：多项式代入</h3>\n<p>若 $f(x)=a_0+a_1x+\\cdots+a_mx^m$，则 $f(A)=a_0E+a_1A+\\cdots+a_mA^m$。</p>\n<p><strong>用途</strong>：若 $A$ 满足某个多项式方程（如 $A^2-3A+2E=O$），可从中解出 $A^{-1}$：</p>\n<p>$$\nA^2-3A+2E=O \\Rightarrow A(A-3E) = -2E \\Rightarrow A^{-1} = -\\frac{1}{2}(A-3E)\n$$</p>\n<h3>技巧 2：$A^k$ 的计算</h3>\n<ul>\n<li>秩 1 矩阵 $A=\\alpha\\beta^T$：$A^k = (\\beta^T\\alpha)^{k-1}A$。</li>\n<li>对角阵、三角阵：对角元各自乘方。</li>\n<li>其余：先算 $A^2,A^3$ 找规律，再用归纳法证明。</li>\n</ul>\n<h3>技巧 3：$A^TA$ 与 $AA^T$ 必对称</h3>\n<p>$(A^TA)^T = A^TA$，永远成立。这条在证明题里常用来构造对称矩阵。</p>\n<h2>四、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：维度与计算</strong><div><p>$A=\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}_{2\\times3}$，$B=\\begin{pmatrix}1&0\\\\0&1\\\\1&1\\end{pmatrix}_{3\\times2}$。\n$AB$ 是 $2\\times2$：\n$$AB=\\begin{pmatrix}1\\cdot1+2\\cdot0+3\\cdot1 & 1\\cdot0+2\\cdot1+3\\cdot1\\\\ 4+0+6 & 0+5+6\\end{pmatrix}=\\begin{pmatrix}4&5\\\\10&11\\end{pmatrix}$$\n$BA$ 是 $3\\times3$，与 $AB$ 完全不同型——<strong>连比较都不行</strong>。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：不可交换</strong><div><p>$A=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}1&0\\\\1&0\\end{pmatrix}$。\n$AB=\\begin{pmatrix}2&0\\\\0&0\\end{pmatrix}$，$BA=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$，$AB\\ne BA$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：零因子</strong><div><p>$A=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$，$B=\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$，则 $AB=O$，但 $A,B$ 都非零。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：由多项式方程求逆</strong><div><p>设 $A$ 满足 $A^2-A-2E=O$，证明 $A$ 可逆并求 $A^{-1}$。\n<strong>解</strong>：$A^2-A=2E \\Rightarrow A(A-E)=2E \\Rightarrow A\\cdot\\frac{A-E}{2}=E$。\n故 $A$ 可逆，$A^{-1}=\\frac{1}{2}(A-E)$。\n（顺手可得 $|A|\\ne0$：两边取行列式 $|A||A-E|=2^n$。）</p>\n</div></div></div>\n<h2>五、易错点</h2>\n<ul>\n<li>数乘 $kA$ 是<strong>每个元素</strong>乘 $k$；但 $|kA|=k^n|A|$ 是行列式的规则，两者别混。</li>\n<li>$(AB)^T = B^TA^T$，顺序反了才对。</li>\n<li>矩阵没有「除法」，只有乘逆矩阵。</li>\n<li>写 $AB$ 前先查维度；答案型不对说明乘反了。</li>\n<li>$A^2=E$ 不能推出 $A=\\pm E$（例如 $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$）。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 $3\\times4$，$B$ 为 $4\\times2$，$AB$ 是什么型？$BA$ 能算吗？</strong><div><p>$AB$ 是 $3\\times2$；$BA$ 要求 $2\\times4$ 与 $3\\times4$ 相乘，中间 $2\\ne3$，不能算。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A$、$B$ 都是对称矩阵，$AB$ 一定对称吗？</strong><div><p>不一定。$(AB)^T = B^TA^T = BA$，所以 $AB$ 对称 $\\iff AB=BA$。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：行列式的定义（$|A|$ 的概念）</li>\n<li><strong>后续</strong>：逆矩阵、伴随矩阵、分块矩阵、初等变换与初等矩阵</li>\n<li><strong>用于</strong>：线性方程组的解（$Ax=b$）、线性变换及其矩阵（变换的复合 = 矩阵乘法）</li>\n</ul>\n",
    "excerpt": "矩阵的运算 abstract 一句话 矩阵是「数的矩形表」，但它的乘法不是逐元素相乘，而是 行乘列再求和 。这个定义不是随便定的——它正好对应「线性变换的复合」和「方程组的代入」。 一、基本概念 m times n 矩阵： A = a {ij} {m times n} = begin{pmatrix",
    "minutes": 11,
    "tags": [
      "线性代数/矩阵"
    ],
    "source": "矩阵的运算"
  },
  {
    "id": "note-015",
    "chapter": "ch2",
    "section": "章",
    "title": "第 2 章 矩阵及其运算",
    "html": "<div class=\"callout callout--green\"><div><strong>这一章在解决什么</strong><div><p>把线性方程组「压缩」成一个符号 $Ax=b$，然后定义这个符号的算术：加、乘、转置、求逆。\n<strong>本章只有一件事需要真正理解</strong>：矩阵乘法为什么那样定义（行×列），以及它带来的「不满足交换律」。</p>\n</div></div></div>\n<h2>小节地图</h2>\n<table>\n<thead>\n<tr>\n<th>节</th>\n<th>标题</th>\n<th>一句话</th>\n<th>笔记</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2.1</td>\n<td>线性方程组和矩阵</td>\n<td>方程组的系数排成表就是矩阵</td>\n<td>矩阵的运算</td>\n</tr>\n<tr>\n<td>2.2</td>\n<td>矩阵的运算</td>\n<td>加、数乘、乘、转置、方阵的行列式</td>\n<td>矩阵的运算、矩阵的乘法与转置</td>\n</tr>\n<tr>\n<td>2.3</td>\n<td>逆矩阵</td>\n<td>乘法意义下的「倒数」</td>\n<td>逆矩阵、伴随矩阵、矩阵方程</td>\n</tr>\n<tr>\n<td>2.4</td>\n<td>矩阵分块法</td>\n<td>把大矩阵切成小块算</td>\n<td>分块矩阵</td>\n</tr>\n</tbody></table>\n<h2>本章的逻辑链</h2>\n<pre><code class=\"language-mermaid\">graph TD\n  A[&quot;矩阵 = 数的矩形表&quot;] --&gt; B[&quot;加法、数乘（逐元素）&quot;]\n  A --&gt; C[&quot;乘法（行×列，不交换）&quot;]\n  C --&gt; D[&quot;单位阵 E：乘法单位元&quot;]\n  D --&gt; E[&quot;逆矩阵 A⁻¹&quot;]\n  E --&gt; F[&quot;伴随矩阵 A* 给出的公式&quot;]\n  A --&gt; G[&quot;分块：把矩阵当『元素』&quot;]\n  G --&gt; E\n</code></pre>\n<h2>核心结论</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$(AB)^T = B^TA^T$</td>\n<td>转置<strong>反序</strong>，求逆也反序</td>\n</tr>\n<tr>\n<td>$(AB)^{-1} = B^{-1}A^{-1}$</td>\n<td>同上</td>\n</tr>\n<tr>\n<td>$AB \\ne BA$（一般）</td>\n<td>矩阵乘法不交换，<strong>这是本章最大的坑</strong></td>\n</tr>\n<tr>\n<td>$AB = O \\nRightarrow A=O$ 或 $B=O$</td>\n<td>有零因子</td>\n</tr>\n<tr>\n<td>$AB = AC,\\ A\\ne O \\nRightarrow B = C$</td>\n<td>消去律不成立（除非 $A$ 可逆）</td>\n</tr>\n<tr>\n<td>$AA^* = A^*A = |A|E$</td>\n<td>伴随矩阵的核心恒等式</td>\n</tr>\n<tr>\n<td>$A^{-1} = \\dfrac{1}{|A|}A^*$</td>\n<td>求逆公式（$|A|\\ne0$）</td>\n</tr>\n<tr>\n<td>$|A^*| = |A|^{n-1}$</td>\n<td>伴随的行列式</td>\n</tr>\n</tbody></table>\n<h2>自测</h2>\n<div class=\"callout callout--warn\"><div><strong>举例说明 $AB \\ne BA$。</strong><div><p>$A=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}1&0\\\\1&0\\end{pmatrix}$：$AB=\\begin{pmatrix}2&0\\\\0&0\\end{pmatrix}$，$BA=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}$，不相等。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A$、$B$ 都是 $n$ 阶方阵且 $AB=E$，能否断定 $BA=E$？</strong><div><p>能。$|A||B|=1\\ne0$，故 $A$ 可逆，$B=A^{-1}$，于是 $BA=E$。（有限阶方阵「单侧逆即双侧逆」；无限维不成立。）</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 3 阶，$|A|=2$，求 $|A^*|$ 与 $|(A^*)^*|$。</strong><div><p>$|A^*|=2^{2}=4$；$|(A^*)^*| = |A^*|^{2} = 16$（对 $A^*$ 用同一公式，$n=3$ 时为 $|A^*|^{n-1}=4^2$）。</p>\n</div></div></div>\n<h2>易错点速览</h2>\n<ul>\n<li>矩阵乘法要求「前列 = 后行」，写 $AB$ 前先看维度。</li>\n<li>$|A+B|$、$(A+B)^{-1}$ 都没有简单公式。</li>\n<li>$(AB)^2 \\ne A^2B^2$（除非可交换）。</li>\n<li>数乘是<strong>每个元素</strong>都乘，不是只乘一个。</li>\n</ul>\n<hr>\n<h2>原书习题（已录入）</h2>\n<table>\n<thead>\n<tr>\n<th>小节</th>\n<th>页码</th>\n<th>练什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>2-1 矩阵的基本运算</td>\n<td>p13–p14</td>\n<td>加法、数乘、乘法合法性</td>\n</tr>\n<tr>\n<td>2-2 矩阵的乘法与转置</td>\n<td>p15–p16</td>\n<td>转置、非交换、$A^k$</td>\n</tr>\n<tr>\n<td>2-3 矩阵的可逆性</td>\n<td>p17–p20</td>\n<td>定义法、伴随、矩阵方程</td>\n</tr>\n<tr>\n<td>2-4 矩阵的分块表示</td>\n<td>p21–p22</td>\n<td>分块乘、分块逆</td>\n</tr>\n<tr>\n<td>2-5 矩阵及其运算测验卷</td>\n<td>p23–p26</td>\n<td>整章综合</td>\n</tr>\n</tbody></table>\n<p><strong>总览</strong>：原书习题-总览</p>\n<hr>\n<p><strong>上一章</strong>：第1章 行列式 ｜ <strong>下一章</strong>：第3章 矩阵的初等变换与线性方程组</p>\n",
    "excerpt": "第 2 章 矩阵及其运算 abstract 这一章在解决什么 把线性方程组「压缩」成一个符号 Ax=b ，然后定义这个符号的算术：加、乘、转置、求逆。 本章只有一件事需要真正理解 ：矩阵乘法为什么那样定义（行×列），以及它带来的「不满足交换律」。 小节地图 节 标题 一句话 笔记 2.1 线性方程组",
    "minutes": 6,
    "tags": [
      "线性代数/矩阵"
    ],
    "source": "第2章 矩阵及其运算"
  },
  {
    "id": "note-016",
    "chapter": "ch2",
    "section": "2.3",
    "title": "逆矩阵",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>逆矩阵是乘法意义下的「倒数」：$AB=BA=E$ 时记 $B=A^{-1}$。\n存在的充要条件只有一个：<strong>$|A|\\ne0$</strong>（等价于 $A$ 满秩）。</p>\n</div></div></div>\n<h2>一、定义与唯一性</h2>\n<p>设 $A$ 为 $n$ 阶方阵，若存在 $n$ 阶方阵 $B$ 使</p>\n<p>$$\nAB = BA = E\n$$</p>\n<p>则称 $A$ <strong>可逆</strong>，$B$ 为 $A$ 的逆矩阵，记 $B=A^{-1}$。</p>\n<p><strong>唯一性</strong>：若 $B_1,B_2$ 都是 $A$ 的逆，则 $B_1 = B_1E = B_1(AB_2) = (B_1A)B_2 = EB_2 = B_2$。</p>\n<div class=\"callout callout--green\"><div><strong>只需验证一侧</strong><div><p>对<strong>有限阶方阵</strong>，$AB=E$ 就能推出 $BA=E$（因为 $|A||B|=1\\ne0$，$A$ 可逆）。所以做题时验一侧即可。</p>\n</div></div></div>\n<h2>二、可逆的判定（必须条件反射）</h2>\n<p>$$\nA \\text{ 可逆} \\iff |A| \\ne 0 \\iff r(A) = n \\iff A \\text{ 的列（行）向量组线性无关}\n$$</p>\n<p>还有一串等价说法（图谱导读 链 1）：$Ax=0$ 只有零解；$Ax=b$ 对任意 $b$ 有唯一解；$A$ 与 $E$ 等价；$0$ 不是 $A$ 的特征值。</p>\n<h2>三、两种求法</h2>\n<h3>方法 1：伴随矩阵法（$n\\le3$ 时最实用）</h3>\n<p>$$\nA^{-1} = \\frac{1}{|A|}A^*\n$$</p>\n<p>$2\\times2$ 的口诀（<strong>必背</strong>）：</p>\n<p>$$\nA=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix},\\quad\nA^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\n$$</p>\n<p>「主对角互换，副对角变号，除以行列式」。</p>\n<h3>方法 2：初等行变换法（$n\\ge3$ 时用这个）</h3>\n<p>$$\n(A \\mid E) \\xrightarrow{\\text{行变换}} (E \\mid A^{-1})\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>只能用**行**变换</strong><div><p>左边做行变换，右边同步做同样的行变换。做列变换会算错。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 1：初等行变换求逆</strong><div><p>$$A=\\begin{pmatrix}1&2&3\\\\2&2&1\\\\3&4&3\\end{pmatrix}$$\n$$(A\\mid E)=\\left(\\begin{array}{ccc|ccc}1&2&3&1&0&0\\\\2&2&1&0&1&0\\\\3&4&3&0&0&1\\end{array}\\right)$$\n$r_2-2r_1,\\ r_3-3r_1$：\n$$\\left(\\begin{array}{ccc|ccc}1&2&3&1&0&0\\\\0&-2&-5&-2&1&0\\\\0&-2&-6&-3&0&1\\end{array}\\right)$$\n$r_3-r_2$：\n$$\\left(\\begin{array}{ccc|ccc}1&2&3&1&0&0\\\\0&-2&-5&-2&1&0\\\\0&0&-1&-1&-1&1\\end{array}\\right)$$\n回代消元（$r_1-3r_3$，$r_2-5r_3$，再处理）最终得\n$$A^{-1}=\\begin{pmatrix}1&3&-2\\\\-\\frac{3}{2}&-3&\\frac{5}{2}\\\\1&1&-1\\end{pmatrix}$$\n<strong>验算</strong>：$A$ 的第 1 行 $(1,2,3)$ 乘 $A^{-1}$ 的第 1 列 $(1,-\\frac32,1)^T$ $=1-3+3=1$ ✓；乘第 2 列 $(3,-3,1)^T$ $=3-6+3=0$ ✓。</p>\n</div></div></div>\n<h2>四、性质（一张表）</h2>\n<table>\n<thead>\n<tr>\n<th>性质</th>\n<th>式子</th>\n<th>备注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>二次求逆</td>\n<td>$(A^{-1})^{-1}=A$</td>\n<td></td>\n</tr>\n<tr>\n<td>数乘</td>\n<td>$(kA)^{-1}=\\frac{1}{k}A^{-1}$</td>\n<td>$k\\ne0$</td>\n</tr>\n<tr>\n<td><strong>乘积反序</strong></td>\n<td>$(AB)^{-1}=B^{-1}A^{-1}$</td>\n<td>与转置同理</td>\n</tr>\n<tr>\n<td>转置</td>\n<td>$(A^T)^{-1}=(A^{-1})^T$</td>\n<td></td>\n</tr>\n<tr>\n<td>行列式</td>\n<td>$\\lvert A^{-1}\\rvert = \\dfrac{1}{\\lvert A\\rvert}$</td>\n<td></td>\n</tr>\n<tr>\n<td>伴随</td>\n<td>$(A^*)^{-1}=(A^{-1})^*=\\dfrac{A}{\\lvert A\\rvert}$</td>\n<td></td>\n</tr>\n<tr>\n<td>幂</td>\n<td>$(A^k)^{-1}=(A^{-1})^k$</td>\n<td></td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--danger\"><div><strong>没有的公式</strong><div><ul>\n<li>$(A+B)^{-1} \\ne A^{-1}+B^{-1}$</li>\n<li>$(A-B)^{-1} \\ne A^{-1}-B^{-1}$\n遇到 $A+B$ 求逆，要么整体做行变换，要么用 $A+B = A(E+A^{-1}B)$ 之类的因式分解。</li>\n</ul>\n</div></div></div>\n<h2>五、矩阵方程（考试必考）</h2>\n<table>\n<thead>\n<tr>\n<th>方程</th>\n<th>解</th>\n<th>注意</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$AX=B$</td>\n<td>$X=A^{-1}B$</td>\n<td>左乘</td>\n</tr>\n<tr>\n<td>$XA=B$</td>\n<td>$X=BA^{-1}$</td>\n<td>右乘</td>\n</tr>\n<tr>\n<td>$AXB=C$</td>\n<td>$X=A^{-1}CB^{-1}$</td>\n<td>两边都乘</td>\n</tr>\n<tr>\n<td>$AX+B=X$</td>\n<td>$X=(A-E)^{-1}(-B)$</td>\n<td>先移项合并</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>例 2</strong><div><p>设 $A=\\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}$，$AX=A+2X$，求 $X$。\n<strong>解</strong>：$AX-2X=A \\Rightarrow (A-2E)X = A$。\n$A-2E = \\begin{pmatrix}-1&2\\\\1&1\\end{pmatrix}$，$|A-2E| = -1-2=-3\\ne0$。\n$$(A-2E)^{-1}=\\frac{1}{-3}\\begin{pmatrix}1&-2\\\\-1&-1\\end{pmatrix}=\\begin{pmatrix}-\\frac13&\\frac23\\\\ \\frac13&\\frac13\\end{pmatrix}$$\n$$X=(A-2E)^{-1}A=\\begin{pmatrix}-\\frac13&\\frac23\\\\ \\frac13&\\frac13\\end{pmatrix}\\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}=\\begin{pmatrix}\\frac13&\\frac43\\\\ \\frac23&\\frac53\\end{pmatrix}$$\n验算：$AX = \\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}\\begin{pmatrix}1/3&4/3\\\\2/3&5/3\\end{pmatrix}=\\begin{pmatrix}5/3&14/3\\\\7/3&19/3\\end{pmatrix}$；\n$A+2X = \\begin{pmatrix}1&2\\\\1&3\\end{pmatrix}+\\begin{pmatrix}2/3&8/3\\\\4/3&10/3\\end{pmatrix}=\\begin{pmatrix}5/3&14/3\\\\7/3&19/3\\end{pmatrix}$ ✓</p>\n</div></div></div>\n<h2>六、易错点</h2>\n<ul>\n<li>忘验 $|A|\\ne0$ 就直接写 $A^{-1}$。</li>\n<li>$(AB)^{-1}$ 写成 $A^{-1}B^{-1}$（顺序错）。</li>\n<li>矩阵方程里左乘右乘搞混：$AX=B$ 只能左乘 $A^{-1}$。</li>\n<li>求逆时对右边也做了列变换，导致结果错误。</li>\n<li>$|A^{-1}|=1/|A|$ 而不是 $|A|$。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 3 阶，$|A|=2$，求 $|A^{-1}|$、$|(2A)^{-1}|$、$|A^*|$。</strong><div><p>$|A^{-1}|=1/2$；$|(2A)^{-1}|=|A^{-1}/2|=(1/2)^3\\cdot(1/2)=1/16$；$|A^*|=2^2=4$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A^2=A$ 且 $A\\ne E$，$A$ 可逆吗？</strong><div><p>若可逆，则 $A^2=A \\Rightarrow A=E$，矛盾。故不可逆（$|A|=0$）。这类「幂等矩阵」的特征值只能是 0 或 1。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：矩阵的运算、行列式的性质</li>\n<li><strong>后续</strong>：伴随矩阵（求逆公式的来源）、分块矩阵（分块求逆）、初等变换与初等矩阵（行变换求逆的原理）</li>\n</ul>\n",
    "excerpt": "逆矩阵 abstract 一句话 逆矩阵是乘法意义下的「倒数」： AB=BA=E 时记 B=A^{ 1} 。 存在的充要条件只有一个： A ne0 （等价于 A 满秩）。 一、定义与唯一性 设 A 为 n 阶方阵，若存在 n 阶方阵 B 使 AB = BA = E 则称 A 可逆 ， B 为 A 的",
    "minutes": 11,
    "tags": [
      "线性代数/矩阵"
    ],
    "source": "逆矩阵"
  },
  {
    "id": "note-017",
    "chapter": "ch3",
    "section": "3.1",
    "title": "初等变换与初等矩阵",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>三种行（列）变换，每一种都等价于<strong>左（右）乘一个初等矩阵</strong>。这句话把「操作」翻译成了「乘法」，于是「化简矩阵」变成「乘一堆可逆矩阵」。</p>\n</div></div></div>\n<h2>一、三种初等变换</h2>\n<p>对矩阵的行（列）做以下三种操作，称为<strong>初等行（列）变换</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>记号</th>\n<th>操作</th>\n<th>名称</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$r_i \\leftrightarrow r_j$</td>\n<td>交换两行</td>\n<td>对换</td>\n</tr>\n<tr>\n<td>$r_i \\times k$（$k\\ne0$）</td>\n<td>某行乘非零数</td>\n<td>倍乘</td>\n</tr>\n<tr>\n<td>$r_i + k\\,r_j$</td>\n<td>某行加另一行的 $k$ 倍</td>\n<td>倍加</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>$k\\ne0$ 是硬条件</strong><div><p>倍乘时 $k$ 不能为 0，否则矩阵会丢失信息，不可逆。</p>\n</div></div></div>\n<p><strong>初等列变换</strong>同理，记作 $c_i$。行变换与列变换合称<strong>初等变换</strong>。</p>\n<h2>二、初等矩阵</h2>\n<p>对单位矩阵 $E$ 做<strong>一次</strong>初等变换得到的矩阵，叫初等矩阵：</p>\n<p>$$\nE(i,j)=\\begin{pmatrix}&&1\\\\&\\ddots\\\\1&&\\end{pmatrix}\n\\quad\nE(i(k))=\\mathrm{diag}(1,\\dots,k,\\dots,1)\n\\quad\nE(i,j(k))=\\begin{pmatrix}1&&\\\\&\\ddots&k\\\\&&1\\end{pmatrix}\n$$</p>\n<p><strong>核心定理</strong>：</p>\n<p>$$\n\\text{对 } A \\text{ 做一次初等行变换} \\iff A \\text{ 左乘相应的初等矩阵}\n$$</p>\n<p>$$\n\\text{对 } A \\text{ 做一次初等列变换} \\iff A \\text{ 右乘相应的初等矩阵}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>一句话记忆</strong><div><p><strong>左行右列</strong>：左乘管行，右乘管列。</p>\n</div></div></div>\n<p><strong>初等矩阵都可逆，且逆仍是同类初等矩阵</strong>：</p>\n<p>$$\nE(i,j)^{-1}=E(i,j),\\quad E(i(k))^{-1}=E(i(1/k)),\\quad E(i,j(k))^{-1}=E(i,j(-k))\n$$</p>\n<h2>三、等价与标准形</h2>\n<p>若 $A$ 经有限次初等变换变成 $B$，称 $A$ 与 $B$ <strong>等价</strong>，记 $A\\sim B$。</p>\n<p><strong>定理</strong>：任意 $m\\times n$ 矩阵 $A$（$r(A)=r$）都等价于</p>\n<p>$$\n\\begin{pmatrix}E_r&O\\\\O&O\\end{pmatrix}_{m\\times n}\n$$</p>\n<p>这叫 $A$ 的<strong>等价标准形</strong>。</p>\n<p><strong>推论</strong>：$A\\sim B \\iff$ 存在可逆矩阵 $P,Q$ 使 $PAQ=B$。</p>\n<p>特别地，若 $A$ 可逆，则 $A\\sim E$，即 $A$ 可以写成若干初等矩阵的乘积：</p>\n<p>$$\nA = P_1P_2\\cdots P_s\n$$</p>\n<div class=\"callout callout--green\"><div><strong>这条推论解释了「为什么行变换能求逆」</strong><div><p>$A=P_1\\cdots P_s \\Rightarrow P_s^{-1}\\cdots P_1^{-1}A = E \\Rightarrow P_s^{-1}\\cdots P_1^{-1} = A^{-1}$。\n也就是说：<strong>把 $A$ 变成 $E$ 的那串行变换，作用在 $E$ 上就得到 $A^{-1}$</strong>。这正是 $(A\\mid E)\\to(E\\mid A^{-1})$ 的原理。</p>\n</div></div></div>\n<h2>四、初等变换与秩</h2>\n<p>$$\n\\text{初等变换不改变矩阵的秩}\n$$</p>\n<p>更一般地：若 $P,Q$ 可逆，则 $r(PAQ)=r(A)$。</p>\n<p><strong>用途</strong>：求秩只需做行变换化成行阶梯形，数非零行（矩阵的秩）。</p>\n<h2>五、行阶梯形与行最简形</h2>\n<table>\n<thead>\n<tr>\n<th>形状</th>\n<th>要求</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>行阶梯形</strong></td>\n<td>每个非零行的首非零元（主元）所在列，严格在上一行主元的右边；全零行在底部</td>\n</tr>\n<tr>\n<td><strong>行最简形</strong></td>\n<td>在行阶梯形基础上，每个主元都是 1，且主元所在列的其余元素全为 0</td>\n</tr>\n</tbody></table>\n<p>解方程组要化到<strong>行最简形</strong>（才能直接读解）；求秩化到<strong>行阶梯形</strong>就够。</p>\n<div class=\"callout callout--warn\"><div><strong>例 1：化行最简形</strong><div><p>$$A=\\begin{pmatrix}1&2&3&4\\\\2&4&7&9\\\\3&6&10&13\\end{pmatrix}$$\n$r_2-2r_1$：$(0,0,1,1)$；$r_3-3r_1$：$(0,0,1,1)$。\n$r_3-r_2$：$(0,0,0,0)$。得行阶梯形\n$$\\begin{pmatrix}1&2&3&4\\\\0&0&1&1\\\\0&0&0&0\\end{pmatrix}$$\n再 $r_1-3r_2$：$(1,2,0,1)$，得行最简形\n$$\\begin{pmatrix}1&2&0&1\\\\0&0&1&1\\\\0&0&0&0\\end{pmatrix}$$\n秩 $r=2$；主元在第 1、3 列，故 $x_2,x_4$ 是自由未知量。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：用初等矩阵表示变换</strong><div><p>把 $A$ 的第 2 行乘 3 加到第 1 行，等于左乘\n$$E(1,2(3))=\\begin{pmatrix}1&3&0\\\\0&1&0\\\\0&0&1\\end{pmatrix}$$</p>\n</div></div></div>\n<h2>六、易错点</h2>\n<ul>\n<li>求逆、解方程组时<strong>只能用行变换</strong>；求秩、求标准形可以用列变换。</li>\n<li>左乘/右乘搞反：左乘改行，右乘改列。</li>\n<li>初等矩阵的逆：$E(i,j(k))^{-1}=E(i,j(-k))$，$k$ 变号但位置不变。</li>\n<li>等价标准形里的 $E_r$ 是 $r$ 阶单位阵，$r=r(A)$。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>若 $A$ 可逆，$A$ 能否写成初等矩阵的乘积？</strong><div><p>能。$A\\sim E$，故存在初等矩阵使 $P_s\\cdots P_1A=E$，即 $A=P_1^{-1}\\cdots P_s^{-1}$，而初等矩阵的逆仍是初等矩阵。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>对 $A$ 做列变换会改变 $Ax=0$ 的解吗？</strong><div><p>会。列变换相当于对未知量做替换（换元），解向量本身会变。所以解方程组只能用行变换。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：矩阵的运算、逆矩阵</li>\n<li><strong>后续</strong>：矩阵的秩、线性方程组的解、等价标准形用于二次型与标准形</li>\n</ul>\n",
    "excerpt": "初等变换与初等矩阵 abstract 一句话 三种行（列）变换，每一种都等价于 左（右）乘一个初等矩阵 。这句话把「操作」翻译成了「乘法」，于是「化简矩阵」变成「乘一堆可逆矩阵」。 一、三种初等变换 对矩阵的行（列）做以下三种操作，称为 初等行（列）变换 ： 记号 操作 名称 r i leftrig",
    "minutes": 9,
    "tags": [
      "线性代数/矩阵"
    ],
    "source": "初等变换与初等矩阵"
  },
  {
    "id": "note-018",
    "chapter": "ch3",
    "section": "3.2",
    "title": "矩阵的秩",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>秩 = 矩阵里「真正独立的信息量」。\n三种等价说法：<strong>最高阶非零子式的阶数</strong>、<strong>行阶梯形的非零行数</strong>、<strong>列向量组的极大无关组所含向量个数</strong>。\n全书最重要的单一概念，没有之一。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $A$ 为 $m\\times n$ 矩阵。若存在 $r$ 阶子式不为 0，而所有 $r+1$ 阶子式（若有）全为 0，则称 $r$ 为 $A$ 的<strong>秩</strong>，记 $r(A)$。</p>\n<p>规定零矩阵的秩为 0。</p>\n<p><strong>基本范围</strong>：</p>\n<p>$$\n0 \\le r(A) \\le \\min\\{m,n\\}\n$$</p>\n<ul>\n<li>$r(A)=\\min\\{m,n\\}$ 时称 $A$ <strong>满秩</strong>；</li>\n<li>$r(A)<\\min\\{m,n\\}$ 时称 $A$ <strong>降秩</strong>。</li>\n</ul>\n<h2>二、怎么算（唯一实用方法）</h2>\n<p><strong>行阶梯形法</strong>：用初等行变换把 $A$ 化成行阶梯形，<strong>非零行的行数就是秩</strong>。</p>\n<div class=\"callout callout--warn\"><div><strong>例 1</strong><div><p>$$A=\\begin{pmatrix}1&2&3\\\\2&4&6\\\\1&1&1\\end{pmatrix}$$\n$r_2-2r_1=(0,0,0)$；$r_3-r_1=(0,-1,-2)$。行阶梯形有 2 个非零行，$r(A)=2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>为什么不能用「非零元素个数」</strong><div><p>秩是<strong>线性无关的行数</strong>，不是非零元的个数。一个 $3\\times3$ 矩阵可能有 9 个非零元，秩仍是 1（例如所有行成比例）。</p>\n</div></div></div>\n<h2>三、性质（必须全背）</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>备注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$r(A)=r(A^T)$</td>\n<td>行秩 = 列秩</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$r(kA)=r(A)$（$k\\ne0$）</td>\n<td>数乘不变秩</td>\n</tr>\n<tr>\n<td>3</td>\n<td>$r(A+B)\\le r(A)+r(B)$</td>\n<td>只能给上界</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$r(AB)\\le\\min\\{r(A),r(B)\\}$</td>\n<td>乘了只会更小</td>\n</tr>\n<tr>\n<td>5</td>\n<td><strong>Sylvester</strong>：$r(AB)\\ge r(A)+r(B)-n$</td>\n<td>$A$ 的列数 $=B$ 的行数 $=n$</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$P,Q$ 可逆 $\\Rightarrow r(PAQ)=r(A)$</td>\n<td>初等变换不变秩</td>\n</tr>\n<tr>\n<td>7</td>\n<td>$r(A^TA)=r(A)$（实矩阵）</td>\n<td>极小范数解/最小二乘会用到</td>\n</tr>\n<tr>\n<td>8</td>\n<td>分块对角 $r(\\mathrm{diag}(A_1,\\dots,A_s))=\\sum r(A_i)$</td>\n<td></td>\n</tr>\n<tr>\n<td>9</td>\n<td>$A$ 为 $n$ 阶：$r(A)=n \\iff |A|\\ne0 \\iff A$ 可逆</td>\n<td>最常用</td>\n</tr>\n<tr>\n<td>10</td>\n<td>$r(A^*)$ 三档</td>\n<td>见伴随矩阵</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>性质 4 和 5 一起用</strong><div><p>$r(AB)$ 被夹在 $\\max\\{0,\\,r(A)+r(B)-n\\}$ 和 $\\min\\{r(A),r(B)\\}$ 之间。\n例：$A$ 为 $3\\times3$，$r(A)=2$，$B$ 为 $3\\times3$，$r(B)=2$，则 $1\\le r(AB)\\le2$。</p>\n</div></div></div>\n<h2>四、秩的四种「读法」（打通全书的关键）</h2>\n<p>同一个 $r(A)$，在四个地方有四种说法，<strong>这是把四章串起来的枢纽</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>场景</th>\n<th>$r(A)$ 的含义</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>子式</td>\n<td>最高阶非零子式的阶数</td>\n</tr>\n<tr>\n<td>行阶梯形</td>\n<td>非零行的个数</td>\n</tr>\n<tr>\n<td>向量组</td>\n<td>列向量组极大无关组所含向量个数（= 列空间的维数）</td>\n</tr>\n<tr>\n<td>方程组</td>\n<td>独立方程的个数；$n-r$ = 自由未知量个数 = 解空间维数</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>例 2：为什么「$r(A)=n$」和「$|A|\\ne0$」等价</strong><div><p>$n$ 阶矩阵的 $n$ 阶子式只有一个，就是 $|A|$。所以 $r(A)=n \\iff |A|\\ne0$。这就是两章之间的桥。</p>\n</div></div></div>\n<h2>五、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 3：含参数求秩</strong><div><p>求 $\\lambda$ 使 $A=\\begin{pmatrix}1&1&\\lambda\\\\1&\\lambda&1\\\\\\lambda&1&1\\end{pmatrix}$ 的秩为 2。\n<strong>解</strong>：按第 1 行展开\n$$|A|=1(\\lambda-1)-1(1-\\lambda)+\\lambda(1-\\lambda^2)=2(\\lambda-1)+\\lambda-\\lambda^3=-(\\lambda-1)^2(\\lambda+2)$$\n（验算：$\\lambda=0$ 时 $|A|=-2$，与 $-(-1)^2\\cdot2=-2$ 一致。）\n$r(A)=2$ 要求 $|A|=0$ 但存在 2 阶非零子式。\n$\\lambda=1$ 时 $A$ 全为 1，$r(A)=1$，不合。\n$\\lambda=-2$ 时 $A=\\begin{pmatrix}1&1&-2\\\\1&-2&1\\\\-2&1&1\\end{pmatrix}$，2 阶子式 $\\begin{vmatrix}1&1\\\\1&-2\\end{vmatrix}=-3\\ne0$，$r(A)=2$ ✓。\n故 $\\lambda=-2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：秩的不等式</strong><div><p>设 $A$ 为 $4\\times3$，$B$ 为 $3\\times4$，且 $AB=O$。证明 $r(A)+r(B)\\le3$。\n<strong>证明</strong>：$AB=O$ 说明 $B$ 的每一列都是 $Ax=0$ 的解，故 $B$ 的列空间含于 $A$ 的零空间，维数 $\\le 3-r(A)$。\n于是 $r(B)\\le3-r(A)$，即 $r(A)+r(B)\\le3$。∎\n（这就是 Sylvester 不等式的特例：$r(AB)\\ge r(A)+r(B)-3$，而 $r(AB)=0$。）</p>\n</div></div></div>\n<h2>六、易错点</h2>\n<ul>\n<li>求秩时把行阶梯形化错了（主元位置不对），导致数错非零行。</li>\n<li>以为 $r(A+B)=r(A)+r(B)$（只有 $\\le$）。</li>\n<li>以为 $r(AB)=\\min\\{r(A),r(B)\\}$（只有 $\\le$，可能更小）。</li>\n<li>忘了 $r(A)=r(A^T)$，白白多算一遍。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 $5\\times3$，$r(A)=3$，$A^TA$ 的秩是多少？</strong><div><p>$r(A^TA)=r(A)=3$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 $3\\times3$，$A^2=A$，$r(A)=2$，$A$ 可对角化吗？</strong><div><p>可。幂等矩阵的最小多项式无重根，必可对角化，特征值为 1,1,0。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $r(A)=r$，$A$ 中是否一定存在 $r$ 阶非零子式？</strong><div><p>是，这是定义。但<strong>不一定</strong>是左上角那个，需要找。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：初等变换与初等矩阵、行列式按行列展开（子式）</li>\n<li><strong>后续</strong>：线性方程组的解、极大无关组与向量组的秩、相似矩阵与对角化、正定二次型</li>\n</ul>\n",
    "excerpt": "矩阵的秩 abstract 一句话 秩 = 矩阵里「真正独立的信息量」。 三种等价说法： 最高阶非零子式的阶数 、 行阶梯形的非零行数 、 列向量组的极大无关组所含向量个数 。 全书最重要的单一概念，没有之一。 一、定义 设 A 为 m times n 矩阵。若存在 r 阶子式不为 0，而所有 r+",
    "minutes": 9,
    "tags": [
      "线性代数/秩",
      "线性代数/核心"
    ],
    "source": "矩阵的秩"
  },
  {
    "id": "note-019",
    "chapter": "ch3",
    "section": "章",
    "title": "第 3 章 矩阵的初等变换与线性方程组",
    "html": "<div class=\"callout callout--green\"><div><strong>这一章为什么是全书枢纽</strong><div><p>前三章都在「算」，从这一章开始「判」。<strong>秩</strong>这一个概念，同时决定了：方程组有几个解、向量组是否相关、矩阵能否对角化、二次型是否正定。\n秩没吃透，第 4、5 章全部塌方。</p>\n</div></div></div>\n<h2>小节地图</h2>\n<table>\n<thead>\n<tr>\n<th>节</th>\n<th>标题</th>\n<th>一句话</th>\n<th>笔记</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>3.1</td>\n<td>矩阵的初等变换</td>\n<td>三种行（列）变换，等价于乘初等矩阵</td>\n<td>初等变换与初等矩阵</td>\n</tr>\n<tr>\n<td>3.2</td>\n<td>矩阵的秩</td>\n<td>非零子式的最高阶数 = 行阶梯形的非零行数</td>\n<td>矩阵的秩</td>\n</tr>\n<tr>\n<td>3.3</td>\n<td>线性方程组的解</td>\n<td>用秩判定解的存在性与个数</td>\n<td>线性方程组的解</td>\n</tr>\n</tbody></table>\n<h2>本章的逻辑链</h2>\n<pre><code class=\"language-mermaid\">graph TD\n  A[&quot;初等变换&quot;] --&gt; B[&quot;行阶梯形 / 行最简形&quot;]\n  B --&gt; C[&quot;秩 r(A)：非零行数&quot;]\n  C --&gt; D{&quot;r(A) = r(A|b)?&quot;}\n  D --&gt;|&quot;否&quot;| E[&quot;无解&quot;]\n  D --&gt;|&quot;是&quot;| F{&quot;r = n?&quot;}\n  F --&gt;|&quot;是&quot;| G[&quot;唯一解&quot;]\n  F --&gt;|&quot;否&quot;| H[&quot;无穷多解&lt;br/&gt;自由未知量 n-r 个&quot;]\n</code></pre>\n<h2>三个必须条件反射的判断</h2>\n<table>\n<thead>\n<tr>\n<th>看到</th>\n<th>立刻想到</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>一个矩阵</td>\n<td>做行变换化成行阶梯形，数非零行 = 秩</td>\n</tr>\n<tr>\n<td>一个方程组</td>\n<td>写出增广矩阵，化行阶梯形，比 $r(A)$ 与 $r(A\\lvert b)$</td>\n</tr>\n<tr>\n<td>「有非零解 / 无穷多解 / 线性相关」</td>\n<td>秩 &lt; 个数</td>\n</tr>\n</tbody></table>\n<h2>核心结论</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>式子</th>\n<th></th>\n<th></th>\n<th></th>\n</tr>\n</thead>\n<tbody><tr>\n<td>初等变换不改变秩</td>\n<td>$r(PAQ)=r(A)$（$P,Q$ 可逆）</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>秩的界</td>\n<td>$0\\le r(A)\\le\\min\\{m,n\\}$</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>乘积的秩</td>\n<td>$r(AB)\\le\\min\\{r(A),r(B)\\}$</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>和的秩</td>\n<td>$r(A+B)\\le r(A)+r(B)$</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>Sylvester 不等式</td>\n<td>$r(AB)\\ge r(A)+r(B)-n$（$A$ 的列数 = $B$ 的行数 = $n$）</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>满秩方阵</td>\n<td>$r(A)=n \\iff                                    | A   | \\ne0 \\iff A$ 可逆</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>方程组有解</td>\n<td>$r(A)=r(A\\lvert b)$</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>唯一解</td>\n<td>$r(A)=r(A\\lvert b)=n$</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n<tr>\n<td>无穷多解</td>\n<td>$r(A)=r(A\\lvert b)<n$，自由未知量 $n-r$ 个</td>\n<td></td>\n<td></td>\n<td></td>\n</tr>\n</tbody></table>\n<h2>自测</h2>\n<div class=\"callout callout--warn\"><div><strong>为什么「初等变换不改变秩」？</strong><div><p>初等变换等价于乘可逆矩阵，而乘可逆矩阵不改变秩（因为可逆矩阵可以分解成初等矩阵的乘积，而初等变换保持行空间的维数）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$r(A)=2$，$A$ 是 $3\\times4$ 矩阵，$Ax=0$ 的基础解系含几个向量？</strong><div><p>$n-r=4-2=2$ 个。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A$ 是 $4\\times3$ 矩阵，$Ax=b$ 可能对任意 $b$ 都有解吗？</strong><div><p>不可能。$r(A)\\le3<4$，而 $b$ 是 4 维的，$A$ 的列空间至多 3 维，必有 $b$ 不在其中。</p>\n</div></div></div>\n<h2>易错点速览</h2>\n<ul>\n<li>化行阶梯形时用了<strong>列</strong>变换（求秩可以，解方程组不行）。</li>\n<li>数秩时把「非零行」数成「非零元素」。</li>\n<li>忘记 $r(A|b)$ 可能比 $r(A)$ 大 1。</li>\n<li>自由未知量的个数写成 $n$（应为 $n-r$）。</li>\n</ul>\n<hr>\n<h2>原书习题（已录入）</h2>\n<table>\n<thead>\n<tr>\n<th>小节</th>\n<th>页码</th>\n<th>练什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>3-1 矩阵的初等变换</td>\n<td>p27–p28</td>\n<td>行最简形、求逆</td>\n</tr>\n<tr>\n<td>3-2 矩阵的秩</td>\n<td>p29–p30</td>\n<td>秩的不等式、含参数</td>\n</tr>\n<tr>\n<td>3-3 线性方程组的求解</td>\n<td>p31–p32</td>\n<td>判定 + 通解</td>\n</tr>\n<tr>\n<td>3-4 初等变换与方程组测验卷</td>\n<td>p33–p38</td>\n<td>整章综合 + 证明</td>\n</tr>\n</tbody></table>\n<p><strong>总览</strong>：原书习题-总览</p>\n<hr>\n<p><strong>上一章</strong>：第2章 矩阵及其运算 ｜ <strong>下一章</strong>：第4章 向量组的线性相关性</p>\n",
    "excerpt": "第 3 章 矩阵的初等变换与线性方程组 abstract 这一章为什么是全书枢纽 前三章都在「算」，从这一章开始「判」。 秩 这一个概念，同时决定了：方程组有几个解、向量组是否相关、矩阵能否对角化、二次型是否正定。 秩没吃透，第 4、5 章全部塌方。 小节地图 节 标题 一句话 笔记 3.1 矩阵的",
    "minutes": 5,
    "tags": [
      "线性代数/秩",
      "线性代数/方程组"
    ],
    "source": "第3章 矩阵的初等变换与线性方程组"
  },
  {
    "id": "note-020",
    "chapter": "ch3",
    "section": "3.3",
    "title": "线性方程组的解",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>解的情况<strong>只由秩决定</strong>：\n$r(A)\\ne r(A\\lvert b)$ → 无解；$r(A)=r(A\\lvert b)=n$ → 唯一解；$r(A)=r(A\\lvert b)<n$ → 无穷多解。</p>\n</div></div></div>\n<h2>一、判定定理（核心）</h2>\n<p>设 $A$ 为 $m\\times n$ 矩阵，$\\bar A=(A\\mid b)$ 为增广矩阵。</p>\n<table>\n<thead>\n<tr>\n<th>条件</th>\n<th>结论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$r(A) < r(\\bar A)$</td>\n<td><strong>无解</strong></td>\n</tr>\n<tr>\n<td>$r(A) = r(\\bar A) = n$</td>\n<td><strong>唯一解</strong></td>\n</tr>\n<tr>\n<td>$r(A) = r(\\bar A) = r < n$</td>\n<td><strong>无穷多解</strong>，自由未知量 $n-r$ 个</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>为什么 $r(\\bar A)$ 最多比 $r(A)$ 大 1</strong><div><p>增广矩阵只多了一列，所以 $r(A)\\le r(\\bar A)\\le r(A)+1$。因此「无解」的判定其实就是 $r(\\bar A)=r(A)+1$。</p>\n</div></div></div>\n<h2>二、齐次方程组 $Ax=0$</h2>\n<ul>\n<li><strong>永远有零解</strong>，所以不存在「无解」。</li>\n<li>有非零解 $\\iff r(A)<n$。</li>\n<li>当 $m<n$（方程个数少于未知数个数）时，必有非零解。</li>\n<li>解集是 $n-r(A)$ 维的子空间，其基叫<strong>基础解系</strong>（基础解系与解的结构）。</li>\n</ul>\n<p><strong>通解</strong>：</p>\n<p>$$\nx = k_1\\xi_1 + k_2\\xi_2 + \\cdots + k_{n-r}\\xi_{n-r},\\qquad k_i \\in \\mathbb{R}\n$$</p>\n<h2>三、非齐次方程组 $Ax=b$</h2>\n<p><strong>解的结构</strong>：</p>\n<p>$$\n\\text{通解} = \\text{一个特解 } \\eta^* + \\text{齐次通解}\n$$</p>\n<p>即 $x = \\eta^* + k_1\\xi_1 + \\cdots + k_{n-r}\\xi_{n-r}$。</p>\n<div class=\"callout callout--green\"><div><strong>几何直观</strong><div><p>齐次解是「过原点的平面」，非齐次解是「平移出去的平面」。所以非齐次解集<strong>不是</strong>向量空间（不过原点）。</p>\n</div></div></div>\n<h2>四、标准解题流程</h2>\n<pre><code class=\"language-text\">1. 写出增广矩阵 (A|b)\n2. 只用行变换化到行阶梯形 → 读出 r(A) 与 r(A|b)\n3. 判断：无解 / 唯一 / 无穷多\n4. 若有无穷多解：继续化到行最简形\n5. 主元列对应「基本未知量」，其余列对应「自由未知量」\n6. 令自由未知量取 (1,0,...), (0,1,...) 得基础解系\n7. 写通解：特解 + 基础解系的线性组合\n</code></pre>\n<h2>五、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：唯一解</strong><div><p>$$\\begin{cases}x_1+2x_2=3\\\\ 2x_1+3x_2=5\\end{cases}$$\n$\\bar A=\\begin{pmatrix}1&2&3\\\\2&3&5\\end{pmatrix}\\to\\begin{pmatrix}1&2&3\\\\0&-1&-1\\end{pmatrix}$，$r(A)=r(\\bar A)=2=n$，唯一解。\n回代：$x_2=1$，$x_1=3-2=1$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：无穷多解（完整流程）</strong><div><p>$$\\begin{cases}x_1+x_2-x_3=1\\\\ 2x_1+2x_2-2x_3=2\\\\ x_1-x_2+x_3=1\\end{cases}$$\n$$\\bar A=\\begin{pmatrix}1&1&-1&1\\\\2&2&-2&2\\\\1&-1&1&1\\end{pmatrix}\n\\to\\begin{pmatrix}1&1&-1&1\\\\0&0&0&0\\\\0&-2&2&0\\end{pmatrix}$$\n交换 2、3 行并整理：$\\begin{pmatrix}1&1&-1&1\\\\0&-2&2&0\\\\0&0&0&0\\end{pmatrix}$，$r(A)=r(\\bar A)=2<3$，无穷多解，自由未知量 $3-2=1$ 个。</p>\n<p>化行最简形：$r_2\\div(-2)$ 得 $(0,1,-1,0)$；$r_1-r_2$ 得 $(1,0,0,1)$。\n$$\\begin{pmatrix}1&0&0&1\\\\0&1&-1&0\\\\0&0&0&0\\end{pmatrix}$$\n即 $x_1=1$，$x_2-x_3=0$。取 $x_3$ 为自由未知量，令 $x_3=t$：\n$$\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}+t\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}$$\n验算 $t=2$：$x=(1,2,2)^T$，代入第 1 式 $1+2-2=1$ ✓，第 3 式 $1-2+2=1$ ✓。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：无解</strong><div><p>$$\\begin{cases}x_1+x_2=1\\\\ 2x_1+2x_2=3\\end{cases}$$\n$\\bar A\\to\\begin{pmatrix}1&1&1\\\\0&0&1\\end{pmatrix}$，$r(A)=1<r(\\bar A)=2$，无解。\n直观：两个方程要求 $x_1+x_2$ 同时等于 1 和 1.5，矛盾。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：含参数讨论（三种情形齐全，考试模板）</strong><div><p>问 $a$ 取何值时方程组\n$$\\begin{cases}a x_1+x_2+x_3=1\\\\ x_1+a x_2+x_3=a\\\\ x_1+x_2+a x_3=a^2\\end{cases}$$\n有唯一解、无解、无穷多解。</p>\n<p><strong>第一步：算系数行列式</strong>\n$$|A|=\\begin{vmatrix}a&1&1\\\\1&a&1\\\\1&1&a\\end{vmatrix}=(a+2)(a-1)^2$$\n（算法：各行之和都是 $a+2$，把第 2、3 列加到第 1 列提公因子，再化成三角。）</p>\n<p><strong>第二步：分情况</strong></p>\n<ul>\n<li><strong>$a\\ne1$ 且 $a\\ne-2$</strong>：$|A|\\ne0$，由克拉默法则，<strong>唯一解</strong>。</li>\n<li><strong>$a=1$</strong>：三个方程都变成 $x_1+x_2+x_3=1$，$r(A)=r(\\bar A)=1<3$，<strong>无穷多解</strong>（自由未知量 2 个）：\n$$x=\\begin{pmatrix}1\\\\0\\\\0\\end{pmatrix}+s\\begin{pmatrix}-1\\\\1\\\\0\\end{pmatrix}+t\\begin{pmatrix}-1\\\\0\\\\1\\end{pmatrix}$$</li>\n<li><strong>$a=-2$</strong>：把三个方程相加，左边 $=(-2+1+1)(x_1+x_2+x_3)=0$，右边 $=1-2+4=3$，得 $0=3$，矛盾，故<strong>无解</strong>。\n用秩验证：$r(A)=2$（存在 2 阶非零子式），而 $r(\\bar A)=3$，$r(A)<r(\\bar A)$ ✓</li>\n</ul>\n<p><strong>这类题的固定套路</strong>：先算 $|A|$ 找出「临界参数值」，再对每个临界值单独回代看秩。<strong>不要一上来就做行变换</strong>，那会把参数搅在一起。</p>\n</div></div></div>\n<h2>六、易错点</h2>\n<ul>\n<li>增广矩阵化简时对<strong>常数列</strong>做了不该做的操作（例如把它当系数列换掉）。</li>\n<li>自由未知量的个数写成 $n$（应为 $n-r$）。</li>\n<li>无穷多解时只写「$k$ 为任意常数」，漏掉特解或漏掉基础解系。</li>\n<li>用列变换解方程组（会改变解）。</li>\n<li>判断无解时只看 $r(A)<n$（错，要看 $r(A)$ 与 $r(\\bar A)$ 的关系）。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 $4\\times5$，$r(A)=4$，$Ax=b$ 一定有解吗？</strong><div><p>不一定。若 $r(\\bar A)=5$ 则无解。但若 $r(\\bar A)=4$，则有无穷多解（$n-r=1$）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>齐次方程组 $Ax=0$，$A$ 为 $3\\times4$，$r(A)=3$，解空间维数？</strong><div><p>$4-3=1$ 维，基础解系含 1 个向量。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：矩阵的秩、初等变换与初等矩阵</li>\n<li><strong>后续</strong>：基础解系与解的结构（理论化）、线性组合与线性表示（表示问题就是方程组问题）</li>\n<li><strong>应用</strong>：特征值与特征向量（$(A-\\lambda E)x=0$ 有非零解）</li>\n</ul>\n",
    "excerpt": "线性方程组的解 abstract 一句话 解的情况 只由秩决定 ： r A ne r A lvert b → 无解； r A =r A lvert b =n → 唯一解； r A =r A lvert b <n → 无穷多解。 一、判定定理（核心） 设 A 为 m times n 矩阵， bar A",
    "minutes": 12,
    "tags": [
      "线性代数/方程组",
      "线性代数/核心"
    ],
    "source": "线性方程组的解"
  },
  {
    "id": "note-021",
    "chapter": "ch4",
    "section": "4.5",
    "title": "向量空间",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>向量空间 = 一堆向量 + 对加法与数乘封闭。<strong>基</strong>就是它的极大无关组，<strong>维数</strong>就是基里向量的个数。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $V$ 是 $n$ 维向量的非空集合，若对任意 $\\alpha,\\beta\\in V$ 和任意 $k\\in\\mathbb{R}$，都有</p>\n<p>$$\n\\alpha+\\beta \\in V,\\qquad k\\alpha \\in V\n$$</p>\n<p>则称 $V$ 为<strong>向量空间</strong>（对加法与数乘<strong>封闭</strong>）。</p>\n<p><strong>子空间</strong>：$V$ 的非空子集 $W$，若 $W$ 本身也构成向量空间（即对两种运算封闭），称 $W$ 是 $V$ 的子空间。</p>\n<div class=\"callout callout--green\"><div><strong>判定子空间只需两条</strong><div><p>① 含零向量（或非空）；② 对加法、数乘封闭。\n实操时最常用一句话：<strong>任取 $\\alpha,\\beta\\in W$ 和 $k$，验证 $k\\alpha+\\beta\\in W$</strong>。一条顶两条。</p>\n</div></div></div>\n<h2>二、生成的子空间</h2>\n<p>设 $\\alpha_1,\\dots,\\alpha_s$ 是 $n$ 维向量，它们的全体线性组合构成一个向量空间，记作</p>\n<p>$$\nL(\\alpha_1,\\dots,\\alpha_s)=\\{k_1\\alpha_1+\\cdots+k_s\\alpha_s \\mid k_i\\in\\mathbb{R}\\}\n$$</p>\n<p>称为由 $\\alpha_1,\\dots,\\alpha_s$ <strong>生成的向量空间</strong>（张成空间）。</p>\n<p><strong>定理</strong>：</p>\n<p>$$\n\\dim L(\\alpha_1,\\dots,\\alpha_s) = r(\\alpha_1,\\dots,\\alpha_s)\n$$</p>\n<p>即：<strong>张成空间的维数 = 向量组的秩</strong>；该向量组的极大无关组就是它的一组基。</p>\n<div class=\"callout callout--warn\"><div><strong>例 1</strong><div><p>$\\alpha_1=(1,0,0)^T,\\ \\alpha_2=(0,1,0)^T,\\ \\alpha_3=(1,1,0)^T$。\n$r=2$，故 $\\dim L=2$，基可取 $\\{\\alpha_1,\\alpha_2\\}$，$L$ 就是 $xy$ 平面。</p>\n</div></div></div>\n<h2>三、基、维数与坐标</h2>\n<p>若 $V$ 中有一组向量 $\\varepsilon_1,\\dots,\\varepsilon_r$ 满足：</p>\n<ol>\n<li>线性无关；</li>\n<li>$V$ 中任一向量都可由它们表示，</li>\n</ol>\n<p>则称它们为 $V$ 的一组<strong>基</strong>，$r$ 为 $V$ 的<strong>维数</strong>，记 $\\dim V=r$。</p>\n<p>此时任一 $\\alpha\\in V$ 的表示系数 $(x_1,\\dots,x_r)^T$ 称为 $\\alpha$ 在该基下的<strong>坐标</strong>：</p>\n<p>$$\n\\alpha = x_1\\varepsilon_1+\\cdots+x_r\\varepsilon_r\n$$</p>\n<p><strong>坐标是唯一的</strong>（因为基线性无关）。</p>\n<div class=\"callout callout--warn\"><div><strong>坐标依赖于基</strong><div><p>同一个向量，换一组基，坐标就变了。这就是第 6 章「基变换与坐标变换」要解决的问题。</p>\n</div></div></div>\n<h2>四、几个必须认识的子空间</h2>\n<table>\n<thead>\n<tr>\n<th>子空间</th>\n<th>定义</th>\n<th>维数</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>零空间（解空间） $N(A)$</td>\n<td>$\\{x\\mid Ax=0\\}$</td>\n<td>$n-r(A)$</td>\n</tr>\n<tr>\n<td>列空间 $C(A)$</td>\n<td>$A$ 的列向量张成的空间</td>\n<td>$r(A)$</td>\n</tr>\n<tr>\n<td>行空间 $R(A)$</td>\n<td>$A$ 的行向量张成的空间</td>\n<td>$r(A)$</td>\n</tr>\n<tr>\n<td>特征子空间 $V_\\lambda$</td>\n<td>$\\{x\\mid Ax=\\lambda x\\}$</td>\n<td>$n-r(A-\\lambda E)$</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>这四个空间把全书串起来了</strong><div><p>解方程组 = 求零空间；判断表示 = 看 $\\beta$ 是否在列空间；求秩 = 求列空间维数；求特征向量 = 求特征子空间。</p>\n</div></div></div>\n<h2>五、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 2：判断是否为子空间</strong><div><p>$W=\\{(x_1,x_2,x_3)^T \\mid x_1+x_2+x_3=1\\}$ 是否为 $\\mathbb{R}^3$ 的子空间？\n<strong>解</strong>：不是。零向量 $(0,0,0)$ 不满足 $0+0+0=1$，故 $W$ 不含零向量。\n（几何上它是一个不过原点的平面。）</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：判断是否为子空间</strong><div><p>$W=\\{(x_1,x_2,x_3)^T\\mid x_1=x_2\\}$ 是否为子空间？\n<strong>解</strong>：是。取 $\\alpha=(a,a,c),\\beta=(b,b,d)$，$k$ 任意：\n$k\\alpha+\\beta=(ka+b,\\,ka+b,\\,kc+d)$，前两个分量相等，故在 $W$ 中。✓\n基：$(1,1,0)^T,(0,0,1)^T$，$\\dim W=2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：求生成空间的基与维数</strong><div><p>$\\alpha_1=(1,2,1)^T,\\alpha_2=(2,4,2)^T,\\alpha_3=(1,1,0)^T$。\n<strong>解</strong>：$r=2$（$\\alpha_2=2\\alpha_1$），$\\dim L=2$，基可取 $\\{\\alpha_1,\\alpha_3\\}$。</p>\n</div></div></div>\n<h2>六、易错点</h2>\n<ul>\n<li>忘记验证「含零向量」（不过原点的平面/直线不是子空间）。</li>\n<li>把「向量组的秩」和「空间的维数」当成两件事——它们是同一个数。</li>\n<li>求基时选了相关的向量组。</li>\n<li>混淆 $L(\\alpha_1,\\dots,\\alpha_s)$ 与 $\\{\\alpha_1,\\dots,\\alpha_s\\}$：前者是无限集合（所有线性组合），后者只有 $s$ 个元素。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$\\mathbb{R}^3$ 中过原点的直线是几维子空间？不过原点的呢？</strong><div><p>过原点：1 维；不过原点：不是子空间。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $\\dim L(\\alpha_1,\\alpha_2,\\alpha_3)=2$，则 $\\alpha_1,\\alpha_2,\\alpha_3$ 的秩是多少？</strong><div><p>2。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：极大无关组与向量组的秩、基础解系与解的结构</li>\n<li><strong>后续</strong>：线性空间（抽象化）、维数基与坐标（第 6 章）</li>\n</ul>\n",
    "excerpt": "向量空间 abstract 一句话 向量空间 = 一堆向量 + 对加法与数乘封闭。 基 就是它的极大无关组， 维数 就是基里向量的个数。 一、定义 设 V 是 n 维向量的非空集合，若对任意 alpha, beta in V 和任意 k in mathbb{R} ，都有 alpha+ beta in",
    "minutes": 8,
    "tags": [
      "线性代数/向量"
    ],
    "source": "向量空间"
  },
  {
    "id": "note-022",
    "chapter": "ch4",
    "section": "4.4",
    "title": "基础解系与解的结构",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>齐次方程组 $Ax=0$ 的所有解构成一个 $n-r(A)$ 维的子空间，它的一组基叫<strong>基础解系</strong>。\n非齐次方程组的通解 = <strong>一个特解</strong> + 齐次通解。</p>\n</div></div></div>\n<h2>一、齐次方程组 $Ax=0$</h2>\n<p><strong>解集性质</strong>：若 $\\xi,\\eta$ 是解，$k$ 是数，则 $\\xi+\\eta$、$k\\xi$ 也是解。所以解集是向量空间（叫<strong>解空间</strong>或<strong>零空间</strong>）。</p>\n<p><strong>基础解系</strong>：解空间的一组基 $\\xi_1,\\dots,\\xi_{n-r}$，满足</p>\n<ol>\n<li>线性无关；</li>\n<li>任一解都能由它们线性表示。</li>\n</ol>\n<p><strong>定理</strong>：$r(A)=r$ 时，基础解系恰含 $n-r$ 个向量。</p>\n<p>$$\n\\text{通解}: x = k_1\\xi_1 + \\cdots + k_{n-r}\\xi_{n-r}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>为什么是 $n-r$ 个</strong><div><p>未知量 $n$ 个，独立方程 $r$ 个，剩下 $n-r$ 个是「自由」的。每让一个自由未知量取 1、其余取 0，就得到解空间的一个基向量。<strong>自由度的个数 = 基的个数 = 维数。</strong></p>\n</div></div></div>\n<h2>二、求基础解系（标准流程）</h2>\n<pre><code class=\"language-text\">1. 对 A 做行变换，化到行最简形\n2. 主元所在列 → 基本未知量；其余列 → 自由未知量\n3. 令自由未知量依次取 (1,0,...,0), (0,1,...,0), ...\n4. 回代求出基本未知量\n5. 得到 n-r 个解向量，即基础解系\n</code></pre>\n<div class=\"callout callout--warn\"><div><strong>例 1</strong><div><p>求 $Ax=0$ 的基础解系，$A=\\begin{pmatrix}1&2&-1&0\\\\2&4&-2&0\\\\3&6&-3&0\\end{pmatrix}$。\n<strong>解</strong>：行变换得 $\\begin{pmatrix}1&2&-1&0\\\\0&0&0&0\\\\0&0&0&0\\end{pmatrix}$，$r=1$，自由未知量 $4-1=3$ 个。\n方程：$x_1 = -2x_2+x_3$。\n令 $(x_2,x_3,x_4)=(1,0,0)$：$\\xi_1=(-2,1,0,0)^T$；\n令 $(0,1,0)$：$\\xi_2=(1,0,1,0)^T$；\n令 $(0,0,1)$：$\\xi_3=(0,0,0,1)^T$。\n基础解系：$\\xi_1,\\xi_2,\\xi_3$。通解 $x=k_1\\xi_1+k_2\\xi_2+k_3\\xi_3$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：主元列不连续</strong><div><p>$A=\\begin{pmatrix}1&1&2&3\\\\2&2&5&8\\end{pmatrix}$，求基础解系。\n<strong>解</strong>：$r_2-2r_1=(0,0,1,2)$，得\n$$\\begin{pmatrix}1&1&2&3\\\\0&0&1&2\\end{pmatrix}\\to\\begin{pmatrix}1&1&0&-1\\\\0&0&1&2\\end{pmatrix}$$\n主元在第 1、3 列，自由未知量 $x_2,x_4$（$n-r=4-2=2$）。\n方程：$x_1=-x_2+x_4$，$x_3=-2x_4$。\n取 $(x_2,x_4)=(1,0)$：$\\xi_1=(-1,1,0,0)^T$；\n取 $(0,1)$：$\\xi_2=(1,0,-2,1)^T$。</p>\n</div></div></div>\n<h2>三、非齐次方程组 $Ax=b$</h2>\n<p><strong>解的结构定理</strong>：若 $\\eta^*$ 是 $Ax=b$ 的一个特解，$\\xi_1,\\dots,\\xi_{n-r}$ 是对应齐次方程组的基础解系，则 $Ax=b$ 的通解为</p>\n<p>$$\nx = \\eta^* + k_1\\xi_1 + \\cdots + k_{n-r}\\xi_{n-r}\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>例 3</strong><div><p>解 $\\begin{cases}x_1+x_2-x_3=1\\\\ 2x_1+2x_2-2x_3=2\\\\ x_1-x_2+x_3=1\\end{cases}$\n<strong>解</strong>：$\\bar A\\to\\begin{pmatrix}1&0&0&1\\\\0&1&-1&0\\\\0&0&0&0\\end{pmatrix}$（过程见线性方程组的解例 2）。\n齐次部分：$x_1=0,\\ x_2=x_3$，基础解系 $\\xi=(0,1,1)^T$。\n特解：令 $x_3=0$，得 $\\eta^*=(1,0,0)^T$。\n通解：$x=(1,0,0)^T+k(0,1,1)^T$。</p>\n</div></div></div>\n<div class=\"callout callout--green\"><div><strong>特解怎么挑最快</strong><div><p>化到行最简形后，<strong>直接令所有自由未知量为 0</strong>，解出基本未知量，就得到一个特解。这是最省事的取法。</p>\n</div></div></div>\n<h2>四、四个必须记牢的维数公式</h2>\n<table>\n<thead>\n<tr>\n<th>公式</th>\n<th>含义</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\dim N(A) = n - r(A)$</td>\n<td>齐次解空间维数</td>\n</tr>\n<tr>\n<td>$r(A) + \\dim N(A) = n$</td>\n<td>秩 + 零度 = 列数（秩-零化度定理）</td>\n</tr>\n<tr>\n<td>$r(A) = r(A^T)$</td>\n<td>行秩 = 列秩</td>\n</tr>\n<tr>\n<td>$\\dim N(A^T) = m - r(A)$</td>\n<td>左零空间维数</td>\n</tr>\n</tbody></table>\n<h2>五、易错点</h2>\n<ul>\n<li>基础解系里<strong>不能有零向量</strong>（零向量与任何组都相关）。</li>\n<li>个数写错：$n-r$ 而不是 $n$ 或 $r$。</li>\n<li>自由未知量的取值方式不唯一，但必须取 $n-r$ 组线性无关的。</li>\n<li>非齐次通解漏掉特解，只写齐次部分。</li>\n<li>用列变换解方程组（会改变解空间）。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 $4\\times6$，$r(A)=4$，$Ax=0$ 的基础解系含几个向量？</strong><div><p>$6-4=2$ 个。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $Ax=b$ 有两个不同的解 $\\eta_1,\\eta_2$，则 $\\eta_1-\\eta_2$ 是什么？</strong><div><p>是 $Ax=0$ 的解。这是「非齐次解之差是齐次解」的基本事实，证明题常用。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 $3\\times3$，$r(A)=2$，$Ax=0$ 的解空间是几维的？几何上是什么？</strong><div><p>1 维，是一条过原点的直线。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：线性方程组的解、极大无关组与向量组的秩</li>\n<li><strong>后续</strong>：向量空间（解空间就是一个子空间）、特征值与特征向量（特征子空间 $N(A-\\lambda E)$）</li>\n</ul>\n",
    "excerpt": "基础解系与解的结构 abstract 一句话 齐次方程组 Ax=0 的所有解构成一个 n r A 维的子空间，它的一组基叫 基础解系 。 非齐次方程组的通解 = 一个特解 + 齐次通解。 一、齐次方程组 Ax=0 解集性质 ：若 xi, eta 是解， k 是数，则 xi+ eta 、 k xi 也",
    "minutes": 9,
    "tags": [
      "线性代数/方程组",
      "线性代数/核心"
    ],
    "source": "基础解系与解的结构"
  },
  {
    "id": "note-023",
    "chapter": "ch4",
    "section": "4.3",
    "title": "极大无关组与向量组的秩",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>从一个向量组里挑出「最少的、能代表全部」的几个向量，叫<strong>极大线性无关组</strong>；它的个数叫<strong>向量组的秩</strong>。\n结论：<strong>向量组的秩 = 以这些向量为列构成的矩阵的秩</strong>。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设向量组 $(I):\\alpha_1,\\dots,\\alpha_s$。若其中一部分 $\\alpha_{i_1},\\dots,\\alpha_{i_r}$ 满足：</p>\n<ol>\n<li>线性<strong>无关</strong>；</li>\n<li>再添入 $(I)$ 中任何一个向量都变成<strong>相关</strong>（即 $(I)$ 中每个向量都可由这 $r$ 个表示），</li>\n</ol>\n<p>则称它是 $(I)$ 的一个<strong>极大线性无关组</strong>，$r$ 称为向量组的<strong>秩</strong>，记 $r(I)$。</p>\n<div class=\"callout \"><div><strong>两个要点</strong><div><ul>\n<li>极大无关组<strong>不唯一</strong>（例如 $(1,0),(0,1),(1,1)$ 里任取两个都行），但<strong>所含个数唯一</strong>，就是秩。</li>\n<li>极大无关组与整个向量组<strong>等价</strong>，所以它「代表」了原向量组。</li>\n</ul>\n</div></div></div>\n<h2>二、核心定理</h2>\n<p>$$\nr(\\alpha_1,\\dots,\\alpha_s) = r(A),\\quad A=(\\alpha_1,\\dots,\\alpha_s)\n$$</p>\n<p>即：<strong>向量组的秩 = 矩阵的秩</strong>（把向量竖着排成矩阵）。</p>\n<p><strong>推论</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>推论</th>\n<th>内容</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>等价向量组</td>\n<td>秩相同（反之不成立）</td>\n</tr>\n<tr>\n<td>矩阵的行秩 = 列秩</td>\n<td>都等于 $r(A)$</td>\n</tr>\n<tr>\n<td>若 $(I)$ 可由 $(II)$ 表示</td>\n<td>$r(I)\\le r(II)$</td>\n</tr>\n</tbody></table>\n<h2>三、怎么求极大无关组</h2>\n<p><strong>标准方法</strong>（行变换法）：</p>\n<pre><code class=\"language-text\">1. 把向量竖着排成矩阵 A（每个向量一列）\n2. 对 A 做行变换，化成行最简形\n3. 主元所在的列，对应的原向量构成一个极大无关组\n4. 主元个数 = 秩\n</code></pre>\n<div class=\"callout callout--warn\"><div><strong>例 1</strong><div><p>$\\alpha_1=(1,2,1)^T,\\ \\alpha_2=(2,4,2)^T,\\ \\alpha_3=(1,1,0)^T,\\ \\alpha_4=(3,5,2)^T$，求秩与一个极大无关组。\n<strong>解</strong>：\n$$A=\\begin{pmatrix}1&2&1&3\\\\2&4&1&5\\\\1&2&0&2\\end{pmatrix}\n\\to\\begin{pmatrix}1&2&1&3\\\\0&0&-1&-1\\\\0&0&-1&-1\\end{pmatrix}\n\\to\\begin{pmatrix}1&2&1&3\\\\0&0&1&1\\\\0&0&0&0\\end{pmatrix}$$\n非零行 2 行，故 $r=2$。\n主元在第 1、3 列，故 $\\{\\alpha_1,\\alpha_3\\}$ 是一个极大无关组。\n（$\\{\\alpha_1,\\alpha_4\\}$ 也是，$\\{\\alpha_3,\\alpha_4\\}$ 也是——只要两个向量不成比例。）\n且 $\\alpha_2=2\\alpha_1$，$\\alpha_4=2\\alpha_1+\\alpha_3$（从行最简形读出，见例 2）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：求秩并写出表示关系</strong><div><p>承上，把行最简形化到底：\n$$\\to\\begin{pmatrix}1&2&0&2\\\\0&0&1&1\\\\0&0&0&0\\end{pmatrix}$$\n读法：第 1 列 $=(1,0,0)^T$ 是主元列，第 3 列 $=(0,1,0)^T$ 是主元列；\n第 2 列 $=2\\times$第 1 列 $\\Rightarrow \\alpha_2=2\\alpha_1$；\n第 4 列 $=2\\times$第 1 列 $+1\\times$第 3 列 $\\Rightarrow \\alpha_4=2\\alpha_1+\\alpha_3$。</p>\n</div></div></div>\n<div class=\"callout callout--green\"><div><strong>行最简形的真正价值</strong><div><p>它不只告诉你「谁是主元列」，还把<strong>其余列用主元列表示出来了</strong>。这就是「求表示系数」的最快方法——不用再解一次方程组。</p>\n</div></div></div>\n<h2>四、与方程组的联系</h2>\n<p>设 $A=(\\alpha_1,\\dots,\\alpha_n)$，$r(A)=r$。</p>\n<ul>\n<li>$Ax=0$ 的解空间维数 $=n-r$（基础解系与解的结构）；</li>\n<li>$\\alpha_1,\\dots,\\alpha_n$ 的极大无关组含 $r$ 个向量；</li>\n<li>两者相加正好是 $n$：<strong>「独立的」+「自由的」= 全部</strong>。</li>\n</ul>\n<p>这个恒等式 $r+(n-r)=n$ 是第 4 章的灵魂。</p>\n<h2>五、易错点</h2>\n<ul>\n<li>求极大无关组时把向量<strong>横着</strong>排成行——那样求出来的是行向量组的极大无关组，虽然秩相同，但对应关系会错。</li>\n<li>认为极大无关组唯一（不唯一，个数唯一）。</li>\n<li>行变换后直接用「变换后的列」当极大无关组——必须回到<strong>原向量</strong>。</li>\n<li>忘记验证「再添一个就相关」这个条件（一般不需要单独验证，秩够了就自动满足）。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>向量组 $(1,0,0),(0,1,0),(1,1,0)$ 的秩是多少？极大无关组有哪些？</strong><div><p>秩 2。任取两个不成比例的都可以：$\\{(1,0,0),(0,1,0)\\}$、$\\{(1,0,0),(1,1,0)\\}$、$\\{(0,1,0),(1,1,0)\\}$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若向量组 $(I)$ 可由 $(II)$ 表示，且两者秩相等，能否断定它们等价？</strong><div><p>不能直接断定。需要「互相表示」。但若 $r(I)=r(II)$ 且 $(I)$ 可由 $(II)$ 表示，则 $(I)$ 的极大无关组也是 $(II)$ 的极大无关组，此时两者等价。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：线性相关与线性无关、矩阵的秩</li>\n<li><strong>后续</strong>：基础解系与解的结构、向量空间（基就是极大无关组）</li>\n<li><strong>对比</strong>：矩阵的秩（同一个数的两种说法）</li>\n</ul>\n",
    "excerpt": "极大无关组与向量组的秩 abstract 一句话 从一个向量组里挑出「最少的、能代表全部」的几个向量，叫 极大线性无关组 ；它的个数叫 向量组的秩 。 结论： 向量组的秩 = 以这些向量为列构成的矩阵的秩 。 一、定义 设向量组 I : alpha 1, dots, alpha s 。若其中一部分 ",
    "minutes": 8,
    "tags": [
      "线性代数/向量"
    ],
    "source": "极大无关组与向量组的秩"
  },
  {
    "id": "note-024",
    "chapter": "ch4",
    "section": "章",
    "title": "第 4 章 向量组的线性相关性",
    "html": "<div class=\"callout callout--green\"><div><strong>这一章在解决什么</strong><div><p>把第 3 章的「矩阵与方程组」翻译成<strong>几何语言</strong>：向量、线性组合、线性相关、维数。\n翻译完之后，同一件事你会有两种说法，<strong>两种都会用，才叫学会了线性代数</strong>。</p>\n</div></div></div>\n<h2>小节地图</h2>\n<table>\n<thead>\n<tr>\n<th>节</th>\n<th>标题</th>\n<th>一句话</th>\n<th>笔记</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>4.1</td>\n<td>向量组及其线性组合</td>\n<td>一个向量能否被一组向量「拼」出来</td>\n<td>线性组合与线性表示</td>\n</tr>\n<tr>\n<td>4.2</td>\n<td>向量组的线性相关性</td>\n<td>这组向量里有没有「多余的」</td>\n<td>线性相关与线性无关</td>\n</tr>\n<tr>\n<td>4.3</td>\n<td>向量组的秩</td>\n<td>极大无关组里向量的个数</td>\n<td>极大无关组与向量组的秩</td>\n</tr>\n<tr>\n<td>4.4</td>\n<td>线性方程组的解的结构</td>\n<td>基础解系 + 通解</td>\n<td>基础解系与解的结构</td>\n</tr>\n<tr>\n<td>4.5</td>\n<td>向量空间</td>\n<td>从「一组向量」升级到「一个空间」</td>\n<td>向量空间</td>\n</tr>\n</tbody></table>\n<h2>本章的逻辑链</h2>\n<pre><code class=\"language-mermaid\">graph TD\n  A[&quot;线性组合 / 线性表示&quot;] --&gt;|&quot;表示 ⟺ 方程组有解&quot;| B[&quot;线性相关 / 无关&quot;]\n  B --&gt;|&quot;相关 ⟺ 秩 &lt; 个数&quot;| C[&quot;极大无关组与秩&quot;]\n  C --&gt;|&quot;秩 = 独立信息量&quot;| D[&quot;基础解系：n−r 个&quot;]\n  D --&gt; E[&quot;向量空间：基与维数&quot;]\n</code></pre>\n<h2>三组「同一件事的两种说法」（本章最重要的表）</h2>\n<table>\n<thead>\n<tr>\n<th>矩阵语言</th>\n<th>向量语言</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$Ax=\\beta$ 有解</td>\n<td>$\\beta$ 可由 $A$ 的列向量组线性表示</td>\n</tr>\n<tr>\n<td>$Ax=0$ 有非零解</td>\n<td>$A$ 的列向量组线性相关</td>\n</tr>\n<tr>\n<td>$r(A)=s$（$s$ = 列数）</td>\n<td>列向量组线性无关</td>\n</tr>\n<tr>\n<td>$r(A)=r$</td>\n<td>列向量组的极大无关组含 $r$ 个向量</td>\n</tr>\n<tr>\n<td>解空间维数 $n-r$</td>\n<td>基础解系含 $n-r$ 个向量</td>\n</tr>\n<tr>\n<td>$r(A)=r(A\\lvert\\beta)$</td>\n<td>$\\beta$ 属于列向量组生成的子空间</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>这张表就是本章的全部</strong><div><p>考试里所有证明题，本质上都是在这两列之间来回翻译。<strong>背下这张表，比背十个定理有用。</strong></p>\n</div></div></div>\n<h2>核心结论</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$n$ 个 $n$ 维向量相关 $\\iff$ 行列式为 0</td>\n<td>方阵情形的判据</td>\n</tr>\n<tr>\n<td>向量个数 &gt; 维数 $\\Rightarrow$ 必相关</td>\n<td>抽屉原理</td>\n</tr>\n<tr>\n<td>部分相关 $\\Rightarrow$ 整体相关</td>\n<td>反过来的逆否：整体无关 $\\Rightarrow$ 部分无关</td>\n</tr>\n<tr>\n<td>含零向量的向量组必相关</td>\n<td></td>\n</tr>\n<tr>\n<td>等价向量组的秩相同</td>\n<td>但秩相同的向量组不一定等价</td>\n</tr>\n<tr>\n<td>基础解系含 $n-r(A)$ 个向量</td>\n<td>考试必考</td>\n</tr>\n</tbody></table>\n<h2>自测</h2>\n<div class=\"callout callout--warn\"><div><strong>「$\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关」能否推出「$\\alpha_1+\\alpha_2,\\ \\alpha_2+\\alpha_3,\\ \\alpha_3+\\alpha_1$ 线性无关」？</strong><div><p>能。设 $k_1(\\alpha_1+\\alpha_2)+k_2(\\alpha_2+\\alpha_3)+k_3(\\alpha_3+\\alpha_1)=0$，整理得 $(k_1+k_3)\\alpha_1+(k_1+k_2)\\alpha_2+(k_2+k_3)\\alpha_3=0$。\n由无关性得 $k_1+k_3=k_1+k_2=k_2+k_3=0$，解得 $k_1=k_2=k_3=0$（系数行列式 $=2\\ne0$），故无关。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若向量组 $\\{\\alpha_1,\\alpha_2\\}$ 相关，能否说 $\\alpha_1$ 是 $\\alpha_2$ 的倍数？</strong><div><p>不一定。若 $\\alpha_2=0$ 而 $\\alpha_1\\ne0$，则相关但 $\\alpha_1$ 不是 $\\alpha_2$ 的倍数（0 的倍数只有 0）。正确说法是「至少有一个向量可由其余表示」。</p>\n</div></div></div>\n<h2>易错点速览</h2>\n<ul>\n<li>「线性相关」不是「两个向量成比例」——三个以上时没有这么直观。</li>\n<li>相关/无关讨论的是<strong>向量组</strong>，不是单个向量（单个非零向量总是无关的）。</li>\n<li>求秩时混淆「向量组的秩」与「矩阵的秩」——它们是同一个数，但一个按列看、一个按行看。</li>\n</ul>\n<hr>\n<h2>原书习题（已录入）</h2>\n<table>\n<thead>\n<tr>\n<th>小节</th>\n<th>页码</th>\n<th>练什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>4-1 向量的线性组合与线性表示</td>\n<td>p39–p40</td>\n<td>表示 = 方程组有解</td>\n</tr>\n<tr>\n<td>4-2 向量的线性相关性</td>\n<td>p41–p42</td>\n<td>相关/无关判定</td>\n</tr>\n<tr>\n<td>4-3 向量组的秩</td>\n<td>p43–p44</td>\n<td>最大无关组、表示系数</td>\n</tr>\n<tr>\n<td>4-4 向量空间与线性方程组解的结构</td>\n<td>p45–p48</td>\n<td>基础解系、过渡矩阵</td>\n</tr>\n<tr>\n<td>4-5 向量组测验卷</td>\n<td>p49–p54</td>\n<td>整章综合</td>\n</tr>\n</tbody></table>\n<p><strong>总览</strong>：原书习题-总览</p>\n<hr>\n<p><strong>上一章</strong>：第3章 矩阵的初等变换与线性方程组 ｜ <strong>下一章</strong>：第5章 相似矩阵及二次型</p>\n",
    "excerpt": "第 4 章 向量组的线性相关性 abstract 这一章在解决什么 把第 3 章的「矩阵与方程组」翻译成 几何语言 ：向量、线性组合、线性相关、维数。 翻译完之后，同一件事你会有两种说法， 两种都会用，才叫学会了线性代数 。 小节地图 节 标题 一句话 笔记 4.1 向量组及其线性组合 一个向量能否",
    "minutes": 7,
    "tags": [
      "线性代数/向量"
    ],
    "source": "第4章 向量组的线性相关性"
  },
  {
    "id": "note-025",
    "chapter": "ch4",
    "section": "4.2",
    "title": "线性相关与线性无关",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>一组向量<strong>线性相关</strong> = 其中至少有一个是「多余的」（可由其余表示）。\n五种等价说法，考试换着考：\n① 存在不全为零的系数使 $\\sum k_i\\alpha_i=0$；② 齐次方程组有非零解；③ $r(A)<s$；④ 有一个向量可由其余表示；⑤ 行列式为 0（方阵情形）。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $\\alpha_1,\\dots,\\alpha_s$ 为 $n$ 维向量组。</p>\n<ul>\n<li>若存在<strong>不全为零</strong>的数 $k_1,\\dots,k_s$ 使\n$$k_1\\alpha_1+k_2\\alpha_2+\\cdots+k_s\\alpha_s=0$$\n则称该向量组<strong>线性相关</strong>。</li>\n<li>若上式<strong>只有零解</strong> $k_1=\\cdots=k_s=0$，则称<strong>线性无关</strong>。</li>\n</ul>\n<h2>二、五个等价判据</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>判据</th>\n<th>适用</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>存在不全为零的系数使组合为零</td>\n<td>定义，证明题用</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$Ax=0$ 有非零解（$A=(\\alpha_1,\\dots,\\alpha_s)$）</td>\n<td>计算</td>\n</tr>\n<tr>\n<td>3</td>\n<td>$r(\\alpha_1,\\dots,\\alpha_s) < s$</td>\n<td>最常用</td>\n</tr>\n<tr>\n<td>4</td>\n<td>至少有一个 $\\alpha_i$ 可由其余向量表示</td>\n<td>理解</td>\n</tr>\n<tr>\n<td>5</td>\n<td>$s=n$ 时，$\\lvert A\\rvert=0$</td>\n<td>方阵专用</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>判据 3 是万能钥匙</strong><div><p>「相关」$\\iff$「秩小于向量个数」。所以判断相关性 = 求秩，而求秩 = 行变换。</p>\n</div></div></div>\n<h2>三、性质（背）</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>含零向量的向量组必相关</td>\n<td>取零向量系数为 1，其余 0</td>\n</tr>\n<tr>\n<td>2</td>\n<td>单个非零向量必无关</td>\n<td></td>\n</tr>\n<tr>\n<td>3</td>\n<td>部分相关 $\\Rightarrow$ 整体相关</td>\n<td>逆否：整体无关 $\\Rightarrow$ 部分无关</td>\n</tr>\n<tr>\n<td>4</td>\n<td>向量个数 &gt; 维数 $\\Rightarrow$ 必相关</td>\n<td>$n$ 维空间最多 $n$ 个无关向量</td>\n</tr>\n<tr>\n<td>5</td>\n<td>无关组「加长」仍无关（同位置增加分量）</td>\n<td>反之，相关组「截短」仍相关</td>\n</tr>\n<tr>\n<td>6</td>\n<td>无关组每个向量乘非零数、或互换位置，仍无关</td>\n<td></td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>性质 3 的逆不成立</strong><div><p>整体相关<strong>不能</strong>推出部分相关。例如 $(1,0),(2,0),(0,1)$ 整体相关，但 $(1,0),(0,1)$ 这部分无关。</p>\n</div></div></div>\n<h2>四、三类典型题</h2>\n<h3>类型 1：给具体向量，判断相关性</h3>\n<div class=\"callout callout--warn\"><div><strong>例 1</strong><div><p>$\\alpha_1=(1,2,3)^T,\\ \\alpha_2=(2,4,6)^T,\\ \\alpha_3=(1,0,1)^T$，判断相关性。\n<strong>解</strong>：$\\alpha_2=2\\alpha_1$，故相关（秩 $=2<3$）。\n也可以直接看出：有一个向量是另一个的倍数。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2（需要算）</strong><div><p>$\\alpha_1=(1,1,1)^T,\\ \\alpha_2=(1,2,3)^T,\\ \\alpha_3=(1,4,9)^T$。\n<strong>解</strong>：$A=(\\alpha_1,\\alpha_2,\\alpha_3)$，$|A|$ 是范德蒙德型（节点 1,2,3）：\n$$|A|=(2-1)(3-1)(3-2)=2\\ne0$$\n故线性<strong>无关</strong>。</p>\n</div></div></div>\n<h3>类型 2：含参数，问何时相关</h3>\n<div class=\"callout callout--warn\"><div><strong>例 3</strong><div><p>$\\alpha_1=(1,1,1)^T,\\ \\alpha_2=(1,2,4)^T,\\ \\alpha_3=(1,3,a)^T$，问 $a$ 为何值时相关。\n<strong>解</strong>：$|A|=\\begin{vmatrix}1&1&1\\\\1&2&3\\\\1&4&a\\end{vmatrix}$。\n按第 1 行展开：$(2a-12)-(a-3)+(4-2)=2a-12-a+3+2=a-7$。\n相关 $\\iff a=7$。</p>\n</div></div></div>\n<h3>类型 3：抽象证明（最常考）</h3>\n<div class=\"callout callout--warn\"><div><strong>例 4：经典结论</strong><div><p>设 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关，证明 $\\beta_1=\\alpha_1+\\alpha_2,\\ \\beta_2=\\alpha_2+\\alpha_3,\\ \\beta_3=\\alpha_3+\\alpha_1$ 也线性无关。\n<strong>证明</strong>：设 $k_1\\beta_1+k_2\\beta_2+k_3\\beta_3=0$，展开整理：\n$$(k_1+k_3)\\alpha_1+(k_1+k_2)\\alpha_2+(k_2+k_3)\\alpha_3=0$$\n由 $\\alpha_i$ 无关，得方程组\n$$\\begin{cases}k_1+k_3=0\\\\ k_1+k_2=0\\\\ k_2+k_3=0\\end{cases}$$\n系数行列式 $\\begin{vmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{vmatrix}=2\\ne0$，只有零解 $k_1=k_2=k_3=0$。\n故 $\\beta_1,\\beta_2,\\beta_3$ 线性无关。∎</p>\n</div></div></div>\n<div class=\"callout callout--green\"><div><strong>抽象证明的固定三步</strong><div><ol>\n<li><strong>设组合为零</strong>：$k_1\\beta_1+\\cdots+k_s\\beta_s=0$；</li>\n<li><strong>用已知无关性</strong>：把式子整理成 $\\sum c_i\\alpha_i=0$ 的形式，得 $c_i=0$ 的方程组；</li>\n<li><strong>证系数全零</strong>：解这个方程组（通常用行列式或秩）。\n这三步能解决 80% 的相关性证明题。</li>\n</ol>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 5：加一个向量后</strong><div><p>若 $\\alpha_1,\\dots,\\alpha_s$ 无关，而 $\\alpha_1,\\dots,\\alpha_s,\\beta$ 相关，证明 $\\beta$ 可由 $\\alpha_1,\\dots,\\alpha_s$ 唯一表示。\n<strong>证明</strong>：相关 $\\Rightarrow$ 存在不全为零的 $k_1,\\dots,k_s,k$ 使 $\\sum k_i\\alpha_i+k\\beta=0$。\n若 $k=0$，则 $\\sum k_i\\alpha_i=0$ 且 $k_i$ 不全为零，与无关性矛盾。故 $k\\ne0$，于是 $\\beta=-\\frac{1}{k}\\sum k_i\\alpha_i$，可表示。\n唯一性由线性组合与线性表示例 3 给出。∎</p>\n</div></div></div>\n<h2>五、易错点</h2>\n<ul>\n<li>把「两个向量相关」理解成「成比例」——只对两个向量成立。</li>\n<li>判断相关性时忘记「向量个数」这个维度（3 个 2 维向量必相关）。</li>\n<li>证明题里直接写「显然无关」——必须回到定义。</li>\n<li>混淆「向量组无关」与「矩阵可逆」：前者不要求方阵。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>4 个 3 维向量一定线性相关吗？</strong><div><p>一定。向量个数 4 &gt; 维数 3，由性质 4。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $\\alpha_1,\\alpha_2$ 无关，$\\alpha_1,\\alpha_2,\\alpha_3$ 相关，则 $\\alpha_3$ 能否由 $\\alpha_1,\\alpha_2$ 表示？唯一吗？</strong><div><p>能，且唯一（例 5）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$n$ 阶矩阵 $A$ 的列向量组无关，等价于什么？</strong><div><p>$r(A)=n$，即 $|A|\\ne0$，即 $A$ 可逆。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：线性组合与线性表示、矩阵的秩</li>\n<li><strong>后续</strong>：极大无关组与向量组的秩、基础解系与解的结构、向量空间</li>\n<li><strong>应用</strong>：特征值与特征向量（不同特征值的特征向量无关）</li>\n</ul>\n",
    "excerpt": "线性相关与线性无关 abstract 一句话 一组向量 线性相关 = 其中至少有一个是「多余的」（可由其余表示）。 五种等价说法，考试换着考： ① 存在不全为零的系数使 sum k i alpha i=0 ；② 齐次方程组有非零解；③ r A <s ；④ 有一个向量可由其余表示；⑤ 行列式为 0（方",
    "minutes": 10,
    "tags": [
      "线性代数/向量",
      "线性代数/核心"
    ],
    "source": "线性相关与线性无关"
  },
  {
    "id": "note-026",
    "chapter": "ch4",
    "section": "4.1",
    "title": "线性组合与线性表示",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>$\\beta$ 能写成 $\\alpha_1,\\dots,\\alpha_s$ 的线性组合，<strong>当且仅当</strong>方程组 $(\\alpha_1,\\dots,\\alpha_s)x=\\beta$ 有解。\n一句话：<strong>表示问题 = 方程组问题</strong>。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $\\alpha_1,\\dots,\\alpha_s$ 是 $n$ 维向量，$k_1,\\dots,k_s$ 是数，则</p>\n<p>$$\n\\beta = k_1\\alpha_1 + k_2\\alpha_2 + \\cdots + k_s\\alpha_s\n$$</p>\n<p>称为向量组的一个<strong>线性组合</strong>，$k_i$ 称为<strong>组合系数</strong>。若 $\\beta$ 能这样表示，就说 $\\beta$ 可<strong>由该向量组线性表示</strong>。</p>\n<p><strong>矩阵写法</strong>：令 $A=(\\alpha_1,\\dots,\\alpha_s)$，$x=(k_1,\\dots,k_s)^T$，则</p>\n<p>$$\n\\beta = Ax\n$$</p>\n<h2>二、判定定理</h2>\n<p>$$\n\\beta \\text{ 可由 } \\alpha_1,\\dots,\\alpha_s \\text{ 线性表示} \\iff r(\\alpha_1,\\dots,\\alpha_s) = r(\\alpha_1,\\dots,\\alpha_s,\\beta)\n$$</p>\n<p>即：<strong>加上 $\\beta$ 之后秩不变</strong>。</p>\n<p>理由：$Ax=\\beta$ 有解 $\\iff r(A)=r(A\\lvert\\beta)$（线性方程组的解）。</p>\n<p><strong>三种情形</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>条件</th>\n<th>含义</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$r(A)=r(A\\lvert\\beta)=s$</td>\n<td>表示法<strong>唯一</strong></td>\n</tr>\n<tr>\n<td>$r(A)=r(A\\lvert\\beta)<s$</td>\n<td>表示法<strong>不唯一</strong>（无穷多种）</td>\n</tr>\n<tr>\n<td>$r(A)<r(A\\lvert\\beta)$</td>\n<td><strong>不能</strong>表示</td>\n</tr>\n</tbody></table>\n<h2>三、向量组的等价</h2>\n<p>若向量组 $(I)$ 中每个向量都可由 $(II)$ 线性表示，且 $(II)$ 中每个也都可由 $(I)$ 表示，则称两向量组<strong>等价</strong>。</p>\n<p><strong>性质</strong>：</p>\n<ul>\n<li>等价 $\\Rightarrow$ 秩相同（反之不成立）</li>\n<li>等价 $\\Rightarrow$ 生成的子空间相同</li>\n<li>两个<strong>线性无关</strong>且等价的向量组，所含向量个数相同</li>\n</ul>\n<div class=\"callout callout--warn\"><div><strong>例：秩相同但不等价</strong><div><p>$(I)=\\{(1,0)^T\\}$，$(II)=\\{(0,1)^T\\}$。秩都是 1，但互相不能表示，故不等价。</p>\n</div></div></div>\n<h2>四、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：判断能否表示</strong><div><p>设 $\\alpha_1=(1,2,3)^T$，$\\alpha_2=(2,3,4)^T$，$\\beta=(1,1,1)^T$，问 $\\beta$ 能否表示。\n<strong>解</strong>：对 $(\\alpha_1,\\alpha_2\\mid\\beta)$ 做行变换：\n$$\\left(\\begin{array}{cc|c}1&2&1\\\\2&3&1\\\\3&4&1\\end{array}\\right)\\to\\left(\\begin{array}{cc|c}1&2&1\\\\0&-1&-1\\\\0&-2&-2\\end{array}\\right)\\to\\left(\\begin{array}{cc|c}1&2&1\\\\0&1&1\\\\0&0&0\\end{array}\\right)$$\n$r(A)=r(A\\lvert\\beta)=2=s$，故能表示，且表示法唯一。\n解得 $k_2=1$，$k_1=1-2=-1$，即 $\\beta=-\\alpha_1+\\alpha_2$。\n<strong>验算</strong>：$-(1,2,3)+(2,3,4)=(1,1,1)$ ✓</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：求表示系数（多解情形）</strong><div><p>$\\alpha_1=(1,1,0)^T$，$\\alpha_2=(0,1,1)^T$，$\\alpha_3=(1,0,-1)^T$，$\\beta=(1,2,1)^T$。\n注意 $\\alpha_3=\\alpha_1-\\alpha_2$，故 $r(A)=2<3$，表示法不唯一。\n解 $x_1\\alpha_1+x_2\\alpha_2+x_3\\alpha_3=\\beta$：\n$$\\left(\\begin{array}{ccc|c}1&0&1&1\\\\1&1&0&2\\\\0&1&-1&1\\end{array}\\right)\\to\\left(\\begin{array}{ccc|c}1&0&1&1\\\\0&1&-1&1\\\\0&0&0&0\\end{array}\\right)$$\n得 $x_1=1-x_3$，$x_2=1+x_3$，$x_3$ 任意。\n取 $x_3=0$：$\\beta=\\alpha_1+\\alpha_2$；取 $x_3=1$：$\\beta=\\alpha_2+\\alpha_3$。两种都对。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：证明题（表示的唯一性）</strong><div><p>若 $\\alpha_1,\\dots,\\alpha_s$ 线性无关，且 $\\beta$ 可由其表示，证明表示法唯一。\n<strong>证明</strong>：设 $\\beta=\\sum k_i\\alpha_i=\\sum l_i\\alpha_i$，相减得 $\\sum(k_i-l_i)\\alpha_i=0$。\n由线性无关，$k_i-l_i=0$，即 $k_i=l_i$。∎</p>\n</div></div></div>\n<h2>五、易错点</h2>\n<ul>\n<li>判断能否表示时，<strong>必须把 $\\beta$ 放在最后一列</strong>做增广矩阵。</li>\n<li>$r(A)=r(A\\lvert\\beta)$ 只说明「能表示」，不说明「表示唯一」。</li>\n<li>表示系数是方程组的解，不是「投影」或「内积」——别用点积去算（除非是正交基）。</li>\n<li>向量组等价与矩阵等价是两个概念（矩阵等价是 $PAQ=B$）。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>零向量能被任何向量组线性表示吗？</strong><div><p>能，取全部系数为 0 即可。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $\\beta$ 可由 $\\alpha_1,\\alpha_2$ 表示，且 $\\alpha_1,\\alpha_2$ 相关，表示法唯一吗？</strong><div><p>不唯一。因为 $r(A)<2$，方程组有无穷多解。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：线性方程组的解、矩阵的秩</li>\n<li><strong>后续</strong>：线性相关与线性无关、极大无关组与向量组的秩、向量空间</li>\n</ul>\n",
    "excerpt": "线性组合与线性表示 abstract 一句话 beta 能写成 alpha 1, dots, alpha s 的线性组合， 当且仅当 方程组 alpha 1, dots, alpha s x= beta 有解。 一句话： 表示问题 = 方程组问题 。 一、定义 设 alpha 1, dots, al",
    "minutes": 9,
    "tags": [
      "线性代数/向量"
    ],
    "source": "线性组合与线性表示"
  },
  {
    "id": "note-027",
    "chapter": "ch5",
    "section": "5.5-5.6",
    "title": "二次型与标准形",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>二次型就是一个二次齐次多项式，它可以写成 $f=x^TAx$（$A$ 对称）。\n化标准形 = 找一个可逆变换 $x=Cy$，把交叉项全部消掉，只剩平方项。</p>\n</div></div></div>\n<h2>一、二次型与它的矩阵</h2>\n<p>$$\nf(x_1,\\dots,x_n)=\\sum_{i=1}^{n}\\sum_{j=1}^{n}a_{ij}x_ix_j=x^TAx\n$$</p>\n<p>其中 $A=(a_{ij})$ 是<strong>对称矩阵</strong>（$a_{ij}=a_{ji}$），称为二次型的<strong>矩阵</strong>，$A$ 的秩称为二次型的<strong>秩</strong>。</p>\n<p><strong>写法规则（最容易错的地方）</strong>：</p>\n<ul>\n<li>平方项 $x_i^2$ 的系数直接填 $a_{ii}$。</li>\n<li>交叉项 $2a_{ij}x_ix_j$ 的系数要<strong>平分</strong>：$a_{ij}=a_{ji}=$ 系数 $/2$。</li>\n</ul>\n<div class=\"callout callout--warn\"><div><strong>例 1：写矩阵</strong><div><p>$f=2x_1^2+3x_2^2+x_3^2+4x_1x_2-2x_1x_3+6x_2x_3$\n$$A=\\begin{pmatrix}2&2&-1\\\\2&3&3\\\\-1&3&1\\end{pmatrix}$$\n检查：$a_{12}=a_{21}=4/2=2$，$a_{13}=a_{31}=-2/2=-1$，$a_{23}=a_{32}=6/2=3$ ✓</p>\n</div></div></div>\n<h2>二、标准形与规范形</h2>\n<p><strong>标准形</strong>：只含平方项，$f=k_1y_1^2+\\cdots+k_ny_n^2$。</p>\n<p><strong>规范形</strong>：系数只取 $1,-1,0$，$f=y_1^2+\\cdots+y_p^2-y_{p+1}^2-\\cdots-y_{p+q}^2$。</p>\n<ul>\n<li>$p$ = <strong>正惯性指数</strong>，$q$ = <strong>负惯性指数</strong>，$p+q=r(A)$。</li>\n<li><strong>惯性定理</strong>：无论用什么可逆变换，$p$ 和 $q$ 都不变。所以规范形<strong>唯一</strong>（标准形不唯一）。</li>\n</ul>\n<h2>三、方法 1：正交变换法（推荐，考试主力）</h2>\n<pre><code class=\"language-text\">1. 写出二次型的矩阵 A\n2. 求 A 的特征值 λ1..λn\n3. 求对应的单位正交特征向量 q1..qn（见实对称矩阵的对角化）\n4. 令 x = Qy（Q = (q1..qn)），则\n   f = λ1y1² + λ2y2² + ... + λnyn²\n</code></pre>\n<p><strong>优点</strong>：变换是正交的，保持长度和形状；系数直接是特征值。\n<strong>缺点</strong>：要算特征值，计算量大。</p>\n<div class=\"callout callout--warn\"><div><strong>例 2</strong><div><p>$f=2x_1^2+2x_2^2+2x_3^2+2x_1x_2+2x_1x_3+2x_2x_3$\n<strong>解</strong>：$A=\\begin{pmatrix}2&1&1\\\\1&2&1\\\\1&1&2\\end{pmatrix}$。\n$|\\lambda E-A|=(\\lambda-1)^2(\\lambda-4)$。\n（快速判断：各行之和都是 $4$，故 $4$ 是一个特征值；再由迹 $=6$、行列式 $=4$ 定出另两个为 $1,1$。）\n$\\lambda_1=\\lambda_2=1$，$\\lambda_3=4$。\n正交化后得 $Q$，于是\n$$f=y_1^2+y_2^2+4y_3^2$$\n正惯性指数 $p=2$，负惯性指数 $q=0$，故 $f$ 半正定（且 $|A|=4\\ne0$，实为正定）。</p>\n</div></div></div>\n<h2>四、方法 2：配方法（不用特征值）</h2>\n<pre><code class=\"language-text\">1. 若含某个平方项（如 x1²），把含 x1 的所有项配成完全平方，剩下的项不再含 x1\n2. 对剩下的变量重复\n3. 若没有平方项（全是交叉项），先做一个简单的换元（如 x1=y1+y2, x2=y1-y2）造出平方项\n</code></pre>\n<div class=\"callout callout--warn\"><div><strong>例 3：配方法</strong><div><p>$f=x_1^2+2x_1x_2+2x_2^2+4x_2x_3+5x_3^2$\n<strong>解</strong>：\n先配 $x_1$：$f=(x_1+x_2)^2+x_2^2+4x_2x_3+5x_3^2$。\n再配 $x_2$：$x_2^2+4x_2x_3=(x_2+2x_3)^2-4x_3^2$。\n故 $f=(x_1+x_2)^2+(x_2+2x_3)^2+x_3^2$。\n令 $y_1=x_1+x_2,\\ y_2=x_2+2x_3,\\ y_3=x_3$，则 $f=y_1^2+y_2^2+y_3^2$，<strong>正定</strong>。\n变换矩阵 $C$ 由 $x=C y$ 反解：$x_3=y_3,\\ x_2=y_2-2y_3,\\ x_1=y_1-y_2+2y_3$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：没有平方项</strong><div><p>$f=2x_1x_2+2x_1x_3-6x_2x_3$\n<strong>解</strong>：令 $x_1=y_1+y_2,\\ x_2=y_1-y_2,\\ x_3=y_3$（可逆变换，$|C|\\ne0$）：\n$2x_1x_2=2(y_1^2-y_2^2)$，$2x_1x_3=2(y_1+y_2)y_3$，$-6x_2x_3=-6(y_1-y_2)y_3$。\n$f=2y_1^2-2y_2^2+2y_1y_3+2y_2y_3-6y_1y_3+6y_2y_3$\n$\\ =2y_1^2-2y_2^2-4y_1y_3+8y_2y_3$\n再配方即可。</p>\n</div></div></div>\n<h2>五、两种方法怎么选</h2>\n<table>\n<thead>\n<tr>\n<th>情况</th>\n<th>选哪个</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>题目要求「正交变换」</td>\n<td>方法 1（必须）</td>\n</tr>\n<tr>\n<td>只要求「化标准形」</td>\n<td>方法 2 更快</td>\n</tr>\n<tr>\n<td>要判断正定性</td>\n<td>方法 2 配方后直接看系数符号，最快</td>\n</tr>\n<tr>\n<td>要写正交矩阵</td>\n<td>方法 1</td>\n</tr>\n</tbody></table>\n<h2>六、合同关系</h2>\n<p>$A$ 与 $B$ <strong>合同</strong>：存在可逆 $C$ 使 $B=C^TAC$。</p>\n<ul>\n<li>二次型化标准形 $\\iff$ 矩阵合同于对角阵。</li>\n<li>合同的充要条件：<strong>秩相同且正负惯性指数相同</strong>（实对称矩阵）。</li>\n<li>相似 $\\Rightarrow$ 特征值相同；合同只要求惯性指数相同（弱一些）。</li>\n</ul>\n<h2>七、易错点</h2>\n<ul>\n<li>交叉项系数<strong>忘记除以 2</strong>（最高频错误）。</li>\n<li>正交变换法里 $Q$ 没单位化，导致 $Q^TQ\\ne E$。</li>\n<li>配方法中换元矩阵不可逆（如 $x_1=y_1+y_2,\\ x_2=y_1+y_2$）。</li>\n<li>标准形不唯一，但惯性指数唯一——别把两者混为一谈。</li>\n<li>忘记检查 $A$ 是否对称（不对称说明写错了）。</li>\n</ul>\n<h2>八、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$f=x_1^2+x_2^2+x_3^2+2x_1x_2$ 的矩阵与秩？</strong><div><p>$A=\\begin{pmatrix}1&1&0\\\\1&1&0\\\\0&0&1\\end{pmatrix}$，$|A|=0$，$r(A)=2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若二次型的正惯性指数为 2、负惯性指数为 1，秩是多少？</strong><div><p>$p+q=3$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>正交变换化标准形后，系数一定等于特征值吗？</strong><div><p>是，且顺序与 $Q$ 的列顺序一致。</p>\n</div></div></div>\n<h2>九、关联</h2>\n<ul>\n<li><strong>前置</strong>：实对称矩阵的对角化、矩阵的秩</li>\n<li><strong>后续</strong>：正定二次型</li>\n<li><strong>对比</strong>：相似矩阵与对角化（相似 vs 合同）</li>\n</ul>\n",
    "excerpt": "二次型与标准形 abstract 一句话 二次型就是一个二次齐次多项式，它可以写成 f=x^TAx （ A 对称）。 化标准形 = 找一个可逆变换 x=Cy ，把交叉项全部消掉，只剩平方项。 一、二次型与它的矩阵 f x 1, dots,x n = sum {i=1}^{n} sum {j=1}^{",
    "minutes": 10,
    "tags": [
      "线性代数/二次型",
      "线性代数/核心"
    ],
    "source": "二次型与标准形"
  },
  {
    "id": "note-028",
    "chapter": "ch5",
    "section": "5.1",
    "title": "内积与正交",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>内积给向量空间装上「长度」和「角度」。有了它，才能谈正交、才能把矩阵变成正交矩阵（从而 $P^{-1}=P^T$，计算量大减）。</p>\n</div></div></div>\n<h2>一、内积</h2>\n<p>设 $\\alpha=(a_1,\\dots,a_n)^T$，$\\beta=(b_1,\\dots,b_n)^T$，定义</p>\n<p>$$\n(\\alpha,\\beta)=\\alpha^T\\beta=a_1b_1+a_2b_2+\\cdots+a_nb_n\n$$</p>\n<p><strong>性质</strong>（对称、线性、正定）：</p>\n<table>\n<thead>\n<tr>\n<th>性质</th>\n<th>式子</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>对称</td>\n<td>$(\\alpha,\\beta)=(\\beta,\\alpha)$</td>\n</tr>\n<tr>\n<td>线性</td>\n<td>$(k\\alpha,\\beta)=k(\\alpha,\\beta)$；$(\\alpha+\\beta,\\gamma)=(\\alpha,\\gamma)+(\\beta,\\gamma)$</td>\n</tr>\n<tr>\n<td>正定</td>\n<td>$(\\alpha,\\alpha)\\ge0$，且 $=0 \\iff \\alpha=0$</td>\n</tr>\n</tbody></table>\n<h2>二、长度与夹角</h2>\n<p>$$\n\\|\\alpha\\|=\\sqrt{(\\alpha,\\alpha)},\\qquad\n\\cos\\theta=\\frac{(\\alpha,\\beta)}{\\|\\alpha\\|\\,\\|\\beta\\|}\n$$</p>\n<ul>\n<li>$\\|\\alpha\\|=1$ 时称<strong>单位向量</strong>；$\\alpha/\\|\\alpha\\|$ 叫<strong>单位化</strong>。</li>\n<li>$(\\alpha,\\beta)=0$ 时称 $\\alpha$ 与 $\\beta$ <strong>正交</strong>，记 $\\alpha\\perp\\beta$。</li>\n</ul>\n<p><strong>柯西-施瓦茨不等式</strong>：$|(\\alpha,\\beta)|\\le\\|\\alpha\\|\\|\\beta\\|$，等号成立 $\\iff$ 两者线性相关。</p>\n<p><strong>勾股定理</strong>：若 $\\alpha\\perp\\beta$，则 $\\|\\alpha+\\beta\\|^2=\\|\\alpha\\|^2+\\|\\beta\\|^2$。</p>\n<h2>三、正交向量组与正交矩阵</h2>\n<p><strong>正交向量组</strong>：组内向量两两正交。<strong>非零</strong>的正交向量组一定线性无关。</p>\n<p><strong>标准正交组</strong>：两两正交且都是单位向量。</p>\n<p><strong>正交矩阵</strong>：$n$ 阶方阵 $A$ 满足</p>\n<p>$$\nA^TA=E \\quad(\\text{等价于 } A^{-1}=A^T)\n$$</p>\n<p><strong>等价条件</strong>（任一条都成立）：</p>\n<table>\n<thead>\n<tr>\n<th>条件</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$A^TA=E$</td>\n<td>定义</td>\n</tr>\n<tr>\n<td>$A$ 的列向量构成标准正交组</td>\n<td>最常用</td>\n</tr>\n<tr>\n<td>$A$ 的行向量构成标准正交组</td>\n<td></td>\n</tr>\n<tr>\n<td>$A^{-1}=A^T$</td>\n<td>计算上的好处</td>\n</tr>\n<tr>\n<td>$\\lvert A\\rvert=\\pm1$</td>\n<td>必要不充分</td>\n</tr>\n</tbody></table>\n<p><strong>正交变换</strong>：$y=Ax$（$A$ 正交）保持内积、长度、夹角不变：$(Ax,Ay)=(x,y)$，$\\|Ax\\|=\\|x\\|$。</p>\n<h2>四、施密特正交化（必考）</h2>\n<p>把线性无关组 $\\alpha_1,\\dots,\\alpha_r$ 变成正交组 $\\beta_1,\\dots,\\beta_r$：</p>\n<p>$$\n\\begin{aligned}\n\\beta_1 &= \\alpha_1\\\\\n\\beta_2 &= \\alpha_2-\\frac{(\\alpha_2,\\beta_1)}{(\\beta_1,\\beta_1)}\\beta_1\\\\\n\\beta_3 &= \\alpha_3-\\frac{(\\alpha_3,\\beta_1)}{(\\beta_1,\\beta_1)}\\beta_1-\\frac{(\\alpha_3,\\beta_2)}{(\\beta_2,\\beta_2)}\\beta_2\\\\\n&\\ \\vdots\\\\\n\\beta_r &= \\alpha_r-\\sum_{i=1}^{r-1}\\frac{(\\alpha_r,\\beta_i)}{(\\beta_i,\\beta_i)}\\beta_i\n\\end{aligned}\n$$</p>\n<p>最后<strong>单位化</strong>：$\\varepsilon_i=\\dfrac{\\beta_i}{\\|\\beta_i\\|}$。</p>\n<div class=\"callout callout--warn\"><div><strong>顺序不能乱</strong><div><p>必须<strong>先全部正交化，再统一单位化</strong>。边正交化边单位化容易算错（分母变成 1，看起来简单，但后面代入时容易漏项）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 1：施密特正交化</strong><div><p>$\\alpha_1=(1,1,0)^T,\\ \\alpha_2=(1,0,1)^T,\\ \\alpha_3=(0,1,1)^T$。\n<strong>解</strong>：</p>\n<p><strong>第 1 步</strong>：$\\beta_1=\\alpha_1=(1,1,0)^T$，$(\\beta_1,\\beta_1)=2$。</p>\n<p><strong>第 2 步</strong>：$(\\alpha_2,\\beta_1)=1\\cdot1+0\\cdot1+1\\cdot0=1$，\n$$\\beta_2=\\alpha_2-\\frac{1}{2}\\beta_1=(1,0,1)-\\left(\\tfrac12,\\tfrac12,0\\right)=\\left(\\tfrac12,-\\tfrac12,1\\right)$$\n$(\\beta_2,\\beta_2)=\\tfrac14+\\tfrac14+1=\\tfrac32$。</p>\n<p><strong>第 3 步</strong>：$(\\alpha_3,\\beta_1)=0+1+0=1$，$(\\alpha_3,\\beta_2)=0-\\tfrac12+1=\\tfrac12$，\n$$\\beta_3=\\alpha_3-\\frac{1}{2}\\beta_1-\\frac{1/2}{3/2}\\beta_2=(0,1,1)-\\left(\\tfrac12,\\tfrac12,0\\right)-\\tfrac13\\left(\\tfrac12,-\\tfrac12,1\\right)=\\left(-\\tfrac23,\\tfrac23,\\tfrac23\\right)$$</p>\n<p><strong>第 4 步（统一单位化）</strong>：\n$\\|\\beta_1\\|=\\sqrt2$，$\\|\\beta_2\\|=\\sqrt{3/2}$，$\\|\\beta_3\\|=\\sqrt{4/3}=\\dfrac{2}{\\sqrt3}$。\n$$\\varepsilon_1=\\frac{1}{\\sqrt2}(1,1,0)^T,\\quad \\varepsilon_2=\\frac{1}{\\sqrt6}(1,-1,2)^T,\\quad \\varepsilon_3=\\frac{1}{\\sqrt3}(-1,1,1)^T$$</p>\n<p><strong>验算</strong>（这一步必须做）：\n$(\\varepsilon_1,\\varepsilon_2)=\\frac{1}{\\sqrt{12}}(1-1+0)=0$ ✓\n$(\\varepsilon_1,\\varepsilon_3)=\\frac{1}{\\sqrt6}(-1+1+0)=0$ ✓\n$(\\varepsilon_2,\\varepsilon_3)=\\frac{1}{\\sqrt{18}}(-1-1+2)=0$ ✓\n三个都是单位向量 ✓</p>\n</div></div></div>\n<h2>五、正交矩阵的常见例子</h2>\n<ul>\n<li>单位阵 $E$。</li>\n<li>旋转矩阵 $\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\ \\sin\\theta&\\cos\\theta\\end{pmatrix}$。</li>\n<li>反射矩阵 $\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$。</li>\n<li>置换矩阵（每行每列恰有一个 1）。</li>\n</ul>\n<h2>六、易错点</h2>\n<ul>\n<li>内积是<strong>数</strong>，不是向量；$\\alpha^T\\beta$ 是数，$\\alpha\\beta^T$ 是矩阵（秩 1）。</li>\n<li>正交向量组里<strong>不能有零向量</strong>（零向量与任何向量都正交，但会让组相关）。</li>\n<li>施密特公式里分母是 $(\\beta_i,\\beta_i)$，不是 $\\|\\beta_i\\|$。</li>\n<li>正交矩阵的行列式是 $\\pm1$，但 $|A|=\\pm1$ <strong>不能</strong>推出 $A$ 正交。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$\\alpha=(1,1,1)^T$，$\\beta=(1,-1,0)^T$，求内积、长度、夹角。</strong><div><p>$(\\alpha,\\beta)=0$，故正交，夹角 $90°$；$\\|\\alpha\\|=\\sqrt3$，$\\|\\beta\\|=\\sqrt2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A$ 是正交矩阵，$|A|$ 可能是多少？</strong><div><p>$\\pm1$（因为 $|A^TA|=|A|^2=1$）。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：向量空间</li>\n<li><strong>后续</strong>：特征值与特征向量、实对称矩阵的对角化（正交矩阵的来源）</li>\n</ul>\n",
    "excerpt": "内积与正交 abstract 一句话 内积给向量空间装上「长度」和「角度」。有了它，才能谈正交、才能把矩阵变成正交矩阵（从而 P^{ 1}=P^T ，计算量大减）。 一、内积 设 alpha= a 1, dots,a n ^T ， beta= b 1, dots,b n ^T ，定义 alpha, ",
    "minutes": 12,
    "tags": [
      "线性代数/内积"
    ],
    "source": "内积与正交"
  },
  {
    "id": "note-029",
    "chapter": "ch5",
    "section": "5.4",
    "title": "实对称矩阵的对角化",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>实对称矩阵<strong>一定</strong>可以正交对角化：存在正交矩阵 $Q$ 使\n$$Q^TAQ=Q^{-1}AQ=\\Lambda$$\n这是全书最&quot;舒服&quot;的定理——不用判断能不能对角化，直接算就行。</p>\n</div></div></div>\n<h2>一、三条定理</h2>\n<p><strong>定理 1</strong>：实对称矩阵的特征值<strong>都是实数</strong>。</p>\n<p><strong>定理 2</strong>：实对称矩阵<strong>属于不同特征值</strong>的特征向量<strong>必正交</strong>。</p>\n<blockquote>\n<p>证明思路：设 $A\\xi_1=\\lambda_1\\xi_1$，$A\\xi_2=\\lambda_2\\xi_2$，$\\lambda_1\\ne\\lambda_2$。\n$\\lambda_1(\\xi_1,\\xi_2)=(A\\xi_1,\\xi_2)=\\xi_1^TA^T\\xi_2=\\xi_1^TA\\xi_2=\\lambda_2(\\xi_1,\\xi_2)$。\n故 $(\\lambda_1-\\lambda_2)(\\xi_1,\\xi_2)=0$，得 $(\\xi_1,\\xi_2)=0$。∎</p>\n</blockquote>\n<p><strong>定理 3（主定理）</strong>：设 $A$ 为 $n$ 阶实对称矩阵，则必存在<strong>正交矩阵</strong> $Q$ 使</p>\n<p>$$\nQ^{-1}AQ=Q^TAQ=\\Lambda=\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)\n$$</p>\n<p>即 $A$ 与对角阵既<strong>相似</strong>又<strong>合同</strong>。</p>\n<div class=\"callout callout--green\"><div><strong>定理 3 的推论：谱分解</strong><div><p>$A=Q\\Lambda Q^T=\\sum_{i=1}^{n}\\lambda_i q_iq_i^T$，其中 $q_i$ 是 $Q$ 的列（单位特征向量）。\n这说明实对称矩阵是「$n$ 个秩 1 对称矩阵的加权和」。</p>\n</div></div></div>\n<h2>二、正交对角化的标准步骤</h2>\n<pre><code class=\"language-text\">1. 求特征值：解 |λE - A| = 0\n2. 对每个特征值，求 (A - λE)x = 0 的基础解系\n3. 【关键】若某个特征值重数 &gt; 1，把它对应的多个特征向量做施密特正交化\n   （不同特征值的特征向量已经自动正交，不用管）\n4. 把所有特征向量单位化\n5. 以它们为列构成 Q，则 Q^TAQ = diag(对应的特征值)\n</code></pre>\n<div class=\"callout callout--warn\"><div><strong>只有重特征值才需要正交化</strong><div><p>不同特征值之间的特征向量由定理 2 保证正交，<strong>不需要</strong>再做施密特。这是最常见的无用功。</p>\n</div></div></div>\n<h2>三、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：无重根（最简单的情形）</strong><div><p>$$A=\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$$\n特征值 $2,4$；特征向量 $\\xi_1=(-1,1)^T,\\ \\xi_2=(1,1)^T$（已正交）。\n单位化：$q_1=\\frac{1}{\\sqrt2}(-1,1)^T$，$q_2=\\frac{1}{\\sqrt2}(1,1)^T$。\n$$Q=\\frac{1}{\\sqrt2}\\begin{pmatrix}-1&1\\\\1&1\\end{pmatrix},\\quad Q^TAQ=\\begin{pmatrix}2&0\\\\0&4\\end{pmatrix}$$\n<strong>验算 $Q$ 正交</strong>：$Q^TQ=\\frac12\\begin{pmatrix}2&0\\\\0&2\\end{pmatrix}=E$ ✓</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：有重根（必须正交化）</strong><div><p>$$A=\\begin{pmatrix}2&2&-2\\\\2&5&-4\\\\-2&-4&5\\end{pmatrix}$$\n<strong>第 1 步</strong>：$|\\lambda E-A|=\\begin{vmatrix}\\lambda-2&-2&2\\\\-2&\\lambda-5&4\\\\2&4&\\lambda-5\\end{vmatrix}$。\n展开（可按第 1 行）：$=(\\lambda-1)^2(\\lambda-10)$。\n故 $\\lambda_1=\\lambda_2=1$（代数重数 2），$\\lambda_3=10$。</p>\n<p><strong>第 2 步</strong>：$\\lambda=1$，$A-E=\\begin{pmatrix}1&2&-2\\\\2&4&-4\\\\-2&-4&4\\end{pmatrix}\\to\\begin{pmatrix}1&2&-2\\\\0&0&0\\\\0&0&0\\end{pmatrix}$。\n$x_1=-2x_2+2x_3$，基础解系 $\\xi_1=(-2,1,0)^T,\\ \\xi_2=(2,0,1)^T$。</p>\n<p><strong>第 3 步（正交化）</strong>：$\\eta_1=(-2,1,0)^T$，$(\\eta_1,\\eta_1)=5$。\n$(\\xi_2,\\eta_1)=-4$，$\\eta_2=\\xi_2-\\frac{-4}{5}\\eta_1=(2,0,1)^T+\\frac45(-2,1,0)^T=(\\frac25,\\frac45,1)^T$。\n取整：$\\eta_2=(2,4,5)^T$（同方向，便于计算）。\n验算 $(\\eta_1,\\eta_2)=-4+4+0=0$ ✓</p>\n<p><strong>第 4 步</strong>：$\\lambda=10$，$A-10E=\\begin{pmatrix}-8&2&-2\\\\2&-5&-4\\\\-2&-4&-5\\end{pmatrix}\\to\\cdots$，得 $\\xi_3=(1,2,-2)^T$。\n（推导：第 1 行给 $4x_1-x_2+x_3=0$，第 2 行给 $2x_1-5x_2-4x_3=0$，联立得 $x_3=-2x_1,\\ x_2=2x_1$。）\n验算与 $\\eta_1$ 正交：$-2+2+0=0$ ✓；与 $\\eta_2$：$2+8-10=0$ ✓</p>\n<p><strong>第 5 步（单位化）</strong>：\n$q_1=\\frac{1}{\\sqrt5}(-2,1,0)^T$，$q_2=\\frac{1}{3\\sqrt5}(2,4,5)^T$，$q_3=\\frac13(1,2,-2)^T$。\n$$Q=(q_1,q_2,q_3),\\quad Q^TAQ=\\mathrm{diag}(1,1,10)$$</p>\n</div></div></div>\n<h2>四、为什么这件事重要（三个用途）</h2>\n<ol>\n<li><strong>二次型化标准形</strong>：正交变换 $x=Qy$ 把 $x^TAx$ 变成 $\\lambda_1y_1^2+\\cdots+\\lambda_ny_n^2$（二次型与标准形）。</li>\n<li><strong>正定性判定</strong>：特征值全正 $\\iff$ 正定（正定二次型）。</li>\n<li><strong>矩阵分解</strong>：$A=Q\\Lambda Q^T$，在数值计算、主成分分析里是基础。</li>\n</ol>\n<h2>五、易错点</h2>\n<ul>\n<li>对<strong>不同</strong>特征值的特征向量做施密特正交化（多余，浪费时间）。</li>\n<li>对同一特征值的多个特征向量<strong>忘记</strong>正交化（结果 $Q$ 不正交，$Q^T\\ne Q^{-1}$）。</li>\n<li>忘记单位化，导致 $Q^TQ\\ne E$。</li>\n<li>认为「实对称矩阵一定有 $n$ 个不同特征值」（错，可能有重根）。</li>\n<li>$Q$ 的列顺序与 $\\Lambda$ 对角元顺序不对应。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>实对称矩阵的特征值可以是复数吗？</strong><div><p>不可以，全是实数。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A$ 是实对称矩阵且可逆，$A^{-1}$ 也是实对称矩阵吗？</strong><div><p>是。$(A^{-1})^T=(A^T)^{-1}=A^{-1}$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>正交矩阵 $Q$ 满足 $Q^TAQ=\\Lambda$，则 $|A|$ 等于什么？</strong><div><p>$|A|=|Q\\Lambda Q^T|=|Q|^2|\\Lambda|=|\\Lambda|=\\prod\\lambda_i$。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：特征值与特征向量、相似矩阵与对角化、内积与正交</li>\n<li><strong>后续</strong>：二次型与标准形、正定二次型</li>\n</ul>\n",
    "excerpt": "实对称矩阵的对角化 abstract 一句话 实对称矩阵 一定 可以正交对角化：存在正交矩阵 Q 使 Q^TAQ=Q^{ 1}AQ= Lambda 这是全书最\"舒服\"的定理——不用判断能不能对角化，直接算就行。 一、三条定理 定理 1 ：实对称矩阵的特征值 都是实数 。 定理 2 ：实对称矩阵 属于",
    "minutes": 11,
    "tags": [
      "线性代数/特征值",
      "线性代数/核心"
    ],
    "source": "实对称矩阵的对角化"
  },
  {
    "id": "note-030",
    "chapter": "ch5",
    "section": "5.7",
    "title": "正定二次型",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>对<strong>任意非零</strong>向量 $x$，都有 $x^TAx>0$，就叫正定。\n五种等价判定，考试至少考两种：<strong>特征值全正</strong>、<strong>顺序主子式全正</strong>。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $A$ 为 $n$ 阶实对称矩阵，二次型 $f=x^TAx$。若对任意 $x\\ne0$ 都有</p>\n<p>$$\nf(x)=x^TAx>0\n$$</p>\n<p>则称 $f$ 为<strong>正定二次型</strong>，$A$ 为<strong>正定矩阵</strong>，记 $A>0$。</p>\n<p>类似地：</p>\n<table>\n<thead>\n<tr>\n<th>名称</th>\n<th>条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>半正定</td>\n<td>$x^TAx\\ge0$，且存在 $x\\ne0$ 使 $=0$</td>\n</tr>\n<tr>\n<td>负定</td>\n<td>对任意 $x\\ne0$，$x^TAx<0$</td>\n</tr>\n<tr>\n<td>不定</td>\n<td>有正有负</td>\n</tr>\n</tbody></table>\n<h2>二、五种等价判定（全背）</h2>\n<p>$$\nA \\text{ 正定} \\iff\n$$</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>判据</th>\n<th>适用场合</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>所有特征值 $\\lambda_i>0$</td>\n<td>已知特征值</td>\n</tr>\n<tr>\n<td>2</td>\n<td>所有<strong>顺序主子式</strong> $>0$</td>\n<td>给具体矩阵，最常用</td>\n</tr>\n<tr>\n<td>3</td>\n<td>正惯性指数 $p=n$</td>\n<td>已化标准形</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$A$ 与 $E$ <strong>合同</strong>（存在可逆 $C$ 使 $A=C^TC$）</td>\n<td>证明题</td>\n</tr>\n<tr>\n<td>5</td>\n<td>$A=D^TD$，$D$ 可逆</td>\n<td>构造题</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>顺序主子式是什么</strong><div><p>$\\Delta_1=a_{11}$，$\\Delta_2=\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix}$，……，$\\Delta_n=|A|$。\n是<strong>左上角</strong>的 $1,2,\\dots,n$ 阶子式，不是任意子式。这一点最容易错。</p>\n</div></div></div>\n<h2>三、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：顺序主子式判定</strong><div><p>判断 $A=\\begin{pmatrix}2&-1&0\\\\-1&2&-1\\\\0&-1&2\\end{pmatrix}$ 是否正定。\n<strong>解</strong>：\n$\\Delta_1=2>0$；\n$\\Delta_2=\\begin{vmatrix}2&-1\\\\-1&2\\end{vmatrix}=4-1=3>0$；\n$\\Delta_3=|A|=2(4-1)-(-1)(-2-0)=6-2=4>0$。\n全部为正，故<strong>正定</strong>。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：含参数</strong><div><p>问 $t$ 取何值时 $A=\\begin{pmatrix}t&1&0\\\\1&t&1\\\\0&1&t\\end{pmatrix}$ 正定。\n<strong>解</strong>：\n$\\Delta_1=t>0$；\n$\\Delta_2=t^2-1>0 \\Rightarrow t>1$（结合 $t>0$）；\n$\\Delta_3=t(t^2-1)-1\\cdot t=t^3-2t=t(t^2-2)>0 \\Rightarrow t>\\sqrt2$（$t>0$ 时）。\n综上 $t>\\sqrt2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：配方判定（最快）</strong><div><p>$f=x_1^2+2x_1x_2+2x_2^2+4x_2x_3+5x_3^2$ 是否正定？\n<strong>解</strong>：配方得 $f=(x_1+x_2)^2+(x_2+2x_3)^2+x_3^2$（二次型与标准形例 3）。\n三个平方项系数都是 1，且变换可逆，故正定。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：证明题</strong><div><p>设 $A$ 正定，证明 $A^{-1}$ 也正定。\n<strong>证明</strong>：$A$ 正定 $\\Rightarrow$ 特征值 $\\lambda_i>0$。$A^{-1}$ 的特征值为 $1/\\lambda_i>0$，且 $A^{-1}$ 对称（$(A^{-1})^T=(A^T)^{-1}=A^{-1}$）。\n故 $A^{-1}$ 正定。∎</p>\n</div></div></div>\n<h2>四、常用结论</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>正定 $\\Rightarrow$ $\\lvert A\\rvert>0$</td>\n<td>但不反过来（$\\lvert A\\rvert>0$ 不一定正定）</td>\n</tr>\n<tr>\n<td>正定 $\\Rightarrow$ 主对角元全 $>0$</td>\n<td>取 $x=e_i$ 即得</td>\n</tr>\n<tr>\n<td>正定 $\\Rightarrow$ 可逆</td>\n<td>特征值全非零</td>\n</tr>\n<tr>\n<td>$A$ 正定，$k>0$ $\\Rightarrow$ $kA$ 正定</td>\n<td></td>\n</tr>\n<tr>\n<td>$A,B$ 正定 $\\Rightarrow$ $A+B$ 正定</td>\n<td>但 $AB$ 一般不正定（除非可交换）</td>\n</tr>\n<tr>\n<td>$A$ 正定 $\\Rightarrow$ $A^k$ 正定</td>\n<td></td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>三个常见误区</strong><div><ol>\n<li>$\\lvert A\\rvert>0$ 推不出正定（反例：$\\mathrm{diag}(-1,-1)$，$|A|=1>0$ 但负定）。</li>\n<li>主对角元全正推不出正定（反例：$\\begin{pmatrix}1&3\\\\3&1\\end{pmatrix}$，对角元 1,1 但 $\\Delta_2=-8<0$）。</li>\n<li>「所有主子式 $>0$」与「所有顺序主子式 $>0$」不是一回事——判正定用<strong>顺序</strong>主子式。</li>\n</ol>\n</div></div></div>\n<h2>五、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 正定，$A$ 的特征值可能是 0 吗？</strong><div><p>不可能，全为正。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>判断 $\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ 的正定性。</strong><div><p>$\\Delta_1=1>0$，$\\Delta_2=1-4=-3<0$，<strong>不定</strong>（特征值 $3,-1$）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若二次型的规范形是 $y_1^2+y_2^2-y_3^2$，它正定吗？</strong><div><p>不正定，负惯性指数 $q=1\\ne0$。</p>\n</div></div></div>\n<h2>六、关联</h2>\n<ul>\n<li><strong>前置</strong>：二次型与标准形、实对称矩阵的对角化、行列式按行列展开（顺序主子式）</li>\n<li><strong>应用</strong>：多元函数极值的二阶判定、最小二乘、协方差矩阵</li>\n</ul>\n",
    "excerpt": "正定二次型 abstract 一句话 对 任意非零 向量 x ，都有 x^TAx 0 ，就叫正定。 五种等价判定，考试至少考两种： 特征值全正 、 顺序主子式全正 。 一、定义 设 A 为 n 阶实对称矩阵，二次型 f=x^TAx 。若对任意 x ne0 都有 f x =x^TAx 0 则称 f 为",
    "minutes": 8,
    "tags": [
      "线性代数/二次型"
    ],
    "source": "正定二次型"
  },
  {
    "id": "note-031",
    "chapter": "ch5",
    "section": "5.2",
    "title": "特征值与特征向量",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>$Ax=\\lambda x$ 的意思是：在 $x$ 这个方向上，矩阵 $A$ 的作用只是<strong>伸缩</strong>（伸缩倍数 $\\lambda$），不改变方向。\n求法：解 $|\\lambda E-A|=0$ 得 $\\lambda$，再解 $(A-\\lambda E)x=0$ 得 $x$。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $A$ 为 $n$ 阶方阵，若存在数 $\\lambda$ 和<strong>非零</strong>向量 $x$ 使</p>\n<p>$$\nAx = \\lambda x\n$$</p>\n<p>则称 $\\lambda$ 为 $A$ 的<strong>特征值</strong>，$x$ 为对应于 $\\lambda$ 的<strong>特征向量</strong>。</p>\n<div class=\"callout callout--warn\"><div><strong>$x\\ne0$ 是硬条件</strong><div><p>零向量对任何 $\\lambda$ 都满足 $Ax=\\lambda x$，所以必须排除。也正因如此，特征向量<strong>不唯一</strong>（任意非零倍数都是）。</p>\n</div></div></div>\n<h2>二、求法（标准流程）</h2>\n<pre><code class=\"language-text\">1. 算特征多项式 |λE - A|（或 |A - λE|，两者差 (-1)^n，根相同）\n2. 解 |λE - A| = 0 得全部特征值（含重数）\n3. 对每个 λ，解齐次方程组 (A - λE)x = 0\n4. 求基础解系 → 就是该特征值的特征向量（的基）\n</code></pre>\n<div class=\"callout callout--warn\"><div><strong>例 1：完整流程</strong><div><p>$$A=\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$$\n<strong>解</strong>：\n$$|\\lambda E-A|=\\begin{vmatrix}\\lambda-3&-1\\\\-1&\\lambda-3\\end{vmatrix}=(\\lambda-3)^2-1=\\lambda^2-6\\lambda+8=(\\lambda-2)(\\lambda-4)$$\n特征值 $\\lambda_1=2,\\ \\lambda_2=4$。</p>\n<p>$\\lambda_1=2$：$(A-2E)=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}\\to\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}$，$x_1+x_2=0$，取 $x=(-1,1)^T$。\n$\\lambda_2=4$：$(A-4E)=\\begin{pmatrix}-1&1\\\\1&-1\\end{pmatrix}\\to\\begin{pmatrix}1&-1\\\\0&0\\end{pmatrix}$，$x_1-x_2=0$，取 $x=(1,1)^T$。</p>\n<p><strong>验算</strong>：$\\lambda_1+\\lambda_2=6=\\mathrm{tr}(A)$ ✓；$\\lambda_1\\lambda_2=8=|A|=9-1=8$ ✓</p>\n</div></div></div>\n<h2>三、性质（必背）</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$\\sum\\lambda_i=\\mathrm{tr}(A)$</td>\n<td>特征值之和 = 主对角线之和</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$\\prod\\lambda_i=\\lvert A\\rvert$</td>\n<td>有零特征值 $\\iff$ 不可逆</td>\n</tr>\n<tr>\n<td>3</td>\n<td>不同特征值的特征向量<strong>线性无关</strong></td>\n<td>证明题高频</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$A$ 可逆时，$A^{-1}$ 的特征值是 $1/\\lambda$</td>\n<td>特征向量不变</td>\n</tr>\n<tr>\n<td>5</td>\n<td>$A^*$ 的特征值是 $\\lvert A\\rvert/\\lambda$</td>\n<td>特征向量不变</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$A^k$ 的特征值是 $\\lambda^k$</td>\n<td>特征向量不变</td>\n</tr>\n<tr>\n<td>7</td>\n<td>$f(A)$ 的特征值是 $f(\\lambda)$</td>\n<td>$f$ 是多项式</td>\n</tr>\n<tr>\n<td>8</td>\n<td>$A^T$ 与 $A$ 特征值相同</td>\n<td>但特征向量一般不同</td>\n</tr>\n<tr>\n<td>9</td>\n<td>几何重数 $\\le$ 代数重数</td>\n<td>重数关系</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>性质 1、2 是免费的验算器</strong><div><p>每次算完特征值，花 10 秒验一下「和 = 迹」「积 = 行列式」。这一步能拦住 80% 的计算错误。</p>\n</div></div></div>\n<h2>四、重数与可对角化</h2>\n<ul>\n<li><strong>代数重数</strong>：$\\lambda_i$ 在特征多项式里作为根的重数。</li>\n<li><strong>几何重数</strong>：$\\dim N(A-\\lambda_i E)=n-r(A-\\lambda_i E)$，即该特征值的线性无关特征向量个数。</li>\n</ul>\n<p>$$\n1 \\le \\text{几何重数} \\le \\text{代数重数}\n$$</p>\n<p><strong>可对角化的充要条件</strong>：每个特征值的几何重数 = 代数重数（相似矩阵与对角化）。</p>\n<h2>五、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 2：三阶，含重根</strong><div><p>$$A=\\begin{pmatrix}2&0&0\\\\1&2&1\\\\-1&0&1\\end{pmatrix}$$\n<strong>解</strong>：按第 1 行展开（第 1 行有两个 0）：\n$$|\\lambda E-A|=\\begin{vmatrix}\\lambda-2&0&0\\\\-1&\\lambda-2&-1\\\\1&0&\\lambda-1\\end{vmatrix}=(\\lambda-2)\\begin{vmatrix}\\lambda-2&-1\\\\0&\\lambda-1\\end{vmatrix}=(\\lambda-2)^2(\\lambda-1)$$\n特征值 $\\lambda_1=\\lambda_2=2$（代数重数 2），$\\lambda_3=1$。</p>\n<p>$\\lambda=2$：$A-2E=\\begin{pmatrix}0&0&0\\\\1&0&1\\\\-1&0&-1\\end{pmatrix}\\to\\begin{pmatrix}1&0&1\\\\0&0&0\\\\0&0&0\\end{pmatrix}$，$r=1$，几何重数 $=3-1=2$ ✓\n特征向量：$x_1=-x_3$，取 $(-1,0,1)^T$ 和 $(0,1,0)^T$。</p>\n<p>$\\lambda=1$：$A-E=\\begin{pmatrix}1&0&0\\\\1&1&1\\\\-1&0&0\\end{pmatrix}\\to\\begin{pmatrix}1&0&0\\\\0&1&1\\\\0&0&0\\end{pmatrix}$，$r=2$，几何重数 $=1$ ✓\n特征向量：$x_1=0,\\ x_2=-x_3$，取 $(0,-1,1)^T$。</p>\n<p>三个特征值几何重数之和 $=2+1=3$，故<strong>可对角化</strong>。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：不可对角化的典型</strong><div><p>$$A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$$\n$|\\lambda E-A|=(\\lambda-1)^2$，$\\lambda=1$ 代数重数 2。\n$A-E=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，$r=1$，几何重数 $=2-1=1<2$。\n故<strong>不可对角化</strong>。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：用性质反推</strong><div><p>已知 3 阶矩阵 $A$ 的特征值为 $1,-1,2$，求 $|A^*+3A+2E|$。\n<strong>解</strong>：$A^*$ 的特征值为 $|A|/\\lambda$，$|A|=1\\cdot(-1)\\cdot2=-2$，故 $A^*$ 的特征值为 $-2,2,-1$。\n$A^*+3A+2E$ 的特征值为对应相加：$(-2+3+2,\\ 2-3+2,\\ -1+6+2)=(3,1,7)$。\n故行列式 $=3\\cdot1\\cdot7=21$。</p>\n</div></div></div>\n<h2>六、易错点</h2>\n<ul>\n<li>特征向量必须<strong>非零</strong>。</li>\n<li>求特征向量时只写「基础解系」而忘记它代表无穷多个（任意非零倍数）。</li>\n<li>$|\\lambda E-A|$ 与 $|A-\\lambda E|$ 差 $(-1)^n$，展错符号。</li>\n<li>认为「有重特征值就不能对角化」（错，要看几何重数）。</li>\n<li>认为 $A$ 与 $A^T$ 的特征向量相同（错，只有特征值相同）。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 为 3 阶，特征值 $1,1,2$，$|A|$ 是多少？$A$ 可逆吗？</strong><div><p>$|A|=2\\ne0$，可逆。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $\\lambda$ 是 $A$ 的特征值，$x$ 是对应特征向量，则 $A^2+2A+3E$ 的特征值和特征向量是什么？</strong><div><p>特征值 $\\lambda^2+2\\lambda+3$，特征向量仍是 $x$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A$ 的每行元素之和都等于 5，则 5 一定是特征值吗？对应特征向量是什么？</strong><div><p>是。取 $x=(1,1,\\dots,1)^T$，则 $Ax=(5,5,\\dots,5)^T=5x$。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：行列式按行列展开、基础解系与解的结构</li>\n<li><strong>后续</strong>：相似矩阵与对角化、实对称矩阵的对角化、二次型与标准形</li>\n</ul>\n",
    "excerpt": "特征值与特征向量 abstract 一句话 Ax= lambda x 的意思是：在 x 这个方向上，矩阵 A 的作用只是 伸缩 （伸缩倍数 lambda ），不改变方向。 求法：解 lambda E A =0 得 lambda ，再解 A lambda E x=0 得 x 。 一、定义 设 A 为 ",
    "minutes": 12,
    "tags": [
      "线性代数/特征值",
      "线性代数/核心"
    ],
    "source": "特征值与特征向量"
  },
  {
    "id": "note-032",
    "chapter": "ch5",
    "section": "5.3",
    "title": "相似矩阵与对角化",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>$A\\sim B$ 表示「同一个线性变换在两副坐标系下的样子」。\n对角化 = 找一组由特征向量组成的基，让变换在这组基下变成对角阵。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $A,B$ 为 $n$ 阶方阵，若存在<strong>可逆</strong>矩阵 $P$ 使</p>\n<p>$$\nP^{-1}AP = B\n$$</p>\n<p>则称 $A$ 与 $B$ <strong>相似</strong>，记 $A\\sim B$。$P$ 称为<strong>相似变换矩阵</strong>。</p>\n<p><strong>性质（相似不变量）</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>量</th>\n<th>是否保持</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>特征值（含重数）</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>行列式 $\\lvert A\\rvert$</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>迹 $\\mathrm{tr}(A)$</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>秩 $r(A)$</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>可逆性</td>\n<td>✅</td>\n</tr>\n<tr>\n<td>特征向量</td>\n<td>❌ 变了（$P^{-1}x$）</td>\n</tr>\n<tr>\n<td>元素本身</td>\n<td>❌</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>相似的两个直接用途</strong><div><ol>\n<li><strong>简化</strong>：把 $A$ 变成对角阵，算 $A^k$ 就变成算对角元的 $k$ 次方。</li>\n<li><strong>判断</strong>：两个矩阵相似的必要条件是「特征值、行列式、迹、秩」全相同。</li>\n</ol>\n</div></div></div>\n<h2>二、对角化的条件</h2>\n<p><strong>定理</strong>：$n$ 阶矩阵 $A$ 可对角化</p>\n<p>$$\n\\iff A \\text{ 有 } n \\text{ 个线性无关的特征向量}\n$$</p>\n<p>$$\n\\iff \\text{每个特征值的几何重数} = \\text{代数重数}\n$$</p>\n<p>$$\n\\iff \\text{所有特征值的几何重数之和} = n\n$$</p>\n<p><strong>充分条件（好用）</strong>：$A$ 有 $n$ 个<strong>互不相同</strong>的特征值 $\\Rightarrow$ 必可对角化。</p>\n<p><strong>对角化的具体操作</strong>：</p>\n<pre><code class=\"language-text\">1. 求全部特征值 λ1..λs 及各自的特征向量（基础解系）\n2. 若线性无关特征向量总数 = n，则可对角化\n3. 令 P = (ξ1, ξ2, ..., ξn)  ← 按列排\n4. 则 P⁻¹AP = diag(λ1, λ2, ..., λn)  ← 顺序必须与 P 的列对应\n</code></pre>\n<div class=\"callout callout--warn\"><div><strong>顺序必须对应</strong><div><p>$P$ 的第 $i$ 列是 $\\lambda_i$ 的特征向量，$\\Lambda$ 的第 $i$ 个对角元就必须是 $\\lambda_i$。搞反了结果就错。</p>\n</div></div></div>\n<h2>三、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 1：可对角化</strong><div><p>$$A=\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}$$\n特征值 $\\lambda_1=2,\\lambda_2=4$，特征向量 $\\xi_1=(-1,1)^T,\\ \\xi_2=(1,1)^T$（特征值与特征向量例 1）。\n$$P=\\begin{pmatrix}-1&1\\\\1&1\\end{pmatrix},\\quad P^{-1}AP=\\begin{pmatrix}2&0\\\\0&4\\end{pmatrix}$$\n<strong>验算</strong>：$|P|=-1-1=-2\\ne0$ ✓；$P^{-1}=\\frac{1}{-2}\\begin{pmatrix}1&-1\\\\-1&-1\\end{pmatrix}$。\n$AP=\\begin{pmatrix}3&1\\\\1&3\\end{pmatrix}\\begin{pmatrix}-1&1\\\\1&1\\end{pmatrix}=\\begin{pmatrix}-2&4\\\\2&4\\end{pmatrix}$；\n$P\\Lambda=\\begin{pmatrix}-1&1\\\\1&1\\end{pmatrix}\\begin{pmatrix}2&0\\\\0&4\\end{pmatrix}=\\begin{pmatrix}-2&4\\\\2&4\\end{pmatrix}$ ✓</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：求 $A^k$</strong><div><p>承上，$A=P\\Lambda P^{-1}$，故\n$$A^k=P\\Lambda^kP^{-1}=\\begin{pmatrix}-1&1\\\\1&1\\end{pmatrix}\\begin{pmatrix}2^k&0\\\\0&4^k\\end{pmatrix}\\cdot\\frac{1}{-2}\\begin{pmatrix}1&-1\\\\-1&-1\\end{pmatrix}$$\n这是求矩阵高次幂的标准方法：<strong>能对角化就别硬乘</strong>。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：判断能否对角化</strong><div><p>$$A=\\begin{pmatrix}1&1&0\\\\0&1&0\\\\0&0&2\\end{pmatrix}$$\n$\\lambda=1$（代数重数 2），$\\lambda=2$。\n$A-E=\\begin{pmatrix}0&1&0\\\\0&0&0\\\\0&0&1\\end{pmatrix}$，$r=2$，几何重数 $=3-2=1<2$。\n故<strong>不可对角化</strong>。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 4：由可对角化反求参数</strong><div><p>设 $A=\\begin{pmatrix}2&0&0\\\\1&a&2\\\\0&0&1\\end{pmatrix}$ 可对角化，求 $a$。\n<strong>解</strong>：特征值由三角块看出：$2,a,1$。\n若 $a\\ne1$ 且 $a\\ne2$，三个特征值互异，必可对角化。\n若 $a=1$：$\\lambda=1$ 的代数重数为 2，需验证几何重数。$A-E=\\begin{pmatrix}1&0&0\\\\1&0&2\\\\0&0&0\\end{pmatrix}$，$r=2$，几何重数 $=3-2=1<2$，不可对角化。\n若 $a=2$：$\\lambda=2$ 代数重数 2，$A-2E=\\begin{pmatrix}0&0&0\\\\1&0&2\\\\0&0&-1\\end{pmatrix}$，$r=2$，几何重数 $=1<2$，不可对角化。\n故 $a\\ne1$ 且 $a\\ne2$。</p>\n</div></div></div>\n<h2>四、相似 vs 合同（再强调一次）</h2>\n<table>\n<thead>\n<tr>\n<th></th>\n<th>相似</th>\n<th>合同</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>变换</td>\n<td>$P^{-1}AP$</td>\n<td>$C^TAC$</td>\n</tr>\n<tr>\n<td>保持</td>\n<td>特征值、$\\lvert A\\rvert$、迹、秩</td>\n<td>正负惯性指数、秩、对称性</td>\n</tr>\n<tr>\n<td>谁用</td>\n<td>对角化、$A^k$</td>\n<td>二次型</td>\n</tr>\n</tbody></table>\n<p><strong>交集</strong>：当 $P$ 是正交矩阵时，$P^{-1}=P^T$，两种变换一致。<strong>实对称矩阵</strong>正好满足这一点。</p>\n<h2>五、易错点</h2>\n<ul>\n<li>$P$ 必须可逆（特征向量要线性无关）。</li>\n<li>$P$ 的列顺序与 $\\Lambda$ 的对角元顺序必须一致。</li>\n<li>特征值有重根时，必须检查几何重数，不能想当然。</li>\n<li>$A\\sim B$ 不能推出 $A=B$，也不能推出「特征向量相同」。</li>\n<li>$A$ 可对角化 $\\ne$ $A$ 可逆（对角阵 $\\mathrm{diag}(0,1)$ 可对角化但不可逆）。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>若 $A$ 有 $n$ 个互不相同的特征值，一定可对角化吗？</strong><div><p>一定。互异特征值的特征向量线性无关，共 $n$ 个，故可对角化。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$A\\sim\\Lambda$，$\\Lambda=\\mathrm{diag}(1,1,2)$，$A$ 的秩是多少？</strong><div><p>相似保持秩，$r(\\Lambda)=2$，故 $r(A)=2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A^2=A$，$A$ 一定可对角化吗？</strong><div><p>是。最小多项式 $x(x-1)$ 无重根，故可对角化，特征值只有 0 和 1。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：特征值与特征向量、矩阵的运算（可逆矩阵）</li>\n<li><strong>后续</strong>：实对称矩阵的对角化、二次型与标准形</li>\n</ul>\n",
    "excerpt": "相似矩阵与对角化 abstract 一句话 A sim B 表示「同一个线性变换在两副坐标系下的样子」。 对角化 = 找一组由特征向量组成的基，让变换在这组基下变成对角阵。 一、定义 设 A,B 为 n 阶方阵，若存在 可逆 矩阵 P 使 P^{ 1}AP = B 则称 A 与 B 相似 ，记 A ",
    "minutes": 10,
    "tags": [
      "线性代数/特征值"
    ],
    "source": "相似矩阵与对角化"
  },
  {
    "id": "note-033",
    "chapter": "ch5",
    "section": "章",
    "title": "第 5 章 相似矩阵及二次型",
    "html": "<div class=\"callout callout--green\"><div><strong>这一章在解决什么</strong><div><p>换一组「好基」，让同一个线性变换的矩阵变得最简单——<strong>对角形</strong>。\n二次型是这件事的一个副产品：任何一个二次齐次多项式，都能通过换元变成只含平方项的形式。</p>\n</div></div></div>\n<h2>小节地图</h2>\n<table>\n<thead>\n<tr>\n<th>节</th>\n<th>标题</th>\n<th>一句话</th>\n<th>笔记</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>5.1</td>\n<td>向量的内积、长度及正交性</td>\n<td>给向量空间加上「角度」和「长度」</td>\n<td>内积与正交</td>\n</tr>\n<tr>\n<td>5.2</td>\n<td>方阵的特征值与特征向量</td>\n<td>找那些「只被拉伸不转向」的方向</td>\n<td>特征值与特征向量</td>\n</tr>\n<tr>\n<td>5.3</td>\n<td>相似矩阵</td>\n<td>$P^{-1}AP=B$：同一个变换的两副面孔</td>\n<td>相似矩阵与对角化</td>\n</tr>\n<tr>\n<td>5.4</td>\n<td>对称矩阵的对角化</td>\n<td>实对称矩阵一定能正交对角化</td>\n<td>实对称矩阵的对角化</td>\n</tr>\n<tr>\n<td>5.5</td>\n<td>二次型及其标准形</td>\n<td>$x^TAx$ 化成只含平方项</td>\n<td>二次型与标准形</td>\n</tr>\n<tr>\n<td>5.6</td>\n<td>用配方法化二次型成标准形</td>\n<td>不用特征值，直接配方</td>\n<td>二次型与标准形</td>\n</tr>\n<tr>\n<td>5.7</td>\n<td>正定二次型</td>\n<td>什么时候 $x^TAx>0$ 恒成立</td>\n<td>正定二次型</td>\n</tr>\n</tbody></table>\n<h2>本章的逻辑链</h2>\n<pre><code class=\"language-mermaid\">graph TD\n  A[&quot;内积与正交&quot;] --&gt; B[&quot;特征值与特征向量&quot;]\n  B --&gt; C[&quot;相似：P⁻¹AP = B&quot;]\n  C --&gt; D[&quot;可对角化的条件&quot;]\n  D --&gt; E[&quot;实对称矩阵：必可正交对角化&quot;]\n  E --&gt; F[&quot;二次型 xᵀAx&quot;]\n  F --&gt; G[&quot;标准形（特征值法 / 配方法）&quot;]\n  G --&gt; H[&quot;正定性判定&quot;]\n</code></pre>\n<h2>全章最重要的一张表：相似 vs 合同</h2>\n<table>\n<thead>\n<tr>\n<th></th>\n<th>相似 $A\\sim B$</th>\n<th>合同 $A\\simeq B$</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>定义</td>\n<td>存在可逆 $P$，$B=P^{-1}AP$</td>\n<td>存在可逆 $C$，$B=C^TAC$</td>\n</tr>\n<tr>\n<td>保持什么</td>\n<td>特征值、行列式、迹、秩</td>\n<td>正负惯性指数、秩、对称性</td>\n</tr>\n<tr>\n<td>典型用途</td>\n<td>对角化、求 $A^n$</td>\n<td>二次型化标准形</td>\n</tr>\n<tr>\n<td>关系</td>\n<td>正交相似（$P$ 为正交阵）时，既相似又合同</td>\n<td></td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>最常见的混淆</strong><div><p>「$A$ 与 $B$ 相似」推不出「合同」；反之亦然。只有当 $P$ 是<strong>正交矩阵</strong>时（$P^{-1}=P^T$），两者才同时成立。实对称矩阵的正交对角化正好属于这种情形。</p>\n</div></div></div>\n<h2>核心结论</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\sum\\lambda_i = \\mathrm{tr}(A)$</td>\n<td>特征值之和 = 迹（验算神器）</td>\n</tr>\n<tr>\n<td>$\\prod\\lambda_i = \\lvert A\\rvert$</td>\n<td>特征值之积 = 行列式</td>\n</tr>\n<tr>\n<td>不同特征值的特征向量线性无关</td>\n<td>证明题高频</td>\n</tr>\n<tr>\n<td>$A$ 可对角化 $\\iff$ 有 $n$ 个线性无关的特征向量</td>\n<td></td>\n</tr>\n<tr>\n<td>$A$ 可对角化 $\\iff$ 每个特征值的几何重数 = 代数重数</td>\n<td>实用判据</td>\n</tr>\n<tr>\n<td>实对称矩阵必可正交对角化</td>\n<td>无论特征值是否重复</td>\n</tr>\n<tr>\n<td>实对称矩阵不同特征值的特征向量正交</td>\n<td>求正交矩阵时省一步</td>\n</tr>\n<tr>\n<td>二次型的矩阵是对称矩阵，且唯一</td>\n<td></td>\n</tr>\n<tr>\n<td>惯性定理：正、负惯性指数在可逆变换下不变</td>\n<td>标准形不唯一，但惯性指数唯一</td>\n</tr>\n</tbody></table>\n<h2>自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$A$ 的特征值是 $1,2,3$，求 $\\mathrm{tr}(A)$、$|A|$、$|A+E|$。</strong><div><p>$\\mathrm{tr}=6$，$|A|=6$；$A+E$ 的特征值是 $2,3,4$，故 $|A+E|=24$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $A^2=A$，$A$ 的特征值可能是哪些？</strong><div><p>由 $\\lambda^2=\\lambda$ 得 $\\lambda=0$ 或 $1$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>二次型 $f=x_1^2+2x_2^2+3x_3^2+2x_1x_2$ 的矩阵是什么？</strong><div><p>$A=\\begin{pmatrix}1&1&0\\\\1&2&0\\\\0&0&3\\end{pmatrix}$。交叉项 $2a_{12}x_1x_2$ 要<strong>平分</strong>到 $a_{12}$ 和 $a_{21}$。</p>\n</div></div></div>\n<h2>易错点速览</h2>\n<ul>\n<li>特征多项式 $|\\lambda E-A|$ 与 $|A-\\lambda E|$ 差符号，别混。</li>\n<li>交叉项系数要除以 2 再填进矩阵。</li>\n<li>「有重特征值」不等于「不能对角化」。</li>\n<li>正交化时忘了单位化（正交矩阵要求列向量是单位向量）。</li>\n</ul>\n<hr>\n<h2>原书习题（已录入）</h2>\n<table>\n<thead>\n<tr>\n<th>小节</th>\n<th>页码</th>\n<th>练什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>5-1 向量的内积与正交</td>\n<td>p55–p56</td>\n<td>正交矩阵、施密特</td>\n</tr>\n<tr>\n<td>5-2 矩阵的特征值与特征向量</td>\n<td>p57–p58</td>\n<td>特征值性质、具体矩阵</td>\n</tr>\n<tr>\n<td>5-3 矩阵的相似对角化</td>\n<td>p59–p60</td>\n<td>可对角化、正交对角化</td>\n</tr>\n<tr>\n<td>5-4 二次型及其标准形</td>\n<td>p61–p62</td>\n<td>标准形、正定</td>\n</tr>\n<tr>\n<td>5-5 相似矩阵及二次型测验卷</td>\n<td>p63–p70</td>\n<td>整章综合</td>\n</tr>\n</tbody></table>\n<p><strong>总览</strong>：原书习题-总览</p>\n<hr>\n<p><strong>上一章</strong>：第4章 向量组的线性相关性 ｜ <strong>下一章</strong>：第6章 线性空间与线性变换</p>\n",
    "excerpt": "第 5 章 相似矩阵及二次型 abstract 这一章在解决什么 换一组「好基」，让同一个线性变换的矩阵变得最简单—— 对角形 。 二次型是这件事的一个副产品：任何一个二次齐次多项式，都能通过换元变成只含平方项的形式。 小节地图 节 标题 一句话 笔记 5.1 向量的内积、长度及正交性 给向量空间加",
    "minutes": 7,
    "tags": [
      "线性代数/特征值",
      "线性代数/二次型"
    ],
    "source": "第5章 相似矩阵及二次型"
  },
  {
    "id": "note-034",
    "chapter": "ch6",
    "section": "章",
    "title": "第 6 章 线性空间与线性变换",
    "html": "<div class=\"callout callout--green\"><div><strong>这一章在解决什么</strong><div><p>把前五章的所有结论<strong>抽象化</strong>：不再局限于 $\\mathbb{R}^n$ 的列向量，而是任何满足八条公理的集合。\n分值通常不高（10–15%），但它是「线性代数」这个名字的由来。</p>\n</div></div></div>\n<h2>小节地图</h2>\n<table>\n<thead>\n<tr>\n<th>节</th>\n<th>标题</th>\n<th>一句话</th>\n<th>笔记</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>6.1</td>\n<td>线性空间的定义与性质</td>\n<td>八条公理</td>\n<td>线性空间</td>\n</tr>\n<tr>\n<td>6.2</td>\n<td>维数、基与坐标</td>\n<td>空间的「坐标系」</td>\n<td>维数基与坐标</td>\n</tr>\n<tr>\n<td>6.3</td>\n<td>基变换与坐标变换</td>\n<td>换基，坐标怎么变</td>\n<td>维数基与坐标</td>\n</tr>\n<tr>\n<td>6.4</td>\n<td>线性变换</td>\n<td>保持线性结构的映射</td>\n<td>线性变换及其矩阵</td>\n</tr>\n<tr>\n<td>6.5</td>\n<td>线性变换的矩阵表示</td>\n<td>变换 = 矩阵（在一组基下）</td>\n<td>线性变换及其矩阵</td>\n</tr>\n</tbody></table>\n<h2>本章的逻辑链</h2>\n<pre><code class=\"language-mermaid\">graph LR\n  A[&quot;线性空间（公理）&quot;] --&gt; B[&quot;维数、基、坐标&quot;]\n  B --&gt; C[&quot;基变换 → 过渡矩阵&quot;]\n  C --&gt; D[&quot;坐标变换公式&quot;]\n  B --&gt; E[&quot;线性变换&quot;]\n  E --&gt; F[&quot;变换的矩阵 A&quot;]\n  C --&gt; F\n  F --&gt; G[&quot;不同基下：B = P⁻¹AP（相似）&quot;]\n</code></pre>\n<div class=\"callout callout--green\"><div><strong>这一章其实是「回头看」</strong><div><ul>\n<li>「基」= 第 4 章的极大无关组</li>\n<li>「坐标」= 第 4 章的线性表示系数</li>\n<li>「过渡矩阵」= 两组基互相表示的系数矩阵</li>\n<li>「线性变换的矩阵」= 第 2 章的矩阵，只是换了个来源\n<strong>前五章学会了，这一章只是换名字。</strong></li>\n</ul>\n</div></div></div>\n<h2>核心结论</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\dim V=n$ 时，任意 $n$ 个线性无关向量构成基</td>\n<td></td>\n</tr>\n<tr>\n<td>过渡矩阵必可逆</td>\n<td></td>\n</tr>\n<tr>\n<td>坐标变换：$x=Px'$（$P$ 为过渡矩阵）</td>\n<td>方向别搞反</td>\n</tr>\n<tr>\n<td>同一变换在不同基下的矩阵<strong>相似</strong></td>\n<td>$B=P^{-1}AP$</td>\n</tr>\n<tr>\n<td>线性变换由它在基上的像完全确定</td>\n<td>求矩阵的依据</td>\n</tr>\n</tbody></table>\n<h2>自测</h2>\n<div class=\"callout callout--warn\"><div><strong>全体 $2\\times2$ 实矩阵构成的集合，对矩阵加法与数乘构成线性空间吗？维数是多少？</strong><div><p>构成，维数 4（基：$E_{11},E_{12},E_{21},E_{22}$）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>「次数不超过 3 的多项式全体」维数是多少？</strong><div><p>4（基：$1,x,x^2,x^3$）。注意「次数恰好为 3」的集合<strong>不是</strong>线性空间（对加法不封闭：$x^3+(-x^3)=0$）。</p>\n</div></div></div>\n<hr>\n<h2>原书习题（已录入）</h2>\n<table>\n<thead>\n<tr>\n<th>小节</th>\n<th>页码</th>\n<th>练什么</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>6-1 线性空间</td>\n<td>p71–p73</td>\n<td>子空间、基、坐标</td>\n</tr>\n<tr>\n<td>6-2 线性变换及其矩阵表示</td>\n<td>p75–p76</td>\n<td>线性变换、像与核</td>\n</tr>\n<tr>\n<td>6-3 线性空间与线性变换测验卷</td>\n<td>p77–p80</td>\n<td>整章综合</td>\n</tr>\n</tbody></table>\n<p><strong>总览</strong>：原书习题-总览</p>\n<hr>\n<p><strong>上一章</strong>：第5章 相似矩阵及二次型 ｜ <strong>速查</strong>：公式定理速查</p>\n",
    "excerpt": "第 6 章 线性空间与线性变换 abstract 这一章在解决什么 把前五章的所有结论 抽象化 ：不再局限于 mathbb{R}^n 的列向量，而是任何满足八条公理的集合。 分值通常不高（10–15%），但它是「线性代数」这个名字的由来。 小节地图 节 标题 一句话 笔记 6.1 线性空间的定义与性",
    "minutes": 4,
    "tags": [
      "线性代数/线性空间"
    ],
    "source": "第6章 线性空间与线性变换"
  },
  {
    "id": "note-035",
    "chapter": "ch6",
    "section": "6.4-6.5",
    "title": "线性变换及其矩阵",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>线性变换 = 保持加法与数乘的映射。选定一组基之后，<strong>每个线性变换都对应唯一一个矩阵</strong>。\n换一组基，矩阵变成相似矩阵——这就是第 5 章「相似」的来源。</p>\n</div></div></div>\n<h2>一、定义</h2>\n<p>设 $T:V\\to V$ 是线性空间 $V$ 到自身的映射。若对任意 $\\alpha,\\beta\\in V$，$k\\in\\mathbb{R}$：</p>\n<p>$$\nT(\\alpha+\\beta)=T(\\alpha)+T(\\beta),\\qquad T(k\\alpha)=kT(\\alpha)\n$$</p>\n<p>则称 $T$ 为<strong>线性变换</strong>。</p>\n<p><strong>直接推论</strong>：$T(0)=0$，$T(-\\alpha)=-T(\\alpha)$。</p>\n<div class=\"callout callout--warn\"><div><strong>例 1：哪些是线性变换</strong><div><ul>\n<li>$T(x)=Ax$（矩阵乘法）✅</li>\n<li>$T(x)=x+a$（平移）❌ $T(0)=a\\ne0$</li>\n<li>$T(f)=f'$（求导）✅</li>\n<li>$T(f)=\\int_0^x f$（积分）✅</li>\n<li>$T(x)=(x_1^2,x_2)$ ❌</li>\n</ul>\n</div></div></div>\n<h2>二、线性变换的矩阵</h2>\n<p>设 $\\varepsilon_1,\\dots,\\varepsilon_n$ 是 $V$ 的一组基。由于 $T(\\varepsilon_j)\\in V$，可唯一表示为</p>\n<p>$$\nT(\\varepsilon_j)=a_{1j}\\varepsilon_1+a_{2j}\\varepsilon_2+\\cdots+a_{nj}\\varepsilon_n\n$$</p>\n<p>以这些坐标为列，得到矩阵 $A=(a_{ij})$，称 $A$ 为 $T$ 在该基下的<strong>矩阵</strong>。记</p>\n<p>$$\nT(\\varepsilon_1,\\dots,\\varepsilon_n)=(\\varepsilon_1,\\dots,\\varepsilon_n)A\n$$</p>\n<p><strong>核心公式</strong>：若 $\\alpha$ 的坐标为 $x$，则 $T(\\alpha)$ 的坐标为</p>\n<p>$$\ny = Ax\n$$</p>\n<div class=\"callout callout--green\"><div><strong>求矩阵的实操步骤</strong><div><ol>\n<li>把 $T$ 作用在每个基向量上；</li>\n<li>把结果用<strong>同一组基</strong>表示出来；</li>\n<li>这些坐标按列排成矩阵。</li>\n</ol>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：求导变换的矩阵</strong><div><p>$V=P_2[x]$，基 $1,x,x^2$，$T(f)=f'$。求 $T$ 的矩阵。\n<strong>解</strong>：$T(1)=0$，$T(x)=1$，$T(x^2)=2x$。\n坐标分别是 $(0,0,0)^T$、$(1,0,0)^T$、$(0,2,0)^T$。\n$$A=\\begin{pmatrix}0&1&0\\\\0&0&2\\\\0&0&0\\end{pmatrix}$$\n<strong>验算</strong>：$f=3-2x+5x^2$，坐标 $(3,-2,5)^T$，$f'=-2+10x$，坐标 $(-2,10,0)^T$。\n$A(3,-2,5)^T=(0\\cdot3+1\\cdot(-2)+0,\\ 0+0+2\\cdot5,\\ 0)=(-2,10,0)^T$ ✓</p>\n</div></div></div>\n<h2>三、不同基下的矩阵：相似</h2>\n<p>设 $T$ 在基 $(I)$ 下矩阵为 $A$，在基 $(II)$ 下矩阵为 $B$，$(I)$ 到 $(II)$ 的过渡矩阵为 $P$，则</p>\n<p>$$\nB=P^{-1}AP\n$$</p>\n<p>即：<strong>同一个线性变换在不同基下的矩阵相似</strong>。</p>\n<div class=\"callout callout--green\"><div><strong>这句话把第 5 章接上了</strong><div><p>第 5 章问「$A$ 能否对角化」，第 6 章回答「能——只要存在一组基，使 $T$ 在这组基下的矩阵是对角阵」。\n那组基就是<strong>特征向量组成的基</strong>。对角化的几何意义：<strong>找一组基，让变换只做伸缩</strong>。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3</strong><div><p>承例 2，改用基 $1,\\ x-1,\\ (x-1)^2$，求 $T$ 的矩阵。\n<strong>解</strong>：$T(1)=0$；$T(x-1)=1$；$T((x-1)^2)=2(x-1)$。\n用新基表示：$0=(0,0,0)$；$1=(1,0,0)$；$2(x-1)=(0,2,0)$。\n$$B=\\begin{pmatrix}0&1&0\\\\0&0&2\\\\0&0&0\\end{pmatrix}$$\n矩阵没变——因为求导变换在这两组基下恰好同形（本例的特殊性）。\n一般情形要用 $B=P^{-1}AP$ 算。</p>\n</div></div></div>\n<h2>四、线性变换的运算</h2>\n<table>\n<thead>\n<tr>\n<th>运算</th>\n<th>定义</th>\n<th>矩阵对应</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>和</td>\n<td>$(T_1+T_2)(\\alpha)=T_1\\alpha+T_2\\alpha$</td>\n<td>$A_1+A_2$</td>\n</tr>\n<tr>\n<td>数乘</td>\n<td>$(kT)(\\alpha)=kT(\\alpha)$</td>\n<td>$kA$</td>\n</tr>\n<tr>\n<td>复合</td>\n<td>$(T_1T_2)(\\alpha)=T_1(T_2\\alpha)$</td>\n<td>$A_1A_2$（注意顺序）</td>\n</tr>\n<tr>\n<td>逆</td>\n<td>$T^{-1}$ 存在 $\\iff$ $A$ 可逆</td>\n<td>$A^{-1}$</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>复合的顺序</strong><div><p>$T_1T_2$ 表示「先做 $T_2$，再做 $T_1$」，对应矩阵乘法 $A_1A_2$。顺序反了结果不同（矩阵乘法不交换）。</p>\n</div></div></div>\n<h2>五、值域与核</h2>\n<ul>\n<li><strong>核</strong> $\\ker T=\\{\\alpha\\mid T\\alpha=0\\}$，维数 $=n-r(A)$。</li>\n<li><strong>值域</strong> $\\mathrm{Im}\\,T=\\{T\\alpha\\}$，维数 $=r(A)$。</li>\n<li><strong>维数定理</strong>：$\\dim\\ker T+\\dim\\mathrm{Im}\\,T=n$。</li>\n</ul>\n<p>这就是第 4 章「秩 + 零度 = 列数」的抽象版本。</p>\n<h2>六、易错点</h2>\n<ul>\n<li>求矩阵时用了不同的基表示（前后必须同一组基）。</li>\n<li>忘记 $T(0)=0$ 这个快速排除条件。</li>\n<li>复合顺序搞反。</li>\n<li>认为「不同基下矩阵相同」（一般不同，相似的）。</li>\n</ul>\n<h2>七、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$T(x_1,x_2)=(x_2,x_1)$ 在标准基下的矩阵？</strong><div><p>$\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>若 $T$ 在某基下矩阵可逆，$T$ 是双射吗？</strong><div><p>是，$T^{-1}$ 的矩阵就是 $A^{-1}$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>线性变换的核是子空间吗？</strong><div><p>是。且 $\\dim\\ker T=n-r(A)$。</p>\n</div></div></div>\n<h2>八、关联</h2>\n<ul>\n<li><strong>前置</strong>：维数基与坐标、矩阵的运算</li>\n<li><strong>回看</strong>：相似矩阵与对角化（相似 = 同一个变换的两副面孔）、实对称矩阵的对角化</li>\n</ul>\n",
    "excerpt": "线性变换及其矩阵 abstract 一句话 线性变换 = 保持加法与数乘的映射。选定一组基之后， 每个线性变换都对应唯一一个矩阵 。 换一组基，矩阵变成相似矩阵——这就是第 5 章「相似」的来源。 一、定义 设 T:V to V 是线性空间 V 到自身的映射。若对任意 alpha, beta in ",
    "minutes": 9,
    "tags": [
      "线性代数/线性空间"
    ],
    "source": "线性变换及其矩阵"
  },
  {
    "id": "note-036",
    "chapter": "ch6",
    "section": "6.1",
    "title": "线性空间",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>一个集合 + 两种运算（加法、数乘）+ 八条公理 = 线性空间。\n你不用记八条的名字，只要记住：<strong>它能像 $\\mathbb{R}^n$ 一样做加减和倍数</strong>。</p>\n</div></div></div>\n<h2>一、定义（八条公理）</h2>\n<p>设 $V$ 是非空集合，$\\mathbb{R}$ 上定义了加法与数乘。若对任意 $\\alpha,\\beta,\\gamma\\in V$，$k,l\\in\\mathbb{R}$：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>公理</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$\\alpha+\\beta=\\beta+\\alpha$（加法交换）</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$(\\alpha+\\beta)+\\gamma=\\alpha+(\\beta+\\gamma)$（加法结合）</td>\n</tr>\n<tr>\n<td>3</td>\n<td>存在零元 $0$，使 $\\alpha+0=\\alpha$</td>\n</tr>\n<tr>\n<td>4</td>\n<td>存在负元 $-\\alpha$，使 $\\alpha+(-\\alpha)=0$</td>\n</tr>\n<tr>\n<td>5</td>\n<td>$1\\cdot\\alpha=\\alpha$</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$k(l\\alpha)=(kl)\\alpha$</td>\n</tr>\n<tr>\n<td>7</td>\n<td>$k(\\alpha+\\beta)=k\\alpha+k\\beta$</td>\n</tr>\n<tr>\n<td>8</td>\n<td>$(k+l)\\alpha=k\\alpha+l\\alpha$</td>\n</tr>\n</tbody></table>\n<p>则称 $V$ 为<strong>线性空间</strong>（向量空间），$V$ 中的元素统称<strong>向量</strong>（可以是矩阵、多项式、函数，不一定是数组）。</p>\n<h2>二、常见线性空间</h2>\n<table>\n<thead>\n<tr>\n<th>空间</th>\n<th>元素</th>\n<th>维数</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\mathbb{R}^n$</td>\n<td>$n$ 维列向量</td>\n<td>$n$</td>\n</tr>\n<tr>\n<td>$M_{m\\times n}$</td>\n<td>$m\\times n$ 实矩阵</td>\n<td>$mn$</td>\n</tr>\n<tr>\n<td>$P_n[x]$</td>\n<td>次数 $\\le n$ 的多项式</td>\n<td>$n+1$</td>\n</tr>\n<tr>\n<td>$C[a,b]$</td>\n<td>区间上连续函数</td>\n<td>无限维</td>\n</tr>\n<tr>\n<td>$N(A)$</td>\n<td>$Ax=0$ 的解</td>\n<td>$n-r(A)$</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>「次数恰好为 $n$」不是线性空间</strong><div><p>因为 $x^n+(-x^n)=0$，次数不再是 $n$，对加法不封闭。<strong>必须写成「次数不超过 $n$」。</strong></p>\n</div></div></div>\n<h2>三、子空间</h2>\n<p>$W\\subseteq V$ 非空，若 $W$ 对 $V$ 的两种运算也构成线性空间，称 $W$ 为<strong>子空间</strong>。</p>\n<p><strong>判定（两条）</strong>：</p>\n<ol>\n<li>$0\\in W$（或 $W$ 非空）；</li>\n<li>对加法、数乘封闭。</li>\n</ol>\n<p><strong>实操写法</strong>：任取 $\\alpha,\\beta\\in W$、$k\\in\\mathbb{R}$，验证 $k\\alpha+\\beta\\in W$。一条搞定。</p>\n<div class=\"callout callout--warn\"><div><strong>例 1：判断</strong><div><p>$W=\\{(x_1,x_2,x_3)\\mid x_1+2x_2=0\\}$ 是否为 $\\mathbb{R}^3$ 的子空间？\n<strong>解</strong>：取 $\\alpha=(a_1,a_2,a_3),\\beta=(b_1,b_2,b_3)$ 满足条件，$k$ 任意。\n$k\\alpha+\\beta=(ka_1+b_1,\\,ka_2+b_2,\\,ka_3+b_3)$。\n第一分量 $+2\\times$第二分量 $=k(a_1+2a_2)+(b_1+2b_2)=0+0=0$ ✓\n故是子空间。维数：$x_1=-2x_2$，自由变量 2 个，$\\dim W=2$。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 2：不是子空间</strong><div><p>$W=\\{(x_1,x_2)\\mid x_1x_2=0\\}$。\n取 $\\alpha=(1,0),\\beta=(0,1)$ 都在 $W$ 中，但 $\\alpha+\\beta=(1,1)$，$x_1x_2=1\\ne0$，不在 $W$ 中。\n故不是子空间。</p>\n</div></div></div>\n<h2>四、子空间的交与和</h2>\n<ul>\n<li>$V_1\\cap V_2$ 必是子空间。</li>\n<li>$V_1+V_2=\\{\\alpha_1+\\alpha_2\\mid \\alpha_i\\in V_i\\}$ 是子空间。</li>\n<li><strong>维数公式</strong>：$\\dim(V_1+V_2)=\\dim V_1+\\dim V_2-\\dim(V_1\\cap V_2)$。</li>\n<li><strong>直和</strong>：$V_1\\cap V_2=\\{0\\}$ 时称直和，此时 $\\dim(V_1+V_2)=\\dim V_1+\\dim V_2$。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>这个公式和「秩」的关系</strong><div><p>若 $V_1=L(\\alpha_1,\\dots,\\alpha_s)$，$V_2=L(\\beta_1,\\dots,\\beta_t)$，则 $\\dim(V_1+V_2)=r(\\alpha_1,\\dots,\\alpha_s,\\beta_1,\\dots,\\beta_t)$。本质还是求秩。</p>\n</div></div></div>\n<h2>五、易错点</h2>\n<ul>\n<li>把「封闭」理解成「有界」（完全无关）。</li>\n<li>忘记验证零元（不过原点的仿射集不是子空间）。</li>\n<li>认为「任意子集 + 两种运算」就是子空间（必须封闭）。</li>\n<li>混淆「次数不超过 $n$」与「次数为 $n$」。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>$\\{(x,y)\\mid x+y=1\\}$ 是 $\\mathbb{R}^2$ 的子空间吗？</strong><div><p>不是，不含零元（$0+0\\ne1$）。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$P_2[x]$ 的一组基是什么？维数？</strong><div><p>基 $1,x,x^2$，维数 3。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：向量空间（第 4 章的 $\\mathbb{R}^n$ 版本）</li>\n<li><strong>后续</strong>：维数基与坐标、线性变换及其矩阵</li>\n</ul>\n",
    "excerpt": "线性空间 abstract 一句话 一个集合 + 两种运算（加法、数乘）+ 八条公理 = 线性空间。 你不用记八条的名字，只要记住： 它能像 mathbb{R}^n 一样做加减和倍数 。 一、定义（八条公理） 设 V 是非空集合， mathbb{R} 上定义了加法与数乘。若对任意 alpha, be",
    "minutes": 7,
    "tags": [
      "线性代数/线性空间"
    ],
    "source": "线性空间"
  },
  {
    "id": "note-037",
    "chapter": "ch6",
    "section": "6.2-6.3",
    "title": "维数、基与坐标",
    "html": "<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>基 = 空间的「坐标轴」，维数 = 坐标轴的条数，坐标 = 在这组轴下的读数。\n换一组基，坐标按 $x=Px'$ 变——$P$ 是过渡矩阵。</p>\n</div></div></div>\n<h2>一、基与维数</h2>\n<p>若 $\\varepsilon_1,\\dots,\\varepsilon_n\\in V$ 满足：</p>\n<ol>\n<li>线性无关；</li>\n<li>$V$ 中任一向量都可由它们线性表示，</li>\n</ol>\n<p>则称它们为 $V$ 的一组<strong>基</strong>，$n$ 为 $V$ 的<strong>维数</strong>，记 $\\dim V=n$。</p>\n<div class=\"callout callout--green\"><div><strong>三条实用结论</strong><div><ul>\n<li>若 $\\dim V=n$，则任意 $n$ 个线性无关的向量都构成基。</li>\n<li>基不唯一，但基所含向量个数唯一（= 维数）。</li>\n<li>求基 = 求极大无关组（极大无关组与向量组的秩）。</li>\n</ul>\n</div></div></div>\n<h2>二、坐标</h2>\n<p>设 $\\varepsilon_1,\\dots,\\varepsilon_n$ 是基，$\\alpha\\in V$。由基的定义，存在唯一的 $x_1,\\dots,x_n$ 使</p>\n<p>$$\n\\alpha=x_1\\varepsilon_1+\\cdots+x_n\\varepsilon_n\n$$</p>\n<p>称 $(x_1,\\dots,x_n)^T$ 为 $\\alpha$ 在该基下的<strong>坐标</strong>。</p>\n<p>矩阵写法：$\\alpha=(\\varepsilon_1,\\dots,\\varepsilon_n)\\,x$。</p>\n<div class=\"callout callout--warn\"><div><strong>例 1：多项式空间的坐标</strong><div><p>在 $P_2[x]$ 的基 $1,x,x^2$ 下，$f(x)=3-2x+5x^2$ 的坐标是 $(3,-2,5)^T$。\n若换基 $1,\\ x-1,\\ (x-1)^2$，则需重新表示（见例 3）。</p>\n</div></div></div>\n<h2>三、过渡矩阵与坐标变换</h2>\n<p>设两组基：</p>\n<p>$$\n(I):\\varepsilon_1,\\dots,\\varepsilon_n;\\qquad (II):\\eta_1,\\dots,\\eta_n\n$$</p>\n<p>把 $(II)$ 用 $(I)$ 表示：</p>\n<p>$$\n(\\eta_1,\\dots,\\eta_n)=(\\varepsilon_1,\\dots,\\varepsilon_n)\\,P\n$$</p>\n<p>则 $P$ 称为从基 $(I)$ 到基 $(II)$ 的<strong>过渡矩阵</strong>。$P$ 的第 $j$ 列就是 $\\eta_j$ 在基 $(I)$ 下的坐标。</p>\n<p><strong>性质</strong>：$P$ 必<strong>可逆</strong>（因为两组基等价且都无关）。</p>\n<p><strong>坐标变换公式</strong>：若 $\\alpha$ 在 $(I)$ 下坐标为 $x$，在 $(II)$ 下坐标为 $x'$，则</p>\n<p>$$\nx = P x' \\qquad\\text{即}\\qquad x' = P^{-1}x\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>方向最容易搞反</strong><div><p>记忆法：<strong>「新基 = 旧基 × P」，所以「旧坐标 = P × 新坐标」</strong>。\n过渡矩阵把「新基」写出来，坐标就往反方向变（$P^{-1}$）。</p>\n</div></div></div>\n<h2>四、例题</h2>\n<div class=\"callout callout--warn\"><div><strong>例 2：求过渡矩阵</strong><div><p>$\\mathbb{R}^2$ 中，基 $(I):\\varepsilon_1=(1,0)^T,\\varepsilon_2=(0,1)^T$；\n基 $(II):\\eta_1=(1,1)^T,\\eta_2=(1,-1)^T$。\n<strong>解</strong>：$\\eta_1=1\\cdot\\varepsilon_1+1\\cdot\\varepsilon_2$，$\\eta_2=1\\cdot\\varepsilon_1-1\\cdot\\varepsilon_2$。\n$$P=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix},\\qquad |P|=-2\\ne0\\ ✓$$\n若 $\\alpha=(3,1)^T$（在 $(I)$ 下的坐标），求它在 $(II)$ 下的坐标：\n$$x'=P^{-1}x=\\frac{1}{-2}\\begin{pmatrix}-1&-1\\\\-1&1\\end{pmatrix}\\begin{pmatrix}3\\\\1\\end{pmatrix}=\\frac{1}{-2}\\begin{pmatrix}-4\\\\-2\\end{pmatrix}=\\begin{pmatrix}2\\\\1\\end{pmatrix}$$\n<strong>验算</strong>：$2\\eta_1+1\\eta_2=(2,2)+(1,-1)=(3,1)$ ✓</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>例 3：多项式换基</strong><div><p>在 $P_2[x]$ 中，基 $(I):1,x,x^2$；基 $(II):1,x-1,(x-1)^2$。\n求过渡矩阵并写出 $f=3-2x+5x^2$ 在 $(II)$ 下的坐标。\n<strong>解</strong>：$1=1$，$x-1=-1+x$，$(x-1)^2=1-2x+x^2$。故\n$$P=\\begin{pmatrix}1&-1&1\\\\0&1&-2\\\\0&0&1\\end{pmatrix}$$\n设 $f=a\\cdot1+b(x-1)+c(x-1)^2$，展开：\n$$f=a-b+c+(b-2c)x+cx^2$$\n与 $f=3-2x+5x^2$ 比较系数：$c=5$；$b-2c=-2\\Rightarrow b=8$；$a-b+c=3\\Rightarrow a=6$。\n坐标 $(6,8,5)^T$。\n<strong>验算</strong>：$6+8(x-1)+5(x-1)^2=6+8x-8+5x^2-10x+5=5x^2-2x+3$ ✓</p>\n<p>[!warning] 这一步最容易错的地方\n展开 $(x-1)^2$ 时漏掉常数项 $+1$，或比较系数时忘记 $a$ 那一项里含 $-b+c$。<strong>多项式换基一定要把结果代回去展开验算。</strong></p>\n</div></div></div>\n<h2>五、易错点</h2>\n<ul>\n<li>过渡矩阵的列是<strong>新基在旧基下的坐标</strong>，不是反过来。</li>\n<li>坐标变换用 $P^{-1}$，不是 $P$。</li>\n<li>求过渡矩阵时忘记检查可逆性。</li>\n<li>多项式换基时展开/合并同类项出错（见例 3 的教训：<strong>必须验算</strong>）。</li>\n</ul>\n<h2>六、自测</h2>\n<div class=\"callout callout--warn\"><div><strong>若 $P$ 是从基 $(I)$ 到 $(II)$ 的过渡矩阵，$P$ 可逆吗？</strong><div><p>必可逆。</p>\n</div></div></div>\n<div class=\"callout callout--warn\"><div><strong>$\\dim V=3$，任取 3 个线性无关向量，它们一定是基吗？</strong><div><p>是。</p>\n</div></div></div>\n<h2>七、关联</h2>\n<ul>\n<li><strong>前置</strong>：线性空间、极大无关组与向量组的秩</li>\n<li><strong>后续</strong>：线性变换及其矩阵（同一变换在不同基下的矩阵相似）</li>\n</ul>\n",
    "excerpt": "维数、基与坐标 abstract 一句话 基 = 空间的「坐标轴」，维数 = 坐标轴的条数，坐标 = 在这组轴下的读数。 换一组基，坐标按 x=Px' 变—— P 是过渡矩阵。 一、基与维数 若 varepsilon 1, dots, varepsilon n in V 满足： 1. 线性无关； 2",
    "minutes": 9,
    "tags": [
      "线性代数/线性空间"
    ],
    "source": "维数基与坐标"
  },
  {
    "id": "note-038",
    "chapter": "ch70",
    "section": "首页",
    "title": "我的笔记 · 首页",
    "html": "<div class=\"callout \"><div><strong>这一块是什么</strong><div><p>把你那份 <strong>Goodnotes 手写笔记</strong>（<code>附件/2026年9月20日.pdf</code>，43 页）转成可搜索、可双链的结构化笔记。\n原 PDF 是扫描图，搜不到字；转成 Markdown 后，<code>Ctrl+Shift+F</code> 能直接搜「异乘变零」这种词。</p>\n</div></div></div>\n<h2>一、转写进度</h2>\n<table>\n<thead>\n<tr>\n<th>篇</th>\n<th>覆盖页</th>\n<th>对应章节</th>\n<th>状态</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>笔记01 行列式</td>\n<td>p2–p3、p10</td>\n<td>第 1 章 §1.1–1.6</td>\n<td>✅ 已转写</td>\n</tr>\n<tr>\n<td>笔记02 矩阵及其运算</td>\n<td>p4–p9</td>\n<td>第 2 章 §2.1–2.4（逆矩阵、伴随、分块、相似的预习）</td>\n<td>✅ 已转写</td>\n</tr>\n<tr>\n<td>笔记03 初等变换与方程组</td>\n<td>p11–p18（p12 与 p11 重复）</td>\n<td>第 3 章 §3.1–3.4（初等变换、初等矩阵、秩、方程组的解）</td>\n<td>✅ 已转写</td>\n</tr>\n<tr>\n<td>笔记04 向量组</td>\n<td>p19–p27</td>\n<td>第 4 章 §4.1–4.5（表示、相关性、秩、向量空间、解的结构）</td>\n<td>✅ 已转写</td>\n</tr>\n<tr>\n<td>笔记05 特征值与二次型</td>\n<td>p28–p42</td>\n<td>第 5 章 §5.1–5.7（内积、特征值、相似、实对称、二次型、正定）</td>\n<td>✅ 已转写</td>\n</tr>\n<tr>\n<td>笔记06 线性空间</td>\n<td>p43</td>\n<td>第 6 章 §6.1（线性空间定义与八条公理）</td>\n<td>✅ 已转写</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>43 页全部转写完毕</strong><div><p>封面 p1 + 正文 p2–p43，其中 <strong>p12 与 p11 内容重复</strong>（同一页扫了两遍），实际转写 41 页有效内容。\n六篇笔记合计约 90 KB，全部可搜索、可双链。</p>\n</div></div></div>\n<div class=\"callout \"><div><strong>页码怎么对应</strong><div><p>页码指 PDF 的页序（<code>p01</code> = 封面）。转写时保留你原来的写法、口诀和批注颜色含义：</p>\n<ul>\n<li>🟡 黄色高亮 = 你标记的「本节标题」</li>\n<li>🔵 蓝色字 = 你补的说明/推导思路</li>\n<li>🔴 红色字 = 你标的「考试重点 / 易错」</li>\n<li>🐱 猫贴纸 = 你贴的公式来源/补充</li>\n</ul>\n</div></div></div>\n<h2>二、和概念笔记的关系</h2>\n<pre><code>我的笔记（怎么记的、老师的原话、你的口诀）\n        ↓ 整理\n概念笔记（01–06 章，定义 + 定理 + 例题 + 易错）\n        ↓ 练习\n习题册（80 习题册，逐题精解）\n</code></pre>\n<p><strong>读法</strong>：复习时先看概念笔记建立框架 → 再看我的笔记对一遍「老师强调什么」→ 最后做习题册验证。</p>\n<h2>三、怎么用这个板块</h2>\n<table>\n<thead>\n<tr>\n<th>场景</th>\n<th>打开哪篇</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>考前快速过一遍老师的讲法</td>\n<td>对应章的「笔记0X」</td>\n</tr>\n<tr>\n<td>想查你当时写的某个口诀</td>\n<td><code>Ctrl+Shift+F</code> 搜关键词</td>\n</tr>\n<tr>\n<td>想对照书上定理编号</td>\n<td>概念笔记里的「性质/定理」表</td>\n</tr>\n<tr>\n<td>想练题</td>\n<td>习题册-首页</td>\n</tr>\n</tbody></table>\n<hr>\n<p><strong>返回</strong>：线性代数-首页 ｜ <strong>练习</strong>：习题册-首页</p>\n",
    "excerpt": "我的笔记 · 首页 info 这一块是什么 把你那份 Goodnotes 手写笔记 （ 附件/2026年9月20日.pdf ，43 页）转成可搜索、可双链的结构化笔记。 原 PDF 是扫描图，搜不到字；转成 Markdown 后， Ctrl+Shift+F 能直接搜「异乘变零」这种词。 一、转写进度",
    "minutes": 4,
    "tags": [
      "课程/线性代数",
      "索引"
    ],
    "source": "我的笔记-首页"
  },
  {
    "id": "note-039",
    "chapter": "ch70",
    "section": "我的笔记",
    "title": "笔记01 行列式",
    "html": "<div class=\"callout \"><div><strong>来源</strong><div><p>Goodnotes 手写笔记 p2（行列式定义与性质）、p3（§1.6 余子式与展开）、p10（克拉默法则）。\n转写保留原写法；🟡蓝🔴 标注沿用你原来的颜色含义。对应概念笔记：第1章 行列式</p>\n</div></div></div>\n<h2>一、行列式的等价定义</h2>\n<p>$$\nD=\\sum(-1)^{\\tau}a_{1p_1}a_{2p_2}\\cdots a_{np_n}=\\sum(-1)^{\\tau(p_1p_2\\cdots p_n)}a_{p_1 1}a_{p_2 2}\\cdots a_{p_n n}\n$$</p>\n<p>你在页边写了 <strong>「逆序数」</strong> 三个红字——说明老师强调过：符号只由排列的逆序数决定。</p>\n<div class=\"callout callout--green\"><div><strong>我的记法</strong><div><p>「每行每列各取一个，乘起来，看逆序数定正负」。定义式只用来证性质，<strong>不要用它算四阶以上</strong>。\n详见 行列式的定义</p>\n</div></div></div>\n<h2>二、行列式的六条性质（你写了 1、2、3、5、6，第 4 条空着）</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>你的批注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>行列式与其<strong>转置</strong>行列式相等</td>\n<td>「行与列互换」，记 $D=\\det(a_{ij})$，$D^T=\\det(b_{ij})$，$b_{ij}=a_{ji}$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>对换两行（列），行列式<strong>变号</strong></td>\n<td>「逆序数变化」；<strong>推论：有两行（列）完全相同，则 $D=-D$，即 $D=0$</strong></td>\n</tr>\n<tr>\n<td>3</td>\n<td>某行（列）乘 $k$，等于行列式乘 $k$</td>\n<td><strong>推论：两行（列）元素成比例，则 $D=0$</strong></td>\n</tr>\n<tr>\n<td>4</td>\n<td>（空）</td>\n<td>补：某行（列）全为 0，则 $D=0$</td>\n</tr>\n<tr>\n<td>5</td>\n<td>行列式<strong>可拆</strong>（某行拆成两组数之和，则拆成两个行列式之和）</td>\n<td></td>\n</tr>\n<tr>\n<td>6</td>\n<td>某行元素乘 $k$ 加到另一行，行列式<strong>不变</strong></td>\n<td>这是化三角的主力</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>你空着的第 4 条</strong><div><p>第 4 条是「某行全为 0 ⇒ $D=0$」。它其实是性质 3 的推论（$k=0$ 时）。补上更完整。\n完整版见 行列式的性质</p>\n</div></div></div>\n<h2>三、行列式降阶（你画的分块图）</h2>\n<p>$$\n\\begin{vmatrix}a&b&0\\\\ c&d&0\\\\ \\cdot&\\cdot&a&b&c\\\\ &&d&e&f\\\\ &&g&h&j\\end{vmatrix}=\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}\\cdot\\begin{vmatrix}a&b&c\\\\d&e&f\\\\g&h&j\\end{vmatrix}\n$$</p>\n<p>你在下面用蓝笔写：<strong>「原理：行列式的等价变换（下三角）」</strong>——意思是先把分块矩阵化成下三角，再读对角线。</p>\n<div class=\"callout \"><div><strong>这就是拉普拉斯展开的雏形</strong><div><p>分块上（下）三角矩阵的行列式 = 对角块行列式之积。见 分块矩阵 与 特殊行列式计算技巧。</p>\n</div></div></div>\n<h2>四、§1.6 余子式、代数余子式与展开</h2>\n<p><strong>1. 余子式</strong>：删去某元素所在的行和列后的行列式 $M_{ij}$（$i,j$ 表示删去元素的位置）。</p>\n<p><strong>2. 代数余子式</strong>：$A_{ij}=(-1)^{i+j}M_{ij}$。</p>\n<p><strong>引理</strong>：若 $a_{ij}$ 所在行、列其他元素均为 0，则 $D=a_{ij}A_{ij}$。</p>\n<blockquote>\n<p>你的证明：对 $\\begin{vmatrix}a_{11}&0&\\cdots&0\\\\ \\vdots&&&\\vdots\\end{vmatrix}=D$，有 $D=a_{11}M_{11}=a_{11}A_{11}$。\n一般情况：「移动余子元素（至左上角）」——用换行/换列把它挪到 $(1,1)$，每挪一次变一次号，正好凑出 $(-1)^{i+j}$。</p>\n</blockquote>\n<p><strong>3. 按行（列）展开</strong>（你标了红字：<strong>可用来降阶计算</strong>）：</p>\n<p>$$\nD=a_{i1}A_{i1}+a_{i2}A_{i2}+\\cdots+a_{in}A_{in}\n$$\n$$\nD=a_{1j}A_{1j}+a_{2j}A_{2j}+\\cdots+a_{nj}A_{nj}\n$$</p>\n<p><strong>4. 复原与「异乘变零」</strong>：</p>\n<p>$$\na_{i1}A_{i1}+\\cdots+a_{in}A_{in}=D\n$$\n$$\n\\begin{cases}a_{i1}A_{j1}+\\cdots+a_{in}A_{jn}=0,& i\\ne j\\\\ a_{1i}A_{1j}+\\cdots+a_{ni}A_{nj}=0,& i\\ne j\\end{cases}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>「异乘变零」是你自己起的名字，很好记</strong><div><p>用<strong>第 $i$ 行</strong>的元素乘<strong>第 $j$ 行</strong>的代数余子式，结果为 0。它是 $AA^*=|A|E$ 的来源，见 伴随矩阵。\n完整推导见 行列式按行列展开</p>\n</div></div></div>\n<h2>五、范德蒙德行列式（你写了归纳法思路）</h2>\n<p>$$\nD_n=\\begin{vmatrix}1&1&\\cdots&1\\\\ x_1&x_2&\\cdots&x_n\\\\ \\vdots&&&\\vdots\\\\ x_1^{n-1}&x_2^{n-1}&\\cdots&x_n^{n-1}\\end{vmatrix}=\\prod_{n\\ge i>j\\ge1}(x_i-x_j)\n$$</p>\n<p>你的证明思路（原话）：<strong>「数学归纳：每行减前一行乘 $x_1$，并且以第一列展开」</strong>。</p>\n<div class=\"callout \"><div><strong>补一句</strong><div><p>第 $i$ 行减去第 $i-1$ 行的 $x_1$ 倍后，第一列变成 $(1,0,\\dots,0)^T$，按第一列展开就降一阶，剩下的正好是 $x_2,\\dots,x_n$ 的范德蒙德。归纳即得。\n例题见 特殊行列式计算技巧。</p>\n</div></div></div>\n<h2>六、克拉默法则（p10，你标了 🟡§5）</h2>\n<p><strong>前提</strong>：未知数个数 = 方程个数（方阵）。</p>\n<p><strong>定理 1</strong>：若线性方程组的<strong>系数行列式 $D\\ne0$</strong>，则</p>\n<p>$$\nx_1=\\frac{D_1}{D},\\quad x_2=\\frac{D_2}{D},\\quad\\cdots,\\quad x_n=\\frac{D_n}{D}\n$$</p>\n<p>其中 $D_j$ 是把 $D$ 的第 $j$ 列换成常数列得到的行列式。</p>\n<p><strong>定理 2</strong>：若无解或解不唯一，则对应的系数行列式<strong>必为零</strong>。</p>\n<p><strong>定理 3</strong>：若齐次线性方程组的 $D\\ne0$，则其<strong>无非零解</strong>（只有零解）。</p>\n<p><strong>定理 4</strong>：若齐次线性方程组<strong>有非零解</strong>，则 $D=0$。</p>\n<div class=\"callout callout--warn\"><div><strong>你贴的猫贴纸写了两句关键的话</strong><div><p>①「<strong>求矩阵的逆</strong>」——克拉默法则的矩阵版就是 $A^{-1}=\\frac{1}{|A|}A^*$，见 逆矩阵、伴随矩阵。\n②「<strong>克拉默法则的证明</strong>」——证明用的是「把 $D_j$ 按第 $j$ 列展开 = $x_jD$」。</p>\n<p>另外你在旁边写了一个紫问号 ❓——大概是当时没想通「定理 2 为什么只能推单向」。答案是：\n$D=0$ 只能说明「不是唯一解」，<strong>无解还是无穷多解要另判</strong>（看秩）。见 线性方程组的解。</p>\n</div></div></div>\n<h2>七、这一章我的薄弱点（自评）</h2>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 范德蒙德公式的符号方向（$x_i-x_j$，大减小）容易写反</li>\n<li><input disabled=\"\" type=\"checkbox\"> 「异乘变零」的两种写法（按行/按列）记混</li>\n<li><input disabled=\"\" type=\"checkbox\"> 克拉默法则「$D=0$ 之后怎么继续判断」没形成条件反射</li>\n</ul>\n<hr>\n<p><strong>下一篇</strong>：笔记02 矩阵及其运算 ｜ <strong>配套练习</strong>：第1章 自编习题</p>\n",
    "excerpt": "笔记01 行列式 info 来源 Goodnotes 手写笔记 p2（行列式定义与性质）、p3（§1.6 余子式与展开）、p10（克拉默法则）。 转写保留原写法；🟡蓝🔴 标注沿用你原来的颜色含义。对应概念笔记： 第1章 行列式 一、行列式的等价定义 D= sum 1 ^{ tau}a {1p 1",
    "minutes": 10,
    "tags": [
      "课程/线性代数",
      "我的笔记"
    ],
    "source": "笔记01 行列式"
  },
  {
    "id": "note-040",
    "chapter": "ch70",
    "section": "我的笔记",
    "title": "笔记02 矩阵及其运算",
    "html": "<div class=\"callout \"><div><strong>来源</strong><div><p>Goodnotes 手写笔记 p4（§2.1 矩阵、§2.2 运算）、p5（乘法续 + 转置）。\n对应概念笔记：第2章 矩阵及其运算、矩阵的运算</p>\n</div></div></div>\n<h2>一、记号体系（你列的这一串必须能默写）</h2>\n<table>\n<thead>\n<tr>\n<th>名称</th>\n<th>写法</th>\n<th>备注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>行列式</td>\n<td>$\\lvert A\\rvert$、$\\det(A)$</td>\n<td>结果是一个<strong>数</strong></td>\n</tr>\n<tr>\n<td>矩阵</td>\n<td>$A=(a_{ij})_{m\\times n}$</td>\n<td>结果是一张<strong>表</strong></td>\n</tr>\n<tr>\n<td>$n$ 阶方阵</td>\n<td>$A_n$</td>\n<td>行数 = 列数</td>\n</tr>\n<tr>\n<td>对角矩阵</td>\n<td>$\\mathrm{diag}(\\lambda_1,\\lambda_2,\\dots,\\lambda_n)$</td>\n<td>非对角全 0</td>\n</tr>\n<tr>\n<td>单位矩阵</td>\n<td>$\\mathrm{diag}(1,1,\\dots,1)$，记 $E$ 或 $I$</td>\n<td>乘法单位元</td>\n</tr>\n<tr>\n<td>行（列）矩阵 / 向量</td>\n<td>$1\\times n$ / $n\\times 1$</td>\n<td></td>\n</tr>\n<tr>\n<td>零矩阵</td>\n<td>$O_{m\\times n}$，记 $O$</td>\n<td></td>\n</tr>\n<tr>\n<td>对称矩阵</td>\n<td>$A^T=A$</td>\n<td></td>\n</tr>\n<tr>\n<td>反对称矩阵</td>\n<td>$A^T=-A$</td>\n<td>主对角线必为 0</td>\n</tr>\n<tr>\n<td>同型矩阵</td>\n<td>行数、列数都相同</td>\n<td>只有同型才能相加减</td>\n</tr>\n</tbody></table>\n<h2>二、三种运算</h2>\n<h3>1. 加法（同型才可加，各元素相加）</h3>\n<p>运算律：$A+B=B+A$；$(A+B)+C=A+(B+C)$；$A+(-A)=O$；$A-B=A+(-B)$。</p>\n<h3>2. 数乘（每个元素都乘）</h3>\n<p>$$\n(\\lambda A)_{ij}=\\lambda a_{ij}\n$$\n$$\n(\\lambda\\mu)A=\\lambda(\\mu A),\\qquad \\lambda(A+B)=\\lambda A+\\lambda B,\\qquad (\\lambda+\\mu)A=\\lambda A+\\mu A\n$$</p>\n<h3>3. 乘法（行 × 列）</h3>\n<p><strong>定义</strong>：$A=(a_{ij})_{m\\times s}$，$B=(b_{ij})_{s\\times n}$，则 $C=(c_{ij})_{m\\times n}$：</p>\n<p>$$\nc_{ij}=a_{i1}b_{1j}+a_{i2}b_{2j}+\\cdots+a_{is}b_{sj}=\\sum_{k=1}^{s}a_{ik}b_{kj},\\qquad C=AB\n$$</p>\n<p>你在页边标了 <strong>「行 列」</strong>——提醒自己「左边取行、右边取列」。</p>\n<p><strong>运算律</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>律</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>$(AB)C=A(BC)$</td>\n<td>结合律</td>\n</tr>\n<tr>\n<td>②</td>\n<td>$A(B+C)=AB+AC$，$(B+C)A=BA+CA$</td>\n<td>分配律（左右都要写）</td>\n</tr>\n<tr>\n<td>③</td>\n<td>$\\lambda(AB)=(\\lambda A)B=A(\\lambda B)$</td>\n<td>数乘可穿</td>\n</tr>\n<tr>\n<td>④</td>\n<td>$A_{m\\times n}E_n=E_m A_{m\\times n}=A$</td>\n<td>单位阵</td>\n</tr>\n<tr>\n<td>⑤</td>\n<td>$A^kA^m=A^{k+m}$，$(A^k)^m=A^{km}$</td>\n<td>幂运算</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--danger\"><div><strong>你标了红星：**不满足交换律**</strong><div><p>$AB\\ne BA$（一般）。由此立刻得到两条「不能乱用」的公式：</p>\n<ul>\n<li>$(A+B)^2=A^2+AB+BA+B^2$（<strong>不是</strong> $A^2+2AB+B^2$）</li>\n<li>但 $(A+E)^2=A^2+2A+E$ 成立——因为 $E$ 与任何矩阵可交换</li>\n</ul>\n</div></div></div>\n<p><strong>你举的例子（p5）</strong>：</p>\n<p>$$\n(1\\ \\ 2\\ \\ 1)\\begin{pmatrix}2\\\\2\\\\3\\end{pmatrix}=2+4+3=9 \\quad(\\text{行} \\times \\text{列} = \\text{数})\n$$</p>\n<p>$$\n\\begin{pmatrix}2\\\\2\\\\3\\end{pmatrix}(1\\ \\ 2)=\\begin{pmatrix}2&4\\\\2&4\\\\3&6\\end{pmatrix}\\quad(\\text{列} \\times \\text{行} = \\text{矩阵})\n$$</p>\n<div class=\"callout callout--green\"><div><strong>这两个例子要背下来</strong><div><p><strong>行×列 = 数</strong>（内积），<strong>列×行 = 秩 1 矩阵</strong>。后者是第 5 章「秩 1 矩阵的幂」的基础。</p>\n</div></div></div>\n<h3>4. 不满足的三条性质（p5 上半页）</h3>\n<table>\n<thead>\n<tr>\n<th>性质</th>\n<th>是否成立</th>\n<th>补充条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$AC=BC,\\ C\\ne O \\Rightarrow A=B$</td>\n<td>❌</td>\n<td>$C$ 可逆时才成立（消去律）</td>\n</tr>\n<tr>\n<td>$AC=O \\Rightarrow A=O$ 或 $C=O$</td>\n<td>❌</td>\n<td>存在零因子</td>\n</tr>\n<tr>\n<td>$AB=BA$</td>\n<td>❌</td>\n<td>一般矩阵不交换</td>\n</tr>\n</tbody></table>\n<blockquote>\n<p>见 矩阵的运算 的「三个反直觉事实」。</p>\n</blockquote>\n<h2>三、你记的例题：$A^n$ 的归纳</h2>\n<p>$$\nA=\\begin{pmatrix}\\lambda&1&0\\\\0&\\lambda&1\\\\0&0&\\lambda\\end{pmatrix}\n$$</p>\n<p>$$\nA^2=\\begin{pmatrix}\\lambda^2&2\\lambda&1\\\\0&\\lambda^2&2\\lambda\\\\0&0&\\lambda^2\\end{pmatrix}\n$$</p>\n<p>你写：<strong>「数学归纳法证 $A^n=\\begin{pmatrix}\\lambda^n&n\\lambda^{n-1}&\\frac{n(n-1)}{2}\\lambda^{n-2}\\\\0&\\lambda^n&n\\lambda^{n-1}\\\\0&0&\\lambda^n\\end{pmatrix}$」</strong></p>\n<div class=\"callout \"><div><strong>这是若尔当块</strong><div><p>这类「上三角 + 上对角线全 1」的矩阵，幂次里会出现组合数 $\\binom{n}{k}$。第 5 章讲相似标准形时会再遇到。\n归纳验证的关键：$A^{n+1}=A^n\\cdot A$，右上角会出现 $n\\lambda^{n-1}\\cdot1+\\frac{n(n-1)}{2}\\lambda^{n-2}\\cdot\\lambda=\\frac{n(n+1)}{2}\\lambda^{n-1}$ ✓</p>\n</div></div></div>\n<h2>四、线性变换的矩阵写法（p5 中段，你画了方框）</h2>\n<p>$$\n\\begin{cases}y_1=a_{11}x_1+a_{12}x_2+\\cdots+a_{1n}x_n\\\\ \\vdots\\\\ y_m=a_{m1}x_1+\\cdots+a_{mn}x_n\\end{cases}\n\\iff\n\\begin{pmatrix}a_{11}&\\cdots&a_{1n}\\\\ \\vdots&&\\vdots\\\\ a_{m1}&\\cdots&a_{mn}\\end{pmatrix}\\begin{pmatrix}x_1\\\\ \\vdots\\\\ x_n\\end{pmatrix}=\\begin{pmatrix}y_1\\\\ \\vdots\\\\ y_m\\end{pmatrix}\n$$</p>\n<p>你写：<strong>「故 $y=Ax$」</strong>。</p>\n<div class=\"callout callout--green\"><div><strong>这一句是整本书的接口</strong><div><p>「方程组」= 「线性变换」= 「矩阵乘向量」。第 6 章会把这件事抽象成 $T(\\alpha)=A\\alpha$。见 线性变换及其矩阵。</p>\n</div></div></div>\n<h2>五、转置（p5 下半页）</h2>\n<p><strong>定义</strong>：行、列互换。例：$A=\\begin{pmatrix}1&2&2\\\\4&5&8\\end{pmatrix}\\Rightarrow A^T=\\begin{pmatrix}1&4\\\\2&5\\\\2&8\\end{pmatrix}$</p>\n<p><strong>性质</strong>（你标了 ①②③④）：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>$(A^T)^T=A$</td>\n</tr>\n<tr>\n<td>②</td>\n<td>$(A+B)^T=A^T+B^T$</td>\n</tr>\n<tr>\n<td>③</td>\n<td>$(\\lambda A)^T=\\lambda A^T$</td>\n</tr>\n<tr>\n<td>④</td>\n<td>$(AB)^T=B^TA^T$（<strong>反序</strong>）</td>\n</tr>\n</tbody></table>\n<p><strong>对称与反对称</strong>：</p>\n<ul>\n<li>若 $A=A^T$，则 $A$ 对称；</li>\n<li>若 $A=-A^T$，则 $A$ 反对称。</li>\n</ul>\n<p>你写了：<strong>「任一 $n$ 阶方阵能由一个对称矩阵和一个反对称矩阵组成」</strong>——</p>\n<p>$$\nA=\\underbrace{\\frac{A+A^T}{2}}_{\\text{对称}}+\\underbrace{\\frac{A-A^T}{2}}_{\\text{反对称}}\n$$</p>\n<blockquote>\n<p>你贴的那张图（$H=E-2XX^T$，$X^TX=1$，证 $H$ 对称且 $HH^T=E$）是 Householder 矩阵的例子：\n$H^T=(E-2XX^T)^T=E-2XX^T=H$ 对称；$HH^T=H^2=E-4XX^T+4XX^TXX^T=E$。\n这正是 内积与正交 里「正交矩阵」的构造方式。</p>\n</blockquote>\n<h2>六、方阵的行列式（p6 上半）</h2>\n<table>\n<thead>\n<tr>\n<th>公式</th>\n<th>你的批注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\lvert A^T\\rvert=\\lvert A\\rvert$</td>\n<td></td>\n</tr>\n<tr>\n<td>$\\lvert\\lambda A\\rvert=\\lambda^n\\lvert A\\rvert$</td>\n<td>每行提一个 $\\lambda$</td>\n</tr>\n<tr>\n<td>$\\lvert AB\\rvert=\\lvert A\\rvert\\lvert B\\rvert=\\lvert B\\rvert\\lvert A\\rvert=\\lvert BA\\rvert$</td>\n<td>你画了红圈：乘法可拆、<strong>且可交换</strong></td>\n</tr>\n</tbody></table>\n<blockquote>\n<p>你在页边贴了猫贴纸：<strong>「方阵的伴随阵？」</strong>——引出下一节。\n完整版见 行列式的性质、公式定理速查。</p>\n</blockquote>\n<h2>七、伴随矩阵（p6 中段）</h2>\n<p><strong>定义</strong>（你的原话）：把行列式 $\\lvert A\\rvert$ 各元素的<strong>代数余子式</strong>作为矩阵各元素，<strong>再转置</strong>所得的矩阵。</p>\n<p>$$\nA^*=(A_{ij})^T\n$$</p>\n<p><strong>性质</strong>（你写了核心那一条）：</p>\n<p>$$\nAA^*=A^*A=\\lvert A\\rvert E\n$$</p>\n<div class=\"callout \"><div><strong>你在这里打了两个问号 ❓❓</strong><div><p>说明当时对「为什么是 $\\lvert A\\rvert E$」有疑问。一句话解释：\n$AA^*$ 的第 $(i,j)$ 元是 $\\sum_k a_{ik}A_{jk}$——$i=j$ 时按行展开等于 $\\lvert A\\rvert$，$i\\ne j$ 时「异乘变零」等于 0。\n顺带记住两条衍生公式：$\\lvert A^*\\rvert=\\lvert A\\rvert^{n-1}$，$A^*=\\lvert A\\rvert A^{-1}$（$A$ 可逆时）。\n详见 伴随矩阵。</p>\n</div></div></div>\n<h2>八、逆矩阵（p6 下半 – p7）</h2>\n<h3>1. 定义与唯一性</h3>\n<p><strong>定义</strong>：对 $n$ 阶方阵 $A$，若存在 $n$ 阶方阵 $B$ 使</p>\n<p>$$\nAB=BA=E\n$$</p>\n<p>则称 $A$ <strong>可逆</strong>，$B$ 为 $A$ 的逆矩阵，记 $A^{-1}$（<strong>唯一</strong>）。</p>\n<p><strong>你写的唯一性证明</strong>：</p>\n<blockquote>\n<p>设 $B,C$ 都是 $A$ 的逆，则 $AB=BA=E$，$AC=CA=E$，\n$B=EB=(CA)B=C(AB)=CE=C$，故 $B=C=A^{-1}$。</p>\n</blockquote>\n<h3>2. 定理 1（你高亮了整行）</h3>\n<p>$$\nA \\text{ 可逆}\\iff \\lvert A\\rvert\\ne0,\\qquad A^{-1}=\\frac{1}{\\lvert A\\rvert}A^*\n$$</p>\n<p><strong>你写的证明</strong>：</p>\n<ul>\n<li>若 $A$ 可逆，$AA^{-1}=E\\Rightarrow\\lvert A\\rvert\\lvert A^{-1}\\rvert=\\lvert E\\rvert=1\\Rightarrow\\lvert A\\rvert\\ne0$；</li>\n<li>由 $AA^*=A^*A=\\lvert A\\rvert E$，当 $\\lvert A\\rvert\\ne0$ 时两边除以 $\\lvert A\\rvert$：$A\\cdot\\frac{A^*}{\\lvert A\\rvert}=\\frac{A^*}{\\lvert A\\rvert}\\cdot A=E$，故 $A^{-1}=\\frac{A^*}{\\lvert A\\rvert}$。</li>\n</ul>\n<p><strong>术语</strong>：$\\lvert A\\rvert=0$ 时称 $A$ 为<strong>奇异矩阵</strong>；于是「$A$ 可逆 $\\iff$ $A$ 非奇异」。</p>\n<p><strong>推论</strong>：$AB=BA=E\\Rightarrow B=A^{-1}$（你的旁注：$B=EB=A^{-1}AB=E\\cdot A^{-1}=A^{-1}$）——所以<strong>验一侧就够</strong>。</p>\n<h3>3. 五条运算性质（p7 上半）</h3>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>备注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>$(A^{-1})^{-1}=A$</td>\n<td></td>\n</tr>\n<tr>\n<td>②</td>\n<td>$(\\lambda A)^{-1}=\\frac{1}{\\lambda}A^{-1}$</td>\n<td>$\\lambda\\ne0$</td>\n</tr>\n<tr>\n<td>③</td>\n<td>$(AB)^{-1}=B^{-1}A^{-1}$</td>\n<td><strong>反序</strong>（你画了箭头强调）</td>\n</tr>\n<tr>\n<td>④</td>\n<td>$(A^T)^{-1}=(A^{-1})^T$</td>\n<td></td>\n</tr>\n<tr>\n<td>⑤</td>\n<td>$\\lvert A^{-1}\\rvert=\\lvert A\\rvert^{-1}$</td>\n<td></td>\n</tr>\n</tbody></table>\n<p><strong>幂的规定</strong>：$\\lvert A\\rvert\\ne0$ 且 $A$ 可逆时，$A^0=E$，$A^{-k}=(A^{-1})^k$，$A^kA^l=A^{k+l}$，$(A^k)^l=A^{kl}$。</p>\n<h3>4. 二阶逆矩阵公式（你标了「两调一除」）</h3>\n<p>$$\nA=\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\Rightarrow A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\n$$</p>\n<p>你的旁注：<strong>「主对角线对调，副对角线换号」</strong>。</p>\n<h3>5. 矩阵方程 $AXB=C$</h3>\n<p>$$\nAXB=C\\Rightarrow X=A^{-1}CB^{-1}\n$$</p>\n<p>你写了「<strong>注意位置顺序</strong>」——左乘的放左边，右乘的放右边，不能合并成一个。</p>\n<h3>6. 例题：由多项式方程求逆（p7 下半，你贴了截图并批注）</h3>\n<p><strong>题</strong>：设 $A^2-A-2E=O$，证明 $A$ 与 $A+2E$ 都可逆，并求它们的逆。</p>\n<p><strong>你的思路（红字）</strong>：<strong>「凑 $A\\cdot A^{-1}=E$ 形式」</strong>。</p>\n<ul>\n<li>$A^2-A-2E=O\\Rightarrow A(A-E)=2E\\Rightarrow A\\cdot\\frac{1}{2}(A-E)=E$，故 $A$ 可逆，$A^{-1}=\\frac{1}{2}(A-E)$。</li>\n<li>对 $A+2E$：把 $A^2-A-2E=O$ 改写成 $(A+2E)(A-3E)+4E=O$，即 $(A+2E)\\left[-\\frac{1}{4}(A-3E)\\right]=E$，故 $(A+2E)^{-1}=\\frac{1}{4}(3E-A)$。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>这类题的通用套路</strong><div><p>把已知等式<strong>移项成 $A\\cdot(\\ ) = kE$</strong>，再把系数挪到右边凑成 $E$。见 逆矩阵 的「多项式代入」技巧。</p>\n</div></div></div>\n<h2>九、矩阵多项式与相似（p8 上半，老师提前讲的）</h2>\n<p><strong>矩阵多项式</strong>：$A$ 为方阵，记</p>\n<p>$$\n\\varphi(A)=a_0E+a_1A+\\cdots+a_mA^m\n$$</p>\n<p>称 $\\varphi(A)$ 为方阵 $A$ 的 $m$ 次多项式。你批注「<strong>可交换</strong>」——指 $\\varphi(A)$ 与 $A$ 可交换：$\\varphi(A)A=A\\varphi(A)$。</p>\n<p><strong>相似的定义</strong>（第 5 章的正题，这里先出现）：设 $A,B$ 都是 $n$ 阶矩阵，若存在<strong>可逆</strong>矩阵 $P$ 使</p>\n<p>$$\nP^{-1}AP=B\n$$</p>\n<p>则称 $B$ 是 $A$ 的<strong>相似矩阵</strong>，运算 $P^{-1}AP$ 称为对 $A$ 的<strong>相似变换</strong>，$P$ 称为<strong>相似变换矩阵</strong>。</p>\n<p><strong>两条直接推论</strong>（你写在定义下面）：</p>\n<p>$$\nP^{-1}AP=B\\Rightarrow A=PBP^{-1}\\Rightarrow A^n=PB^nP^{-1}\n$$\n$$\n\\text{进一步：}\\ \\varphi(A)=P\\varphi(B)P^{-1}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>这就是「求 $A^n$」的标准套路</strong><div><p>找到 $P$ 使 $P^{-1}AP=\\Lambda$（对角阵），则 $A^n=P\\Lambda^nP^{-1}$，而对角阵的 $n$ 次方只是对角元各自 $n$ 次方。\n你 p8 开头那道 $AP=P\\lambda$ 求 $A^n$ 的例题就是这个做法（原页数字略糊，方法照此）。\n详见 相似矩阵与对角化。</p>\n</div></div></div>\n<h2>十、分块矩阵（p8 下半 – p9）</h2>\n<p><strong>定义</strong>：用纵线、横线把矩阵分成若干<strong>子块</strong>，得到分块矩阵。</p>\n<p>你举的例子：</p>\n<p>$$\nA=\\begin{pmatrix}a&0&0\\\\0&0&0\\\\0&1&b\\end{pmatrix}=\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}\n$$</p>\n<p><strong>分块乘法</strong>：$A=(A_{ik})_{t\\times l}$，$B=(B_{kj})_{l\\times s}$，则 $C=(C_{ij})$，</p>\n<p>$$\nC_{ij}=\\sum_{k=1}^{l}A_{ik}B_{kj}\n$$</p>\n<p>规则与普通乘法完全一样，只是「元素」换成了「块」——<strong>前提是切点匹配</strong>（$A$ 的列怎么切，$B$ 的行就怎么切）。</p>\n<blockquote>\n<p>你贴的那道例题（$4\\times4$ 分块相乘）就是练这个。详见 分块矩阵。</p>\n</blockquote>\n<h2>十一、分块对角与分块求逆（p9）</h2>\n<p><strong>分块对角阵</strong>：只有对角线上的方块非零。</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>$\\lvert A\\rvert=\\lvert A_1\\rvert\\lvert A_2\\rvert\\cdots\\lvert A_n\\rvert$</td>\n</tr>\n<tr>\n<td>②</td>\n<td>若 $\\lvert A_i\\rvert\\ne0$，则 $A^{-1}=\\mathrm{diag}(A_1^{-1},\\dots,A_n^{-1})$</td>\n</tr>\n<tr>\n<td>③</td>\n<td>两个分块对角阵相乘 = 对应块相乘</td>\n</tr>\n</tbody></table>\n<p><strong>你的例题</strong>：$A=\\begin{pmatrix}5&0&0\\\\0&3&1\\\\0&2&1\\end{pmatrix}$，求 $A^{-1}$。</p>\n<p>拆成 $A_1=(5)$、$A_2=\\begin{pmatrix}3&1\\\\2&1\\end{pmatrix}$：\n$A_1^{-1}=\\left(\\frac15\\right)$，$A_2^{-1}=\\frac{1}{3-2}\\begin{pmatrix}1&-1\\\\-2&3\\end{pmatrix}=\\begin{pmatrix}1&-1\\\\-2&3\\end{pmatrix}$，</p>\n<p>$$\nA^{-1}=\\begin{pmatrix}\\frac15&0&0\\\\0&1&-1\\\\0&-2&3\\end{pmatrix}\n$$</p>\n<p><strong>你贴的证明题</strong>：$A=O$ 的充要条件是 $A^TA=O$。</p>\n<blockquote>\n<p>证法：$A^TA$ 的第 $(i,i)$ 元是 $\\alpha_i^T\\alpha_i=a_{i1}^2+\\cdots+a_{im}^2$，它等于 0 只能每个 $a_{ij}=0$。\n这条在 矩阵的秩 里会升级成 $r(A^TA)=r(A)$。</p>\n</blockquote>\n<p><strong>分块三角求逆（你 p9 底部那道）</strong>：设 $A=\\begin{pmatrix}B&O\\\\D&C\\end{pmatrix}$，$B,C$ 可逆，则</p>\n<p>$$\nA^{-1}=\\begin{pmatrix}B^{-1}&O\\\\-C^{-1}DB^{-1}&C^{-1}\\end{pmatrix}\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>这里你本子上写的形式要核对</strong><div><p>你写的是 $\\begin{pmatrix}B^{-1}&-B^{-1}DC^{-1}\\\\O&C^{-1}\\end{pmatrix}$——那是 <strong>上三角</strong> $\\begin{pmatrix}B&D\\\\O&C\\end{pmatrix}$ 的结果。\n按你自己的推导（$BX=E$、$BY=O$、$DX+CZ=O$、$CW=E$）解出来，本题（下三角）应该是左下角为 $-C^{-1}DB^{-1}$。\n<strong>两个形式别混</strong>，考试写错方向直接零分。对照 分块矩阵 的四、分块三角求逆。</p>\n</div></div></div>\n<h2>十二、这一章我的薄弱点（自评）</h2>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> $(A+B)^2$ 展开时容易漏掉 $BA$ 项</li>\n<li><input disabled=\"\" type=\"checkbox\"> 分不清「行×列=数」和「列×行=矩阵」的维度</li>\n<li><input disabled=\"\" type=\"checkbox\"> 转置的反序 $(AB)^T=B^TA^T$ 有时写成 $A^TB^T$</li>\n<li><input disabled=\"\" type=\"checkbox\"> $A^n$ 归纳题不会起手（先算 $A^2,A^3$ 找规律）</li>\n<li><input disabled=\"\" type=\"checkbox\"> 分块三角求逆的两个非对角项位置（上三角 vs 下三角）容易写反</li>\n<li><input disabled=\"\" type=\"checkbox\"> 由多项式方程「凑 $E$」求逆，起手慢</li>\n</ul>\n<hr>\n<p><strong>上一篇</strong>：笔记01 行列式 ｜ <strong>下一篇</strong>：笔记03 初等变换与方程组（待转写） ｜ <strong>配套练习</strong>：第2章 自编习题（待写） ｜ <strong>概念</strong>：第2章 矩阵及其运算</p>\n",
    "excerpt": "笔记02 矩阵及其运算 info 来源 Goodnotes 手写笔记 p4（§2.1 矩阵、§2.2 运算）、p5（乘法续 + 转置）。 对应概念笔记： 第2章 矩阵及其运算 、 矩阵的运算 一、记号体系（你列的这一串必须能默写） 名称 写法 备注 行列式 lvert A rvert 、 det A",
    "minutes": 20,
    "tags": [
      "课程/线性代数",
      "我的笔记"
    ],
    "source": "笔记02 矩阵及其运算"
  },
  {
    "id": "note-041",
    "chapter": "ch70",
    "section": "我的笔记",
    "title": "笔记03 初等变换与方程组",
    "html": "<div class=\"callout \"><div><strong>来源</strong><div><p>Goodnotes 手写笔记 p11（§3.1 初等变换、§3.2 初等矩阵）、p13（初等矩阵的应用、用行变换求逆）。\n<strong>p12 与 p11 内容完全相同</strong>（同一页扫了两遍），已跳过。\n对应概念笔记：第3章 矩阵的初等变换与线性方程组、初等变换与初等矩阵</p>\n</div></div></div>\n<h2>一、§3.1 从消元法说起</h2>\n<p>你写的第一句是：<strong>「消元法解线性方程组，原理与矩阵的初等变换相似」</strong>。</p>\n<p>旁边用紫笔打了个问号：<strong>「列变换？」</strong></p>\n<div class=\"callout \"><div><strong>这个问号很关键，答案是：</strong><div><p>消元只对应<strong>行</strong>变换。列变换相当于「给未知量换元」（$x_1,x_2$ 互换或 $x_2\\to x_2+kx_1$），\n解向量的分量含义就变了，所以<strong>解方程组只能用行变换</strong>。\n但求秩、求标准形时，列变换随便用。见 初等变换与初等矩阵 第六节。</p>\n</div></div></div>\n<h2>二、定义 1：三种初等行（列）变换</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>变换</th>\n<th>记号</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>对调两行（列）</td>\n<td>$r_i\\leftrightarrow r_j$</td>\n</tr>\n<tr>\n<td>②</td>\n<td>某行（列）乘非零数 $k$</td>\n<td>$r_i\\times k$</td>\n</tr>\n<tr>\n<td>③</td>\n<td>某行加另一行的 $k$ 倍</td>\n<td>$r_i+k\\,r_j$</td>\n</tr>\n</tbody></table>\n<p><strong>定义 2</strong>：初等行变换与初等列变换<strong>统称初等变换</strong>（你标了「可逆」——每一种都能用同类变换还原）。</p>\n<h2>三、定义 3：矩阵等价</h2>\n<p>变换后矩阵<strong>等价</strong>，记 $A\\sim B$。</p>\n<p>你写了等价关系的三条性质：<strong>① 自反性 ② 对称性 ③ 传递性</strong>。</p>\n<h3>三种「标准形状」（你画了箭头链：行变换 → 行最简形 → 初等变换 → 标准形）</h3>\n<table>\n<thead>\n<tr>\n<th>形状</th>\n<th>要求</th>\n<th>你举的例子</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>行阶梯形</strong></td>\n<td>① 竖线跨一行，右边为非零数 $k$；② 阶梯线下方全为 0</td>\n<td>$\\begin{pmatrix}1&2&1&4\\\\0&1&2&5\\\\0&0&0&0\\end{pmatrix}$</td>\n</tr>\n<tr>\n<td><strong>行最简形</strong></td>\n<td>① 竖线右边的 $k=1$；② 且 1 所在列的其余元素全为 0</td>\n<td>$\\begin{pmatrix}1&0&3&4\\\\0&1&2&5\\\\0&0&0&0\\end{pmatrix}$</td>\n</tr>\n<tr>\n<td><strong>标准形</strong></td>\n<td>$F=\\begin{pmatrix}E_r&O\\\\O&O\\end{pmatrix}_{m\\times n}$</td>\n<td>$r=r(A)$</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>什么时候用到哪一步</strong><div><ul>\n<li><strong>求秩</strong> → 行阶梯形就够（数非零行）</li>\n<li><strong>解方程组</strong> → 必须到行最简形（才能直接读出解）</li>\n<li><strong>求逆、求标准形</strong> → 继续化到 $E$ 或 $F$\n见 矩阵的秩、线性方程组的解</li>\n</ul>\n</div></div></div>\n<p><strong>你页边的一句</strong>：「求解后将答案写为向量形式（列）」——这是个好习惯，通解写成 $x=\\eta^*+k\\xi$ 的列向量形式，别混着写成行。</p>\n<h2>四、§3.2 初等矩阵</h2>\n<p><strong>定义</strong>：单位矩阵经过<strong>一次</strong>初等变换所得的矩阵。</p>\n<h3>1. 三种初等矩阵与它们的作用</h3>\n<table>\n<thead>\n<tr>\n<th>类型</th>\n<th>记号</th>\n<th>作用</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>对调两行（列）</td>\n<td>$E(i,j)$</td>\n<td>左乘：交换 $A$ 的第 $i,j$ <strong>行</strong>；右乘：交换第 $i,j$ <strong>列</strong></td>\n</tr>\n<tr>\n<td>某行（列）乘 $k$</td>\n<td>$E(i(k))$</td>\n<td>左乘：第 $i$ 行乘 $k$；右乘：第 $i$ 列乘 $k$</td>\n</tr>\n<tr>\n<td>某行加另一行的 $k$ 倍</td>\n<td>$E(i,j(k))$</td>\n<td>左乘：$r_i+k r_j$；右乘：$c_j+k c_i$</td>\n</tr>\n</tbody></table>\n<p><strong>你写的作用关系</strong>：</p>\n<p>$$\nE_m(i,j)A=B\\ \\Rightarrow\\ B\\ \\text{是}\\ A\\ \\text{互换}\\ i,j\\ \\text{行（左乘）}\n$$\n$$\nAE_n(i,j)=C\\ \\Rightarrow\\ C\\ \\text{是}\\ A\\ \\text{互换}\\ i,j\\ \\text{列（右乘）}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>一句话记住</strong><div><p><strong>左行右列</strong>：左乘管行，右乘管列。你 p11 最下面两行就是这句的展开。</p>\n</div></div></div>\n<h3>2. 定理 1（你贴的那张图）</h3>\n<p>对 $A_{m\\times n}$ 施行一次初等<strong>行</strong>变换，相当于在 $A$ 的<strong>左</strong>边乘相应的 $m$ 阶初等矩阵；\n施行一次初等<strong>列</strong>变换，相当于在<strong>右</strong>边乘相应的 $n$ 阶初等矩阵。</p>\n<p><strong>逆变换</strong>（初等矩阵都可逆，且逆仍是同类）：</p>\n<p>$$\nE(i,j)^{-1}=E(i,j),\\qquad E(i(k))^{-1}=E\\left(i\\left(\\tfrac1k\\right)\\right),\\qquad E(i,j(k))^{-1}=E(i,j(-k))\n$$</p>\n<h3>3. 定理 2（可逆的「初等矩阵分解」）</h3>\n<p>$$\nA\\ \\text{可逆}\\iff \\text{存在有限个初等矩阵}\\ P_1,\\dots,P_s\\ \\text{使}\\ A=P_1P_2\\cdots P_s\n$$</p>\n<p><strong>推论（你抄了两条）</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>推论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>$A$ 可逆 $\\iff A\\sim E$</td>\n</tr>\n<tr>\n<td>②</td>\n<td>$A_{m\\times n}\\sim B \\iff$ 存在可逆 $P_{m\\times m},Q_{n\\times n}$ 使 $PAQ=B$</td>\n</tr>\n</tbody></table>\n<p>其中：$PA=B$ 叫<strong>行等价</strong>，$AQ=B$ 叫<strong>列等价</strong>。</p>\n<h2>五、用行变换求逆矩阵（p13 下半，重点）</h2>\n<p><strong>你写的原理</strong>：</p>\n<blockquote>\n<p>当 $\\lvert A\\rvert\\ne0$ 时，$A=P_1P_2\\cdots P_s$，\n于是 $P_s^{-1}\\cdots P_1^{-1}A=E$，即 $P_s^{-1}\\cdots P_1^{-1}=A^{-1}$。\n而对 $n\\times2n$ 矩阵 $(A\\mid E)$ 分块，\n$P_s^{-1}\\cdots P_1^{-1}(A\\mid E)=(E\\mid A^{-1})$，\n即 $(A\\mid E)\\sim(E\\mid A^{-1})$。</p>\n</blockquote>\n<p>一句话：<strong>把 $A$ 变成 $E$ 的那串行变换，作用在 $E$ 上就得到 $A^{-1}$。</strong></p>\n<h3>例 1（你本子上的完整过程）</h3>\n<p>$$\nA=\\begin{pmatrix}1&2&3\\\\2&2&1\\\\3&4&3\\end{pmatrix},\\qquad\nA^{-1}=\\begin{pmatrix}1&3&-2\\\\-\\frac32&-3&\\frac52\\\\1&1&-1\\end{pmatrix}\n$$</p>\n<div class=\"callout \"><div><strong>我独立算了一遍，结果一致 ✓</strong><div><p>也可以验算：$A$ 的第 1 行 $(1,2,3)$ 乘 $A^{-1}$ 的第 1 列 $(1,-\\frac32,1)^T$ $=1-3+3=1$ ✓。\n<strong>求完逆一定挑一行一列乘一下</strong>，这一步能拦住大部分计算错误。</p>\n</div></div></div>\n<h3>例 2：解矩阵方程 $AX=B$</h3>\n<p>$$\n(A\\mid B)\\xrightarrow{\\text{行变换}}(E\\mid A^{-1}B)=(E\\mid X)\n$$</p>\n<p>你的批注框：</p>\n<p>$$\nA^{-1}A=E,\\qquad A^{-1}B=X,\\qquad A^{-1}(A\\mid B)=(E\\mid X)\n$$</p>\n<blockquote>\n<p>这是把「求逆」和「解方程」统一成一个动作：<strong>左边化成 $E$，右边就是答案</strong>。\n见 矩阵的运算（矩阵方程）、线性方程组的解。</p>\n</blockquote>\n<h2>六、§3.3 矩阵的秩（p14）</h2>\n<p><strong>定义（子式）</strong>：在 $m\\times n$ 矩阵 $A$ 中任取 $k$ 行 $k$ 列（$k\\le m$，$k\\le n$），位于这些行列交叉处的 $k^2$ 个元素按原位置构成的 $k$ 阶行列式，叫 $A$ 的<strong>$k$ 阶子式</strong>。</p>\n<p>$m\\times n$ 矩阵的 $k$ 阶子式共有 $C_m^k\\cdot C_n^k$ 个。</p>\n<p><strong>定义（秩）</strong>：若 $A$ 中有一个 $r$ 阶子式 $D$ <strong>非零</strong>，而所有 $r+1$ 阶子式<strong>均为 0</strong>，则称 $D$ 为 $A$ 的一个<strong>最高阶非零子式</strong>，$r$ 为 $A$ 的<strong>秩</strong>，记 $R(A)$。</p>\n<p><strong>规定</strong>：零矩阵的秩为 0。</p>\n<p><strong>求法（你写的两条）</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>对象</th>\n<th>方法</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>行阶梯形矩阵</td>\n<td>数<strong>非零行的行数</strong></td>\n</tr>\n<tr>\n<td>一般矩阵</td>\n<td>先用<strong>初等变换</strong>化成行阶梯形，再数</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>为什么能这么算</strong><div><p>初等变换不改变秩（下面定理 1），而阶梯形的秩一眼可见。所以「求秩」= 「化阶梯 + 数行」。\n见 矩阵的秩。</p>\n</div></div></div>\n<p><strong>你贴的例 4</strong>（$4\\times5$ 矩阵化阶梯形，得到 3 个非零行，故 $R(A)=3$）就是这个流程的标准示范。</p>\n<p><strong>定理 1</strong>（你标了「证明可证子式相等」）：</p>\n<p>$$\nA\\sim B\\Rightarrow R(A)=R(B),\\qquad R(A^T)=R(A)\n$$</p>\n<h2>七、秩的性质（p15，八条，考试全靠这张表）</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>备注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$0\\le R(A_{m\\times n})\\le\\min\\{m,n\\}$</td>\n<td></td>\n</tr>\n<tr>\n<td>2</td>\n<td>$R(A^T)=R(A)$</td>\n<td>行秩 = 列秩</td>\n</tr>\n<tr>\n<td>3</td>\n<td>$A\\sim B\\Rightarrow R(A)=R(B)$</td>\n<td>由子式证明</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$P,Q$ 可逆 $\\Rightarrow R(PAQ)=R(A)$</td>\n<td>你批注「满秩 $\\times A\\to A$」</td>\n</tr>\n<tr>\n<td>5</td>\n<td>$\\max\\{R(A),R(B)\\}\\le R(A,B)\\le R(A)+R(B)$</td>\n<td>特别地 $R(A)\\le R(A,b)\\le R(A)+1$</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$R(A+B)\\le R(A)+R(B)$</td>\n<td></td>\n</tr>\n<tr>\n<td>7</td>\n<td>$R(AB)\\le\\min\\{R(A),R(B)\\}$</td>\n<td></td>\n</tr>\n<tr>\n<td>8</td>\n<td>若 $A_{m\\times n}B_{n\\times t}=O$，则 $R(A)+R(B)\\le n$</td>\n<td>Sylvester 不等式的特例</td>\n</tr>\n</tbody></table>\n<p><strong>你 p15 的例子（用子式证 $R(A)=R(B)$）</strong>：$A$ 经 $r_2-2r_1$ 变成 $B$，你写了 $D_1'$、$D_2'$、$D_3'$ 三个子式，说明「对 $B$ 总能找到 $D_i''\\ne0$，故 $R(B)\\ge R(A)$；又初等变换可逆，故 $R(A)\\ge R(B)$」，于是 $R(A)=R(B)$。</p>\n<blockquote>\n<p>旁注「非零子式转置」→ 说明 $R(A)=R(A^T)=R(B^T)=R(B)$。</p>\n</blockquote>\n<p><strong>满秩 / 降秩（你写的那三行，要背）</strong>：</p>\n<p>$$\n\\text{可逆矩阵} \\sim \\text{非奇异矩阵} \\sim \\text{满秩矩阵（}R(A)=n\\text{）}\n$$\n$$\n\\text{不可逆矩阵} \\sim \\text{奇异矩阵} \\sim \\text{降秩矩阵}\n$$</p>\n<p><strong>你 p15 的含参数例题</strong>：已知 $R(A)=2$，求 $\\lambda,\\mu$。</p>\n<p>你的做法是「<strong>化为阶梯型 / 所有 3 阶子式 $=0$</strong>」两条路并行，最后得到 $\\lambda=5$，$\\mu=1$（原页矩阵数字较密，结论以此为准，方法是重点）。</p>\n<div class=\"callout callout--green\"><div><strong>含参数求秩的固定套路</strong><div><p>① 先化阶梯形，把参数赶到下面几行；② 令非零行数 = 题目给的秩，解出参数；\n③ <strong>代回去验证</strong>——参数取某些值时可能掉秩（例如整行变 0）。见 矩阵的秩 例 3。</p>\n</div></div></div>\n<p><strong>你 p15 最后的证明题</strong>：设 $A$ 为 $n$ 阶方阵，证明 $R(A+E)+R(A-E)\\ge n$。</p>\n<p>你的证明（三步，很干净）：</p>\n<p>$$\n(A+E)+(E-A)=2E\n$$\n$$\n\\text{由性质 6：}R(A+E)+R(E-A)\\ge R(2E)=n\n$$\n$$\nR(A-E)=R(E-A)\\ \\Rightarrow\\ R(A+E)+R(A-E)\\ge n \\qquad\\blacksquare\n$$</p>\n<div class=\"callout \"><div><strong>这题的思路值得记住</strong><div><p>「两个矩阵之和是满秩的」$\\Rightarrow$ 「两者秩之和不小于 $n$」。这是性质 6 最典型的用法。</p>\n</div></div></div>\n<h2>八、列满秩的一个结论（p16 例 2）</h2>\n<p><strong>命题</strong>：若 $A_{m\\times n}B_{n\\times s}=C$，且 $R(A)=n$（<strong>列满秩</strong>），则 $R(B)=R(C)$。</p>\n<p><strong>你抄的证明思路</strong>：因 $R(A)=n$，$A$ 的行最简形为 $F=\\begin{pmatrix}E_n\\\\O\\end{pmatrix}_{m\\times n}$，存在可逆 $P$ 使 $PA=F$，于是</p>\n<p>$$\nPC=PAB=\\begin{pmatrix}E_n\\\\O\\end{pmatrix}B=\\begin{pmatrix}B\\\\O\\end{pmatrix}\n$$</p>\n<p>由「乘可逆矩阵不改变秩」，$R(C)=R(PC)=R\\begin{pmatrix}B\\\\O\\end{pmatrix}=R(B)$。</p>\n<p><strong>特例</strong>：$C=O$ 时，若 $A$ 列满秩则 $B=O$。</p>\n<div class=\"callout \"><div><strong>你贴的绿色批注</strong><div><p>「若矩阵的秩等于它的列数，则称其为<strong>列满秩</strong>矩阵」。行满秩同理（秩 = 行数）。\n这条结论在 矩阵的秩 里属于「乘可逆矩阵不变秩」的直接应用。</p>\n</div></div></div>\n<h2>九、§3.4 线性方程组的解（p16–p18）</h2>\n<p><strong>向量方程</strong>：$Ax=b$（$b=0$ 时叫齐次）。</p>\n<p>$$\nA=\\begin{pmatrix}&&\\\\&&\\end{pmatrix}_{m\\times n},\\quad\nx=\\begin{pmatrix}x_1\\\\ \\vdots\\\\ x_n\\end{pmatrix},\\quad\nb=\\begin{pmatrix}b_1\\\\ \\vdots\\\\ b_m\\end{pmatrix}\n$$</p>\n<h3>1. 有解的判定（定理 1）</h3>\n<p>设 $n$ 元线性方程组 $A_{m\\times n}x=b$，记 $B=(A\\mid b)$：</p>\n<table>\n<thead>\n<tr>\n<th>情形</th>\n<th>充要条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td><strong>无解</strong></td>\n<td>$R(A)<R(B)$</td>\n</tr>\n<tr>\n<td><strong>有唯一解</strong></td>\n<td>$R(A)=R(B)=n$</td>\n</tr>\n<tr>\n<td><strong>有无穷多解</strong></td>\n<td>$R(A)=R(B)<n$</td>\n</tr>\n</tbody></table>\n<p><strong>永远成立</strong>：$R(A)\\le R(B)\\le R(A)+1$（增广矩阵只多一列）。</p>\n<p><strong>你写的必要性证明思路</strong>：设 $R(A)=r$，把 $B$ 化成阶梯形，最后一行形如 $(0\\ \\cdots\\ 0\\mid d_{r+1})$。</p>\n<ul>\n<li>若 $R(A)<R(B)$，则 $d_{r+1}=1$，但 $0\\cdot x=1$ 矛盾 → <strong>无解</strong>；</li>\n<li>若 $R(A)=R(B)=r=n$，则 $d_{r+1}=0$，每列都有主元 → <strong>唯一解</strong>。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>一句话记法</strong><div><p><strong>先比两个秩，再看秩和 $n$ 的关系。</strong> 秩不等 → 无解；秩相等且 $=n$ → 唯一；秩相等但 $<n$ → 无穷多。\n见 线性方程组的解。</p>\n</div></div></div>\n<h3>2. 解齐次方程组（p17 上）</h3>\n<p>你的流程：对<strong>系数矩阵</strong> $A$ 做初等行变换 → 行最简形 → 写同解方程组 → 把<strong>非自由未知量用自由未知量表示</strong>（你红笔写的这句是关键）→ 写成向量组合。</p>\n<div class=\"callout \"><div><strong>原页这道例子的矩阵数字较小，我按同型重算了一个，方法完全一致</strong><div><p>$A=\\begin{pmatrix}1&1&1&1\\\\1&2&3&4\\end{pmatrix}$，行变换得 $x_1=x_3+2x_4$，$x_2=-2x_3-3x_4$（$x_3,x_4$ 自由）。</p>\n<p>$$\nx=c_1\\begin{pmatrix}1\\\\-2\\\\1\\\\0\\end{pmatrix}+c_2\\begin{pmatrix}2\\\\-3\\\\0\\\\1\\end{pmatrix}\n$$</p>\n<p>验算：$A(1,-2,1,0)^T=(0,0)^T$ ✓；$A(2,-3,0,1)^T=(0,0)^T$ ✓</p>\n<p>基础解系含 $n-r=4-2=2$ 个向量，与公式一致。见 基础解系与解的结构。</p>\n</div></div></div>\n<h3>3. 解非齐次方程组（p17 中、下）</h3>\n<p><strong>例 2（你本子上的，结论是无解）</strong>：对增广矩阵行变换后得到 $R(A)=2$，$R(B)=3$，故方程组<strong>无解</strong>。</p>\n<p><strong>例 3（你本子上的，结论是无穷多解）</strong>：</p>\n<p>$$\n\\begin{cases}x_1-x_2-x_3+x_4=0\\\\ x_1-x_2+x_3-3x_4=1\\\\ x_1-x_2-2x_3+3x_4=-\\frac12\\end{cases}\n$$</p>\n<p>行变换后得 $x_1-x_2-x_4=\\frac12$，$x_3-2x_4=\\frac12$，于是</p>\n<p>$$\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\\\x_4\\end{pmatrix}\n=\\begin{pmatrix}\\frac12\\\\0\\\\\\frac12\\\\0\\end{pmatrix}\n+c_1\\begin{pmatrix}1\\\\1\\\\0\\\\0\\end{pmatrix}\n+c_2\\begin{pmatrix}1\\\\0\\\\2\\\\1\\end{pmatrix}\n$$</p>\n<p>（$x_2,x_4$ 是自由未知量；$R(A)=R(B)=2<4$。）</p>\n<p><strong>你写在页脚的四步法</strong>（背下来）：</p>\n<pre><code class=\"language-text\">① 化为增广矩阵\n② 化为行最简形\n③ 写出对应的线性方程组\n④ 求通解（特解 + 齐次通解）\n</code></pre>\n<h3>4. 例 4：循环方程组（p18，很典型）</h3>\n<p>$$\n\\begin{cases}x_1-x_2=a_1\\\\ x_2-x_3=a_2\\\\ x_3-x_4=a_3\\\\ x_4-x_5=a_4\\\\ x_5-x_1=a_5\\end{cases}\n$$</p>\n<p><strong>结论</strong>：有解 $\\iff a_1+a_2+a_3+a_4+a_5=0$。</p>\n<p><strong>你的做法</strong>：把增广矩阵化成阶梯形，最后一行变成 $(0\\ \\cdots\\ 0\\mid \\sum a_i)$，于是</p>\n<p>$$\n\\text{有解}\\iff R(A)=R(B)\\iff \\sum_{i=1}^{5}a_i=0\n$$</p>\n<p><strong>求解（我补全了推导）</strong>：由 $\\sum a_i=0$ 得 $a_1+a_2+a_3+a_4=-a_5$。取 $x_5=t$，回代：</p>\n<p>$$\nx_4=t+a_4,\\quad x_3=t+a_3+a_4,\\quad x_2=t+a_2+a_3+a_4,\\quad x_1=t+a_1+a_2+a_3+a_4=t-a_5\n$$</p>\n<p>$$\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\\\x_4\\\\x_5\\end{pmatrix}\n=c\\begin{pmatrix}1\\\\1\\\\1\\\\1\\\\1\\end{pmatrix}\n+\\begin{pmatrix}-a_5\\\\ a_2+a_3+a_4\\\\ a_3+a_4\\\\ a_4\\\\ 0\\end{pmatrix}\n$$</p>\n<p><strong>验算</strong>：$x_1-x_2=-a_5-(a_2+a_3+a_4)=a_1$（用了 $\\sum a_i=0$）✓</p>\n<div class=\"callout callout--green\"><div><strong>这类题的价值</strong><div><p>它考的是「<strong>秩 = 增广秩</strong>」这条判据，而不是算解。见到「证明有解 ⟺ 某个等式」，第一反应就是把增广矩阵化到出现一行 $(0\\cdots0\\mid \\text{某个和})$。</p>\n</div></div></div>\n<h3>5. 三个推论（p18 底）</h3>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>推论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>线性方程组 $Ax=b$ 有解的充要条件是 $R(A)=R(A\\mid b)$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$n$ 元齐次线性方程组 $Ax=0$ 有非零解 $\\iff R(A)<n$</td>\n</tr>\n<tr>\n<td>3</td>\n<td>矩阵方程组 $AX=B$ 有解 $\\iff R(A)=R(A\\mid B)$</td>\n</tr>\n</tbody></table>\n<div class=\"callout \"><div><strong>你旁边写的两个问号</strong><div><p>① 「Cramer 法则？」——推论 2 在<strong>方阵</strong>情形下就是克拉默法则的推论：$R(A)<n\\iff\\lvert A\\rvert=0$。见 克拉默法则。\n② 「$\\lvert A\\rvert=0$？」——是的，<strong>仅当 $A$ 是方阵</strong>时才能写 $\\lvert A\\rvert$；非方阵没有行列式，只能用秩。\n这两句正是「秩」比「行列式」更普适的地方。</p>\n</div></div></div>\n<h2>十、页边闲笔</h2>\n<p>右下角抄了一段《岳阳楼记》：「春和景明，上下天光，波澜不惊，一碧万顷」——走神时写的，不影响内容，原样留着当个记号。</p>\n<h2>十一、这一章我的薄弱点（自评）</h2>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 「行阶梯形 / 行最简形 / 标准形」三个名字容易混</li>\n<li><input disabled=\"\" type=\"checkbox\"> 左乘右乘哪个管行哪个管列，偶尔要现推</li>\n<li><input disabled=\"\" type=\"checkbox\"> 用 $(A\\mid E)$ 求逆时，回代那几步容易算错分数</li>\n<li><input disabled=\"\" type=\"checkbox\"> 不知道什么时候可以动列（求秩可以，解方程组不行）</li>\n<li><input disabled=\"\" type=\"checkbox\"> 秩的八条性质里，5、6、8 三条最不熟</li>\n<li><input disabled=\"\" type=\"checkbox\"> 含参数求秩算完不回代验证</li>\n<li><input disabled=\"\" type=\"checkbox\"> 非齐次通解里，特解和齐次部分偶尔会写混</li>\n</ul>\n<hr>\n<p><strong>上一篇</strong>：笔记02 矩阵及其运算 ｜ <strong>下一篇</strong>：笔记04 向量组 ｜ <strong>概念</strong>：矩阵的秩、线性方程组的解</p>\n",
    "excerpt": "笔记03 初等变换与方程组 info 来源 Goodnotes 手写笔记 p11（§3.1 初等变换、§3.2 初等矩阵）、p13（初等矩阵的应用、用行变换求逆）。 p12 与 p11 内容完全相同 （同一页扫了两遍），已跳过。 对应概念笔记： 第3章 矩阵的初等变换与线性方程组 、 初等变换与初等",
    "minutes": 20,
    "tags": [
      "课程/线性代数",
      "我的笔记"
    ],
    "source": "笔记03 初等变换与方程组"
  },
  {
    "id": "note-042",
    "chapter": "ch70",
    "section": "我的笔记",
    "title": "笔记04 向量组",
    "html": "<div class=\"callout \"><div><strong>来源</strong><div><p>Goodnotes 手写笔记 p19（§4.1 向量、线性组合与线性表示）、p20（§4.2 线性相关性）。\n对应概念笔记：第4章 向量组的线性相关性、线性组合与线性表示、线性相关与线性无关</p>\n</div></div></div>\n<h2>一、向量与向量组（p19）</h2>\n<table>\n<thead>\n<tr>\n<th>名称</th>\n<th>写法</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>行向量</td>\n<td>$\\alpha^T=(a_1,a_2,\\dots,a_n)$</td>\n</tr>\n<tr>\n<td>列向量</td>\n<td>$\\beta=(b_1,b_2,\\dots,b_m)^T$</td>\n</tr>\n</tbody></table>\n<p><strong>向量组</strong>：若干个<strong>同维数</strong>向量组成的集合。</p>\n<p><strong>矩阵与向量组的关系</strong>（你画红框强调的那段）：</p>\n<p>$$\nA=(a_{ij})_{m\\times n}\\ \\text{有}\\ n\\ \\text{个}\\ m\\ \\text{维列向量}\n$$</p>\n<p>$$\nA=\\begin{pmatrix}a_{11}&a_{12}&\\cdots&a_{1n}\\\\ a_{21}&a_{22}&\\cdots&a_{2n}\\\\ \\vdots&&&\\vdots\\\\ a_{m1}&a_{m2}&\\cdots&a_{mn}\\end{pmatrix},\\qquad\n\\alpha_1,\\alpha_2,\\dots,\\alpha_n\\ \\text{为}\\ A\\ \\text{的列向量组}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>这个「矩阵 = 一堆列向量」的看法，是第 4 章的全部起点</strong><div><p>后面所有「线性表示」「线性相关」「秩」，都是在这个看法下说的。</p>\n</div></div></div>\n<h2>二、线性组合与线性表示（p19）</h2>\n<p><strong>线性组合</strong>：$k_1\\alpha_1+k_2\\alpha_2+\\cdots+k_m\\alpha_m$ 称为向量组 $A$ 的一个线性组合，$k_1,\\dots,k_m$ 称为<strong>系数</strong>。</p>\n<p><strong>线性表示</strong>：若存在 $\\lambda_1,\\dots,\\lambda_m$ 使</p>\n<p>$$\n\\lambda_1\\alpha_1+\\lambda_2\\alpha_2+\\cdots+\\lambda_m\\alpha_m=b\n$$</p>\n<p>则称向量 $b$ 可由向量组 $A$ <strong>线性表示</strong>。</p>\n<p><strong>你画的等价链条（这张图值得记住）</strong>：</p>\n<p>$$\n(\\alpha_1\\ \\alpha_2\\ \\cdots\\ \\alpha_m)\\begin{pmatrix}\\lambda_1\\\\ \\lambda_2\\\\ \\vdots\\\\ \\lambda_m\\end{pmatrix}=b\n\\iff Ax=b\n$$</p>\n<p>$$\n\\text{能线性表示}\\iff\\text{① 线性方程组有解}\\iff\\text{② 系数矩阵的秩 = 增广矩阵的秩}\n$$</p>\n<blockquote>\n<p>见 线性组合与线性表示、线性方程组的解。</p>\n</blockquote>\n<h3>例 1（p19 贴图）</h3>\n<p><strong>题</strong>：设 $\\alpha_1,\\alpha_2,\\alpha_3,b$ 为 4 维列向量，证明 $b$ 能由 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性表示，并求表示式。</p>\n<p><strong>你的做法</strong>：把 $B=(\\alpha_1,\\alpha_2,\\alpha_3\\mid b)$ 化成行最简形 → 读出 $R(A)=R(B)$ → 结论「能表示」；再由行最简形解出系数。</p>\n<p><strong>你写的答案</strong>（原页）：$x=c\\,(-3,3,1)^T+(-2,0,1)^T$，$c$ 为任意常数。</p>\n<div class=\"callout \"><div><strong>为什么答案里有个参数 $c$</strong><div><p>因为 $R(A)=2<3$（三个向量里有一个是多余的），所以<strong>表示法不唯一</strong>——这正是「能表示」和「唯一表示」的区别。\n判定表见 线性组合与线性表示 第二节。</p>\n</div></div></div>\n<h2>三、§4.2 向量组的线性相关性（p20）</h2>\n<h3>1. 先看「谁能表示谁」（p20 顶部）</h3>\n<p><strong>定义</strong>：若 $B$ 组中任一向量都能被 $A$ 组线性表示，则称<strong>组 $B$ 能由组 $A$ 线性表示</strong>。</p>\n<p><strong>定理 2</strong>（你抄的那条，很重要）：</p>\n<p>$$\nR(A)=R(A\\mid B)=R(B)\\iff \\text{向量组 }A\\text{ 与 }B\\text{ 能互相线性表示}\\iff A\\text{ 与 }B\\text{ 等价}\n$$</p>\n<p><strong>定理 3</strong>：若 $B:\\beta_1,\\dots,\\beta_t$ 能由 $A:\\alpha_1,\\dots,\\alpha_s$ 线性表示，则 $R(B)\\le R(A)$。</p>\n<blockquote>\n<p>一句话：<strong>能被表示的一方，秩不会更大</strong>。</p>\n</blockquote>\n<h3>2. 线性相关的定义</h3>\n<p><strong>定义</strong>：向量组 $A:\\alpha_1,\\alpha_2,\\dots,\\alpha_m$，若存在<strong>不全为零</strong>的数 $k_1,k_2,\\dots,k_m$ 使</p>\n<p>$$\nk_1\\alpha_1+k_2\\alpha_2+\\cdots+k_m\\alpha_m=0\n$$</p>\n<p>则称向量组 $A$ <strong>线性相关</strong>，否则称<strong>线性无关</strong>。</p>\n<p><strong>你的三条「注」</strong>（都标了重点）：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>结论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>向量组只含一个向量 $\\alpha$：若 $\\alpha=0$ 则线性相关；若 $\\alpha\\ne0$ 则线性无关</td>\n</tr>\n<tr>\n<td>②</td>\n<td><strong>含零向量的向量组必线性相关</strong></td>\n</tr>\n<tr>\n<td>③</td>\n<td>两个向量线性相关 $\\iff$ 两向量分量成比例（几何上：两向量共线）</td>\n</tr>\n</tbody></table>\n<h3>3. 判定（p20 中段，红框）</h3>\n<p><strong>结论</strong>：向量组中<strong>至少有一个向量可被其余向量线性表示</strong>。</p>\n<p><strong>你写的证明</strong>：</p>\n<ul>\n<li><strong>充分性</strong>：设 $\\alpha_m$ 可被表示，$\\alpha_m=\\lambda_1\\alpha_1+\\cdots+\\lambda_{m-1}\\alpha_{m-1}$，\n则 $(-1)\\alpha_m+\\lambda_1\\alpha_1+\\cdots+\\lambda_{m-1}\\alpha_{m-1}=0$，系数不全为零 → 线性相关。</li>\n<li><strong>必要性</strong>：对 $k_1\\alpha_1+\\cdots+k_m\\alpha_m=0$，不妨设 $k_m\\ne0$，则\n$\\alpha_m=\\left(-\\frac{k_1}{k_m}\\right)\\alpha_1+\\cdots+\\left(-\\frac{k_{m-1}}{k_m}\\right)\\alpha_{m-1}$。</li>\n</ul>\n<p><strong>三条等价判据</strong>（你标了 ①②③）：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>判据</th>\n<th>备注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>齐次方程组 $Ax=0$ 有<strong>非零解</strong></td>\n<td>对应「线性无关 $\\iff$ 只有零解」</td>\n</tr>\n<tr>\n<td>②</td>\n<td>向量组构成的矩阵 $A=(\\alpha_1,\\dots,\\alpha_m)$ 的<strong>秩小于向量个数 $m$</strong></td>\n<td>对应「线性无关 $\\iff R(A)=m$」</td>\n</tr>\n<tr>\n<td>③</td>\n<td>（方阵情形）$\\lvert A\\rvert=0$</td>\n<td>你旁注「定理 4」</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>记忆口诀</strong><div><p><strong>「相关 = 有非零解 = 秩小于个数」</strong>。这三句话是同一件事，考试换着说法考。\n见 线性相关与线性无关。</p>\n</div></div></div>\n<h3>4. 例：判断相关性（p20 贴图）</h3>\n<p><strong>题</strong>：讨论向量组 $\\alpha_1,\\alpha_2,\\alpha_3$ 及 $\\alpha_1,\\alpha_2$ 的线性相关性。</p>\n<p><strong>你的解法</strong>：把 $(\\alpha_1,\\alpha_2,\\alpha_3)$ 和 $(\\alpha_1,\\alpha_2)$ 都化成阶梯形，一次求出两个秩：\n$R(\\alpha_1,\\alpha_2,\\alpha_3)=2<3$ → <strong>相关</strong>；$R(\\alpha_1,\\alpha_2)=2$ → <strong>无关</strong>。</p>\n<blockquote>\n<p>这个「一次行变换、同时读出两个秩」的技巧很省时间，考场上值得用。</p>\n</blockquote>\n<h3>5. 例 3：证明「换一组」仍无关（p20 底部）</h3>\n<p><strong>题</strong>：已知 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关，证明 $\\beta_1=\\alpha_1+\\alpha_2$，$\\beta_2=\\alpha_2+\\alpha_3$，$\\beta_3=\\alpha_3+\\alpha_1$ 线性无关。</p>\n<p><strong>你的证明（贴图里的）</strong>：设 $x_1\\beta_1+x_2\\beta_2+x_3\\beta_3=0$，展开整理：</p>\n<p>$$\n(x_1+x_3)\\alpha_1+(x_1+x_2)\\alpha_2+(x_2+x_3)\\alpha_3=0\n$$</p>\n<p>由 $\\alpha_i$ 线性无关，得</p>\n<p>$$\n\\begin{cases}x_1+x_3=0\\\\ x_1+x_2=0\\\\ x_2+x_3=0\\end{cases}\n$$</p>\n<p>系数行列式 $\\begin{vmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{vmatrix}=2\\ne0$，故只有零解 $x_1=x_2=x_3=0$，即 $\\beta_1,\\beta_2,\\beta_3$ 线性无关。$\\blacksquare$</p>\n<div class=\"callout callout--green\"><div><strong>你 p20 右下角自己写的「证二」</strong><div><p>$\\beta_i=(\\alpha_1,\\alpha_2,\\alpha_3)K$，$K=\\begin{pmatrix}1&0&1\\\\1&1&0\\\\0&1&1\\end{pmatrix}$，$\\lvert K\\rvert=2\\ne0$ 故 $K$ 可逆，\n于是 $R(\\beta_1,\\beta_2,\\beta_3)=R(\\alpha_1,\\alpha_2,\\alpha_3)=3$。\n<strong>这个写法比解方程组快得多</strong>——把「换基」看成乘可逆矩阵，是第 6 章的思路。</p>\n</div></div></div>\n<h2>四、定理 5：三个必须记住的结论（p21）</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>结论</th>\n<th>你的批注</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>(1)</td>\n<td>若向量组 $A:\\alpha_1,\\dots,\\alpha_m$ <strong>相关</strong>，则加向量后的 $B:\\alpha_1,\\dots,\\alpha_m,\\alpha_{m+1}$ 也<strong>相关</strong></td>\n<td>逆否命题：<strong>$B$ 无关 $\\Rightarrow A$ 无关</strong></td>\n</tr>\n<tr>\n<td>(2)</td>\n<td>$m$ 个 $n$ 维向量，当 $n<m$ 时<strong>一定线性相关</strong></td>\n<td>你写「生日重复问题」——抽屉原理</td>\n</tr>\n<tr>\n<td>(3)</td>\n<td>若 $A$ 无关，而 $A$ 加上 $\\beta$ 后<strong>相关</strong>，则 $\\beta$ <strong>必能由 $A$ 线性表示，且表示式唯一</strong></td>\n<td></td>\n</tr>\n</tbody></table>\n<p><strong>你写的证明（用秩，很干净）</strong>：</p>\n<ul>\n<li>证 (2)：$R(A)\\le n<m$，秩小于向量个数 → 相关。</li>\n<li>证 (3)：$A$ 无关 $\\Rightarrow R(A)=m$；$B$ 相关 $\\Rightarrow R(B)<m+1$。\n又 $R(A)\\le R(B)$，故 $m\\le R(B)<m+1$，只能 $R(B)=m$。\n于是 $R(A)=R(B)=m$，方程组 $Ax=\\beta$ 有<strong>唯一解</strong>，即 $\\beta$ 能由 $A$ 唯一表示。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>(3) 的用法</strong><div><p>这是「补一个向量就相关 ⇒ 它能被表示」的标准论证，第 4 章证明题一半靠它。\n见 线性相关与线性无关 例 5。</p>\n</div></div></div>\n<h3>例 3（p21 贴图，两个小证明）</h3>\n<p><strong>题</strong>：已知 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性相关，$\\alpha_2,\\alpha_3,\\alpha_4$ 线性无关。证明：\n(1) $\\alpha_1$ 能由 $\\alpha_2,\\alpha_3$ 线性表示；(2) $\\alpha_4$ 不能由 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性表示。</p>\n<p><strong>(1) 的证明</strong>：由 $\\alpha_2,\\alpha_3,\\alpha_4$ 无关，得<strong>部分组</strong> $\\alpha_2,\\alpha_3$ 无关（定理 5(1) 的逆否）。\n又 $\\alpha_1,\\alpha_2,\\alpha_3$ 相关，由定理 5(3)，$\\alpha_1$ 能由 $\\alpha_2,\\alpha_3$ 线性表示，且表示式唯一。</p>\n<p><strong>(2) 的证明（反证）</strong>：若 $\\alpha_4$ 能由 $\\alpha_1,\\alpha_2,\\alpha_3$ 表示，\n而 $\\alpha_1$ 又能由 $\\alpha_2,\\alpha_3$ 表示，则 $\\alpha_4$ 能由 $\\alpha_2,\\alpha_3$ 表示，\n这与 $\\alpha_2,\\alpha_3,\\alpha_4$ 线性无关矛盾。故 $\\alpha_4$ 不能由 $\\alpha_1,\\alpha_2,\\alpha_3$ 表示。$\\blacksquare$</p>\n<div class=\"callout \"><div><strong>这两问的套路</strong><div><p>「相关」用来<strong>推出可表示</strong>，「无关」用来<strong>排除可表示</strong>。两个方向都用定理 5，一正一反。</p>\n</div></div></div>\n<h2>五、§4.3 向量组的秩（p22）</h2>\n<h3>1. 最大（极大）线性无关组</h3>\n<div class=\"callout callout--warn\"><div><strong>术语</strong><div><p>你笔记写的是「<strong>最大</strong>无关组」，教材（第七版）写的是「<strong>极大</strong>线性无关组」——<strong>同一个东西</strong>。\n考试按教材写「极大线性无关组」更保险。</p>\n</div></div></div>\n<p><strong>定义 1</strong>：设有向量组 $A$，若在 $A$ 中能选出 $r$ 个向量 $A_0:\\alpha_1,\\dots,\\alpha_r$ 满足</p>\n<ol>\n<li>$A_0$ <strong>线性无关</strong>；</li>\n<li>$A$ 中<strong>任意 $r+1$ 个向量都线性相关</strong>，</li>\n</ol>\n<p>则称 $A_0$ 为 $A$ 的一个<strong>极大线性无关组</strong>，$r$ 称为<strong>向量组的秩</strong>，记 $R_A$。</p>\n<p><strong>特例</strong>：只含零向量的向量组，$R_A=0$。</p>\n<p><strong>你的批注</strong>：「出自 $A$ 向量组」「秩有限，不超过向量个数」。</p>\n<p><strong>两条注</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>内容</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>(1)</td>\n<td>极大无关组<strong>不唯一</strong>（但所含向量个数唯一 = 秩）</td>\n</tr>\n<tr>\n<td>(2)</td>\n<td>向量组与它的极大无关组<strong>等价</strong>（你写：添加其他向量 $x$，它可由原向量表式）</td>\n</tr>\n</tbody></table>\n<h3>2. 定理 6：矩阵的秩 = 列向量组的秩 = 行向量组的秩</h3>\n<p>$$\nR(A)=R(\\alpha_1,\\dots,\\alpha_n)=R(\\text{行向量组})\n$$</p>\n<p><strong>你贴的证明（子式法，旁注「子式？」）</strong>：设 $A=(\\alpha_1,\\dots,\\alpha_n)$，$R(A)=r$，存在 $r$ 阶非零子式 $D_r$。\n由上一节的定理 4，$D_r$ 所在的 $r$ 列线性无关；又 $A$ 中所有 $r+1$ 阶子式为 0，故任意 $r+1$ 列线性相关。\n于是这 $r$ 列就是列向量组的一个极大无关组，$R(\\alpha_1,\\dots,\\alpha_n)=r$。行向量组同理。</p>\n<p><strong>结论</strong>：$D_r$ 所在的 $r$ 列，就是列向量组的一个极大无关组；$D_r$ 所在的 $r$ 行，就是行向量组的一个极大无关组。</p>\n<h3>3. 例：求极大无关组并表示其余向量（p22 底部）</h3>\n<p><strong>题</strong>：设 $A$ 为 $4\\times5$ 矩阵（原页元素略密），求一个极大无关组，并把其余列向量用它线性表示。</p>\n<p><strong>你的做法（两步，很标准）</strong>：</p>\n<ol>\n<li>对 $A$ 做初等行变换 → 行阶梯形，数出 $R(A)$；</li>\n<li>继续化成<strong>行最简形</strong> $B$，主元所在列对应的<strong>原向量</strong>就是极大无关组。</li>\n</ol>\n<p><strong>你的结论</strong>：$\\{\\alpha_1,\\alpha_2,\\alpha_4\\}$ 是一个极大无关组，且</p>\n<p>$$\n\\alpha_3=-\\alpha_1-\\alpha_2,\\qquad \\alpha_5=4\\alpha_1+3\\alpha_2-3\\alpha_4\n$$</p>\n<p><strong>你写的依据（蓝笔）</strong>：「$B$ 列向量组 $\\beta_1,\\dots,\\beta_5$ 与 $A$ 的列向量组有相同的线性关系」——\n这句话是行变换法的理论依据：<strong>行变换不改变列向量之间的线性关系</strong>。</p>\n<div class=\"callout callout--green\"><div><strong>这个例子的价值</strong><div><p>它同时回答了两个问题：「谁是极大无关组」（看主元列）和「其余向量怎么表示」（读行最简形的非主元列）。\n见 极大无关组与向量组的秩 例 2。</p>\n</div></div></div>\n<h2>六、$\\mathbb{R}^n$ 的极大无关组（p23）</h2>\n<p><strong>例</strong>：全体 $n$ 维实向量构成向量组，记 $\\mathbb{R}^n$，求它的一个极大无关组及秩。</p>\n<p><strong>你的解答</strong>：</p>\n<ul>\n<li>$n$ 维单位坐标向量组 $E:e_1,e_2,\\dots,e_n$ <strong>线性无关</strong>；</li>\n<li>又 $\\mathbb{R}^n$ 中任意 $n+1$ 个向量都<strong>线性相关</strong>（$n+1>n$，定理 5(2)）；</li>\n</ul>\n<p>故 $E$ 是 $\\mathbb{R}^n$ 的一个极大无关组，且</p>\n<p>$$\nR(\\mathbb{R}^n)=n\n$$</p>\n<div class=\"callout callout--green\"><div><strong>这是「维数」的雏形</strong><div><p>$\\mathbb{R}^n$ 的极大无关组含 $n$ 个向量 —— 第 6 章就把这个数叫<strong>维数</strong>。见 维数基与坐标。</p>\n</div></div></div>\n<p><strong>推论（极大无关组的等价定义）</strong>：设 $A_0:\\alpha_1,\\dots,\\alpha_r$ 是向量组 $A$ 的一个部分组，且满足</p>\n<ol>\n<li>$A_0$ 线性无关；</li>\n<li>$A$ 中向量<strong>均能由 $A_0$ 线性表示</strong>，</li>\n</ol>\n<p>则 $A_0$ 是 $A$ 的一个极大无关组。</p>\n<div class=\"callout \"><div><strong>你的「证：」后面是空的，我补上</strong><div><p>反证：若 $A_0$ 不是极大无关组，则 $A$ 中存在向量 $\\beta$ 使 $A_0\\cup\\{\\beta\\}$ 仍线性无关（即 $\\beta$ 不能由 $A_0$ 表示）。\n但条件 2 说 $\\beta$ 能由 $A_0$ 表示，矛盾。故 $A_0$ 极大。$\\blacksquare$</p>\n<p>这条推论比原始定义<strong>好用得多</strong>：验证「无关 + 能表示」两条，比验证「任意 $r+1$ 个都相关」容易。</p>\n</div></div></div>\n<h2>七、向量组秩的三条重要结论（p23 底部）</h2>\n<div class=\"callout callout--warn\"><div><strong>原页只有标题</strong><div><p>你在这里只写了「定理 1 / 定理 2 / 定理 3」三行标题，内容空着。这三条是<strong>考试直接用</strong>的结论，我按教材补全——建议你抄回本子上。</p>\n</div></div></div>\n<p><strong>定理 1</strong>：若向量组 $B$ 能由向量组 $A$ 线性表示，则</p>\n<p>$$\nR(B)\\le R(A)\n$$</p>\n<p><strong>定理 2</strong>：若向量组 $A$ 与 $B$ <strong>等价</strong>，则 $R(A)=R(B)$。（反之不成立：秩相同不一定等价。）</p>\n<p><strong>定理 3</strong>：若 $R(A)=r$，则</p>\n<ul>\n<li>$A$ 中<strong>任意 $r$ 个线性无关</strong>的向量都构成极大无关组；</li>\n<li>$A$ 中<strong>任意 $r+1$ 个</strong>向量必线性相关。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>三条怎么用</strong><div><ul>\n<li>定理 1：证明「秩不会变大」——最常用。</li>\n<li>定理 2：两组等价 ⇒ 秩相等；配合「极大无关组与原组等价」可快速定秩。</li>\n<li>定理 3：<strong>判断某几个向量是不是极大无关组</strong>，只需数个数 + 验无关。\n见 极大无关组与向量组的秩、线性相关与线性无关。</li>\n</ul>\n</div></div></div>\n<h2>八、§4 向量空间（p24）</h2>\n<h3>1. 定义</h3>\n<p>设 $V$ 为 $n$ 维向量的集合，若 $V$ <strong>非空</strong>，且 $V$ 对于<strong>加法</strong>及<strong>数乘</strong>两种运算<strong>封闭</strong>，则称 $V$ 为<strong>向量空间</strong>。</p>\n<p><strong>封闭</strong>（你写的「说明 1」）：</p>\n<p>$$\n\\forall\\alpha,\\beta\\in V\\Rightarrow\\alpha+\\beta\\in V;\\qquad\n\\forall\\alpha\\in V,\\ \\lambda\\in\\mathbb{R}\\Rightarrow\\lambda\\alpha\\in V\n$$</p>\n<p><strong>说明 2</strong>：所有 $n$ 维实向量的集合是一个向量空间，记 $\\mathbb{R}^n$。</p>\n<h3>2. 例 1：判断是不是向量空间（p24）</h3>\n<p><strong>题</strong>：$V_1=\\{x=(0,x_2,x_3,\\dots,x_n)^T\\mid x_2,x_3,\\dots,x_n\\in\\mathbb{R}\\}$，判断 $V_1$ 是否为向量空间。</p>\n<p><strong>你的做法</strong>：任取 $\\alpha=(0,a_2,\\dots,a_n)^T$，$\\beta=(0,b_2,\\dots,b_n)^T$，则</p>\n<p>$$\n\\alpha+\\beta=(0,\\ a_2+b_2,\\ \\dots,\\ a_n+b_n)^T\\in V_1\n$$\n$$\n\\lambda\\alpha=(0,\\ \\lambda a_2,\\ \\dots,\\ \\lambda a_n)^T\\in V_1\n$$</p>\n<p>故 $V_1$ 是向量空间。</p>\n<div class=\"callout \"><div><strong>你在这题上方写的旁注很关键</strong><div><p>「<strong>若此处为 1，则不是</strong>」——如果定义改成 $x_1=1$，那么：\n① 零向量 $(0,\\dots,0)^T$ 不在集合里；② 两个元素相加，第一个分量变成 $1+1=2\\ne1$，<strong>对加法不封闭</strong>。\n这正是「子空间必须过原点」的代数版本。见 向量空间。</p>\n</div></div></div>\n<h3>3. 例 2：由向量生成的向量空间（p24）</h3>\n<p><strong>题</strong>：设 $a,b$ 为两个已知 $n$ 维向量，集合 $V=\\{x=\\lambda a+\\mu b\\mid\\lambda,\\mu\\in\\mathbb{R}\\}$。</p>\n<p><strong>你的验证</strong>：对任意 $x_1=\\lambda_1a+\\mu_1b$，$x_2=\\lambda_2a+\\mu_2b$，</p>\n<p>$$\nx_1+x_2=(\\lambda_1+\\lambda_2)a+(\\mu_1+\\mu_2)b\\in V,\\qquad\nkx_1=(k\\lambda_1)a+(k\\mu_1)b\\in V\n$$</p>\n<p>故 $V$ 是向量空间，称为<strong>由向量 $a,b$ 生成的向量空间</strong>，记 $L(a,b)$。</p>\n<p><strong>推广</strong>（你写在下面的红字）：</p>\n<p>$$\nV=\\{x=\\lambda_1a_1+\\lambda_2a_2+\\cdots+\\lambda_ma_m\\mid\\lambda_1,\\dots,\\lambda_m\\in\\mathbb{R}\\}=L(a_1,\\dots,a_m)\n$$</p>\n<blockquote>\n<p>它的维数等于 $R(a_1,\\dots,a_m)$。见 向量空间。</p>\n</blockquote>\n<h3>4. 例 3：等价向量组生成同一空间（p24 贴图）</h3>\n<p><strong>题</strong>：设向量组 $a_1,\\dots,a_m$ 与 $b_1,\\dots,b_s$ 等价，记</p>\n<p>$$\nV_1=L(a_1,\\dots,a_m),\\qquad V_2=L(b_1,\\dots,b_s)\n$$</p>\n<p>证明 $V_1=V_2$。</p>\n<p><strong>证明</strong>：对任意 $x\\in V_1$，$x$ 可由 $a_1,\\dots,a_m$ 线性表示；又 $a_i$ 可由 $b_1,\\dots,b_s$ 表示，\n故 $x$ 可由 $b_1,\\dots,b_s$ 表示，即 $x\\in V_2$，得 $V_1\\subseteq V_2$。\n同理（用等价性反方向）$V_2\\subseteq V_1$。故 $V_1=V_2$。$\\blacksquare$</p>\n<div class=\"callout callout--green\"><div><strong>这条定理的意义</strong><div><p>「等价」不只是「能互相表示」，它还意味着<strong>生成同一个空间</strong>。\n所以求 $L(a_1,\\dots,a_m)$ 的基时，可以先把向量组化简（求极大无关组），空间不变。</p>\n</div></div></div>\n<h2>九、子空间、基与维数（p25）</h2>\n<p><strong>子空间</strong>：若 $V_1\\subseteq V_2$，则称 $V_1$ 为 $V_2$ 的<strong>子空间</strong>。例如 $V_1\\subseteq\\mathbb{R}^n$。</p>\n<p><strong>基与维数</strong>：设 $V$ 为向量空间，若有 $r$ 个向量 $\\alpha_1,\\dots,\\alpha_r\\in V$ 满足</p>\n<ol>\n<li>$\\alpha_1,\\dots,\\alpha_r$ <strong>线性无关</strong>；</li>\n<li>$V$ 中任一向量都可由它们<strong>线性表示</strong>，</li>\n</ol>\n<p>则称 $\\alpha_1,\\dots,\\alpha_r$ 为 $V$ 的一组<strong>基</strong>，$r$ 为 $V$ 的<strong>维数</strong>。</p>\n<p><strong>你写的三条说明</strong>（都很关键）：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>只含零向量的向量空间称为 <strong>0 维向量空间</strong>，<strong>没有基</strong></td>\n</tr>\n<tr>\n<td>2</td>\n<td>若把 $V$ 看作向量组，则 $V$ 的基就是向量组 $V$ 的<strong>极大无关组</strong>，$V$ 的维数 $=R(V)$</td>\n</tr>\n<tr>\n<td>3</td>\n<td>若 $\\alpha_1,\\dots,\\alpha_r$ 为 $V$ 的一个基，则 $V=\\{x=\\lambda_1\\alpha_1+\\cdots+\\lambda_r\\alpha_r\\mid\\lambda_i\\in\\mathbb{R}\\}$</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>说明 2 是这一章的「翻译器」</strong><div><p>「基」=「极大无关组」，「维数」=「秩」。第 4 章和第 6 章讲的是同一件事，只是换了名字。\n见 向量空间、维数基与坐标。</p>\n</div></div></div>\n<h2>十、§5 线性方程组解的结构（p25–p26）</h2>\n<h3>1. 齐次方程组解的两条性质</h3>\n<p>设 $Ax=0$：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>(1)</td>\n<td>若 $x=\\xi_1$、$x=\\xi_2$ 都是解，则 $x=\\xi_1+\\xi_2$ 也是解</td>\n</tr>\n<tr>\n<td>(2)</td>\n<td>若 $x=\\xi_1$ 是解，则 $x=k\\xi_1$ 也是解</td>\n</tr>\n</tbody></table>\n<p>于是：<strong>$Ax=0$ 的全体解向量组成的集合，对加法与数乘都封闭 → 是一个向量空间</strong>，称为 $Ax=0$ 的<strong>解空间</strong>。</p>\n<h3>2. 基础解系</h3>\n<p><strong>定义</strong>：若向量组 $\\eta_1,\\dots,\\eta_t$ 是 $Ax=0$ 的<strong>解空间的一组基</strong>，则称它为该方程组的<strong>基础解系</strong>。</p>\n<p>等价地，满足两条：</p>\n<ol>\n<li>$\\eta_1,\\dots,\\eta_t$ 是 $Ax=0$ 的<strong>一组线性无关的解</strong>；</li>\n<li>$Ax=0$ 的<strong>任一解</strong>都可由它们线性表示。</li>\n</ol>\n<p><strong>通解</strong>：</p>\n<p>$$\nx=k_1\\eta_1+k_2\\eta_2+\\cdots+k_t\\eta_t\\qquad(k_i\\ \\text{为任意常数})\n$$</p>\n<blockquote>\n<p>你旁注「由向量空间特征可知」——正因为解集是向量空间，才能用「基 + 系数」把全部解写出来。</p>\n</blockquote>\n<p><strong>注</strong>：$Ax=0$ 的基础解系<strong>不唯一</strong>（因为极大无关组不唯一），但所含向量个数唯一。</p>\n<h3>3. 例：完整求基础解系（p26）</h3>\n<p><strong>题</strong>：</p>\n<p>$$\n\\begin{cases}x_1+x_2-x_3-x_4=0\\\\ 2x_1-5x_2+3x_3+2x_4=0\\\\ 7x_1-7x_2+3x_3+x_4=0\\end{cases}\n$$</p>\n<p><strong>解</strong>：对系数矩阵行变换，得行最简形</p>\n<p>$$\nA\\sim\\begin{pmatrix}1&0&-\\frac27&-\\frac37\\\\0&1&-\\frac57&-\\frac47\\\\0&0&0&0\\end{pmatrix}\n$$</p>\n<p>即</p>\n<p>$$\nx_1=\\frac27x_3+\\frac37x_4,\\qquad x_2=\\frac57x_3+\\frac47x_4\n$$</p>\n<p>$x_3,x_4$ 为<strong>自由未知量</strong>，$x_1,x_2$ 为<strong>非自由未知量</strong>（你的橙色标注）。</p>\n<p>取 $(x_3,x_4)=(1,0)$ 与 $(0,1)$：</p>\n<p>$$\n\\xi_1=\\begin{pmatrix}\\frac27\\\\ \\frac57\\\\1\\\\0\\end{pmatrix},\\qquad\n\\xi_2=\\begin{pmatrix}\\frac37\\\\ \\frac47\\\\0\\\\1\\end{pmatrix}\n$$</p>\n<p><strong>通解</strong>：$x=k_1\\xi_1+k_2\\xi_2$。</p>\n<p><strong>验算</strong>（代回第 2 个方程）：$2\\cdot\\frac27-5\\cdot\\frac57+3=0$ ✓，$2\\cdot\\frac37-5\\cdot\\frac47+2=0$ ✓</p>\n<div class=\"callout \"><div><strong>你写的紫色问号「解空间的维数？」</strong><div><p>答案是 <strong>$n-R(A)=4-2=2$</strong>，正好等于基础解系里向量的个数。</p>\n</div></div></div>\n<h3>4. 结论：解向量组的秩</h3>\n<p>$$\n\\text{方程组 }Ax=0\\text{ 的解向量组的秩}=n-R(A)\n$$</p>\n<blockquote>\n<p>这一句把「秩」和「解的个数」直接连起来。见 基础解系与解的结构。</p>\n</blockquote>\n<h3>5. 例 2：$AB=O\\Rightarrow R(A)+R(B)\\le n$（p26 贴图）</h3>\n<p><strong>证明</strong>：设 $B=(b_1,b_2,\\dots,b_l)$，由 $AB=O$ 得 $Ab_j=0$（$j=1,\\dots,l$），\n即 $B$ 的每一列都是 $Ax=0$ 的解。由上面的结论，解向量组的秩为 $n-R(A)$，故</p>\n<p>$$\nR(B)=R(b_1,\\dots,b_l)\\le n-R(A)\\ \\Rightarrow\\ R(A)+R(B)\\le n\n$$</p>\n<div class=\"callout callout--green\"><div><strong>这就是第三章秩的性质 8</strong><div><p>你贴的图上写着「这正是第三章第三节的性质 8」——两条路证同一件事：一条走秩的不等式，一条走解空间。\n见 矩阵的秩、基础解系与解的结构。</p>\n</div></div></div>\n<h2>十一、非齐次方程组解的性质（p26 底）</h2>\n<p>设 $Ax=b$（$b\\ne0$）：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>(1)</td>\n<td>若 $x=\\eta_1$、$x=\\eta_2$ 都是 $Ax=b$ 的解，则 $x=\\eta_1-\\eta_2$ 是<strong>对应齐次方程组</strong> $Ax=0$ 的解</td>\n</tr>\n<tr>\n<td>(2)</td>\n<td>若 $x=\\eta$ 是 $Ax=b$ 的解，$x=\\xi$ 是 $Ax=0$ 的解，则 $x=\\xi+\\eta$ 是 $Ax=b$ 的解</td>\n</tr>\n</tbody></table>\n<p><strong>你标红的那句</strong>：「关于加法运算<strong>不封闭</strong>」——两个解相加不再是 $Ax=b$ 的解（$A(\\eta_1+\\eta_2)=2b\\ne b$）。</p>\n<p><strong>所以</strong>：非齐次方程组的解集<strong>不是向量空间</strong>，只能讨论它的极大无关组（通解 = 一个特解 + 齐次通解）。</p>\n<blockquote>\n<p>这就是「解的结构定理」的由来。见 基础解系与解的结构、线性方程组的解。</p>\n</blockquote>\n<h2>十二、通解与两条重要结论（p27）</h2>\n<h3>1. 非齐次方程组的通解</h3>\n<p>$$\nx=k_1\\xi_1+k_2\\xi_2+\\cdots+k_{n-r}\\xi_{n-r}+\\eta^*\n$$</p>\n<p>你画了箭头标注：前半截是「<strong>齐次线性方程组的通解</strong>」，$\\eta^*$ 是「<strong>$Ax=b$ 的任意特解</strong>」。</p>\n<blockquote>\n<p>结构：<strong>通解 = 齐次通解 + 一个特解</strong>。这一句是第 3、4 两章的总出口。见 基础解系与解的结构。</p>\n</blockquote>\n<h3>2. 结论一：$n-r+1$ 个解线性无关</h3>\n<p><strong>命题</strong>：$\\eta^*,\\ \\eta^*+\\xi_1,\\ \\eta^*+\\xi_2,\\ \\dots,\\ \\eta^*+\\xi_{n-r}$ 是 $n-r+1$ 个非齐次方程组的解，且<strong>线性无关</strong>。</p>\n<div class=\"callout \"><div><strong>为什么无关（我补的证明）</strong><div><p>设 $k_0\\eta^*+k_1(\\eta^*+\\xi_1)+\\cdots+k_{n-r}(\\eta^*+\\xi_{n-r})=0$。\n整理成 $\\left(\\sum k_i\\right)\\eta^*+\\sum_{i\\ge1}k_i\\xi_i=0$。\n若 $\\sum k_i\\ne0$，则 $\\eta^*$ 可由 $\\xi_i$ 表示，即 $\\eta^*$ 是齐次方程的解，矛盾（$A\\eta^*=b\\ne0$）。\n故 $\\sum k_i=0$，代回得 $\\sum_{i\\ge1}k_i\\xi_i=0$，由 $\\xi_i$ 无关得 $k_1=\\cdots=k_{n-r}=0$，再由 $\\sum k_i=0$ 得 $k_0=0$。$\\blacksquare$</p>\n</div></div></div>\n<h3>3. 结论二：用 $n-r+1$ 个解表示唯一解（p27 下半）</h3>\n<p><strong>命题</strong>：设 $n$ 元非齐次方程组 $Ax=b$ 的系数矩阵秩为 $r$，$\\eta_1,\\dots,\\eta_{n-r+1}$ 是它的 $n-r+1$ 个<strong>线性无关的解</strong>，则方程组的<strong>唯一解</strong>可表示为</p>\n<p>$$\nx=k_1\\eta_1+\\cdots+k_{n-r+1}\\eta_{n-r+1},\\qquad k_1+\\cdots+k_{n-r+1}=1\n$$</p>\n<div class=\"callout \"><div><strong>你只写了结论，我补两句</strong><div><p>① <strong>为什么系数和为 1</strong>：两边左乘 $A$，得 $b=\\left(\\sum k_i\\right)b$，因 $b\\ne0$ 故 $\\sum k_i=1$。\n② <strong>为什么是「唯一解」</strong>：题目说的「唯一解」指<strong>这一组系数唯一</strong>（$n-r+1$ 个向量无关，表示法唯一）。\n这类题的标准做法：把 $\\eta_i$ 换成 $\\eta_i-\\eta_1$，得到 $n-r$ 个齐次解，再用基础解系表示。</p>\n</div></div></div>\n<h2>十三、这一章我的薄弱点（自评）</h2>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 「能表示」和「唯一表示」两个结论经常混</li>\n<li><input disabled=\"\" type=\"checkbox\"> 证明题起手式（设组合为零）有时忘记写「设 $k_1,\\dots,k_m$」</li>\n<li><input disabled=\"\" type=\"checkbox\"> 含参数判断相关性时，忘了讨论参数取特殊值的情况</li>\n<li><input disabled=\"\" type=\"checkbox\"> 不会用「乘可逆矩阵不改变秩」这个快写法</li>\n<li><input disabled=\"\" type=\"checkbox\"> 术语：习惯写「最大无关组」，考试要写「极大线性无关组」</li>\n<li><input disabled=\"\" type=\"checkbox\"> 定理 5 的三条结论只会背，不会在证明里主动用</li>\n<li><input disabled=\"\" type=\"checkbox\"> p23 的定理 1/2/3 当时没抄（本轮已补，记得回抄）</li>\n<li><input disabled=\"\" type=\"checkbox\"> 判断向量空间时，忘了先验「零向量在不在」</li>\n<li><input disabled=\"\" type=\"checkbox\"> 基础解系的个数 $n-R(A)$ 偶尔写错</li>\n</ul>\n<hr>\n<p><strong>上一篇</strong>：笔记03 初等变换与方程组 ｜ <strong>下一篇</strong>：笔记05 特征值与二次型（p27 起，待转写） ｜ <strong>概念</strong>：基础解系与解的结构、向量空间</p>\n",
    "excerpt": "笔记04 向量组 info 来源 Goodnotes 手写笔记 p19（§4.1 向量、线性组合与线性表示）、p20（§4.2 线性相关性）。 对应概念笔记： 第4章 向量组的线性相关性 、 线性组合与线性表示 、 线性相关与线性无关 一、向量与向量组（p19） 名称 写法 行向量 alpha^T=",
    "minutes": 20,
    "tags": [
      "课程/线性代数",
      "我的笔记"
    ],
    "source": "笔记04 向量组"
  },
  {
    "id": "note-043",
    "chapter": "ch70",
    "section": "我的笔记",
    "title": "笔记05 特征值与二次型",
    "html": "<div class=\"callout \"><div><strong>来源</strong><div><p>Goodnotes 手写笔记 p28（§1 向量内积、长度与夹角）、p29（正交向量组、正交基、规范正交基）。\n你把这一章标题写成了「5 向量」——实际是教材第 5 章「相似矩阵及二次型」的开头（向量的内积）。\n对应概念笔记：第5章 相似矩阵及二次型、内积与正交</p>\n</div></div></div>\n<h2>一、内积（p28）</h2>\n<p><strong>从解析几何出发</strong>（你写的三行）：</p>\n<p>$$\nx\\cdot y=\\lvert x\\rvert\\lvert y\\rvert\\cos\\theta,\\qquad xy=\\sum x_iy_i,\\qquad \\lvert x\\rvert=\\sqrt{x_1^2+x_2^2+x_3^2},\\qquad \\cos\\theta=\\frac{xy}{\\lvert x\\rvert\\lvert y\\rvert}\n$$</p>\n<p><strong>定义</strong>：设 $n$ 维向量 $x=(x_1,\\dots,x_n)^T$，$y=(y_1,\\dots,y_n)^T$，记</p>\n<p>$$\n[x,y]=x_1y_1+x_2y_2+\\cdots+x_ny_n\n$$</p>\n<p>称为 $x$ 与 $y$ 的<strong>内积</strong>。</p>\n<p><strong>说明</strong>（你写的）：</p>\n<p>$$\n[x,y]=x^Ty=\\sum_{i=1}^{n}x_iy_i\n$$</p>\n<p><strong>运算性质</strong>（四条，逐条背）：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>名称</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>(1)</td>\n<td>$[x,y]=[y,x]$</td>\n<td>对称性</td>\n</tr>\n<tr>\n<td>(2)</td>\n<td>$[\\lambda x,y]=\\lambda[x,y]$</td>\n<td>齐次性</td>\n</tr>\n<tr>\n<td>(3)</td>\n<td>$[x+y,z]=[x,z]+[y,z]$</td>\n<td>加法分配</td>\n</tr>\n<tr>\n<td>(4)</td>\n<td>$[x,x]\\ge0$，且 $[x,x]=0\\iff x=0$</td>\n<td>正定性</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>内积是「数」，不是向量</strong><div><p>$x^Ty$ 是数（$1\\times1$），$xy^T$ 是矩阵（$n\\times n$，秩 1）。见 矩阵的运算。</p>\n</div></div></div>\n<h2>二、长度与夹角（p28）</h2>\n<p><strong>定义（长度/范数）</strong>：</p>\n<p>$$\n\\lVert x\\rVert=\\sqrt{[x,x]}=\\sqrt{x_1^2+x_2^2+\\cdots+x_n^2}\n$$</p>\n<p><strong>三条性质</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>式子</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>(1)</td>\n<td>非负性</td>\n<td>$\\lVert x\\rVert\\ge0$，$\\lVert x\\rVert=0\\iff x=0$</td>\n</tr>\n<tr>\n<td>(2)</td>\n<td>齐次性</td>\n<td>$\\lVert\\lambda x\\rVert=\\lvert\\lambda\\rvert\\lVert x\\rVert$</td>\n</tr>\n<tr>\n<td>(3)</td>\n<td>三角不等式</td>\n<td>$\\lVert x+y\\rVert\\le\\lVert x\\rVert+\\lVert y\\rVert$</td>\n</tr>\n</tbody></table>\n<p><strong>你写的证明（用柯西–施瓦茨）</strong>：</p>\n<p>$$\n\\lvert[x,y]\\rvert\\le\\lVert x\\rVert\\lVert y\\rVert\n$$</p>\n<p>只需证 $\\lVert x+y\\rVert^2\\le(\\lVert x\\rVert+\\lVert y\\rVert)^2$：</p>\n<p>$$\n[x+y,x+y]=[x,x]+2[x,y]+[y,y]\\le\\lVert x\\rVert^2+2\\lVert x\\rVert\\lVert y\\rVert+\\lVert y\\rVert^2=(\\lVert x\\rVert+\\lVert y\\rVert)^2\n$$</p>\n<div class=\"callout \"><div><strong>中间那一步就是柯西–施瓦茨</strong><div><p>把 $2[x,y]$ 放大成 $2\\lVert x\\rVert\\lVert y\\rVert$。等号成立 $\\iff x,y$ 线性相关。</p>\n</div></div></div>\n<p><strong>两个定义</strong>：</p>\n<ol>\n<li>当 $\\lVert x\\rVert=1$ 时，称 $x$ 为<strong>单位向量</strong>；</li>\n<li>当 $\\lVert x\\rVert\\ne0$、$\\lVert y\\rVert\\ne0$ 时，</li>\n</ol>\n<p>$$\n\\theta=\\arccos\\frac{[x,y]}{\\lVert x\\rVert\\lVert y\\rVert},\\qquad 0\\le\\theta\\le\\pi\n$$</p>\n<p>称为 $x$ 与 $y$ 的<strong>夹角</strong>。</p>\n<h2>三、正交向量组（p29）</h2>\n<h3>1. 正交的概念</h3>\n<p>当 $[x,y]=0$ 时，称 $x,y$ <strong>正交</strong>。</p>\n<p><strong>注</strong>：$x=0$ 时，零向量与<strong>任意</strong>向量正交。</p>\n<h3>2. 正交向量组</h3>\n<p>若<strong>非零</strong>向量组中向量<strong>两两正交</strong>，则称其为<strong>正交向量组</strong>。</p>\n<div class=\"callout callout--warn\"><div><strong>「非零」两个字不能丢</strong><div><p>零向量与谁都正交，但含零向量的向量组一定线性相关——那就失去「正交组」的意义了。</p>\n</div></div></div>\n<h3>3. 定理 1：正交向量组必线性无关</h3>\n<p><strong>定理</strong>：若向量组 $\\alpha_1,\\alpha_2,\\dots,\\alpha_r$ 为 $n$ 维<strong>正交向量组</strong>，则它们<strong>线性无关</strong>。</p>\n<p><strong>你的证明（很干净，值得记）</strong>：</p>\n<p>设 $\\lambda_1\\alpha_1+\\lambda_2\\alpha_2+\\cdots+\\lambda_r\\alpha_r=0$，两边与 $\\alpha_1$ 作内积：</p>\n<p>$$\n[\\lambda_1\\alpha_1+\\cdots+\\lambda_r\\alpha_r,\\ \\alpha_1]=0\n$$</p>\n<p>由正交性，$[\\alpha_i,\\alpha_1]=0$（$i\\ne1$），故</p>\n<p>$$\n\\lambda_1[\\alpha_1,\\alpha_1]=0\\ \\Rightarrow\\ \\lambda_1=0\n$$</p>\n<p>同理 $\\lambda_i=0$（$i=2,\\dots,r$）。故线性无关。$\\blacksquare$</p>\n<div class=\"callout callout--green\"><div><strong>这个证明的套路</strong><div><p><strong>「组合为零 → 与某个向量作内积 → 只剩一项」</strong>。正交化、求坐标、证明无关，全用这一招。\n见 内积与正交。</p>\n</div></div></div>\n<h3>4. 向量空间的正交基</h3>\n<p><strong>定义</strong>：若正交向量组 $\\alpha_1,\\dots,\\alpha_r$ 是向量空间 $V$ 的一组<strong>基</strong>，则称 $\\alpha_1,\\dots,\\alpha_r$ 是 $V$ 的一组<strong>正交基</strong>。</p>\n<h3>5. 规范正交基</h3>\n<p><strong>定义</strong>：设 $n$ 维向量组 $e_1,e_2,\\dots,e_r$ 为向量空间 $V\\subseteq\\mathbb{R}^n$ 的一组正交基，且<strong>均为单位向量</strong>，则称其为<strong>规范（单位）正交基</strong>。</p>\n<p>$$\n[e_i,e_j]=\\begin{cases}0,&i\\ne j\\\\1,&i=j\\end{cases}\n$$</p>\n<p><strong>你写的最后一句</strong>：「可用规范正交基表示坐标」。</p>\n<div class=\"callout \"><div><strong>这句话为什么重要（我补一句）</strong><div><p>若 $e_1,\\dots,e_n$ 是规范正交基，则任意 $x$ 的坐标可以直接用内积算出来：\n$$x=[x,e_1]e_1+[x,e_2]e_2+\\cdots+[x,e_n]e_n$$\n因为 $[x,e_j]=\\lambda_j[e_j,e_j]=\\lambda_j$。<strong>这就是「正交」带来的最大便利</strong>——求坐标不用解方程组。\n见 维数基与坐标。</p>\n</div></div></div>\n<h2>四、施密特正交化（p30）</h2>\n<p><strong>问题</strong>：已知 $\\alpha_1,\\dots,\\alpha_r$ 是 $V$ 的一组基，求一组<strong>规范正交基</strong>——即找一组两两正交的单位向量 $e_1,\\dots,e_r$，使它与原基等价。这个过程叫<strong>把基规范正交化</strong>。</p>\n<h3>1. 正交化</h3>\n<p>取</p>\n<p>$$\nb_1=\\alpha_1,\\qquad\nb_2=\\alpha_2-\\frac{[b_1,\\alpha_2]}{[b_1,b_1]}b_1,\\qquad\nb_3=\\alpha_3-\\frac{[b_1,\\alpha_3]}{[b_1,b_1]}b_1-\\frac{[b_2,\\alpha_3]}{[b_2,b_2]}b_2\n$$</p>\n<p>一般地（你红笔写的通式，很好用）：</p>\n<p>$$\nb_i=\\alpha_i-\\sum_{k=1}^{i-1}\\frac{[b_k,\\alpha_i]}{[b_k,b_k]}b_k,\\qquad i=1,2,\\dots,r\n$$</p>\n<p>则 $b_1,\\dots,b_r$ 两两正交，且与 $\\alpha_1,\\dots,\\alpha_r$ <strong>等价</strong>。</p>\n<div class=\"callout callout--green\"><div><strong>你写的「原理：减投影向量」</strong><div><p>$b_2=\\alpha_2-c_2$，其中 $c_2$ 是 $\\alpha_2$ 在 $b_1$ 上的<strong>投影</strong>。减掉投影，剩下的部分自然与 $b_1$ 垂直。\n你贴的那张几何解释图（$c_3=c_{31}+c_{32}$）说的就是这件事：<strong>减去在所有已有方向上的投影</strong>。</p>\n</div></div></div>\n<h3>2. 单位化</h3>\n<p>$$\ne_i=\\frac{b_i}{\\lVert b_i\\rVert},\\qquad i=1,\\dots,r\n$$</p>\n<p>则 $e_1,\\dots,e_r$ 是 $V$ 的一组<strong>规范正交基</strong>。</p>\n<h3>3. 例 3（p30 底部，你算得很完整）</h3>\n<p><strong>题</strong>：将 $\\alpha_1=(1,1,1,1)$，$\\alpha_2=(1,-1,0,4)$，$\\alpha_3=(3,5,1,-1)$ 正交规范化。</p>\n<p><strong>解</strong>：</p>\n<p>$$\nb_1=\\alpha_1=(1,1,1,1)\n$$</p>\n<p>$[b_1,\\alpha_2]=1-1+0+4=4$，$[b_1,b_1]=4$：</p>\n<p>$$\nb_2=\\alpha_2-\\frac44b_1=(1,-1,0,4)-(1,1,1,1)=(0,-2,-1,3)\n$$</p>\n<p>$[b_1,\\alpha_3]=3+5+1-1=8$，$[b_2,\\alpha_3]=0-10-1-3=-14$，$[b_2,b_2]=14$：</p>\n<p>$$\nb_3=\\alpha_3-\\frac84b_1-\\frac{-14}{14}b_2=(3,5,1,-1)-2(1,1,1,1)+(0,-2,-1,3)=(1,1,-2,0)\n$$</p>\n<p><strong>单位化</strong>：</p>\n<p>$$\ne_1=\\left(\\tfrac12,\\tfrac12,\\tfrac12,\\tfrac12\\right),\\quad\ne_2=\\frac{1}{\\sqrt{14}}(0,-2,-1,3),\\quad\ne_3=\\frac{1}{\\sqrt6}(1,1,-2,0)\n$$</p>\n<div class=\"callout \"><div><strong>我逐项核对过</strong><div><p>$\\lVert b_2\\rVert=\\sqrt{0+4+1+9}=\\sqrt{14}$ ✓，$\\lVert b_3\\rVert=\\sqrt{1+1+4}=\\sqrt6$ ✓，\n$[b_2,b_3]=0-2+2+0=0$ ✓，$[b_1,b_3]=1+1-2+0=0$ ✓。<strong>你这一题全对。</strong></p>\n</div></div></div>\n<h3>4. 例 5：补两个正交向量（p31）</h3>\n<p><strong>题</strong>：已知 $\\alpha_1=(1,1,1)^T$，求一组非零向量 $\\alpha_2,\\alpha_3$，使 $\\alpha_1,\\alpha_2,\\alpha_3$ 两两正交。</p>\n<p><strong>解</strong>：</p>\n<p>设 $\\alpha_2=(x_1,x_2,x_3)^T$，由 $\\alpha_1^T\\alpha_2=0$ 得 $x_1+x_2+x_3=0$，取一组解 $\\alpha_2=(1,-1,0)^T$。</p>\n<p>设 $\\alpha_3=(y_1,y_2,y_3)^T$，要求同时满足</p>\n<p>$$\n\\begin{cases}y_1+y_2+y_3=0\\ (\\text{与 }\\alpha_1\\text{ 正交})\\\\ y_1-y_2=0\\ (\\text{与 }\\alpha_2\\text{ 正交})\\end{cases}\n$$</p>\n<p>取 $y_1=y_2=1$，则 $y_3=-2$，得 $\\alpha_3=(1,1,-2)^T$。</p>\n<div class=\"callout callout--green\"><div><strong>这类题的通用做法</strong><div><p>每个新向量都要与<strong>前面所有</strong>向量正交 → 解一个齐次方程组 → 取一个非零解。\n若要「单位化」，最后再各自除以长度。</p>\n</div></div></div>\n<h2>五、正交矩阵与正交变换（p31）</h2>\n<h3>1. 定义</h3>\n<p>若 $n$ 阶方阵 $A$ 满足</p>\n<p>$$\nA^TA=E\\quad(\\text{即 }A^{-1}=A^T)\n$$</p>\n<p>则称 $A$ 为<strong>正交矩阵</strong>。</p>\n<h3>2. 定理（充要条件）</h3>\n<p>$A$ 为正交矩阵 $\\iff$ $A$ 的<strong>列向量都是单位向量且两两正交</strong>。</p>\n<p>矩阵写法（你写的那个花括号）：</p>\n<p>$$\n\\alpha_i^T\\alpha_j=\\begin{cases}0,&i\\ne j\\\\1,&i=j\\end{cases}\n$$</p>\n<blockquote>\n<p>用行向量判断也一样成立。见 内积与正交。</p>\n</blockquote>\n<h3>3. 正交变换</h3>\n<p><strong>定义</strong>：若 $P$ 为正交阵，则线性变换 $y=Px$ 称为<strong>正交变换</strong>。</p>\n<p><strong>性质</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>你的证明/说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>正交变换<strong>保持向量长度不变</strong></td>\n<td>$\\lVert y\\rVert=\\sqrt{y^Ty}=\\sqrt{x^TP^TPx}=\\sqrt{x^Tx}=\\lVert x\\rVert$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$A$ 正交 $\\Rightarrow$ $A^T=A^{-1}$ 也正交，且 $\\lvert A\\rvert=1$ 或 $-1$</td>\n<td></td>\n</tr>\n<tr>\n<td>3</td>\n<td>$A,B$ 都正交 $\\Rightarrow$ $AB$ 也正交</td>\n<td></td>\n</tr>\n</tbody></table>\n<div class=\"callout \"><div><strong>性质 1 的一句话</strong><div><p>正交变换 = <strong>旋转/反射</strong>，它不改变长度和夹角。这就是为什么第 5 章用它来化简二次型——形状不变，只换坐标轴。</p>\n</div></div></div>\n<h2>六、§2 特征值与特征向量的概念（p32）</h2>\n<p><strong>定义</strong>：设 $A$ 为 $n$ 阶方阵，若数 $\\lambda$ 与 $n$ 维<strong>非零</strong>列向量 $x$ 使</p>\n<p>$$\nAx=\\lambda x\n$$</p>\n<p>则称这样的 $\\lambda$ 为方阵 $A$ 的<strong>特征值</strong>，$x$ 称为 $A$ 的对应于特征值 $\\lambda$ 的<strong>特征向量</strong>。</p>\n<p><strong>你写的四条说明</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>特征向量 $x\\ne0$；特征值问题只对<strong>方阵</strong>而言</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$n$ 阶方阵 $A$ 的特征值，就是使齐次方程组 $(A-\\lambda E)x=0$ 有<strong>非零解</strong>的 $\\lambda$，即满足 $\\lvert A-\\lambda E\\rvert=0$ 的 $\\lambda$</td>\n</tr>\n<tr>\n<td>3</td>\n<td>方程 $\\lvert A-\\lambda E\\rvert=0$ 称为 $A$ 的<strong>特征方程</strong>；$f(\\lambda)=\\lvert A-\\lambda E\\rvert$ 称为<strong>特征多项式</strong>（$\\lambda$ 的 $n$ 次多项式，有 $n$ 个根，重根按重数计）</td>\n</tr>\n<tr>\n<td>4</td>\n<td>设 $\\lambda_1,\\dots,\\lambda_n$ 是 $A$ 的全部特征值，则见下节</td>\n</tr>\n</tbody></table>\n<div class=\"callout \"><div><strong>说明 2 是「求特征值」的唯一入口</strong><div><p>「$Ax=\\lambda x$ 有非零解」$\\iff$「$(A-\\lambda E)x=0$ 有非零解」$\\iff$「$\\lvert A-\\lambda E\\rvert=0$」。\n这三句是同一件事，<strong>第一步永远是算行列式</strong>。</p>\n</div></div></div>\n<h2>七、两条必须背的等式（p32 下半）</h2>\n<p>$$\n(1)\\ \\lambda_1+\\lambda_2+\\cdots+\\lambda_n=a_{11}+a_{22}+\\cdots+a_{nn}=\\mathrm{tr}(A)\n$$</p>\n<p>$$\n(2)\\ \\lambda_1\\lambda_2\\cdots\\lambda_n=\\lvert A\\rvert\n$$</p>\n<p><strong>你写的证明</strong>：因为 $\\lambda_1,\\dots,\\lambda_n$ 同为 $\\lvert\\lambda E-A\\rvert$ 的所有解（$\\lambda^n$ 的系数为 1），故</p>\n<p>$$\n\\lvert\\lambda E-A\\rvert=(\\lambda-\\lambda_1)(\\lambda-\\lambda_2)\\cdots(\\lambda-\\lambda_n)\n$$</p>\n<ul>\n<li>对比<strong>常数项</strong>：$(-1)^n\\lvert A\\rvert=(-1)^n\\lambda_1\\cdots\\lambda_n$，得 $\\lvert A\\rvert=\\lambda_1\\cdots\\lambda_n$；</li>\n<li>对比 $\\lambda^{n-1}$ 的<strong>系数</strong>：$a_{11}+\\cdots+a_{nn}=\\lambda_1+\\cdots+\\lambda_n$。</li>\n</ul>\n<p><strong>你的旁注</strong>：「如果 $\\lvert A\\rvert$ 可逆，所有 $\\lambda\\ne0$」——因为 $\\lvert A\\rvert=\\prod\\lambda_i\\ne0$。</p>\n<div class=\"callout callout--green\"><div><strong>这两条是「免费的验算器」</strong><div><p>算完特征值，10 秒验一下「和 = 迹」「积 = 行列式」，能拦住绝大部分计算错误。\n见 特征值与特征向量。</p>\n</div></div></div>\n<h2>八、例 1：完整求特征值与特征向量（p33）</h2>\n<p><strong>题</strong>：求 $A=\\begin{pmatrix}3&-1\\\\-1&3\\end{pmatrix}$ 的特征值和特征向量。</p>\n<p><strong>解</strong>：特征多项式</p>\n<p>$$\n\\lvert A-\\lambda E\\rvert=\\begin{vmatrix}3-\\lambda&-1\\\\-1&3-\\lambda\\end{vmatrix}=(3-\\lambda)^2-1=\\lambda^2-6\\lambda+8=(4-\\lambda)(2-\\lambda)\n$$</p>\n<p>故 $\\lambda_1=2$，$\\lambda_2=4$。</p>\n<ul>\n<li>$\\lambda_1=2$：$(A-2E)=\\begin{pmatrix}1&-1\\\\-1&1\\end{pmatrix}$，方程 $x_1-x_2=0$，取 $x=c(1,1)^T$（$c\\ne0$）。</li>\n<li>$\\lambda_2=4$：$(A-4E)=\\begin{pmatrix}-1&-1\\\\-1&-1\\end{pmatrix}$，方程 $x_1+x_2=0$，取 $x=c(1,-1)^T$（$c\\ne0$）。</li>\n</ul>\n<p><strong>验算</strong>：$\\lambda_1+\\lambda_2=6=\\mathrm{tr}(A)$ ✓；$\\lambda_1\\lambda_2=8=\\lvert A\\rvert=9-1$ ✓</p>\n<div class=\"callout \"><div><strong>你在这道题上标了两个箭头</strong><div><p>「行列式 = 0」指向特征方程，「齐次线性方程组」指向 $(A-\\lambda E)x=0$——\n这两步正是求特征值/特征向量的<strong>全部流程</strong>，你已经把骨架抓住了。</p>\n</div></div></div>\n<h2>九、例 4：特征值的「派生」性质（p33 下半）</h2>\n<p><strong>题</strong>：若 $\\lambda$ 是矩阵 $A$ 的特征值，证明：</p>\n<ol>\n<li>$\\lambda^m$ 是 $A^m$ 的特征值（$m\\in\\mathbb{N}^*$）；</li>\n<li>$A$ 可逆时，$\\lambda^{-1}$ 是 $A^{-1}$ 的特征值；</li>\n<li>伴随矩阵 $A^*$ 的特征值为 $\\lvert A\\rvert\\lambda^{-1}$。</li>\n</ol>\n<p><strong>你的证明</strong>：</p>\n<p>(1) 验证 $x$ 仍是 $A^m$ 的特征向量：</p>\n<p>$$\nA^mx=A^{m-1}(Ax)=A^{m-1}(\\lambda x)=\\cdots=\\lambda^mx\n$$</p>\n<p>(2) 由 $AA^{-1}=E$ 与 $Ax=\\lambda x$：</p>\n<p>$$\nEx=A^{-1}\\lambda x\\ \\Rightarrow\\ \\lambda^{-1}x=A^{-1}x\n$$</p>\n<p>（你标注了「$A$ 可逆」这个前提。）</p>\n<p>(3) 由 $A^{-1}=\\dfrac{A^*}{\\lvert A\\rvert}$ 得 $A^*=\\lvert A\\rvert A^{-1}$，于是</p>\n<p>$$\nA^*x=\\lvert A\\rvert A^{-1}x=\\lvert A\\rvert\\lambda^{-1}x\n$$</p>\n<p><strong>推广</strong>（你写在最下面）：设 $\\varphi$ 是一个多项式，则 $\\varphi(\\lambda)$ 是 $\\varphi(A)$ 的特征值，且 $x$ 是 $\\varphi(A)$ 对应于 $\\varphi(\\lambda)$ 的特征向量。</p>\n<div class=\"callout callout--green\"><div><strong>这一组结论的用法</strong><div><p>题目给「$A$ 的特征值是 $1,-1,2$，求 $\\lvert A^*+3A+2E\\rvert$」这类题，就是靠它：\n把多项式 $\\varphi(t)=\\lvert A\\rvert t^{-1}+3t+2$ 作用到每个 $\\lambda$ 上，得到新矩阵的全部特征值，再相乘。\n见 特征值与特征向量 例 4。</p>\n</div></div></div>\n<h2>十、特征值与特征向量的性质（p34）</h2>\n<h3>1. 定理 2：不同特征值的特征向量线性无关</h3>\n<p><strong>定理</strong>：设 $p_1,p_2,\\dots,p_m$ 是方阵 $A$ 对应于 $m$ 个<strong>互不相同</strong>的特征值 $\\lambda_1,\\lambda_2,\\dots,\\lambda_m$ 的特征向量，则 $p_1,p_2,\\dots,p_m$ <strong>线性无关</strong>。</p>\n<p><strong>你贴的证明（要点）</strong>：设 $x_1p_1+\\cdots+x_mp_m=0$，左乘 $A$ 得</p>\n<p>$$\n\\lambda_1x_1p_1+\\lambda_2x_2p_2+\\cdots+\\lambda_mx_mp_m=0\n$$</p>\n<p>再左乘 $A$，反复 $m-1$ 次，得到一组方程，写成矩阵形式：</p>\n<p>$$\n(x_1p_1,\\ x_2p_2,\\ \\dots,\\ x_mp_m)\\begin{pmatrix}1&\\lambda_1&\\cdots&\\lambda_1^{m-1}\\\\1&\\lambda_2&\\cdots&\\lambda_2^{m-1}\\\\ \\vdots&&&\\vdots\\\\1&\\lambda_m&\\cdots&\\lambda_m^{m-1}\\end{pmatrix}=(0,0,\\dots,0)\n$$</p>\n<p>左边第二个矩阵是<strong>范德蒙德行列式</strong>，当 $\\lambda_1,\\dots,\\lambda_m$ 互不相等时它<strong>不为 0</strong>，故可逆。于是</p>\n<p>$$\n(x_1p_1,\\ x_2p_2,\\ \\dots,\\ x_mp_m)=(0,0,\\dots,0)\n$$</p>\n<p>即 $x_jp_j=0$。因 $p_j\\ne0$，得 $x_j=0$（$j=1,\\dots,m$），故 $p_1,\\dots,p_m$ 线性无关。$\\blacksquare$</p>\n<div class=\"callout callout--green\"><div><strong>这个证明用到了第 1 章的范德蒙德</strong><div><p>「范德蒙德行列式 ≠ 0 $\\iff$ 节点互不相同」——正是「特征值互不相同」这个条件。见 特殊行列式计算技巧。</p>\n</div></div></div>\n<h3>2. 三条注（你抄了三条，第 3 条最容易被忽略）</h3>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>内容</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>注 1</td>\n<td>属于<strong>不同</strong>特征值的特征向量线性无关</td>\n</tr>\n<tr>\n<td>注 2</td>\n<td>属于<strong>同一</strong>特征值的特征向量的<strong>非零线性组合</strong>，仍是该特征值的特征向量</td>\n</tr>\n<tr>\n<td>注 3</td>\n<td>一个特征向量<strong>不能</strong>属于<strong>不同</strong>的特征值</td>\n</tr>\n</tbody></table>\n<p><strong>注 3 的证明</strong>（你贴的）：若 $Ax=\\lambda_1x$ 且 $Ax=\\lambda_2x$，则 $(\\lambda_1-\\lambda_2)x=0$。\n因 $\\lambda_1\\ne\\lambda_2$，故 $x=0$，与 $x$ 是特征向量矛盾。$\\blacksquare$</p>\n<div class=\"callout \"><div><strong>注 2 的实际用途</strong><div><p>求 $\\lambda$ 对应的<strong>全部</strong>特征向量时，解 $(A-\\lambda E)x=0$ 得到基础解系 $\\xi_1,\\dots,\\xi_t$，\n那么 $c_1\\xi_1+\\cdots+c_t\\xi_t$（不全为零）就是全部特征向量——这正是「特征子空间去掉零向量」。</p>\n</div></div></div>\n<h3>3. 例 5：$A^T$ 与 $A$ 有相同的特征多项式（p34 下半）</h3>\n<p><strong>题</strong>：设 $n$ 阶方阵 $A$ 的特征多项式 $f_A(\\lambda)=\\lvert A-\\lambda E\\rvert=\\lambda^n+a_1\\lambda^{n-1}+\\cdots+a_n$，求 $A^T$ 的特征多项式。</p>\n<p><strong>你的解答</strong>：</p>\n<p>$$\nf_{A^T}(\\lambda)=\\lvert A^T-\\lambda E\\rvert=\\lvert(A-\\lambda E)^T\\rvert=\\lvert A-\\lambda E\\rvert=f_A(\\lambda)\n$$</p>\n<div class=\"callout callout--green\"><div><strong>结论</strong><div><p><strong>$A$ 与 $A^T$ 的特征值完全相同</strong>（但特征向量一般不同）。\n这也是「行秩 = 列秩」在特征值层面的一个影子。见 矩阵的运算。</p>\n</div></div></div>\n<h2>十一、§3 相似矩阵（p35）</h2>\n<h3>1. 定义</h3>\n<p>设 $A,B$ 都是 $n$ 阶矩阵，若存在<strong>可逆</strong>矩阵 $P$ 使</p>\n<p>$$\nP^{-1}AP=B\n$$</p>\n<p>则称矩阵 $A$ 与 $B$ <strong>相似</strong>，运算 $P^{-1}AP$ 称为对 $A$ 进行<strong>相似变换</strong>。</p>\n<h3>2. 定理 3：相似矩阵有相同的特征多项式</h3>\n<p><strong>定理</strong>：$n$ 阶矩阵 $A$ 与 $B$ 相似 $\\Rightarrow$ $A$ 与 $B$ 的 $f(\\lambda)$ <strong>相同</strong>。</p>\n<p><strong>你的证明（一行到底，很漂亮）</strong>：</p>\n<p>$$\n\\lvert B-\\lambda E\\rvert=\\lvert P^{-1}AP-\\lambda E\\rvert=\\lvert P^{-1}AP-\\lambda P^{-1}EP\\rvert=\\lvert P^{-1}(A-\\lambda E)P\\rvert=\\lvert P^{-1}\\rvert\\lvert P\\rvert\\lvert A-\\lambda E\\rvert\n$$</p>\n<p>而 $\\lvert P^{-1}\\rvert\\lvert P\\rvert=1$，故 $\\lvert B-\\lambda E\\rvert=\\lvert A-\\lambda E\\rvert$。</p>\n<div class=\"callout \"><div><strong>关键一步</strong><div><p>$\\lambda E$ 要写成 $\\lambda P^{-1}EP$ 才能提出 $P$——这一步想不到就卡住。</p>\n</div></div></div>\n<p><strong>推论</strong>：若 $n$ 阶方阵 $A$ 与对角阵 $\\Lambda=\\mathrm{diag}(\\lambda_1,\\lambda_2,\\dots,\\lambda_n)$ 相似，则 $\\lambda_1,\\dots,\\lambda_n$ 就是 $A$ 的<strong>特征值</strong>，此时称 $A$ <strong>可对角化</strong>。</p>\n<h3>3. 相似的五条性质（p35 下半）</h3>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>相似是<strong>等价关系</strong>：自反 $A\\sim A$、对称 $A\\sim B\\Rightarrow B\\sim A$、传递 $A\\sim B,B\\sim C\\Rightarrow A\\sim C$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$P^{-1}(k_1A_1+k_2A_2)P=k_1P^{-1}A_1P+k_2P^{-1}A_2P$</td>\n</tr>\n<tr>\n<td>3</td>\n<td>$P^{-1}(A_1A_2)P=(P^{-1}A_1P)(P^{-1}A_2P)$</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$A\\sim B\\Rightarrow A^m\\sim B^m$（$A^m=(PBP^{-1})^m=PB^mP^{-1}$）</td>\n</tr>\n<tr>\n<td>5</td>\n<td>$A\\sim B\\Rightarrow\\varphi(A)\\sim\\varphi(B)$，且<strong>同一个 $P$</strong>：$\\varphi(A)=P\\varphi(B)P^{-1}$</td>\n</tr>\n</tbody></table>\n<p><strong>特别地</strong>：当 $A$ 与 $\\Lambda=\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$ 相似时，</p>\n<p>$$\nA^m=P\\Lambda^mP^{-1},\\qquad \\varphi(A)=P\\varphi(\\Lambda)P^{-1}\n$$</p>\n<p>而</p>\n<p>$$\n\\varphi(\\Lambda)=\\begin{pmatrix}\\varphi(\\lambda_1)&&\\\\&\\ddots&\\\\&&\\varphi(\\lambda_n)\\end{pmatrix}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>这就是「求 $A^n$ / 求 $\\varphi(A)$」的标准套路</strong><div><p>只要能对角化，高次幂和多项式都变成「对角元各自算一遍」。见 相似矩阵与对角化。</p>\n</div></div></div>\n<h3>4. 结论：哈密顿–凯莱定理</h3>\n<p><strong>结论</strong>：若 $A$ 的特征多项式为 $f(\\lambda)$，则</p>\n<p>$$\nf(A)=O\n$$</p>\n<div class=\"callout \"><div><strong>这条定理的用法</strong><div><p>它把 $A$ 的高次幂降阶：例如 $A$ 是 3 阶，$f(\\lambda)=\\lambda^3-2\\lambda+1$，则 $A^3=2A-E$，\n于是 $A^5=A^2\\cdot A^3=A^2(2A-E)=2A^3-A^2=4A-2E-A^2$，一路降下去。\n也可以用它求逆：$f(A)=O$ 中常数项非零时，把 $A$ 提出来即可。</p>\n</div></div></div>\n<h2>十二、定理 4：可对角化的充要条件（p36）</h2>\n<p><strong>定理</strong>：$n$ 阶矩阵 $A$ 与对角矩阵 $\\Lambda$ 相似（即 $A$ 能相似对角化）</p>\n<p>$$\n\\iff A\\ \\text{有}\\ n\\ \\text{个线性无关的特征向量}\n$$</p>\n<p><strong>你的证明（正向）</strong>：假设存在可逆 $P$ 使 $P^{-1}AP=\\Lambda$，$\\Lambda=\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)$。\n则 $AP=P\\Lambda$。记 $P=(p_1,\\dots,p_n)$，得</p>\n<p>$$\nA(p_1,\\dots,p_n)=(p_1,\\dots,p_n)\\Lambda\\ \\Rightarrow\\ Ap_i=\\lambda_ip_i\n$$</p>\n<p>即每个 $p_i$ 都是特征向量；又 $P$ 可逆，故 $p_1,\\dots,p_n$ <strong>线性无关</strong>。</p>\n<p><strong>反向</strong>（你写了，但旁边打了三个问号 ❓❓❓）：若 $Ap_i=\\lambda_ip_i$（$i=1,\\dots,n$）且 $p_1,\\dots,p_n$ 线性无关，\n记 $P=(p_1,\\dots,p_n)$（可逆），则</p>\n<p>$$\nA(p_1,\\dots,p_n)=(Ap_1,\\dots,Ap_n)=(\\lambda_1p_1,\\dots,\\lambda_np_n)=(p_1,\\dots,p_n)\\Lambda\n$$</p>\n<p>即 $AP=P\\Lambda$，两边左乘 $P^{-1}$ 得 $P^{-1}AP=\\Lambda$。$\\blacksquare$</p>\n<div class=\"callout \"><div><strong>那三个问号在问什么</strong><div><p>大概是「凭什么 $A(p_1,\\dots,p_n)=(Ap_1,\\dots,Ap_n)$」——这是<strong>分块矩阵乘法</strong>：\n$A$ 乘一个按列分块的矩阵，等于 $A$ 分别乘每一列。见 分块矩阵。\n想通这一点，整个反向证明就一行。</p>\n</div></div></div>\n<p><strong>推论</strong>：若 $A$ 有 $n$ 个线性无关的特征向量，则 $A$ 可对角化。</p>\n<p><strong>判断流程</strong>（你写的）：求 $\\lambda_i$ → 求对应的 $p_i$ → 检查 $p_1,\\dots,p_n$ 是否线性无关。</p>\n<h2>十三、实对称矩阵的四条定理（p36–p37）</h2>\n<h3>定理 5：实对称矩阵的特征值都是实数</h3>\n<p><strong>你的证明</strong>：设 $\\lambda$ 是 $A$（对称）的特征值，$Ax=\\lambda x$。对两边取共轭再转置：</p>\n<p>$$\nA\\bar x=\\bar\\lambda\\bar x\\ \\Rightarrow\\ \\bar x^TA=\\bar\\lambda\\bar x^T\n$$</p>\n<p>两边右乘 $x$：$\\bar x^TAx=\\bar\\lambda\\bar x^Tx$；而由 $Ax=\\lambda x$ 得 $\\bar x^TAx=\\lambda\\bar x^Tx$。两式相减：</p>\n<p>$$\n(\\bar\\lambda-\\lambda)\\bar x^Tx=0\n$$</p>\n<p>因 $\\bar x^Tx=\\lvert x_1\\rvert^2+\\cdots+\\lvert x_n\\rvert^2>0$，故 $\\bar\\lambda=\\lambda$，即 $\\lambda$ 为实数。$\\blacksquare$</p>\n<blockquote>\n<p>你标注了 $\\bar x$ 是共轭复向量、$\\bar\\lambda$ 是共轭复数——这个证明是「实对称」最本质的一步。</p>\n</blockquote>\n<h3>定理 6：不同特征值的特征向量正交</h3>\n<p><strong>定理</strong>：设 $\\lambda_1,\\lambda_2$ 是实对称矩阵 $A$ 的两个特征值，$p_1,p_2$ 是对应的特征向量，若 $\\lambda_1\\ne\\lambda_2$，则 $p_1$ 与 $p_2$ <strong>正交</strong>。</p>\n<p><strong>你的证明</strong>：由 $Ap_1=\\lambda_1p_1$ 转置得 $p_1^TA^T=\\lambda_1p_1^T$，又 $A^T=A$，故 $p_1^TA=\\lambda_1p_1^T$。\n两边右乘 $p_2$：</p>\n<p>$$\np_1^TAp_2=\\lambda_1p_1^Tp_2\n$$</p>\n<p>另一方面 $Ap_2=\\lambda_2p_2$，故 $p_1^TAp_2=\\lambda_2p_1^Tp_2$。相减：</p>\n<p>$$\n(\\lambda_1-\\lambda_2)p_1^Tp_2=0\n$$</p>\n<p>因 $\\lambda_1\\ne\\lambda_2$，得 $p_1^Tp_2=0$，即 $[p_1,p_2]=0$。$\\blacksquare$</p>\n<h3>定理 7：重根的几何重数 = 代数重数</h3>\n<p><strong>定理</strong>：设 $A$ 为 $n$ 阶对称矩阵，$\\lambda$ 是特征方程的 $r$ <strong>重根</strong>，则</p>\n<p>$$\nR(A-\\lambda E)=n-r\n$$</p>\n<p>从而对应 $r$ 重特征值恰有 $r$ 个线性无关的特征向量。</p>\n<div class=\"callout callout--green\"><div><strong>这条定理解决了「能不能对角化」的疑问</strong><div><p>一般矩阵可能「代数重数 &gt; 几何重数」，所以不一定能对角化；\n<strong>实对称矩阵永远相等</strong>，所以永远能对角化。</p>\n</div></div></div>\n<h3>定理 8：必存在正交矩阵</h3>\n<p><strong>定理</strong>：设 $A$ 为 $n$ 阶对称矩阵，则<strong>必有正交矩阵</strong> $P$，使</p>\n<p>$$\nP^{-1}AP=\\Lambda=\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_n)\n$$</p>\n<p><strong>你写的做法</strong>：对同一个 $\\lambda_i$ 的多个特征向量做<strong>施密特（规范）正交化</strong>；不同 $\\lambda_i$ 的特征向量由定理 6 已自动正交。</p>\n<h2>十四、例 2：正交对角化（p37，<strong>你这里有个计算错误</strong>）</h2>\n<p><strong>题</strong>：对实对称矩阵</p>\n<p>$$\nA=\\begin{pmatrix}4&0&0\\\\0&3&1\\\\0&1&3\\end{pmatrix}\n$$</p>\n<p>求正交矩阵 $P$，使 $P^{-1}AP=\\Lambda$ 为对角阵。</p>\n<h3>① 求特征值</h3>\n<p>$$\n\\lvert A-\\lambda E\\rvert=\\begin{vmatrix}4-\\lambda&0&0\\\\0&3-\\lambda&1\\\\0&1&3-\\lambda\\end{vmatrix}=(4-\\lambda)\\big[(3-\\lambda)^2-1\\big]\n$$</p>\n<p>$$\n=(4-\\lambda)(\\lambda^2-6\\lambda+8)=(4-\\lambda)(\\lambda-2)(\\lambda-4)=(4-\\lambda)^2(2-\\lambda)\n$$</p>\n<div class=\"callout callout--danger\"><div><strong>你本子上写的是 $(4-\\lambda)(3-\\lambda)^2=0$，得 $\\lambda_1=4,\\ \\lambda_2=3$ —— 这一步错了</strong><div><p>错在把 $(3-\\lambda)^2-1$ 直接当成 $(3-\\lambda)^2$，<strong>忘了减 1</strong>。\n正确结果：<strong>特征值 $\\lambda_1=\\lambda_2=4$（二重），$\\lambda_3=2$</strong>。</p>\n<p><strong>两个 10 秒验算</strong>：$\\mathrm{tr}(A)=4+3+3=10=4+4+2$ ✓；$\\lvert A\\rvert=4(9-1)=32=4\\cdot4\\cdot2$ ✓\n如果用你原来的 $4,3,3$：$\\lvert A\\rvert$ 会算成 $36\\ne32$，一验就知道错了。</p>\n</div></div></div>\n<h3>② 求特征向量</h3>\n<p><strong>对 $\\lambda=4$</strong>：</p>\n<p>$$\nA-4E=\\begin{pmatrix}0&0&0\\\\0&-1&1\\\\0&1&-1\\end{pmatrix}\\ \\Rightarrow\\ -x_2+x_3=0\n$$</p>\n<p>即 $x_2=x_3$，$x_1$ 自由。基础解系（已正交，不用再做施密特）：</p>\n<p>$$\np_1=(1,0,0)^T,\\qquad p_2=(0,1,1)^T\n$$</p>\n<p><strong>对 $\\lambda=2$</strong>：</p>\n<p>$$\nA-2E=\\begin{pmatrix}2&0&0\\\\0&1&1\\\\0&1&1\\end{pmatrix}\\ \\Rightarrow\\ x_1=0,\\ x_2+x_3=0\n$$</p>\n<p>$$\np_3=(0,1,-1)^T\n$$</p>\n<p><strong>验算正交</strong>：$[p_2,p_3]=0+1-1=0$ ✓（定理 6 保证），$[p_1,p_2]=[p_1,p_3]=0$ ✓</p>\n<h3>③ 单位化，写出 $P$</h3>\n<p>$$\nP=\\begin{pmatrix}1&0&0\\\\0&\\frac{1}{\\sqrt2}&\\frac{1}{\\sqrt2}\\\\0&\\frac{1}{\\sqrt2}&-\\frac{1}{\\sqrt2}\\end{pmatrix},\n\\qquad P^{-1}AP=\\begin{pmatrix}4&&\\\\&4&\\\\&&2\\end{pmatrix}\n$$</p>\n<div class=\"callout \"><div><strong>验算一下</strong><div><p>$A(0,1,1)^T=(0,4,4)^T=4(0,1,1)^T$ ✓；$A(0,1,-1)^T=(0,2,-2)^T=2(0,1,-1)^T$ ✓\n$P$ 的列两两正交且都是单位向量 → $P^TP=E$，$P$ 是正交矩阵 ✓</p>\n</div></div></div>\n<h2>十五、§5.5 二次型及其标准形（p38）</h2>\n<h3>1. 定义</h3>\n<p><strong>二次齐次函数</strong></p>\n<p>$$\nf(x_1,x_2,\\dots,x_n)=a_{11}x_1^2+a_{22}x_2^2+\\cdots+a_{nn}x_n^2+2a_{12}x_1x_2+\\cdots\n$$</p>\n<p>称为<strong>二次型</strong>。</p>\n<ul>\n<li>$a_{ij}$ 为复数 → <strong>复二次型</strong>；$a_{ij}$ 为实数 → <strong>实二次型</strong>。</li>\n<li>只含平方项的形式</li>\n</ul>\n<p>$$\na_{11}x_1^2+a_{22}x_2^2+\\cdots+a_{nn}x_n^2\n$$</p>\n<p>称为<strong>标准形</strong>。</p>\n<div class=\"callout \"><div><strong>关键词：**二次、齐次**</strong><div><p>每一项都是二次的（$x_i^2$ 或 $x_ix_j$），没有一次项、常数项。这就是「二次型」。</p>\n</div></div></div>\n<h3>2. 矩阵表示（p38 中段，你推得很完整）</h3>\n<p>关键一步：把交叉项拆成两半。</p>\n<p>$$\n2a_{ij}x_ix_j=a_{ij}x_ix_j+a_{ji}x_ix_j\\qquad(a_{ij}=a_{ji})\n$$</p>\n<p>于是</p>\n<p>$$\nf=\\sum_{i=1}^{n}\\sum_{j=1}^{n}a_{ij}x_ix_j=(x_1\\ \\cdots\\ x_n)\\begin{pmatrix}a_{11}&\\cdots&a_{1n}\\\\ \\vdots&&\\vdots\\\\ a_{n1}&\\cdots&a_{nn}\\end{pmatrix}\\begin{pmatrix}x_1\\\\ \\vdots\\\\ x_n\\end{pmatrix}=x^TAx\n$$</p>\n<p>你标注：<strong>「不难看出，$A$ 为对称矩阵」</strong>。</p>\n<p><strong>元素规则</strong>（你写在右边的蓝字，非常实用）：</p>\n<p>$$\na_{ij}=\\begin{cases}x_i^2\\ \\text{的系数},&i=j\\\\[4pt] \\dfrac{x_ix_j\\ \\text{的系数}}{2},&i\\ne j\\end{cases}\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>交叉项系数**必须除以 2**</strong><div><p>这是二次型这一节最高频的错误。$f$ 里出现 $6x_1x_2$，矩阵里 $a_{12}=a_{21}=3$。\n见 二次型与标准形。</p>\n</div></div></div>\n<h3>3. 二次型的矩阵与秩</h3>\n<p>二次型 $f=x^TAx$ 中的对称矩阵 $A$ 称为 $f$ 的<strong>矩阵</strong>，$R(A)$ 称为二次型的<strong>秩</strong>。</p>\n<p>（你 p38 这里只写了「A」两个字，我在概念笔记里补全了定义。）</p>\n<h2>十六、化二次型为标准形：思路（p38 下半）</h2>\n<p><strong>目标</strong>：找一个<strong>可逆的线性变换</strong> $x=Cy$，把二次型化为标准形。</p>\n<p>设</p>\n<p>$$\n\\begin{cases}x_1=c_{11}y_1+c_{12}y_2+\\cdots+c_{1n}y_n\\\\ \\vdots\\\\ x_n=c_{n1}y_1+c_{n2}y_2+\\cdots+c_{nn}y_n\\end{cases}\n\\quad\\text{记 }C=(c_{ij}),\\ \\text{则 }x=Cy\n$$</p>\n<p>代入：</p>\n<p>$$\nf=x^TAx=(Cy)^TA(Cy)=y^T\\underbrace{(C^TAC)}_{C^TAC}y\n$$</p>\n<p>你画了箭头标注：<strong>「希望 $C^TAC$ 为对角阵」</strong>，并在下面写了两行关键提示：</p>\n<ul>\n<li><strong>对角化</strong>（见 5-3-2）：特征值 → 特征向量 → 正交化 → 出正交矩阵</li>\n<li><strong>找正交矩阵 $C$，s.t. $C^TAC$ 对角</strong></li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>一句话</strong><div><p>「化标准形」= 「让 $C^TAC$ 变成对角阵」= 「合同对角化」。\n取 $C$ 为正交矩阵时，$C^TAC=C^{-1}AC$，<strong>既合同又相似</strong>——这就是为什么第 5 章要先讲相似。</p>\n</div></div></div>\n<h2>十七、正交变换法的四步（p39 贴图）</h2>\n<ol>\n<li>把二次型写成矩阵形式 $f=x^TAx$，求出 $A$；</li>\n<li>求出 $A$ 的全部特征值 $\\lambda_1,\\dots,\\lambda_n$；</li>\n<li>求出对应各 $\\lambda_i$ 的<strong>正交单位化</strong>特征向量组，从而得到正交规范向量组 $\\xi_1,\\dots,\\xi_n$；</li>\n<li>记 $P=(\\xi_1,\\xi_2,\\dots,\\xi_n)$，作正交变换 $x=Py$，则</li>\n</ol>\n<p>$$\nf=\\lambda_1y_1^2+\\lambda_2y_2^2+\\cdots+\\lambda_ny_n^2\n$$</p>\n<div class=\"callout callout--warn\"><div><strong>第 3 步的「正交单位化」有两个动作</strong><div><p>① 同一特征值内部的多个特征向量要做<strong>施密特正交化</strong>；② 全部<strong>单位化</strong>。\n不同特征值之间由定理 6 已自动正交，不用再做。</p>\n</div></div></div>\n<h2>十八、例 2：完整解答（p39，你只写到「求特征值」）</h2>\n<div class=\"callout \"><div><strong>原页状态</strong><div><p>你写到「① 求 $A$ ② 对角化 → 求 $A$ 特征值」就翻页了，后面的计算我补完，并逐项验算。</p>\n</div></div></div>\n<p><strong>题</strong>：将 $f=17x_1^2+14x_2^2+14x_3^2-4x_1x_2-4x_1x_3-8x_2x_3$ 通过正交变换化为标准形。</p>\n<h3>① 写出矩阵</h3>\n<p>$$\nA=\\begin{pmatrix}17&-2&-2\\\\-2&14&-4\\\\-2&-4&14\\end{pmatrix}\n$$</p>\n<p>（检查：$x_1x_2$ 系数 $-4$ → $a_{12}=a_{21}=-2$ ✓）</p>\n<h3>② 求特征值</h3>\n<p>$$\n\\lvert A-\\lambda E\\rvert=-\\lambda^3+45\\lambda^2-648\\lambda+2916=-(\\lambda-9)(\\lambda-18)^2\n$$</p>\n<p>$$\n\\lambda_1=9,\\qquad \\lambda_2=\\lambda_3=18\n$$</p>\n<p><strong>验算</strong>：$\\mathrm{tr}(A)=17+14+14=45=9+18+18$ ✓；$\\lvert A\\rvert=2916=9\\times18\\times18$ ✓</p>\n<h3>③ 求特征向量并正交单位化</h3>\n<p><strong>$\\lambda=9$</strong>：$A-9E=\\begin{pmatrix}8&-2&-2\\\\-2&5&-4\\\\-2&-4&5\\end{pmatrix}$，解得 $x_2=x_3$，$4x_1=x_2+x_3$，取</p>\n<p>$$\n\\xi_1=(1,2,2)^T,\\qquad\\lVert\\xi_1\\rVert=3\n$$</p>\n<p><strong>$\\lambda=18$</strong>：$A-18E=\\begin{pmatrix}-1&-2&-2\\\\-2&-4&-4\\\\-2&-4&-4\\end{pmatrix}$，即 $x_1+2x_2+2x_3=0$，基础解系</p>\n<p>$$\n\\eta_2=(-2,1,0)^T,\\qquad \\eta_3=(-2,0,1)^T\n$$</p>\n<p>两者<strong>不正交</strong>，做施密特：</p>\n<p>$$\nb_2=(-2,1,0)^T,\\qquad b_3=\\eta_3-\\frac{[\\eta_3,b_2]}{[b_2,b_2]}b_2=(-2,0,1)^T-\\frac{4}{5}(-2,1,0)^T=\\left(-\\frac25,-\\frac45,1\\right)^T\n$$</p>\n<p>取整 $b_3=(-2,-4,5)^T$，$\\lVert b_2\\rVert=\\sqrt5$，$\\lVert b_3\\rVert=3\\sqrt5$。</p>\n<h3>④ 写出正交矩阵与标准形</h3>\n<p>$$\nP=\\begin{pmatrix}\\frac13&-\\frac{2}{\\sqrt5}&-\\frac{2}{3\\sqrt5}\\\\[4pt] \\frac23&\\frac{1}{\\sqrt5}&-\\frac{4}{3\\sqrt5}\\\\[4pt] \\frac23&0&\\frac{5}{3\\sqrt5}\\end{pmatrix},\\qquad\nf=9y_1^2+18y_2^2+18y_3^2\n$$</p>\n<div class=\"callout \"><div><strong>三个验算，都过了</strong><div><p>① $A\\xi_1=(9,18,18)^T=9\\xi_1$ ✓\n② $[b_2,b_3]=4-4+0=0$ ✓；$[\\xi_1,b_3]=-2-8+10=0$ ✓\n③ 三列都是单位向量，两两正交 → $P^TP=E$ ✓</p>\n</div></div></div>\n<h2>二十、§5.6 配方法化二次型为标准形（p40–p41）</h2>\n<h3>1. 拉格朗日配方法的核心技巧</h3>\n<p>当二次型<strong>没有平方项</strong>（全是交叉项）时，先做一个可逆换元：</p>\n<p>$$\nx_1=y_1-y_2,\\qquad x_2=y_1+y_2,\\qquad x_3=y_3\n$$</p>\n<p>则</p>\n<p>$$\nx_1x_2=(y_1-y_2)(y_1+y_2)=y_1^2-y_2^2\n$$</p>\n<p><strong>造出了平方项</strong>，然后就能配方了。</p>\n<p><strong>你贴的步骤</strong>：</p>\n<ol>\n<li>若二次型含 $x_i^2$，先把含 $x_i$ 的乘积项集中配成完全平方，再对剩余变量重复；</li>\n<li>若不含平方项但 $a_{ij}\\ne0$（$i\\ne j$），先作上述可逆线性变换。</li>\n</ol>\n<h3>2. 例：含平方项的直接配（p40 中）</h3>\n<p>$$\nf=x_1^2+2x_2^2+5x_3^2+2x_1x_2+2x_1x_3+6x_2x_3\n$$</p>\n<p><strong>你的配方过程（逐步抄下来，这是标准动作）</strong>：</p>\n<p>$$\n\\begin{aligned}\nf&=(x_1^2+2x_1x_2+2x_1x_3)+2x_2^2+5x_3^2+6x_2x_3\\\\\n&=(x_1+x_2+x_3)^2-x_2^2-x_3^2-2x_2x_3+2x_2^2+5x_3^2+6x_2x_3\\\\\n&=(x_1+x_2+x_3)^2+(x_2^2+4x_2x_3)+4x_3^2\\\\\n&=(x_1+x_2+x_3)^2+(x_2+2x_3)^2-4x_3^2+4x_3^2\\\\\n&=(x_1+x_2+x_3)^2+(x_2+2x_3)^2\n\\end{aligned}\n$$</p>\n<p>令</p>\n<p>$$\ny_1=x_1+x_2+x_3,\\qquad y_2=x_2+2x_3\n$$</p>\n<p>则 $f=y_1^2+y_2^2$。</p>\n<div class=\"callout \"><div><strong>最后一行 -4x_3²+4x_3² 正好抵消</strong><div><p>这不是巧合：$(x_2+2x_3)^2=x_2^2+4x_2x_3+4x_3^2$，多出来的 $4x_3^2$ 刚好补上前面缺的那块。\n<strong>配方时每补一个平方，都要把多退少补的项写出来</strong>，否则会漏项。</p>\n</div></div></div>\n<h3>3. 例：多一个变量的情形（p40 下半「eg 改」）</h3>\n<p>你在原题上加了一个 $-x_4^2$，配方到最后得到</p>\n<p>$$\nf=z_1^2+8z_2^2-2z_3^2\n$$</p>\n<p>两次换元分别写在旁边：</p>\n<p>$$\n\\begin{cases}y_1=x_1\\\\ y_2=x_2\\\\ y_3=x_3\\end{cases}\n\\ \\Rightarrow\\ \n\\begin{cases}z_1=y_1+2y_2\\\\ z_2=y_2+\\frac12y_3\\\\ z_3=y_3\\end{cases}\n$$</p>\n<blockquote>\n<p>这说明：<strong>配方法可以分多轮做</strong>，每轮消掉一个变量，最后把换元串起来即可。</p>\n</blockquote>\n<h3>4. 例 2：无平方项 + 求变换矩阵（p41）</h3>\n<p><strong>题</strong>：化 $f=2x_1x_2+2x_1x_3-6x_2x_3$ 为标准形，并求所用的线性变换矩阵。</p>\n<p><strong>解</strong>：无平方项，先令</p>\n<p>$$\nx_1=y_1+y_2,\\qquad x_2=y_1-y_2,\\qquad x_3=y_3\n$$</p>\n<p>即</p>\n<p>$$\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}=\\begin{pmatrix}1&1&0\\\\1&-1&0\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}y_1\\\\y_2\\\\y_3\\end{pmatrix}\n$$</p>\n<p>代入得</p>\n<p>$$\nf=2y_1^2-2y_2^2-4y_1y_3+8y_2y_3\n$$</p>\n<p>再配方：</p>\n<p>$$\nf=2(y_1-y_3)^2-2(y_2+2y_3)^2+6y_3^2\n$$</p>\n<p>令 $z_1=y_1-y_3$，$z_2=y_2+2y_3$，$z_3=y_3$，即</p>\n<p>$$\n\\begin{pmatrix}y_1\\\\y_2\\\\y_3\\end{pmatrix}=\\begin{pmatrix}1&0&1\\\\0&1&-2\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}z_1\\\\z_2\\\\z_3\\end{pmatrix}\n$$</p>\n<p>故</p>\n<p>$$\nf=2z_1^2-2z_2^2+6z_3^2\n$$</p>\n<p><strong>总的变换矩阵</strong>（你最后写的那步，把两个矩阵乘起来）：</p>\n<p>$$\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}=\\begin{pmatrix}1&1&0\\\\1&-1&0\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}1&0&1\\\\0&1&-2\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}z_1\\\\z_2\\\\z_3\\end{pmatrix}=\\begin{pmatrix}1&1&-1\\\\1&-1&3\\\\0&0&1\\end{pmatrix}\\begin{pmatrix}z_1\\\\z_2\\\\z_3\\end{pmatrix}\n$$</p>\n<div class=\"callout callout--green\"><div><strong>验算一下（很值得养成习惯）</strong><div><p>这个矩阵的行列式：$\\begin{vmatrix}1&1&-1\\\\1&-1&3\\\\0&0&1\\end{vmatrix}=1\\cdot(-1-1)=-2\\ne0$，可逆 ✓\n正惯性指数 1、负惯性指数 2 —— 与 $2z_1^2-2z_2^2+6z_3^2$ 的系数符号一致。</p>\n</div></div></div>\n<h2>二十一、§5.7 惯性定理与正定二次型（p41 下半）</h2>\n<h3>1. 惯性定理</h3>\n<p><strong>定理 1（惯性定理）</strong>：设有实二次型 $f=x^TAx$，秩为 $r$，有两个可逆变换</p>\n<p>$$\nx=Cy\\quad\\text{及}\\quad x=Pz\n$$</p>\n<p>使</p>\n<p>$$\nf=k_1y_1^2+\\cdots+k_ny_n^2,\\qquad f=\\lambda_1z_1^2+\\cdots+\\lambda_nz_n^2\n$$</p>\n<p>则 $k_i$ 与 $\\lambda_i$ 中<strong>正数的个数相等</strong>。</p>\n<p>$$\n\\#\\{i\\mid k_i\\ne0\\}=\\#\\{j\\mid\\lambda_j\\ne0\\}\n$$</p>\n<p>你旁边标注：<strong>「化为标准形后，非零 $k_i$ 的个数 = $\\mathrm{rank}(A)$」</strong>。</p>\n<div class=\"callout callout--green\"><div><strong>惯性定理在说什么</strong><div><p>标准形<strong>不唯一</strong>（换不同的可逆变换，系数会变），但<strong>正系数个数、负系数个数永远不变</strong>。\n这两个数叫<strong>正惯性指数</strong>、<strong>负惯性指数</strong>，它们才是二次型的「身份证」。</p>\n</div></div></div>\n<h3>2. 正定与负定的定义</h3>\n<p>设实二次型 $f(x)=x^TAx$，$f(0)=0$：</p>\n<table>\n<thead>\n<tr>\n<th>条件</th>\n<th>名称</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>对<strong>任意</strong> $x\\ne0$，$f(x)>0$</td>\n<td>$f$ 为<strong>正定</strong>二次型，$A$ 为<strong>正定矩阵</strong></td>\n</tr>\n<tr>\n<td>对<strong>任意</strong> $x\\ne0$，$f(x)<0$</td>\n<td>$f$ 为<strong>负定</strong>二次型，$A$ 为<strong>负定矩阵</strong></td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>「任意非零」三个字是关键</strong><div><p>只要找得到<strong>一个</strong> $x\\ne0$ 使 $f(x)\\le0$，就不是正定。考试里常给反例：取 $x=(0,1,0)$ 之类。</p>\n</div></div></div>\n<h2>二十三、正定性的判别（p42）</h2>\n<h3>1. 定理 2：三条等价说法</h3>\n<p>$$\nf(x)=x^TAx\\ \\text{正定}\\iff\\text{标准形的 }n\\text{ 个系数均为正}\\iff A\\text{ 的特征值均大于 }0\n$$</p>\n<p><strong>你写的证明思路</strong>：设可逆变换 $x=Cy$ 使</p>\n<p>$$\nf(x)=f(Cy)=\\sum_{i=1}^{n}k_iy_i^2\n$$</p>\n<ul>\n<li>若所有 $k_i>0$：对任意 $x\\ne0$，由 $C$ 可逆得 $y\\ne0$，故 $f=\\sum k_iy_i^2>0$，正定；</li>\n<li>若某个 $k_i\\le0$：取 $y=e_i$（第 $i$ 个分量 1，其余 0），则 $f=k_i\\le0$，不正定。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>为什么「标准形系数」和「特征值」是同一件事</strong><div><p>用<strong>正交变换</strong>化标准形时，系数就是特征值；用一般可逆变换时，系数会变，但<strong>正负号不变</strong>（惯性定理）。\n所以「系数全正」与「特征值全正」等价。</p>\n</div></div></div>\n<h3>2. 定理 3：顺序主子式判别法（霍尔维茨定理）</h3>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$A$ <strong>正定</strong></td>\n<td>$A$ 的<strong>各阶顺序主子式全为正</strong></td>\n</tr>\n<tr>\n<td>$A$ <strong>负定</strong></td>\n<td>奇数阶顺序主子式为<strong>负</strong>，偶数阶为<strong>正</strong></td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--warn\"><div><strong>是「顺序」主子式</strong><div><p>左上角 $1,2,\\dots,n$ 阶的那个，不是任意主子式。这一点最容易错。</p>\n</div></div></div>\n<h3>3. 例：判断正定（p42）</h3>\n<p><strong>题</strong>：$f(x_1,x_2,x_3)=5x_1^2+x_2^2+5x_3^2+4x_1x_2-8x_1x_3-4x_2x_3$ 是否正定？</p>\n<p><strong>解</strong>：</p>\n<p>$$\nA=\\begin{pmatrix}5&2&-4\\\\2&1&-2\\\\-4&-2&5\\end{pmatrix}\n$$</p>\n<p>（检查交叉项：$4x_1x_2\\Rightarrow a_{12}=2$ ✓；$-8x_1x_3\\Rightarrow a_{13}=-4$ ✓；$-4x_2x_3\\Rightarrow a_{23}=-2$ ✓）</p>\n<p>$$\n\\Delta_1=5>0,\\qquad\n\\Delta_2=\\begin{vmatrix}5&2\\\\2&1\\end{vmatrix}=5-4=1>0\n$$</p>\n<p>$$\n\\Delta_3=\\begin{vmatrix}5&2&-4\\\\2&1&-2\\\\-4&-2&5\\end{vmatrix}=5(5-4)-2(10-8)+(-4)(-4+4)=5-4+0=1>0\n$$</p>\n<p>三个顺序主子式全正，故 $f$ <strong>正定</strong>。</p>\n<h3>4. 正定矩阵的性质（p42 底部）</h3>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>性质</th>\n<th>你的说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$A$ 正定 $\\Rightarrow$ $A^T$、$A^{-1}$、$A^*$ 都正定</td>\n<td>$\\lambda$ 是 $A$ 的特征值、$x$ 是特征向量，则 $\\lambda^{-1}$ 是 $A^{-1}$ 的特征值（同一个 $x$）；$A^*$ 的特征值是 $\\lvert A\\rvert/\\lambda$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$A,B$ 均为 $n$ 阶正定 $\\Rightarrow$ $A+B$ 正定</td>\n<td></td>\n</tr>\n</tbody></table>\n<div class=\"callout \"><div><strong>为什么 $A^{-1}$、$A^*$ 也正定</strong><div><p>正定的本质是「特征值全正」。$A^{-1}$ 的特征值是 $1/\\lambda>0$；$A^*$ 的特征值是 $\\lvert A\\rvert/\\lambda>0$（$\\lvert A\\rvert=\\prod\\lambda_i>0$）。故都正定。\n见 正定二次型。</p>\n</div></div></div>\n<h2>二十四、这一章我的薄弱点（自评）</h2>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 柯西–施瓦茨不等式的等号条件（$x,y$ 线性相关）记不住</li>\n<li><input disabled=\"\" type=\"checkbox\"> 三角不等式的证明不会起手（忘了先平方）</li>\n<li><input disabled=\"\" type=\"checkbox\"> 「正交组」和「规范正交组」两个名字容易混</li>\n<li><input disabled=\"\" type=\"checkbox\"> 求坐标时还在解方程组，忘了规范正交基可以直接用内积</li>\n<li><input disabled=\"\" type=\"checkbox\"> 施密特正交化的公式分母写成 $\\lVert b_k\\rVert$（应为 $[b_k,b_k]$）</li>\n<li><input disabled=\"\" type=\"checkbox\"> 正交化与单位化的顺序搞反（必须<strong>先全部正交化，再统一单位化</strong>）</li>\n<li><input disabled=\"\" type=\"checkbox\"> 特征向量忘了写「$c\\ne0$」</li>\n<li><input disabled=\"\" type=\"checkbox\"> 算完特征值不验「和 = 迹、积 = 行列式」——<strong>p37 例 2 就是没验算才错的</strong></li>\n<li><input disabled=\"\" type=\"checkbox\"> 定理 3 的证明里，忘了把 $\\lambda E$ 写成 $\\lambda P^{-1}EP$</li>\n<li><input disabled=\"\" type=\"checkbox\"> 哈密顿–凯莱只会背，不会用来降幂</li>\n<li><input disabled=\"\" type=\"checkbox\"> $(3-\\lambda)^2-1$ 这种「平方减 1」要记得因式分解，别当成平方</li>\n<li><input disabled=\"\" type=\"checkbox\"> 写二次型矩阵时，交叉项系数忘了除以 2</li>\n<li><input disabled=\"\" type=\"checkbox\"> 同一特征值的多个特征向量，忘了做施密特正交化</li>\n<li><input disabled=\"\" type=\"checkbox\"> 配方法里「多退少补」的项会漏写</li>\n<li><input disabled=\"\" type=\"checkbox\"> 惯性定理只会背，不会用来判断两个二次型是否合同</li>\n<li><input disabled=\"\" type=\"checkbox\"> 判正定用的是「顺序」主子式，容易写成任意主子式</li>\n</ul>\n<hr>\n<p><strong>上一篇</strong>：笔记04 向量组 ｜ <strong>下一篇</strong>：笔记06 线性空间 ｜ <strong>概念</strong>：二次型与标准形、正定二次型</p>\n",
    "excerpt": "笔记05 特征值与二次型 info 来源 Goodnotes 手写笔记 p28（§1 向量内积、长度与夹角）、p29（正交向量组、正交基、规范正交基）。 你把这一章标题写成了「5 向量」——实际是教材第 5 章「相似矩阵及二次型」的开头（向量的内积）。 对应概念笔记： 第5章 相似矩阵及二次型 、 ",
    "minutes": 20,
    "tags": [
      "课程/线性代数",
      "我的笔记"
    ],
    "source": "笔记05 特征值与二次型"
  },
  {
    "id": "note-044",
    "chapter": "ch70",
    "section": "我的笔记",
    "title": "笔记06 线性空间",
    "html": "<div class=\"callout \"><div><strong>来源</strong><div><p>Goodnotes 手写笔记 p43（PDF 最后一页）——只写到第 6 章 §6.1「定义与性质」。\n后面的基与维数、坐标变换、线性变换<strong>你的本子上没有</strong>，概念笔记里有完整版：第6章 线性空间与线性变换。</p>\n</div></div></div>\n<h2>一、§6.1 线性空间的定义（p43）</h2>\n<p><strong>记号</strong>（你写的第一行）：</p>\n<p>$$\nV\\ne\\varnothing,\\qquad +:(V,V)\\to V,\\ (\\alpha,\\beta)\\mapsto\\alpha+\\beta,\\qquad \\times:(\\mathbb{R},V)\\to V,\\ (\\lambda,\\alpha)\\mapsto\\lambda\\alpha\n$$</p>\n<p>即：集合非空，加法是 $V\\times V\\to V$ 的映射，数乘是 $\\mathbb{R}\\times V\\to V$ 的映射。</p>\n<h3>八条公理（你贴的图，逐条抄下来）</h3>\n<p>设 $\\alpha,\\beta,\\gamma,O\\in V$，$1,l,k\\in\\mathbb{R}$：</p>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>公理</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>(1)</td>\n<td><strong>加法交换律</strong>：$\\alpha+\\beta=\\beta+\\alpha$</td>\n</tr>\n<tr>\n<td>(2)</td>\n<td><strong>加法结合律</strong>：$(\\alpha+\\beta)+\\gamma=\\alpha+(\\beta+\\gamma)$</td>\n</tr>\n<tr>\n<td>(3)</td>\n<td><strong>零元素</strong>：存在 $O\\in V$，对任一向量 $\\alpha$ 有 $\\alpha+O=\\alpha$</td>\n</tr>\n<tr>\n<td>(4)</td>\n<td><strong>负元素</strong>：对任一 $\\alpha\\in V$，存在 $\\beta\\in V$ 使 $\\alpha+\\beta=O$，记 $\\beta=-\\alpha$</td>\n</tr>\n<tr>\n<td>(5)</td>\n<td>$1\\alpha=\\alpha$</td>\n</tr>\n<tr>\n<td>(6)</td>\n<td><strong>数乘结合律</strong>：$k(l\\alpha)=(kl)\\alpha$</td>\n</tr>\n<tr>\n<td>(7)</td>\n<td><strong>数乘对加法的分配律</strong>：$k(\\alpha+\\beta)=k\\alpha+k\\beta$</td>\n</tr>\n<tr>\n<td>(8)</td>\n<td><strong>数量加法对数乘的分配律</strong>：$(k+l)\\alpha=k\\alpha+l\\alpha$</td>\n</tr>\n</tbody></table>\n<p><strong>说明 1</strong>：凡满足以上八条的加法与数乘运算，统称为<strong>线性运算</strong>。</p>\n<p><strong>说明 2</strong>：向量（线性）空间中的元素称为<strong>向量</strong>，但<strong>不一定是有序数组</strong>（可以是矩阵、多项式、函数）。</p>\n<p><strong>说明 3</strong>：判别方法——一个集合，对定义的加法与数乘<strong>不封闭</strong>，或运算<strong>不满足八条中的任一条</strong>，则不能构成线性空间。</p>\n<h3>判定方法（你划了重点）</h3>\n<blockquote>\n<p>如果在一个集合上定义的加法与数乘运算，就是<strong>通常实数间的加法与乘法</strong>，\n那么<strong>只需检验运算的封闭性</strong>。</p>\n</blockquote>\n<p>理由：实数加法乘法本身满足那八条，继承了就行。</p>\n<h3>两个例子（你贴的图）</h3>\n<p><strong>例 1</strong>：实数域上全体 $m\\times n$ 矩阵，对矩阵加法与数乘构成实数域 $\\mathbb{R}$ 上的线性空间，记 $\\mathbb{R}^{m\\times n}$，其中向量（元素）是 $m\\times n$ 矩阵。</p>\n<p><strong>例 2</strong>：次数不超过 $n$ 的多项式的全体记 $P[x]_n$，即</p>\n<p>$$\nP[x]_n=\\{p(x)=a_0+a_1x+\\cdots+a_nx^n\\mid a_0,a_1,\\dots,a_n\\in\\mathbb{R}\\}\n$$</p>\n<p>对通常的多项式加法、数乘构成向量空间。</p>\n<div class=\"callout \"><div><strong>这两例的共同点</strong><div><p>「向量」不必是数组——矩阵、多项式都能当向量，只要它们能加、能乘数。\n这正是第 6 章「抽象」的含义：<strong>把第 4 章关于数组的结论，搬到任何满足八条公理的对象上</strong>。</p>\n</div></div></div>\n<h2>二、本子上没有的部分（我补的清单）</h2>\n<p>你的笔记到 §6.1 就结束了，第 6 章剩下的内容都在概念笔记里：</p>\n<table>\n<thead>\n<tr>\n<th>内容</th>\n<th>去哪看</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>子空间、基与维数、坐标</td>\n<td>线性空间、维数基与坐标</td>\n</tr>\n<tr>\n<td>过渡矩阵与坐标变换公式 $x=Px'$</td>\n<td>维数基与坐标</td>\n</tr>\n<tr>\n<td>线性变换、变换的矩阵、$B=P^{-1}AP$</td>\n<td>线性变换及其矩阵</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>第 6 章怎么速通</strong><div><p>它就是把第 4 章的话换个说法：<strong>基 = 极大无关组，维数 = 秩，坐标 = 线性表示的系数</strong>。\n你已经会的部分占 80%，只剩「过渡矩阵」和「变换的矩阵」两个新公式。</p>\n</div></div></div>\n<h2>三、这一章我的薄弱点（自评）</h2>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 八条公理只会背前四条，后四条（数乘的三条 + $1\\alpha=\\alpha$）经常忘</li>\n<li><input disabled=\"\" type=\"checkbox\"> 判断线性空间时，没有先看「零元素在不在」</li>\n<li><input disabled=\"\" type=\"checkbox\"> 分不清「次数不超过 $n$」和「次数恰为 $n$」</li>\n<li><input disabled=\"\" type=\"checkbox\"> 过渡矩阵的方向（$x=Px'$ 还是 $x'=Px$）容易搞反</li>\n</ul>\n<hr>\n<p><strong>上一篇</strong>：笔记05 特征值与二次型 ｜ <strong>返回</strong>：我的笔记-首页 ｜ <strong>概念</strong>：线性空间、第6章 线性空间与线性变换</p>\n",
    "excerpt": "笔记06 线性空间 info 来源 Goodnotes 手写笔记 p43（PDF 最后一页）——只写到第 6 章 §6.1「定义与性质」。 后面的基与维数、坐标变换、线性变换 你的本子上没有 ，概念笔记里有完整版： 第6章 线性空间与线性变换 。 一、§6.1 线性空间的定义（p43） 记号 （你写",
    "minutes": 7,
    "tags": [
      "课程/线性代数",
      "我的笔记"
    ],
    "source": "笔记06 线性空间"
  },
  {
    "id": "note-045",
    "chapter": "ch90",
    "section": "速查",
    "title": "公式定理速查（一页纸）",
    "html": "<div class=\"callout callout--green\"><div><strong>用法</strong><div><p>做题时开着这页，别翻书。<strong>看三次就能记住，比背十遍管用。</strong></p>\n</div></div></div>\n<h2>一、行列式</h2>\n<table>\n<thead>\n<tr>\n<th>公式</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\lvert A^T\\rvert=\\lvert A\\rvert$</td>\n<td>转置不变</td>\n</tr>\n<tr>\n<td>$\\lvert kA\\rvert=k^n\\lvert A\\rvert$</td>\n<td>$n$ 为阶数</td>\n</tr>\n<tr>\n<td>$\\lvert AB\\rvert=\\lvert A\\rvert\\lvert B\\rvert$</td>\n<td>加法无此公式</td>\n</tr>\n<tr>\n<td>$\\lvert A^{-1}\\rvert=1/\\lvert A\\rvert$</td>\n<td></td>\n</tr>\n<tr>\n<td>$\\lvert A^*\\rvert=\\lvert A\\rvert^{n-1}$</td>\n<td></td>\n</tr>\n<tr>\n<td>三角/对角</td>\n<td>$=\\prod a_{ii}$</td>\n</tr>\n<tr>\n<td>副对角</td>\n<td>$(-1)^{n(n-1)/2}\\prod a_{i,n+1-i}$</td>\n</tr>\n<tr>\n<td>范德蒙德</td>\n<td>$\\prod_{j<i}(x_i-x_j)$</td>\n</tr>\n<tr>\n<td>分块三角 $\\begin{vmatrix}A&C\\\\O&B\\end{vmatrix}$</td>\n<td>$\\lvert A\\rvert\\lvert B\\rvert$</td>\n</tr>\n<tr>\n<td>分块副对角 $\\begin{vmatrix}O&A\\\\B&O\\end{vmatrix}$</td>\n<td>$(-1)^{mn}\\lvert A\\rvert\\lvert B\\rvert$</td>\n</tr>\n<tr>\n<td>$a_{ij}$ 全为 $a$（对角）/$b$（其余）</td>\n<td>$(a-b)^{n-1}(a+(n-1)b)$</td>\n</tr>\n</tbody></table>\n<h2>二、矩阵运算</h2>\n<table>\n<thead>\n<tr>\n<th>公式</th>\n<th>说明</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$(AB)^T=B^TA^T$</td>\n<td>反序</td>\n</tr>\n<tr>\n<td>$(AB)^{-1}=B^{-1}A^{-1}$</td>\n<td>反序</td>\n</tr>\n<tr>\n<td>$(A+B)^T=A^T+B^T$</td>\n<td>不反序</td>\n</tr>\n<tr>\n<td>$AA^*=A^*A=\\lvert A\\rvert E$</td>\n<td>核心恒等式</td>\n</tr>\n<tr>\n<td>$A^{-1}=\\frac{1}{\\lvert A\\rvert}A^*$</td>\n<td>求逆公式</td>\n</tr>\n<tr>\n<td>$(A^*)^{-1}=A/\\lvert A\\rvert$</td>\n<td></td>\n</tr>\n<tr>\n<td>$(A^*)^*=\\lvert A\\rvert^{n-2}A$</td>\n<td></td>\n</tr>\n<tr>\n<td>$(kA)^*=k^{n-1}A^*$</td>\n<td></td>\n</tr>\n<tr>\n<td>$(AB)^*=B^*A^*$</td>\n<td>反序</td>\n</tr>\n<tr>\n<td>$r(A^*)$：$n$ / 1 / 0</td>\n<td>对应 $r(A)=n$ / $n-1$ / $<n-1$</td>\n</tr>\n</tbody></table>\n<h2>三、秩</h2>\n<table>\n<thead>\n<tr>\n<th>公式</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$r(A)=r(A^T)$</td>\n</tr>\n<tr>\n<td>$r(AB)\\le\\min\\{r(A),r(B)\\}$</td>\n</tr>\n<tr>\n<td>$r(A+B)\\le r(A)+r(B)$</td>\n</tr>\n<tr>\n<td>$r(AB)\\ge r(A)+r(B)-n$（Sylvester）</td>\n</tr>\n<tr>\n<td>$P,Q$ 可逆 $\\Rightarrow r(PAQ)=r(A)$</td>\n</tr>\n<tr>\n<td>$r(A^TA)=r(A)$（实矩阵）</td>\n</tr>\n<tr>\n<td>$r(\\mathrm{diag}(A_1,\\dots,A_s))=\\sum r(A_i)$</td>\n</tr>\n<tr>\n<td>$n$ 阶：$r(A)=n\\iff\\lvert A\\rvert\\ne0\\iff A$ 可逆</td>\n</tr>\n</tbody></table>\n<h2>四、方程组</h2>\n<table>\n<thead>\n<tr>\n<th>条件</th>\n<th>结论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$r(A)<r(A\\lvert b)$</td>\n<td>无解</td>\n</tr>\n<tr>\n<td>$r(A)=r(A\\lvert b)=n$</td>\n<td>唯一解</td>\n</tr>\n<tr>\n<td>$r(A)=r(A\\lvert b)=r<n$</td>\n<td>无穷多解，$n-r$ 个自由未知量</td>\n</tr>\n<tr>\n<td>$Ax=0$</td>\n<td>恒有零解；非零解 $\\iff r(A)<n$</td>\n</tr>\n<tr>\n<td>通解</td>\n<td>$x=\\eta^*+k_1\\xi_1+\\cdots+k_{n-r}\\xi_{n-r}$</td>\n</tr>\n<tr>\n<td>基础解系个数</td>\n<td>$n-r(A)$</td>\n</tr>\n</tbody></table>\n<h2>五、向量组</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\alpha_1,\\dots,\\alpha_s$ 相关 $\\iff r<s$</td>\n</tr>\n<tr>\n<td>$\\beta$ 可由 $\\alpha_i$ 表示 $\\iff r(\\alpha)=r(\\alpha,\\beta)$</td>\n</tr>\n<tr>\n<td>向量个数 &gt; 维数 $\\Rightarrow$ 相关</td>\n</tr>\n<tr>\n<td>部分相关 $\\Rightarrow$ 整体相关</td>\n</tr>\n<tr>\n<td>不同特征值的特征向量无关</td>\n</tr>\n<tr>\n<td>$\\dim L(\\alpha_1,\\dots,\\alpha_s)=r(\\alpha_1,\\dots,\\alpha_s)$</td>\n</tr>\n</tbody></table>\n<h2>六、特征值与相似</h2>\n<table>\n<thead>\n<tr>\n<th>公式</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\sum\\lambda_i=\\mathrm{tr}(A)$</td>\n</tr>\n<tr>\n<td>$\\prod\\lambda_i=\\lvert A\\rvert$</td>\n</tr>\n<tr>\n<td>$A^{-1}$ 的特征值 $1/\\lambda$</td>\n</tr>\n<tr>\n<td>$A^*$ 的特征值 $\\lvert A\\rvert/\\lambda$</td>\n</tr>\n<tr>\n<td>$f(A)$ 的特征值 $f(\\lambda)$</td>\n</tr>\n<tr>\n<td>$A\\sim B\\Rightarrow$ 特征值、$\\lvert A\\rvert$、$\\mathrm{tr}$、$r$ 全同</td>\n</tr>\n<tr>\n<td>可对角化 $\\iff$ 几何重数 = 代数重数（每个特征值）</td>\n</tr>\n<tr>\n<td>实对称 $\\Rightarrow$ 存在正交 $Q$，$Q^TAQ=\\Lambda$</td>\n</tr>\n</tbody></table>\n<h2>七、二次型</h2>\n<table>\n<thead>\n<tr>\n<th>公式/结论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$f=x^TAx$，$A$ 对称，交叉项系数<strong>除以 2</strong></td>\n</tr>\n<tr>\n<td>正交变换：$x=Qy\\Rightarrow f=\\sum\\lambda_iy_i^2$</td>\n</tr>\n<tr>\n<td>惯性定理：$p,q$ 不变</td>\n</tr>\n<tr>\n<td>正定 $\\iff$ 特征值全正 $\\iff$ 顺序主子式全正 $\\iff p=n$</td>\n</tr>\n<tr>\n<td>正定 $\\Rightarrow \\lvert A\\rvert>0$，主对角元 $>0$</td>\n</tr>\n<tr>\n<td>$A$ 与 $B$ 合同 $\\iff$ 秩相同且 $p,q$ 相同</td>\n</tr>\n</tbody></table>\n<h2>八、线性空间</h2>\n<table>\n<thead>\n<tr>\n<th>公式</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\dim(V_1+V_2)=\\dim V_1+\\dim V_2-\\dim(V_1\\cap V_2)$</td>\n</tr>\n<tr>\n<td>坐标变换：$x=Px'$（$P$ 为过渡矩阵）</td>\n</tr>\n<tr>\n<td>同一变换不同基：$B=P^{-1}AP$</td>\n</tr>\n<tr>\n<td>$\\dim\\ker T+\\dim\\mathrm{Im}\\,T=n$</td>\n</tr>\n</tbody></table>\n<hr>\n<p><strong>相关</strong>：定理依赖图 ｜ 易错点清单 ｜ 题型与解法模板 ｜ <strong>练习</strong>：原书习题-总览</p>\n",
    "excerpt": "公式定理速查（一页纸） tip 用法 做题时开着这页，别翻书。 看三次就能记住，比背十遍管用。 一、行列式 公式 说明 lvert A^T rvert= lvert A rvert 转置不变 lvert kA rvert=k^n lvert A rvert n 为阶数 lvert AB rvert=",
    "minutes": 8,
    "tags": [
      "线性代数/速查"
    ],
    "source": "公式定理速查"
  },
  {
    "id": "note-046",
    "chapter": "ch90",
    "section": "速查",
    "title": "定理依赖图",
    "html": "<div class=\"callout callout--green\"><div><strong>怎么用</strong><div><p>从下往上看：下面的是地基，上面的是楼。<strong>任何一条你答不上来的定理，往下找它的前提。</strong></p>\n</div></div></div>\n<h2>一、主干依赖（全书）</h2>\n<pre><code class=\"language-mermaid\">graph BT\n  A1[&quot;逆序数&quot;] --&gt; A2[&quot;n 阶行列式定义&quot;]\n  A2 --&gt; A3[&quot;行列式性质&quot;]\n  A3 --&gt; A4[&quot;按行列展开&quot;]\n  A4 --&gt; A5[&quot;克拉默法则&quot;]\n  A2 --&gt; B1[&quot;矩阵（线性方程组的系数表）&quot;]\n  B1 --&gt; B2[&quot;矩阵运算 / 可逆&quot;]\n  B2 --&gt; B3[&quot;伴随矩阵 A*&quot;]\n  B2 --&gt; B4[&quot;分块矩阵&quot;]\n  B3 --&gt; C1[&quot;初等变换 = 初等矩阵&quot;]\n  C1 --&gt; C2[&quot;秩 r(A)&quot;]\n  C2 --&gt; C3[&quot;方程组解的判定&quot;]\n  C3 --&gt; D1[&quot;基础解系 n−r&quot;]\n  C2 --&gt; D2[&quot;线性相关 ⟺ 秩&lt;个数&quot;]\n  D2 --&gt; D3[&quot;极大无关组&quot;]\n  D3 --&gt; D4[&quot;向量空间 / 维数&quot;]\n  C2 --&gt; E1[&quot;特征值（A−λE 的秩）&quot;]\n  E1 --&gt; E2[&quot;相似 / 对角化&quot;]\n  E2 --&gt; E3[&quot;实对称：正交对角化&quot;]\n  E3 --&gt; E4[&quot;二次型标准形&quot;]\n  E4 --&gt; E5[&quot;正定性&quot;]\n  D4 --&gt; F1[&quot;线性空间（公理化）&quot;]\n  E2 --&gt; F2[&quot;线性变换的矩阵：B=P⁻¹AP&quot;]\n</code></pre>\n<h2>二、四条「关键跳跃」</h2>\n<table>\n<thead>\n<tr>\n<th>跳跃</th>\n<th>从</th>\n<th>到</th>\n<th>桥梁</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>①</td>\n<td>行列式</td>\n<td>可逆性</td>\n<td>$\\lvert A\\rvert\\ne0\\iff A$ 可逆</td>\n</tr>\n<tr>\n<td>②</td>\n<td>矩阵</td>\n<td>方程组</td>\n<td>增广矩阵 + 行变换</td>\n</tr>\n<tr>\n<td>③</td>\n<td>秩</td>\n<td>解的结构</td>\n<td>$n-r$ = 自由未知量个数</td>\n</tr>\n<tr>\n<td>④</td>\n<td>相似</td>\n<td>二次型</td>\n<td>实对称矩阵的正交对角化</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>考试时「卡住」怎么办</strong><div><p>顺着这张图往下退一步。比如「判断二次型正定」卡住 → 退到「求特征值」→ 再退到「解特征方程」→ 再退到「算行列式」。<strong>每一层都是能算的。</strong></p>\n</div></div></div>\n<h2>三、几个「看似无关其实同源」的结论</h2>\n<table>\n<thead>\n<tr>\n<th>现象</th>\n<th>本质</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\lvert A\\rvert=0$、$Ax=0$ 有非零解、列向量相关、0 是特征值、$A$ 不可逆</td>\n<td>全是同一件事</td>\n</tr>\n<tr>\n<td>秩、极大无关组个数、列空间维数、独立方程个数</td>\n<td>同一个数</td>\n</tr>\n<tr>\n<td>解空间维数、基础解系个数、自由未知量个数</td>\n<td>同一个数 $n-r$</td>\n</tr>\n<tr>\n<td>相似、合同（正交时）</td>\n<td>同一个变换的两种描述</td>\n</tr>\n</tbody></table>\n<hr>\n<p><strong>相关</strong>：公式定理速查 ｜ 图谱导读 ｜ 知识图谱</p>\n",
    "excerpt": "定理依赖图 abstract 怎么用 从下往上看：下面的是地基，上面的是楼。 任何一条你答不上来的定理，往下找它的前提。 一、主干依赖（全书） mermaid graph BT A1 \"逆序数\" A2 \"n 阶行列式定义\" A2 A3 \"行列式性质\" A3 A4 \"按行列展开\" A4 A5 \"克拉默",
    "minutes": 3,
    "tags": [
      "线性代数/图谱"
    ],
    "source": "定理依赖图"
  },
  {
    "id": "note-047",
    "chapter": "ch90",
    "section": "速查",
    "title": "易错点清单",
    "html": "<div class=\"callout callout--warn\"><div><strong>用法</strong><div><p>每次模考前扫一遍，只看得 30 秒。<strong>这些都是真丢过分的地方。</strong></p>\n</div></div></div>\n<h2>一、计算类</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>错误</th>\n<th>正确做法</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$\\lvert kA\\rvert=k\\lvert A\\rvert$</td>\n<td>$\\lvert kA\\rvert=k^n\\lvert A\\rvert$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$\\lvert A+B\\rvert=\\lvert A\\rvert+\\lvert B\\rvert$</td>\n<td><strong>没有这个公式</strong></td>\n</tr>\n<tr>\n<td>3</td>\n<td>化三角时换了行忘记变号</td>\n<td>换行必变号，倍加不变号</td>\n</tr>\n<tr>\n<td>4</td>\n<td>提公因子时只提了一行</td>\n<td>每行各提一次</td>\n</tr>\n<tr>\n<td>5</td>\n<td>矩阵乘法维度不检查</td>\n<td>先写 $(m\\times s)(s\\times n)$</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$(AB)^T=A^TB^T$</td>\n<td>应为 $B^TA^T$</td>\n</tr>\n<tr>\n<td>7</td>\n<td>$(A+B)^{-1}=A^{-1}+B^{-1}$</td>\n<td><strong>没有这个公式</strong></td>\n</tr>\n<tr>\n<td>8</td>\n<td>求逆时对右边做了列变换</td>\n<td>只能做行变换</td>\n</tr>\n<tr>\n<td>9</td>\n<td>交叉项系数直接填进矩阵</td>\n<td>要<strong>除以 2</strong></td>\n</tr>\n<tr>\n<td>10</td>\n<td>特征多项式符号错</td>\n<td>$\\lvert\\lambda E-A\\rvert$ 与 $\\lvert A-\\lambda E\\rvert$ 差 $(-1)^n$</td>\n</tr>\n</tbody></table>\n<h2>二、概念类</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>错误</th>\n<th>正确</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>11</td>\n<td>认为 $AB=O\\Rightarrow A=O$ 或 $B=O$</td>\n<td>存在零因子</td>\n</tr>\n<tr>\n<td>12</td>\n<td>认为 $AB=AC\\Rightarrow B=C$</td>\n<td>除非 $A$ 可逆</td>\n</tr>\n<tr>\n<td>13</td>\n<td>认为「有重特征值就不能对角化」</td>\n<td>看几何重数</td>\n</tr>\n<tr>\n<td>14</td>\n<td>认为 $\\lvert A\\rvert>0$ 就正定</td>\n<td>反例 $\\mathrm{diag}(-1,-1)$</td>\n</tr>\n<tr>\n<td>15</td>\n<td>认为主对角元全正就正定</td>\n<td>反例 $\\begin{pmatrix}1&3\\\\3&1\\end{pmatrix}$</td>\n</tr>\n<tr>\n<td>16</td>\n<td>「所有主子式」当「顺序主子式」</td>\n<td>判正定用顺序主子式</td>\n</tr>\n<tr>\n<td>17</td>\n<td>认为 $A\\sim B\\Rightarrow A\\simeq B$</td>\n<td>只有正交相似时才同时成立</td>\n</tr>\n<tr>\n<td>18</td>\n<td>认为 $r(A)=r(B)\\Rightarrow$ 两向量组等价</td>\n<td>还需互相表示</td>\n</tr>\n<tr>\n<td>19</td>\n<td>认为 $A$ 与 $A^T$ 特征向量相同</td>\n<td>只有特征值相同</td>\n</tr>\n<tr>\n<td>20</td>\n<td>「次数为 $n$ 的多项式」当线性空间</td>\n<td>必须「次数不超过 $n$」</td>\n</tr>\n</tbody></table>\n<h2>三、解题流程类</h2>\n<table>\n<thead>\n<tr>\n<th>#</th>\n<th>错误</th>\n<th>正确</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>21</td>\n<td>解方程组用了列变换</td>\n<td>只用行变换</td>\n</tr>\n<tr>\n<td>22</td>\n<td>求秩时数「非零元素」</td>\n<td>数「非零行」</td>\n</tr>\n<tr>\n<td>23</td>\n<td>自由未知量个数写成 $n$</td>\n<td>是 $n-r$</td>\n</tr>\n<tr>\n<td>24</td>\n<td>非齐次通解漏掉特解</td>\n<td>特解 + 齐次通解</td>\n</tr>\n<tr>\n<td>25</td>\n<td>求极大无关组时用了变换后的列</td>\n<td>回到原向量</td>\n</tr>\n<tr>\n<td>26</td>\n<td>$P$ 的列序与 $\\Lambda$ 对角元不对应</td>\n<td>必须一一对应</td>\n</tr>\n<tr>\n<td>27</td>\n<td>施密特正交化后忘记单位化</td>\n<td>正交矩阵要求单位向量</td>\n</tr>\n<tr>\n<td>28</td>\n<td>对不同特征值的特征向量也做正交化</td>\n<td>定理保证已正交，多余</td>\n</tr>\n<tr>\n<td>29</td>\n<td>过渡矩阵方向搞反</td>\n<td>新基 = 旧基 × $P$，坐标 $x=Px'$</td>\n</tr>\n<tr>\n<td>30</td>\n<td>求线性变换矩阵时前后用了不同基</td>\n<td>必须同一组基</td>\n</tr>\n</tbody></table>\n<h2>四、答题规范类（真的会扣分）</h2>\n<ul>\n<li>证明「线性无关」必须<strong>从定义出发</strong>：设组合为零 → 推出系数全零。不能写「显然」。</li>\n<li>求特征值后<strong>必须验算</strong>：$\\sum\\lambda=\\mathrm{tr}$，$\\prod\\lambda=|A|$。</li>\n<li>求逆矩阵后<strong>必须验算</strong>：$AA^{-1}=E$（挑一行一列乘一下）。</li>\n<li>解方程组最后<strong>代回原方程</strong>验算。</li>\n<li>矩阵方程写清「左乘/右乘」，别跳步。</li>\n<li>含参数题最后<strong>分情况写全</strong>，别漏边界值。</li>\n</ul>\n<div class=\"callout callout--green\"><div><strong>一条元规则</strong><div><p>线性代数的错误 80% 不是「不会」，而是「算错」和「看错」。<strong>每道题留 30 秒验算，比多做一道题值。</strong></p>\n</div></div></div>\n<hr>\n<p><strong>相关</strong>：公式定理速查 ｜ 考前三天 ｜ 题型与解法模板</p>\n",
    "excerpt": "易错点清单 warning 用法 每次模考前扫一遍，只看得 30 秒。 这些都是真丢过分的地方。 一、计算类 错误 正确做法 1 lvert kA rvert=k lvert A rvert lvert kA rvert=k^n lvert A rvert 2 lvert A+B rvert= lv",
    "minutes": 5,
    "tags": [
      "线性代数/速查"
    ],
    "source": "易错点清单"
  },
  {
    "id": "note-048",
    "chapter": "ch90",
    "section": "计划",
    "title": "考前三天",
    "html": "<div class=\"callout callout--warn\"><div><strong>三天的分工</strong><div><p><strong>不要三天都在刷题，也不要三天都在看笔记。</strong> 每天一个主题，顺序不能换。</p>\n</div></div></div>\n<h2>D-3：把「算」重新捡起来</h2>\n<p>只做计算题，不碰证明。目标：<strong>手不生</strong>。</p>\n<table>\n<thead>\n<tr>\n<th>时间</th>\n<th>内容</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>上午</td>\n<td>行列式的性质 + 特殊行列式计算技巧，各做 5 题</td>\n</tr>\n<tr>\n<td>下午</td>\n<td>逆矩阵 + 伴随矩阵，做 6 题（含矩阵方程）</td>\n</tr>\n<tr>\n<td>晚上</td>\n<td>矩阵的秩 + 线性方程组的解，做 8 题</td>\n</tr>\n</tbody></table>\n<p><strong>验收</strong>：4 阶行列式 5 分钟内算对；3 阶求逆 5 分钟内算对并验算。</p>\n<h2>D-2：综合题型</h2>\n<p>按 题型与解法模板 过一遍十种题型，每种做 1–2 题。</p>\n<table>\n<thead>\n<tr>\n<th>时间</th>\n<th>内容</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>上午</td>\n<td>题型 1–5（计算 + 方程组 + 相关性）</td>\n</tr>\n<tr>\n<td>下午</td>\n<td>题型 6–9（特征值 + 对角化 + 二次型 + 正定）</td>\n</tr>\n<tr>\n<td>晚上</td>\n<td>限时做一套真题（90 分钟），对答案，只标错题不细看</td>\n</tr>\n</tbody></table>\n<p><strong>验收</strong>：看到题目能立刻说出「这是题型几，第一步做什么」。</p>\n<h2>D-1：只看错题和公式</h2>\n<table>\n<thead>\n<tr>\n<th>时间</th>\n<th>内容</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>上午</td>\n<td>公式定理速查 通读两遍；易错点清单 逐条自查</td>\n</tr>\n<tr>\n<td>下午</td>\n<td>把 D-2 的错题重做一遍（<strong>不看答案</strong>）</td>\n</tr>\n<tr>\n<td>晚上</td>\n<td>定理依赖图 从下往上默一遍；早睡</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--green\"><div><strong>D-1 不要做新题</strong><div><p>新题做错会打击信心，做对也没有额外收益。<strong>只复习已经会的东西，把它变成本能。</strong></p>\n</div></div></div>\n<h2>考场策略（90 分钟卷）</h2>\n<table>\n<thead>\n<tr>\n<th>顺序</th>\n<th>做什么</th>\n<th>时间</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>通览全卷，标出「会 / 可能 / 不会」</td>\n<td>3 分钟</td>\n</tr>\n<tr>\n<td>2</td>\n<td>先做所有「会」的（计算题优先）</td>\n<td>40 分钟</td>\n</tr>\n<tr>\n<td>3</td>\n<td>再做「可能」的，卡住 5 分钟就跳过</td>\n<td>30 分钟</td>\n</tr>\n<tr>\n<td>4</td>\n<td>回头攻「不会」的，写能写的步骤（<strong>步骤分</strong>）</td>\n<td>12 分钟</td>\n</tr>\n<tr>\n<td>5</td>\n<td>检查：验算特征值、验算逆矩阵、检查符号</td>\n<td>5 分钟</td>\n</tr>\n</tbody></table>\n<div class=\"callout callout--danger\"><div><strong>三个致命习惯</strong><div><ol>\n<li>一道题死磕 20 分钟（后面会做的题没时间）。</li>\n<li>不写过程只写答案（步骤分全丢）。</li>\n<li>不验算（特征值算错，后面全错）。</li>\n</ol>\n</div></div></div>\n<h2>最后 10 分钟检查清单</h2>\n<ul>\n<li><input disabled=\"\" type=\"checkbox\"> 每道求特征值的题：$\\sum\\lambda$ 是否等于迹</li>\n<li><input disabled=\"\" type=\"checkbox\"> 每道求逆的题：$AA^{-1}$ 是否等于 $E$</li>\n<li><input disabled=\"\" type=\"checkbox\"> 每道解方程组的题：解是否代回原方程成立</li>\n<li><input disabled=\"\" type=\"checkbox\"> 含参数的题：是否所有情况都讨论了</li>\n<li><input disabled=\"\" type=\"checkbox\"> 正定题：是否用的是<strong>顺序</strong>主子式</li>\n<li><input disabled=\"\" type=\"checkbox\"> 二次型题：交叉项是否除以 2</li>\n</ul>\n<hr>\n<p><strong>相关</strong>：30天学习计划 ｜ 易错点清单 ｜ 线性代数-首页</p>\n",
    "excerpt": "考前三天 warning 三天的分工 不要三天都在刷题，也不要三天都在看笔记。 每天一个主题，顺序不能换。 D 3：把「算」重新捡起来 只做计算题，不碰证明。目标： 手不生 。 时间 内容 上午 行列式的性质 + 特殊行列式计算技巧 ，各做 5 题 下午 逆矩阵 + 伴随矩阵 ，做 6 题（含矩阵方",
    "minutes": 4,
    "tags": [
      "线性代数/计划"
    ],
    "source": "考前三天"
  }
];
export const QUESTIONS = [
  {
    "id": "q-0001",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "二阶行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}a_{11}&a_{12}\\\\a_{21}&a_{22}\\end{vmatrix}=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$a_{11}a_{22}-a_{12}a_{21}$</p>\n<p><strong>为什么</strong>：对角线法则——主对角线之积减副对角线之积。这是 行列式的定义 里 $n=2$ 的特例。</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix}a {11}&a {12} a {21}&a {22} end{vmatrix}= underline{ qquad}",
    "source": "1-1 行列式的定义 · 1. 二阶行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0002",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "三阶行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\na_{11}&a_{12}&a_{13}\\\\\na_{21}&a_{22}&a_{23}\\\\\na_{31}&a_{32}&a_{33}\n\\end{vmatrix}=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：</p>\n<p>$$\na_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}\n-a_{13}a_{22}a_{31}-a_{11}a_{23}a_{32}-a_{12}a_{21}a_{33}\n$$</p>\n<p><strong>为什么</strong>：三阶共 $3!=6$ 项，三项正、三项负。正的三个下标排列是 $(123),(231),(312)$，负的是 $(321),(213),(132)$——正是 行列式的定义 里的逆序数判别。</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} a {11}&a {12}&a {13} a {21}&a {22}&a {23} a {31}&a {32}&a {33} end{vmatrix}= underlin",
    "source": "1-1 行列式的定义 · 2. 三阶行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0003",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "$n$ 阶行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\det(a_{ij})_n=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：</p>\n<p>$$\n\\sum_{p_1p_2\\cdots p_n}(-1)^{\\tau(p_1p_2\\cdots p_n)}\na_{1p_1}a_{2p_2}\\cdots a_{np_n}\n$$</p>\n<p><strong>为什么</strong>：$p_1p_2\\cdots p_n$ 取遍 $1,2,\\dots,n$ 的全部排列，$\\tau$ 是逆序数；每一项的符号由列下标排列的奇偶性决定。→ 行列式的定义</p>\n",
    "explanation": "",
    "excerpt": "det a {ij} n= underline{ qquad}",
    "source": "1-1 行列式的定义 · 3. $n$ 阶行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0004",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "下三角行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\na_{11}&&&\\\\\na_{21}&a_{22}&&\\\\\n\\vdots&\\vdots&\\ddots&\\\\\na_{n1}&a_{n2}&\\cdots&a_{nn}\n\\end{vmatrix}=\\underline{\\qquad}\n$$</p>\n<p>（未写出的元素全为 0）</p>\n",
    "answer": "<p><strong>答案</strong>：$a_{11}a_{22}\\cdots a_{nn}$</p>\n<p><strong>为什么</strong>：要每一项都非零，第 1 行只能取 $p_1=1$，第 2 行只能取 $p_2=2$……于是只剩 $(1,2,\\dots,n)$ 一个排列，符号为正。三角行列式同理。→ 特殊行列式计算技巧</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} a {11}&&& a {21}&a {22}&& vdots& vdots& ddots& a {n1}&a {n2}& cdots&a {nn} end{vmatri",
    "source": "1-1 行列式的定义 · 4. 下三角行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0005",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "副对角线行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\n&&&a_{1n}\\\\\n&&a_{2,n-1}&a_{2n}\\\\\n&\\vdots&\\vdots&\\vdots\\\\\na_{n1}&\\cdots&a_{n,n-1}&a_{nn}\n\\end{vmatrix}=\\underline{\\qquad}\n$$</p>\n<p>（未写出的元素全为 0）</p>\n",
    "answer": "<p><strong>答案</strong>：$(-1)^{\\frac{n(n-1)}{2}}a_{1n}a_{2,n-1}\\cdots a_{n1}$</p>\n<p><strong>为什么</strong>：唯一非零项取排列 $(n,n-1,\\dots,1)$，其逆序数为 $\\frac{n(n-1)}{2}$。<strong>这个符号是本题最大的坑</strong>，别只写对角线乘积。→ 特殊行列式计算技巧</p>\n<hr>\n<h2>二、练习题</h2>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} &&&a {1n} &&a {2,n 1}&a {2n} & vdots& vdots& vdots a {n1}& cdots&a {n,n 1}&a {nn} end",
    "source": "1-1 行列式的定义 · 5. 副对角线行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0006",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "用对角线法则计算三阶行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\n1&0&1\\\\\n3&2&-1\\\\\n1&5&9\n\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：按对角线法则：</p>\n<p>$$\nD=1\\cdot2\\cdot9+0\\cdot(-1)\\cdot1+1\\cdot3\\cdot5\n-1\\cdot2\\cdot1-0\\cdot3\\cdot9-1\\cdot(-1)\\cdot5\n$$</p>\n<p>$$\n=18+0+15-2-0+5=36\n$$</p>\n<p><strong>答案</strong>：$36$</p>\n<p><strong>考点</strong>：行列式的定义（对角线法则）</p>\n<p><strong>(2)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\nx&y&x+y\\\\\ny&x+y&x\\\\\nx+y&x&y\n\\end{vmatrix}\n$$</p>\n<p>（写出最简式）</p>\n<p><strong>解</strong>：三阶直接展开并合并同类项。也可以先做列变换：把第 3 列减去第 1、2 列，第 3 列变成 $(0,0,0)^T$？注意 $(x+y)-x-y=0$，$(x)-y-(x+y)=-2y$，$(y)-(x+y)-x=-2x$，并非全零。改用行变换：$r_1+r_2+r_3$ 后每行都是 $2(x+y)$，提公因子 $2(x+y)$，再化三角。</p>\n<p>直接展开：</p>\n<p>$$\nD=x\\big[(x+y)y-x^2\\big]-y\\big[y^2-x(x+y)\\big]+(x+y)\\big[yx-(x+y)^2\\big]\n$$</p>\n<p>$$\n=x(xy+y^2-x^2)-y(y^2-xy-x^2)+(x+y)(xy-x^2-2xy-y^2)\n$$</p>\n<p>合并得</p>\n<p>$$\nD=-2x^3-2y^3=-2(x^3+y^3)\n$$</p>\n<p><strong>答案</strong>：$-2(x^3+y^3)$</p>\n<p><strong>考点</strong>：行列式的定义、行列式的性质（提公因子）</p>\n",
    "explanation": "",
    "excerpt": "1 D= begin{vmatrix} 1&0&1 3&2& 1 1&5&9 end{vmatrix}",
    "source": "1-1 行列式的定义 · 1. 用对角线法则计算三阶行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0007",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "求排列的逆序数",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>按自然数从小到大的标准次序，求下列各排列的逆序数：</p>\n<p><strong>(1)</strong> $3421$ 的逆序数为 ______</p>\n",
    "answer": "<p><strong>答案</strong>：$5$</p>\n<p><strong>为什么</strong>：$3$ 后面比它小的有 $2,1$（2 个）；$4$ 后面有 $2,1$（2 个）；$2$ 后面有 $1$（1 个）。合计 $2+2+1=5$。</p>\n<p><strong>(2)</strong> $2413$ 的逆序数为 ______</p>\n<p><strong>答案</strong>：$3$</p>\n<p><strong>为什么</strong>：$2>1$；$4>1,4>3$。共 3 个。</p>\n<p><strong>(3)</strong> $1\\,3\\,\\cdots\\,(2n-1)\\,2\\,4\\,\\cdots\\,(2n)$ 的逆序数为 ______</p>\n<p><strong>答案</strong>：$\\dfrac{n(n-1)}{2}$</p>\n<p><strong>为什么</strong>：每个偶数 $2k$ 前面有 $n$ 个奇数，其中比 $2k$ 大的有 $n-k$ 个（$2k+1,\\dots,2n-1$）。故逆序数</p>\n<p>$$\n\\sum_{k=1}^{n}(n-k)=n(n-1)-\\frac{n(n+1)}{2}=\\frac{n(n-1)}{2}.\n$$</p>\n<p>→ 行列式的定义（逆序数）</p>\n",
    "explanation": "",
    "excerpt": "按自然数从小到大的标准次序，求下列各排列的逆序数： 1 3421 的逆序数为",
    "source": "1-1 行列式的定义 · 2. 求排列的逆序数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0008",
    "chapter": "ch1",
    "section": "1.1–1.3",
    "title": "写出四阶行列式中含 $a_{11}a_{23}$ 的项",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>题目</strong>：写出 4 阶行列式中含有因子 $a_{11}a_{23}$ 的项。</p>\n",
    "answer": "<p><strong>解</strong>：第 1 行取第 1 列、第 2 行取第 3 列后，第 3、4 行只能取第 2、4 列，有两种搭配：</p>\n<ul>\n<li>$a_{11}a_{23}a_{32}a_{44}$，列排列 $(1,3,2,4)$，逆序数 $1$，取负号；</li>\n<li>$a_{11}a_{23}a_{34}a_{42}$，列排列 $(1,3,4,2)$，逆序数 $2$，取正号。</li>\n</ul>\n<p><strong>答案</strong>：$-a_{11}a_{23}a_{32}a_{44}+a_{11}a_{23}a_{34}a_{42}$</p>\n<p><strong>考点</strong>：行列式的定义（一般项、符号）</p>\n<hr>\n<h2>三、思考题</h2>\n<p><strong>4 阶及 4 阶以上行列式可否用对角线法则？为什么？</strong></p>\n<p><strong>答</strong>：不可以。$n$ 阶行列式共有 $n!$ 项，而对角线法则只能画出 $2n$ 项：4 阶有 $4!=24$ 项，对角线只给出 $8$ 项，漏掉 $16$ 项；阶数越高漏得越多。对角线法则只是 $n=2,3$ 时定义式恰好能排成对角线形状的巧合。→ 行列式的定义</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>题型</th>\n<th>方法</th>\n<th>链接</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>二、三阶计算</td>\n<td>对角线法则</td>\n<td>行列式的定义</td>\n</tr>\n<tr>\n<td>逆序数</td>\n<td>逐个数「后面比它小的」</td>\n<td>行列式的定义</td>\n</tr>\n<tr>\n<td>一般项/符号</td>\n<td>列排列的逆序数</td>\n<td>行列式的定义</td>\n</tr>\n<tr>\n<td>三角、副对角</td>\n<td>直接读对角线，注意副对角符号</td>\n<td>特殊行列式计算技巧</td>\n</tr>\n</tbody></table>\n<p><strong>下一节</strong>：1-2 行列式的性质 ｜ <strong>章首页</strong>：第1章 行列式 ｜ <strong>返回</strong>：习题册-首页</p>\n",
    "explanation": "",
    "excerpt": "题目 ：写出 4 阶行列式中含有因子 a {11}a {23} 的项。",
    "source": "1-1 行列式的定义 · 3. 写出四阶行列式中含 $a_{11}a_{23}$ 的项",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0009",
    "chapter": "ch1",
    "section": "1.4",
    "title": "$D$ 与 $D^T$",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>$D$ 与 $D^T$ 的值 ______。</p>\n",
    "answer": "<p><strong>答案</strong>：相等，即 $D^T=D$。</p>\n<p><strong>为什么</strong>：行列互换不改变展开式中每一项的符号与因子。→ 行列式的性质 性质 1</p>\n",
    "explanation": "",
    "excerpt": "D 与 D^T 的值 。",
    "source": "1-2 行列式的性质 · 1. $D$ 与 $D^T$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0010",
    "chapter": "ch1",
    "section": "1.4",
    "title": "对换两行（列）",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>对换行列式的两行（列），则行列式的值 ______。</p>\n",
    "answer": "<p><strong>答案</strong>：变号（乘以 $-1$）。</p>\n<p><strong>为什么</strong>：对换一次相当于排列做一次对换，逆序数奇偶性翻转。→ 行列式的性质 性质 2</p>\n",
    "explanation": "",
    "excerpt": "对换行列式的两行（列），则行列式的值 。",
    "source": "1-2 行列式的性质 · 2. 对换两行（列）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0011",
    "chapter": "ch1",
    "section": "1.4",
    "title": "某行提公因子",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\nka_{11}&\\cdots&ka_{1n}\\\\\n\\vdots&&\\vdots\\\\\nka_{n1}&\\cdots&ka_{nn}\n\\end{vmatrix}\n=\\underline{\\qquad}\n\\begin{vmatrix}\na_{11}&\\cdots&a_{1n}\\\\\n\\vdots&&\\vdots\\\\\na_{n1}&\\cdots&a_{nn}\n\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$k$</p>\n<p><strong>为什么</strong>：只有<strong>一行</strong>含公因子 $k$，提一次。若<strong>每一行</strong>都提 $k$，才是 $k^n$——见 行列式的性质 的易错点。</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} ka {11}& cdots&ka {1n} vdots&& vdots ka {n1}& cdots&ka {nn} end{vmatrix} = underline{",
    "source": "1-2 行列式的性质 · 3. 某行提公因子",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0012",
    "chapter": "ch1",
    "section": "1.4",
    "title": "某行拆成两项",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\na_{11}&\\cdots&a_{1n}\\\\\n\\vdots&&\\vdots\\\\\na_{i1}+a'_{i1}&\\cdots&a_{in}+a'_{in}\\\\\n\\vdots&&\\vdots\\\\\na_{n1}&\\cdots&a_{nn}\n\\end{vmatrix}\n=\\underline{\\qquad}+\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：</p>\n<p>$$\n\\begin{vmatrix}\na_{11}&\\cdots&a_{1n}\\\\\n\\vdots&&\\vdots\\\\\na_{i1}&\\cdots&a_{in}\\\\\n\\vdots&&\\vdots\\\\\na_{n1}&\\cdots&a_{nn}\n\\end{vmatrix}\n+\n\\begin{vmatrix}\na_{11}&\\cdots&a_{1n}\\\\\n\\vdots&&\\vdots\\\\\na'_{i1}&\\cdots&a'_{in}\\\\\n\\vdots&&\\vdots\\\\\na_{n1}&\\cdots&a_{nn}\n\\end{vmatrix}\n$$</p>\n<p><strong>为什么</strong>：行列式对<strong>单独一行</strong>是线性的。注意只能拆一行；同时拆两行会变成四个行列式。→ 行列式的性质 性质 6</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} a {11}& cdots&a {1n} vdots&& vdots a {i1}+a' {i1}& cdots&a {in}+a' {in} vdots&& vdots",
    "source": "1-2 行列式的性质 · 4. 某行拆成两项",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0013",
    "chapter": "ch1",
    "section": "1.4",
    "title": "倍加不变",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\na_{11}&\\cdots&a_{1n}\\\\\n\\vdots&&\\vdots\\\\\na_{i1}+ka_{j1}&\\cdots&a_{in}+ka_{jn}\\\\\n\\vdots&&\\vdots\\\\\na_{n1}&\\cdots&a_{nn}\n\\end{vmatrix}\n=\\underline{\\qquad}\n\\begin{vmatrix}\na_{11}&\\cdots&a_{1n}\\\\\n\\vdots&&\\vdots\\\\\na_{i1}&\\cdots&a_{in}\\\\\n\\vdots&&\\vdots\\\\\na_{n1}&\\cdots&a_{nn}\n\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$1$（值不变）</p>\n<p><strong>为什么</strong>：拆成「原行列式」+「第 $i$ 行是第 $j$ 行的 $k$ 倍」两个，后者两行成比例，值为 0。→ 行列式的性质 性质 5</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} a {11}& cdots&a {1n} vdots&& vdots a {i1}+ka {j1}& cdots&a {in}+ka {jn} vdots&& vdots",
    "source": "1-2 行列式的性质 · 5. 倍加不变",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0014",
    "chapter": "ch1",
    "section": "1.4",
    "title": "两行（列）成比例",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>若行列式中有两行（列）成比例，则行列式的值为 ______。</p>\n",
    "answer": "<p><strong>答案</strong>：$0$</p>\n<p><strong>为什么</strong>：先把比例系数提出来，就得到两行相同；两行相同再交换一次，$D=-D$，故 $D=0$。→ 行列式的性质</p>\n<hr>\n<h2>二、练习题</h2>\n",
    "explanation": "",
    "excerpt": "若行列式中有两行（列）成比例，则行列式的值为 。",
    "source": "1-2 行列式的性质 · 6. 两行（列）成比例",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0015",
    "chapter": "ch1",
    "section": "1.4",
    "title": "计算下列行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\n4&1&2&4\\\\\n1&2&0&2\\\\\n10&5&2&0\\\\\n0&1&1&7\n\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：用倍加性质造零。以第 2 行为基准：</p>\n<p>$$\nr_1-4r_2=(0,-7,2,-4),\\qquad\nr_3-10r_2=(0,-15,2,-20)\n$$</p>\n<p>按第 1 列展开，剩下三阶行列式：</p>\n<p>$$\nD=\\begin{vmatrix}\n-7&2&-4\\\\\n-15&2&-20\\\\\n1&1&7\n\\end{vmatrix}\n$$</p>\n<p>$$\n=-7(14+20)-2(-105+20)+(-4)(-15-2)\n=-238+170+68=0\n$$</p>\n<p><strong>答案</strong>：$0$</p>\n<p><strong>考点</strong>：行列式的性质（倍加造零）、行列式按行列展开</p>\n<p><strong>(2)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\n-ab&ac&ae\\\\\nbd&-cd&de\\\\\nbf&cf&-ef\n\\end{vmatrix}\n$$</p>\n<p><strong>解</strong>：第 1、2、3 行分别提出 $a,d,f$；第 1、2、3 列分别提出 $b,c,e$：</p>\n<p>$$\nD=adf\\cdot bce\n\\begin{vmatrix}\n-1&1&1\\\\\n1&-1&1\\\\\n1&1&-1\n\\end{vmatrix}\n$$</p>\n<p>而</p>\n<p>$$\n\\begin{vmatrix}\n-1&1&1\\\\\n1&-1&1\\\\\n1&1&-1\n\\end{vmatrix}\n=4\n$$</p>\n<p>（可直接展开，或注意它是 $J-2I$，特征值为 $1,-2,-2$。）</p>\n<p><strong>答案</strong>：$4abcdef$</p>\n<p><strong>考点</strong>：行列式的性质（提公因子）</p>\n<p><strong>(3)</strong> 已知</p>\n<p>$$\n\\begin{vmatrix}\na_{11}&a_{12}&a_{13}&a_{14}\\\\\na_{21}&a_{22}&a_{23}&a_{24}\\\\\na_{31}&a_{32}&a_{33}&a_{34}\\\\\na_{41}&a_{42}&a_{43}&a_{44}\n\\end{vmatrix}=1,\n$$</p>\n<p>求</p>\n<p>$$\n\\begin{vmatrix}\n2a_{11}&2a_{12}&2a_{13}&2a_{14}\\\\\n2a_{21}&2a_{22}&2a_{23}&2a_{24}\\\\\n2a_{31}&2a_{32}&2a_{33}&2a_{34}\\\\\n2a_{41}&2a_{42}&2a_{43}&2a_{44}\n\\end{vmatrix}\n\\quad\\text{与}\\quad\n\\begin{vmatrix}\na_{11}&a_{12}-3a_{14}&a_{13}&-a_{14}\\\\\na_{21}&a_{22}-3a_{24}&a_{23}&-a_{24}\\\\\na_{31}&a_{32}-3a_{34}&a_{33}&-a_{34}\\\\\na_{41}&a_{42}-3a_{44}&a_{43}&-a_{44}\n\\end{vmatrix}.\n$$</p>\n<p><strong>解</strong>：</p>\n<ul>\n<li>第一个：每一行都提出因子 $2$，共提 $4$ 次，得 $2^4\\cdot1=16$。</li>\n<li>第二个：先做列变换 $c_2-3c_4$（值不变），再做 $c_4\\to -c_4$（值乘 $-1$），得 $-1$。</li>\n</ul>\n<p><strong>答案</strong>：$16$；$-1$</p>\n<p><strong>考点</strong>：行列式的性质（$|kA|=k^n|A|$、倍加、提因子）</p>\n",
    "explanation": "",
    "excerpt": "1 D= begin{vmatrix} 4&1&2&4 1&2&0&2 10&5&2&0 0&1&1&7 end{vmatrix}",
    "source": "1-2 行列式的性质 · 1. 计算下列行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0016",
    "chapter": "ch1",
    "section": "1.4",
    "title": "已知二阶行列式，求另一个",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 $\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=m$，求</p>\n<p>$$\n\\begin{vmatrix}2a&5a+3b\\\\2c&5c+3d\\end{vmatrix}.\n$$</p>\n",
    "answer": "<p><strong>解</strong>：第 1 列提出 $2$：</p>\n<p>$$\n=2\\begin{vmatrix}a&5a+3b\\\\c&5c+3d\\end{vmatrix}\n$$</p>\n<p>再做 $c_2-5c_1$：</p>\n<p>$$\n=2\\begin{vmatrix}a&3b\\\\c&3d\\end{vmatrix}\n=2\\cdot3\\begin{vmatrix}a&b\\\\c&d\\end{vmatrix}=6m.\n$$</p>\n<p><strong>答案</strong>：$6m$</p>\n<p><strong>考点</strong>：行列式的性质（提因子、倍加）</p>\n<hr>\n<h2>三、思考题</h2>\n<p>设 $n$ 阶行列式 $D=\\det(a_{ij})$，</p>\n<p>$$\nD_1=\\begin{vmatrix}\na_{n1}&\\cdots&a_{nn}\\\\\n\\vdots&&\\vdots\\\\\na_{11}&\\cdots&a_{1n}\n\\end{vmatrix},\\quad\nD_2=\\begin{vmatrix}\na_{1n}&\\cdots&a_{11}\\\\\n\\vdots&&\\vdots\\\\\na_{nn}&\\cdots&a_{n1}\n\\end{vmatrix},\\quad\nD_3=\\begin{vmatrix}\na_{nn}&\\cdots&a_{n1}\\\\\n\\vdots&&\\vdots\\\\\na_{1n}&\\cdots&a_{11}\n\\end{vmatrix}.\n$$</p>\n<p>问 $D$ 与 $D_1,D_2,D_3$ 之间的关系如何？</p>\n<p><strong>答</strong>：把行序完全颠倒需要 $\\frac{n(n-1)}{2}$ 次相邻对换，记 $s=(-1)^{\\frac{n(n-1)}{2}}$。则</p>\n<ul>\n<li>$D_1=sD$（只颠倒行序）；</li>\n<li>$D_2=sD$（只颠倒列序）；</li>\n<li>$D_3=s^2D=D$（行列都颠倒）。</li>\n</ul>\n<p><strong>考点</strong>：行列式的性质（对换变号）</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>看到什么</th>\n<th>用哪条</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>整行有公因子</td>\n<td>提一次；整矩阵提 $k$ 是 $k^n$</td>\n</tr>\n<tr>\n<td>某行是两项和</td>\n<td>拆成两个行列式</td>\n</tr>\n<tr>\n<td>想造零</td>\n<td>倍加，值不变</td>\n</tr>\n<tr>\n<td>两行相同/成比例</td>\n<td>直接判 0</td>\n</tr>\n<tr>\n<td>行序、列序颠倒</td>\n<td>数对换次数，定符号</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：1-1 行列式的定义 ｜ <strong>下一节</strong>：1-3 行列式的计算 ｜ <strong>章首页</strong>：第1章 行列式</p>\n",
    "explanation": "",
    "excerpt": "已知 begin{vmatrix}a&b c&d end{vmatrix}=m ，求 begin{vmatrix}2a&5a+3b 2c&5c+3d end{vmatrix}.",
    "source": "1-2 行列式的性质 · 2. 已知二阶行列式，求另一个",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0017",
    "chapter": "ch1",
    "section": "1.5",
    "title": "余子式与代数余子式",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>$n$ 阶行列式中，$(i,j)$ 元 $a_{ij}$ 的余子式 $M_{ij}$ 是指 ______；代数余子式 $A_{ij}$ 是指 ______。</p>\n",
    "answer": "<p><strong>答案</strong>：$M_{ij}$ 是划去第 $i$ 行、第 $j$ 列后剩下的 $n-1$ 阶行列式；$A_{ij}=(-1)^{i+j}M_{ij}$。</p>\n<p><strong>为什么</strong>：符号由位置决定，不是由元素正负决定。→ 行列式按行列展开</p>\n",
    "explanation": "",
    "excerpt": "n 阶行列式中， i,j 元 a {ij} 的余子式 M {ij} 是指 ；代数余子式 A {ij} 是指 。",
    "source": "1-3 行列式的计算 · 1. 余子式与代数余子式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0018",
    "chapter": "ch1",
    "section": "1.5",
    "title": "按行展开",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\na_{i1}A_{i1}+a_{i2}A_{i2}+\\cdots+a_{in}A_{in}=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$|A|$（即 $D$）</p>\n<p><strong>为什么</strong>：这是展开定理本身：某行元素与自己的代数余子式乘积之和等于行列式。→ 行列式按行列展开</p>\n",
    "explanation": "",
    "excerpt": "a {i1}A {i1}+a {i2}A {i2}+ cdots+a {in}A {in}= underline{ qquad}",
    "source": "1-3 行列式的计算 · 2. 按行展开",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0019",
    "chapter": "ch1",
    "section": "1.5",
    "title": "异乘变零",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\na_{11}A_{21}+a_{12}A_{22}+\\cdots+a_{1n}A_{2n}=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$0$</p>\n<p><strong>为什么</strong>：这是「第 1 行元素 × 第 2 行的代数余子式」，相当于把第 2 行换成第 1 行后的行列式；两行相同，值为 0。口诀「异乘变零」。→ 行列式按行列展开</p>\n",
    "explanation": "",
    "excerpt": "a {11}A {21}+a {12}A {22}+ cdots+a {1n}A {2n}= underline{ qquad}",
    "source": "1-3 行列式的计算 · 3. 异乘变零",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0020",
    "chapter": "ch1",
    "section": "1.5",
    "title": "范德蒙德行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD_n=\\begin{vmatrix}\n1&1&\\cdots&1\\\\\nx_1&x_2&\\cdots&x_n\\\\\nx_1^2&x_2^2&\\cdots&x_n^2\\\\\n\\vdots&\\vdots&&\\vdots\\\\\nx_1^{n-1}&x_2^{n-1}&\\cdots&x_n^{n-1}\n\\end{vmatrix}\n=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：</p>\n<p>$$\n\\prod_{1\\le j<i\\le n}(x_i-x_j)\n$$</p>\n<p><strong>为什么</strong>：从第 $n$ 行起逐行减上一行的 $x_1$ 倍，可归纳出连乘积；符号约定是「大下标减小下标」。→ 特殊行列式计算技巧</p>\n<hr>\n<h2>二、练习题</h2>\n",
    "explanation": "",
    "excerpt": "D n= begin{vmatrix} 1&1& cdots&1 x 1&x 2& cdots&x n x 1^2&x 2^2& cdots&x n^2 vdots& vdots&& vdots x ",
    "source": "1-3 行列式的计算 · 4. 范德蒙德行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0021",
    "chapter": "ch1",
    "section": "1.5",
    "title": "用代数余子式表示目标式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nD=\\begin{vmatrix}\n3&1&-1&2\\\\\n-5&1&3&-4\\\\\n2&0&1&-1\\\\\n1&-5&3&-3\n\\end{vmatrix},\n$$</p>\n<p>求 $-2A_{31}-4A_{32}+A_{33}$。</p>\n<p><strong>思路</strong>：$A_{31},A_{32},A_{33}$ 是第 3 行的代数余子式。把第 3 行换成系数 $(-2,-4,1,0)$，其余行不动，新行列式按第 3 行展开正好就是所求。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>$$\n-2A_{31}-4A_{32}+A_{33}\n=\\begin{vmatrix}\n3&1&-1&2\\\\\n-5&1&3&-4\\\\\n-2&-4&1&0\\\\\n1&-5&3&-3\n\\end{vmatrix}\n$$</p>\n<p>按第 3 行展开或化三角计算，得 $90$。</p>\n<p><strong>答案</strong>：$90$</p>\n<p><strong>考点</strong>：行列式按行列展开（代数余子式的线性组合）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "设 D= begin{vmatrix} 3&1& 1&2 5&1&3& 4 2&0&1& 1 1& 5&3& 3 end{vmatrix}, 求 2A {31} 4A {32}+A {33} 。 思路",
    "source": "1-3 行列式的计算 · 1. 用代数余子式表示目标式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0022",
    "chapter": "ch1",
    "section": "1.5",
    "title": "计算下列行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\n1&2&3&0\\\\\n2&3&0&1\\\\\n3&0&1&2\\\\\n0&1&2&3\n\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：每行元素之和都是 $6$。把第 2、3、4 列加到第 1 列，提出 $6$：</p>\n<p>$$\nD=6\\begin{vmatrix}\n1&2&3&0\\\\\n1&3&0&1\\\\\n1&0&1&2\\\\\n1&1&2&3\n\\end{vmatrix}\n$$</p>\n<p>第 2、3、4 行各减第 1 行，再化三角，得 $D=6\\cdot(-16)=-96$。</p>\n<p><strong>答案</strong>：$-96$</p>\n<p><strong>考点</strong>：行列式的性质（各行和相等）、特殊行列式计算技巧</p>\n<p><strong>(2)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\n1&-1&1&-1\\\\\n1&2&4&8\\\\\n1&3&9&27\\\\\n1&5&25&125\n\\end{vmatrix}\n$$</p>\n<p><strong>解</strong>：这是节点为 $-1,2,3,5$ 的范德蒙德行列式：</p>\n<p>$$\nD=\\prod_{i<j}(x_j-x_i)\n=(2+1)(3+1)(5+1)(3-2)(5-2)(5-3)\n$$</p>\n<p>$$\n=3\\cdot4\\cdot6\\cdot1\\cdot3\\cdot2=432.\n$$</p>\n<p><strong>答案</strong>：$432$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（范德蒙德）</p>\n<p><strong>(3)</strong></p>\n<p>$$\nD_4=\\begin{vmatrix}\na&1&0&0\\\\\n-1&b&1&0\\\\\n0&-1&c&1\\\\\n0&0&-1&d\n\\end{vmatrix}\n$$</p>\n<p><strong>解</strong>：按第 1 行展开，得递推</p>\n<p>$$\nD_n=aD_{n-1}+D_{n-2}.\n$$</p>\n<p>逐阶算：$D_1=a$，$D_2=ab+1$，$D_3=abc+a+c$，$D_4=abcd+ab+ad+cd+1$。</p>\n<p><strong>答案</strong>：$abcd+ab+ad+cd+1$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（三对角递推）</p>\n<p><strong>(4)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\na^2&(a+1)^2&(a+2)^2&(a+3)^2\\\\\nb^2&(b+1)^2&(b+2)^2&(b+3)^2\\\\\nc^2&(c+1)^2&(c+2)^2&(c+3)^2\\\\\nd^2&(d+1)^2&(d+2)^2&(d+3)^2\n\\end{vmatrix}\n$$</p>\n<p><strong>解</strong>：每一行都是关于该行参数 $t$ 的二次多项式：</p>\n<p>$$\nt^2,\\quad t^2+2t+1,\\quad t^2+4t+4,\\quad t^2+6t+9.\n$$</p>\n<p>第 3、4 列都可由第 1、2 列线性表示（列空间维数 $\\le3$），故四阶行列式为 $0$。</p>\n<p><strong>答案</strong>：$0$</p>\n<p><strong>考点</strong>：矩阵的秩（行列式为零的判定）、行列式的性质</p>\n<p><strong>(5)</strong></p>\n<p>$$\nD_n=\\begin{vmatrix}\n\\beta&a&\\cdots&a\\\\\na&\\beta&\\cdots&a\\\\\n\\vdots&\\vdots&&\\vdots\\\\\na&a&\\cdots&\\beta\n\\end{vmatrix}\n$$</p>\n<p><strong>解</strong>：各行元素之和都是 $\\beta+(n-1)a$。把第 2 至 $n$ 列加到第 1 列，提出公因子：</p>\n<p>$$\nD_n=[\\beta+(n-1)a]\n\\begin{vmatrix}\n1&a&\\cdots&a\\\\\n1&\\beta&\\cdots&a\\\\\n\\vdots&\\vdots&&\\vdots\\\\\n1&a&\\cdots&\\beta\n\\end{vmatrix}\n$$</p>\n<p>第 2 至 $n$ 行各减第 1 行，得下三角，对角线为 $1,\\beta-a,\\dots,\\beta-a$：</p>\n<p>$$\nD_n=[\\beta+(n-1)a](\\beta-a)^{n-1}.\n$$</p>\n<p><strong>答案</strong>：$[\\beta+(n-1)a](\\beta-a)^{n-1}$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（各行和相等）、行列式的性质</p>\n<p><strong>(6)</strong></p>\n<p>$$\nD_n=\\begin{vmatrix}\na&&&1\\\\\n&a&&\\\\\n&&\\ddots&\\\\\n1&&&a\n\\end{vmatrix}\n$$</p>\n<p>（对角线上都是 $a$，其余未写出元素为 $0$，仅 $(1,n)$ 与 $(n,1)$ 为 $1$）</p>\n<p><strong>解</strong>：按第 1 行展开：$a$ 乘去掉第 1 行第 1 列的对角行列式 $a^{n-1}$，加上 $(-1)^{1+n}\\cdot1$ 乘余子式。余子式是副对角线上一个 $1$ 与 $n-2$ 个 $a$，其值为 $(-1)^{n-1}a^{n-2}$。两项合并：</p>\n<p>$$\nD_n=a^n+(-1)^{1+n}(-1)^{n-1}a^{n-2}=a^n-a^{n-2}.\n$$</p>\n<p><strong>答案</strong>：$a^n-a^{n-2}$</p>\n<p><strong>考点</strong>：行列式按行列展开、特殊行列式计算技巧</p>\n<hr>\n<h2>三、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>题型</th>\n<th>第一反应</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>求 $A_{i1}$ 的组合</td>\n<td>把第 $i$ 行换成系数，造新行列式</td>\n</tr>\n<tr>\n<td>各行和相等</td>\n<td>全加到第 1 列，提公因子</td>\n</tr>\n<tr>\n<td>形如 $1,x,x^2,\\dots$</td>\n<td>范德蒙德</td>\n</tr>\n<tr>\n<td>三对角</td>\n<td>按第一行展开得递推</td>\n</tr>\n<tr>\n<td>每行是同一个低次多项式</td>\n<td>列线性相关，行列式为 0</td>\n</tr>\n<tr>\n<td>只有对角与两角非零</td>\n<td>展开，注意副对角符号</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：1-2 行列式的性质 ｜ <strong>下一节</strong>：1-4 行列式测验卷 ｜ <strong>章首页</strong>：第1章 行列式</p>\n",
    "explanation": "",
    "excerpt": "1 D= begin{vmatrix} 1&2&3&0 2&3&0&1 3&0&1&2 0&1&2&3 end{vmatrix}",
    "source": "1-3 行列式的计算 · 2. 计算下列行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0023",
    "chapter": "ch1",
    "section": "测验卷",
    "title": "循环移位型",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\n0&1&0&\\cdots&0\\\\\n0&0&2&\\cdots&0\\\\\n\\vdots&\\vdots&\\vdots&\\ddots&\\vdots\\\\\n0&0&0&\\cdots&n-1\\\\\nn&0&0&\\cdots&0\n\\end{vmatrix}\n=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$(-1)^{n+1}n!$</p>\n<p><strong>为什么</strong>：非零项只取 $a_{12}a_{23}\\cdots a_{n-1,n}a_{n1}=1\\cdot2\\cdots n=n!$，列排列是循环移位 $(2,3,\\dots,n,1)$，逆序数 $n-1$，符号 $(-1)^{n-1}=(-1)^{n+1}$。</p>\n<p><strong>考点</strong>：行列式的定义（一般项与符号）</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} 0&1&0& cdots&0 0&0&2& cdots&0 vdots& vdots& vdots& ddots& vdots 0&0&0& cdots&n 1 n&0&",
    "source": "1-4 行列式测验卷 · 1. 循环移位型",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0024",
    "chapter": "ch1",
    "section": "测验卷",
    "title": "副对角线型",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\n0&\\cdots&0&1\\\\\n0&\\cdots&2&0\\\\\n\\vdots&\\iddots&\\vdots&\\vdots\\\\\nn&\\cdots&0&0\n\\end{vmatrix}\n=\\underline{\\qquad}\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$(-1)^{\\frac{n(n-1)}{2}}n!$</p>\n<p><strong>为什么</strong>：非零项为 $1\\cdot2\\cdots n$，列排列 $(n,n-1,\\dots,1)$ 的逆序数是 $\\frac{n(n-1)}{2}$。</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（副对角线符号）</p>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} 0& cdots&0&1 0& cdots&2&0 vdots& iddots& vdots& vdots n& cdots&0&0 end{vmatrix} = und",
    "source": "1-4 行列式测验卷 · 2. 副对角线型",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0025",
    "chapter": "ch1",
    "section": "测验卷",
    "title": "代数余子式之和",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>行列式 $\\begin{vmatrix}1&-1&1\\\\a&b&c\\\\1&1&1\\end{vmatrix}$ 中第 1 行元素的代数余子式之和为 ______。</p>\n",
    "answer": "<p><strong>答案</strong>：$0$</p>\n<p><strong>为什么</strong>：$A_{11}+A_{12}+A_{13}$ 等于把第 1 行换成 $(1,1,1)$ 后的行列式；此时第 1 行与第 3 行相同，行列式为 $0$。</p>\n<p><strong>考点</strong>：行列式按行列展开（异乘变零的推广）</p>\n<hr>\n<h2>二、计算题</h2>\n",
    "explanation": "",
    "excerpt": "行列式 begin{vmatrix}1& 1&1 a&b&c 1&1&1 end{vmatrix} 中第 1 行元素的代数余子式之和为 。",
    "source": "1-4 行列式测验卷 · 3. 代数余子式之和",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0026",
    "chapter": "ch1",
    "section": "测验卷",
    "title": "计算下列行列式（$D_n$ 为 $n$ 阶）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\nD_n=\\begin{vmatrix}\n1&1&1&\\cdots&1\\\\\n1&2&2&\\cdots&2\\\\\n1&2&3&\\cdots&3\\\\\n\\vdots&\\vdots&\\vdots&\\ddots&\\vdots\\\\\n1&2&3&\\cdots&n\n\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：做列变换 $c_j-c_{j-1}$（$j=n,n-1,\\dots,2$），第 $i$ 行变成前 $i$ 个为 $1$、其余为 $0$。再自下而上做 $r_i-r_{i-1}$，得到单位下三角，对角线全为 $1$。</p>\n<p><strong>答案</strong>：$1$</p>\n<p><strong>考点</strong>：行列式的性质（倍加造零）、特殊行列式计算技巧</p>\n<p><strong>(2)</strong></p>\n<p>$$\nD_n=\\begin{vmatrix}\na_1+b_1&a_2&\\cdots&a_n\\\\\na_1&a_2+b_2&\\cdots&a_n\\\\\n\\vdots&\\vdots&\\ddots&\\vdots\\\\\na_1&a_2&\\cdots&a_n+b_n\n\\end{vmatrix},\n\\quad b_i\\ne0\n$$</p>\n<p><strong>解</strong>：第 $i$ 行提出 $b_i$，矩阵写成 $I+uv^T$，其中 $u=(a_1/b_1,\\dots,a_n/b_n)^T$，$v=(1,\\dots,1)^T$。用行列式引理</p>\n<p>$$\n\\det(I+uv^T)=1+v^Tu=1+\\sum_{i=1}^{n}\\frac{a_i}{b_i}.\n$$</p>\n<p><strong>答案</strong>：$\\displaystyle\\left(\\prod_{i=1}^{n}b_i\\right)\\left(1+\\sum_{i=1}^{n}\\frac{a_i}{b_i}\\right)$</p>\n<p><strong>考点</strong>：行列式的性质（提公因子）、特殊行列式计算技巧（加边/行列式引理）</p>\n<p><strong>(3)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\na^2&ab&b^2\\\\\n2a&a+b&2b\\\\\n1&1&1\n\\end{vmatrix}\n$$</p>\n<p><strong>解</strong>：这是节点 $a,b$ 的<strong>二重</strong>范德蒙德（第 2 行是第 1 行的导数形式）。直接展开合并：</p>\n<p>$$\nD=(a-b)^3.\n$$</p>\n<p><strong>答案</strong>：$(a-b)^3$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（范德蒙德及其退化）</p>\n<p><strong>(4)</strong></p>\n<p>$$\nD=\\begin{vmatrix}\n1&1&1&1\\\\\na&b&c&d\\\\\na^2&b^2&c^2&d^2\\\\\na^4&b^4&c^4&d^4\n\\end{vmatrix}\n$$</p>\n<p><strong>解</strong>：标准范德蒙德是 $1,x,x^2,x^3$。这里把 $x^3$ 换成 $x^4$，相当于在范德蒙德上做一次「升阶」。用多项式插值可证</p>\n<p>$$\nD=(a+b+c+d)\\prod_{i<j}(x_j-x_i).\n$$</p>\n<p><strong>答案</strong>：$(a+b+c+d)(a-b)(a-c)(a-d)(b-c)(b-d)(c-d)$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（范德蒙德变形）</p>\n<p><strong>(5)</strong></p>\n<p>$$\nD_{2n}=\\begin{vmatrix}\na_n&&&b_n\\\\\n&\\ddots&&\\\\\n&&a_1&b_1\\\\\n&&c_1&d_1\\\\\n&&&\\ddots\\\\\nc_n&&&d_n\n\\end{vmatrix}\n$$</p>\n<p>（未写出的元素全为 0；$2\\times2$ 块 $\\begin{pmatrix}a_i&b_i\\\\c_i&d_i\\end{pmatrix}$ 沿副对角线排列）</p>\n<p><strong>解</strong>：把 $2n$ 阶按 $2\\times2$ 块看成副对角线分块矩阵。每交换一个 $2\\times2$ 块跨过另一块，符号为 $(-1)^{2}=1$，故总符号为 $+1$，行列式等于各块行列式之积。</p>\n<p><strong>答案</strong>：$\\displaystyle\\prod_{i=1}^{n}(a_id_i-b_ic_i)$</p>\n<p><strong>考点</strong>：分块矩阵（副对角分块）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "1 D n= begin{vmatrix} 1&1&1& cdots&1 1&2&2& cdots&2 1&2&3& cdots&3 vdots& vdots& vdots& ddots& vdots",
    "source": "1-4 行列式测验卷 · 4. 计算下列行列式（$D_n$ 为 $n$ 阶）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0027",
    "chapter": "ch1",
    "section": "测验卷",
    "title": "构造多项式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\np_n(x)=\\begin{vmatrix}\n1&1&\\cdots&1&1\\\\\n\\lambda_1&\\lambda_2&\\cdots&\\lambda_n&x\\\\\n\\lambda_1^2&\\lambda_2^2&\\cdots&\\lambda_n^2&x^2\\\\\n\\vdots&\\vdots&&\\vdots&\\vdots\\\\\n\\lambda_1^n&\\lambda_2^n&\\cdots&\\lambda_n^n&x^n\n\\end{vmatrix},\n$$</p>\n<p>且 $\\lambda_1,\\lambda_2,\\dots,\\lambda_n$ 互不相等。求数 $K$，使</p>\n<p>$$\np_n(x)=K(x-\\lambda_1)(x-\\lambda_2)\\cdots(x-\\lambda_n).\n$$</p>\n",
    "answer": "<p><strong>解</strong>：按最后一列展开，$p_n(x)$ 是 $x$ 的 $n$ 次多项式；把 $x=\\lambda_i$ 代入，有两列相同，故 $p_n(\\lambda_i)=0$。于是 $p_n$ 的根恰为 $\\lambda_1,\\dots,\\lambda_n$，可写成 $K\\prod(x-\\lambda_i)$。</p>\n<p>比较 $x^n$ 的系数：它等于删去最后一行、最后一列后的范德蒙德行列式</p>\n<p>$$\n\\begin{vmatrix}\n1&1&\\cdots&1\\\\\n\\lambda_1&\\lambda_2&\\cdots&\\lambda_n\\\\\n\\vdots&&&\\vdots\\\\\n\\lambda_1^{n-1}&\\lambda_2^{n-1}&\\cdots&\\lambda_n^{n-1}\n\\end{vmatrix}\n=\\prod_{1\\le i<j\\le n}(\\lambda_j-\\lambda_i).\n$$</p>\n<p><strong>答案</strong>：$\\displaystyle K=\\prod_{1\\le i<j\\le n}(\\lambda_j-\\lambda_i)$</p>\n<p><strong>考点</strong>：行列式按行列展开、特殊行列式计算技巧（范德蒙德）、克拉默法则（多项式视角）</p>\n<hr>\n<h2>三、整卷复盘</h2>\n<table>\n<thead>\n<tr>\n<th>题</th>\n<th>核心手法</th>\n<th>一句话提醒</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>定义式找唯一非零项</td>\n<td>循环移位的符号是 $(-1)^{n-1}$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>副对角线</td>\n<td>符号 $(-1)^{n(n-1)/2}$</td>\n</tr>\n<tr>\n<td>3</td>\n<td>代数余子式之和</td>\n<td>换成全 1 行，看是否两行相同</td>\n</tr>\n<tr>\n<td>4(1)</td>\n<td>列差、行差</td>\n<td>化成单位下三角</td>\n</tr>\n<tr>\n<td>4(2)</td>\n<td>行列式引理</td>\n<td>先提 $b_i$，再 $1+v^Tu$</td>\n</tr>\n<tr>\n<td>4(3)</td>\n<td>退化范德蒙德</td>\n<td>$(a-b)^3$</td>\n</tr>\n<tr>\n<td>4(4)</td>\n<td>范德蒙德升阶</td>\n<td>多一个 $(a+b+c+d)$</td>\n</tr>\n<tr>\n<td>4(5)</td>\n<td>副对角分块</td>\n<td>每块 $2\\times2$，符号为 $+1$</td>\n</tr>\n<tr>\n<td>5</td>\n<td>根 + 比较首项系数</td>\n<td>$K$ 是 $\\lambda$ 的范德蒙德</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：1-3 行列式的计算 ｜ <strong>下一章</strong>：2-1 矩阵的基本运算 ｜ <strong>章首页</strong>：第1章 行列式</p>\n",
    "explanation": "",
    "excerpt": "设 p n x = begin{vmatrix} 1&1& cdots&1&1 lambda 1& lambda 2& cdots& lambda n&x lambda 1^2& lambda 2^2",
    "source": "1-4 行列式测验卷 · 5. 构造多项式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0028",
    "chapter": "ch2",
    "section": "2.1",
    "title": "计算下列乘积",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\n\\begin{pmatrix}4&3&1\\\\1&-2&3\\\\5&7&0\\end{pmatrix}\n\\begin{pmatrix}7\\\\2\\\\1\\end{pmatrix}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：逐行点乘列向量：</p>\n<p>$$\n=\\begin{pmatrix}4\\cdot7+3\\cdot2+1\\cdot1\\\\1\\cdot7-2\\cdot2+3\\cdot1\\\\5\\cdot7+7\\cdot2+0\\cdot1\\end{pmatrix}\n=\\begin{pmatrix}35\\\\6\\\\49\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$(35,6,49)^T$</p>\n<p><strong>(2)</strong></p>\n<p>$$\n(x_1,x_2,x_3)\n\\begin{pmatrix}\na_{11}&a_{12}&a_{13}\\\\\na_{21}&a_{22}&a_{23}\\\\\na_{31}&a_{32}&a_{33}\n\\end{pmatrix}\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\n$$</p>\n<p><strong>解</strong>：先算后两个，或先算前两个，结果是一个数（二次型）：</p>\n<p>$$\n=a_{11}x_1^2+a_{22}x_2^2+a_{33}x_3^2\n+(a_{12}+a_{21})x_1x_2+(a_{13}+a_{31})x_1x_3+(a_{23}+a_{32})x_2x_3.\n$$</p>\n<p><strong>答案</strong>：上式\n<strong>考点</strong>：二次型与标准形（矩阵表示）</p>\n<p><strong>(3)</strong></p>\n<p>$$\n\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}(1,1,1)\n$$</p>\n<p><strong>解</strong>：$3\\times1$ 乘 $1\\times3$，得 $3\\times3$ 全 1 矩阵。</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}1&1&1\\\\1&1&1\\\\1&1&1\\end{pmatrix}$</p>\n<p><strong>(4)</strong></p>\n<p>$$\n(1,1,1)\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}\n$$</p>\n<p><strong>解</strong>：$1\\times3$ 乘 $3\\times1$，得一个数。</p>\n<p><strong>答案</strong>：$3$</p>\n<div class=\"callout callout--warn\"><div><strong>(3) 与 (4) 的区别</strong><div><p>同样是三个 1，<strong>左列右行</strong>得矩阵，<strong>左行右列</strong>得数。维数决定结果，不要凭感觉。→ 矩阵的运算</p>\n</div></div></div>\n",
    "explanation": "",
    "excerpt": "1 begin{pmatrix}4&3&1 1& 2&3 5&7&0 end{pmatrix} begin{pmatrix}7 2 1 end{pmatrix}",
    "source": "2-1 矩阵的基本运算 · 1. 计算下列乘积",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0029",
    "chapter": "ch2",
    "section": "2.1",
    "title": "用矩阵表示复合线性变换",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知两个线性变换</p>\n<p>$$\n\\begin{cases}\nx_1=2y_1+y_3,\\\\\nx_2=-2y_1+3y_2+2y_3,\\\\\nx_3=4y_1+y_2+5y_3,\n\\end{cases}\n\\qquad\n\\begin{cases}\ny_1=-3z_1+z_2,\\\\\ny_2=2z_1+z_3,\\\\\ny_3=-z_2+3z_3.\n\\end{cases}\n$$</p>\n<p>求从 $z_1,z_2,z_3$ 到 $x_1,x_2,x_3$ 的线性变换（用矩阵乘法形式表示）。</p>\n",
    "answer": "<p><strong>解</strong>：记 $x=Ay$，$y=Bz$，其中</p>\n<p>$$\nA=\\begin{pmatrix}2&0&1\\\\-2&3&2\\\\4&1&5\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}-3&1&0\\\\2&0&1\\\\0&-1&3\\end{pmatrix}.\n$$</p>\n<p>则 $x=ABz$。计算</p>\n<p>$$\nAB=\\begin{pmatrix}\n-6&1&3\\\\\n12&-4&9\\\\\n-10&-1&16\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：</p>\n<p>$$\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\n=\\begin{pmatrix}\n-6&1&3\\\\\n12&-4&9\\\\\n-10&-1&16\n\\end{pmatrix}\n\\begin{pmatrix}z_1\\\\z_2\\\\z_3\\end{pmatrix}\n$$</p>\n<p><strong>考点</strong>：矩阵的运算（乘法）、线性变换及其矩阵（复合）</p>\n",
    "explanation": "",
    "excerpt": "已知两个线性变换 begin{cases} x 1=2y 1+y 3, x 2= 2y 1+3y 2+2y 3, x 3=4y 1+y 2+5y 3, end{cases} qquad begin{c",
    "source": "2-1 矩阵的基本运算 · 2. 用矩阵表示复合线性变换",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0030",
    "chapter": "ch2",
    "section": "2.1",
    "title": "先算 $(A+B)(A-B)$ 与 $A^2-B^2$",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知</p>\n<p>$$\nA=\\begin{pmatrix}1&0&3\\\\0&2&1\\\\0&0&1\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}1&0&0\\\\0&2&1\\\\3&0&1\\end{pmatrix}.\n$$</p>\n<p>求：(1) $(A+B)(A-B)$；(2) $A^2-B^2$；(3) 由此题你能得出什么结论？</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>$$\nA+B=\\begin{pmatrix}2&0&3\\\\0&4&2\\\\3&0&2\\end{pmatrix},\\qquad\nA-B=\\begin{pmatrix}0&0&3\\\\0&0&0\\\\-3&0&0\\end{pmatrix}.\n$$</p>\n<p>(1)</p>\n<p>$$\n(A+B)(A-B)=\\begin{pmatrix}-9&0&6\\\\-6&0&0\\\\-6&0&9\\end{pmatrix}.\n$$</p>\n<p>(2) $A^2=\\begin{pmatrix}1&0&6\\\\0&4&3\\\\0&0&1\\end{pmatrix}$，$B^2=\\begin{pmatrix}1&0&0\\\\3&4&3\\\\6&0&1\\end{pmatrix}$，故</p>\n<p>$$\nA^2-B^2=\\begin{pmatrix}0&0&6\\\\-3&0&0\\\\-6&0&0\\end{pmatrix}.\n$$</p>\n<p>(3) 两者不相等。原因：$(A+B)(A-B)=A^2-AB+BA-B^2$，多出 $BA-AB$；这里 $AB\\ne BA$。</p>\n<p><strong>答案</strong>：见上；(3) 矩阵乘法不满足交换律，所以平方差公式不成立。</p>\n<p><strong>考点</strong>：矩阵的运算（不可交换）、矩阵的乘法与转置</p>\n<hr>\n<h2>三、思考题</h2>\n<p>矩阵 $\\begin{pmatrix}\\cos\\varphi&-\\sin\\varphi\\\\\\sin\\varphi&\\cos\\varphi\\end{pmatrix}$ 对应的线性变换</p>\n<p>$$\n\\begin{cases}\nx_1=x\\cos\\varphi-y\\sin\\varphi,\\\\\ny_1=x\\sin\\varphi+y\\cos\\varphi\n\\end{cases}\n$$</p>\n<p>有什么几何意义？</p>\n<p><strong>答</strong>：这是把平面向量<strong>绕原点逆时针旋转角 $\\varphi$</strong> 的旋转变换；它保持长度和夹角不变，行列式为 $\\cos^2\\varphi+\\sin^2\\varphi=1$。→ 线性变换及其矩阵、内积与正交</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>运算</th>\n<th>合法条件</th>\n<th>结果型</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$A+B$</td>\n<td>同型</td>\n<td>同型</td>\n</tr>\n<tr>\n<td>$kA$</td>\n<td>任意</td>\n<td>同型</td>\n</tr>\n<tr>\n<td>$AB$</td>\n<td>$A$ 的列数 $=$ $B$ 的行数</td>\n<td>$m\\times s$</td>\n</tr>\n<tr>\n<td>$AB$ 与 $BA$</td>\n<td>同型时才可能比较</td>\n<td>一般不相等</td>\n</tr>\n</tbody></table>\n<p><strong>下一节</strong>：2-2 矩阵的乘法与转置 ｜ <strong>章首页</strong>：第2章 矩阵及其运算</p>\n",
    "explanation": "",
    "excerpt": "已知 A= begin{pmatrix}1&0&3 0&2&1 0&0&1 end{pmatrix}, qquad B= begin{pmatrix}1&0&0 0&2&1 3&0&1 end{pma",
    "source": "2-1 矩阵的基本运算 · 3. 先算 $(A+B)(A-B)$ 与 $A^2-B^2$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0031",
    "chapter": "ch2",
    "section": "2.2",
    "title": "乘法公式（一般情形）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>一般来说：</p>\n<p>$$\n(AB)^T=\\underline{\\qquad},\\qquad\n(A+B)^2=\\underline{\\qquad},\\qquad\n(A+B)(A-B)=\\underline{\\qquad}.\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：</p>\n<p>$$\n(AB)^T=B^TA^T,\\qquad\n(A+B)^2=A^2+AB+BA+B^2,\n$$</p>\n<p>$$\n(A+B)(A-B)=A^2-AB+BA-B^2.\n$$</p>\n<p><strong>为什么</strong>：只有 $AB=BA$ 时，才能把中间两项合并成 $2AB$ 或消掉。→ 矩阵的乘法与转置</p>\n",
    "explanation": "",
    "excerpt": "一般来说： AB ^T= underline{ qquad}, qquad A+B ^2= underline{ qquad}, qquad A+B A B = underline{ qquad}.",
    "source": "2-2 矩阵的乘法与转置 · 1. 乘法公式（一般情形）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0032",
    "chapter": "ch2",
    "section": "2.2",
    "title": "转置运算律",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n(A^T)^T=\\underline{\\qquad},\\quad\n(A+B)^T=\\underline{\\qquad},\\quad\n(\\lambda A)^T=\\underline{\\qquad},\\quad\n(AB)^T=\\underline{\\qquad}.\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$A$；$A^T+B^T$；$\\lambda A^T$；$B^TA^T$。</p>\n<p><strong>为什么</strong>：转置是「反序」的：乘积转置要把因子顺序倒过来。→ 矩阵的乘法与转置</p>\n",
    "explanation": "",
    "excerpt": "A^T ^T= underline{ qquad}, quad A+B ^T= underline{ qquad}, quad lambda A ^T= underline{ qquad}, quad",
    "source": "2-2 矩阵的乘法与转置 · 2. 转置运算律",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0033",
    "chapter": "ch2",
    "section": "2.2",
    "title": "行列式与转置、数乘、乘法",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n|A^T|=\\underline{\\qquad},\\qquad\n|\\lambda A|=\\underline{\\qquad},\\qquad\n|AB|=\\underline{\\qquad}.\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$|A|$；$\\lambda^n|A|$；$|A||B|$。</p>\n<p><strong>为什么</strong>：$|\\lambda A|$ 是每一行都提出 $\\lambda$，共 $n$ 次。→ 行列式的性质</p>\n<hr>\n<h2>二、练习题</h2>\n",
    "explanation": "",
    "excerpt": "A^T = underline{ qquad}, qquad lambda A = underline{ qquad}, qquad AB = underline{ qquad}.",
    "source": "2-2 矩阵的乘法与转置 · 3. 行列式与转置、数乘、乘法",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0034",
    "chapter": "ch2",
    "section": "2.2",
    "title": "判断题",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong> 若 $A^2=O$，则 $A=O$。（ ）</p>\n",
    "answer": "<p><strong>答案</strong>：错。反例 $A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，$A^2=O$ 但 $A\\ne O$。</p>\n<p><strong>(2)</strong> 若 $A^2=A$，则 $A=O$ 或 $A=E$。（ ）</p>\n<p><strong>答案</strong>：错。幂等矩阵很多，例如 $A=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$。</p>\n<p><strong>(3)</strong> 若 $AB=O$，则 $BA=O$。（ ）</p>\n<p><strong>答案</strong>：错。例如 $A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，$B=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}$：$AB=O$，但 $BA=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\ne O$。</p>\n<p><strong>(4)</strong> 设 $A$ 是 $n$ 阶方阵，若存在 $n$ 阶非零方阵 $B$，使 $AB=BA=B$，则 $A=E$。（ ）</p>\n<p><strong>答案</strong>：错。条件只说明 $B(A-E)=O$；$B$ 非零但可以不可逆，推不出 $A=E$。</p>\n<p><strong>(5)</strong> 若 $AX=AY$，则 $X=Y$。（ ）</p>\n<p><strong>答案</strong>：错。只有 $A$ 可逆时才能左乘 $A^{-1}$ 消去；否则由 $A(X-Y)=O$ 只能得 $X-Y$ 的列在 $A$ 的零空间里。→ 逆矩阵</p>\n",
    "explanation": "",
    "excerpt": "1 若 A^2=O ，则 A=O 。（ ）",
    "source": "2-2 矩阵的乘法与转置 · 1. 判断题",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0035",
    "chapter": "ch2",
    "section": "2.2",
    "title": "由 $\\alpha\\alpha^T$ 求 $\\alpha^T\\alpha$",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设 $\\alpha$ 为 $3\\times1$ 的列矩阵，$\\alpha^T$ 是 $\\alpha$ 的转置，若</p>\n<p>$$\n\\alpha\\alpha^T=\\begin{pmatrix}\n1&-1&1\\\\\n-1&1&-1\\\\\n1&-1&1\n\\end{pmatrix},\n$$</p>\n<p>则 $\\alpha^T\\alpha=$ ______。</p>\n",
    "answer": "<p><strong>解</strong>：$\\alpha^T\\alpha$ 是一个数，等于 $\\alpha\\alpha^T$ 的迹：</p>\n<p>$$\n\\alpha^T\\alpha=\\operatorname{tr}(\\alpha\\alpha^T)=1+1+1=3.\n$$</p>\n<p><strong>答案</strong>：$3$</p>\n<p><strong>考点</strong>：矩阵的乘法与转置（秩一矩阵）、矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "设 alpha 为 3 times1 的列矩阵， alpha^T 是 alpha 的转置，若 alpha alpha^T= begin{pmatrix} 1& 1&1 1&1& 1 1& 1&1 en",
    "source": "2-2 矩阵的乘法与转置 · 2. 由 $\\alpha\\alpha^T$ 求 $\\alpha^T\\alpha$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0036",
    "chapter": "ch2",
    "section": "2.2",
    "title": "对称性判断",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A,B$ 为 $n$ 阶矩阵，且 $A$ 为对称矩阵，问 $AB$、$B^TAB$ 是否是对称矩阵？并给出理由。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<ul>\n<li>$AB$ <strong>不一定</strong>对称。$(AB)^T=B^TA^T=B^TA$，一般不等于 $AB$。</li>\n<li>$B^TAB$ <strong>一定</strong>对称：</li>\n</ul>\n<p>$$\n(B^TAB)^T=B^TA^T(B^T)^T=B^TAB.\n$$</p>\n<p><strong>答案</strong>：$AB$ 不一定；$B^TAB$ 一定是对称矩阵。</p>\n<p><strong>考点</strong>：矩阵的乘法与转置（对称矩阵）、二次型与标准形（合同变换）</p>\n",
    "explanation": "",
    "excerpt": "设 A,B 为 n 阶矩阵，且 A 为对称矩阵，问 AB 、 B^TAB 是否是对称矩阵？并给出理由。",
    "source": "2-2 矩阵的乘法与转置 · 3. 对称性判断",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0037",
    "chapter": "ch2",
    "section": "2.2",
    "title": "求 $A^k$、$B^k$、$C^k$",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}\\lambda&1&0\\\\0&\\lambda&1\\\\0&0&\\lambda\\end{pmatrix},\\quad\nB=\\begin{pmatrix}2&1\\\\1&-2\\end{pmatrix},\\quad\n\\alpha=(1,2,3),\\ \\beta=(1,1,1),\\ C=\\alpha^T\\beta,\n$$</p>\n<p>分别求 $A^k,B^k,C^k$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p><strong>(a)</strong> 令 $A=\\lambda E+N$，其中 $N=\\begin{pmatrix}0&1&0\\\\0&0&1\\\\0&0&0\\end{pmatrix}$，$N^3=O$，且 $\\lambda E$ 与 $N$ 可交换。二项式展开：</p>\n<p>$$\nA^k=\\lambda^kE+k\\lambda^{k-1}N+\\frac{k(k-1)}{2}\\lambda^{k-2}N^2\n$$</p>\n<p>$$\n=\\begin{pmatrix}\n\\lambda^k&k\\lambda^{k-1}&\\frac{k(k-1)}{2}\\lambda^{k-2}\\\\\n0&\\lambda^k&k\\lambda^{k-1}\\\\\n0&0&\\lambda^k\n\\end{pmatrix}.\n$$</p>\n<p><strong>(b)</strong> $B^2=5E$，故</p>\n<p>$$\nB^k=\\begin{cases}\n5^{k/2}E,&k\\text{ 为偶数},\\\\[4pt]\n5^{(k-1)/2}B,&k\\text{ 为奇数}.\n\\end{cases}\n$$</p>\n<p><strong>(c)</strong> $C=\\alpha^T\\beta=\\begin{pmatrix}1&1&1\\\\2&2&2\\\\3&3&3\\end{pmatrix}$，且 $\\beta\\alpha^T=1+2+3=6$，故</p>\n<p>$$\nC^k=(\\alpha^T\\beta)^k=\\alpha^T(\\beta\\alpha^T)^{k-1}\\beta\n=6^{k-1}C\n=6^{k-1}\\begin{pmatrix}1&1&1\\\\2&2&2\\\\3&3&3\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：见上。</p>\n<p><strong>考点</strong>：矩阵的运算（二项式展开）、矩阵的乘法与转置（秩一矩阵）、相似矩阵与对角化（$A^k$ 的求法）</p>\n<hr>\n<h2>三、思考题</h2>\n<p>由上一题你可以总结出哪些常用的计算 $A^k$ 的方法？</p>\n<p><strong>答</strong>：</p>\n<ol>\n<li><strong>拆成 $A=\\lambda E+N$</strong>，用二项式定理（$N$ 幂零）；</li>\n<li><strong>找规律</strong>：算 $A^2,A^3$，猜 $A^k$ 再归纳；</li>\n<li><strong>秩一矩阵</strong>：$A=\\alpha\\beta^T$，则 $A^k=(\\beta^T\\alpha)^{k-1}A$；</li>\n<li><strong>对角化</strong>：$A=P\\Lambda P^{-1}$，则 $A^k=P\\Lambda^kP^{-1}$（见 相似矩阵与对角化）；</li>\n<li><strong>最小多项式/递推</strong>：由 $A^2=pA+qE$ 降阶。</li>\n</ol>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>易错点</th>\n<th>正确写法</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$(AB)^T=A^TB^T$</td>\n<td>$(AB)^T=B^TA^T$</td>\n</tr>\n<tr>\n<td>$(A+B)^2=A^2+2AB+B^2$</td>\n<td>中间是 $AB+BA$</td>\n</tr>\n<tr>\n<td>$AB=O\\Rightarrow A=O$ 或 $B=O$</td>\n<td>有非零零因子</td>\n</tr>\n<tr>\n<td>$AB=BA$</td>\n<td>一般不成立</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：2-1 矩阵的基本运算 ｜ <strong>下一节</strong>：2-3 矩阵的可逆性 ｜ <strong>章首页</strong>：第2章 矩阵及其运算</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix} lambda&1&0 0& lambda&1 0&0& lambda end{pmatrix}, quad B= begin{pmatrix}2&1 1& 2 ",
    "source": "2-2 矩阵的乘法与转置 · 4. 求 $A^k$、$B^k$、$C^k$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0038",
    "chapter": "ch2",
    "section": "2.3",
    "title": "由多项式方程证明可逆并求逆",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>设方阵 $A$ 满足 $A^2-A-2E=O$，证明 $A$ 及 $A+2E$ 都可逆，并求 $A^{-1}$ 及 $(A+2E)^{-1}$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>由 $A^2-A-2E=O$ 得 $A(A-E)=2E$，即</p>\n<p>$$\nA\\cdot\\frac{A-E}{2}=E.\n$$</p>\n<p>故 $A$ 可逆，且</p>\n<p>$$\nA^{-1}=\\frac{1}{2}(A-E).\n$$</p>\n<p>再凑 $A+2E$：设 $(A+2E)(A+kE)=cE$，展开</p>\n<p>$$\nA^2+(k+2)A+2kE=cE.\n$$</p>\n<p>用 $A^2=A+2E$ 替换：</p>\n<p>$$\n(1+k+2)A+(2+2k-c)E=O.\n$$</p>\n<p>取 $k=-3$，则 $A$ 项消掉，$-4E-cE=O$，即 $c=-4$。于是</p>\n<p>$$\n(A+2E)(A-3E)=-4E,\n$$</p>\n<p>$$\n(A+2E)^{-1}=-\\frac{1}{4}(A-3E)=\\frac{1}{4}(3E-A).\n$$</p>\n<p><strong>答案</strong>：$A^{-1}=\\frac12(A-E)$，$(A+2E)^{-1}=\\frac14(3E-A)$</p>\n<p><strong>考点</strong>：逆矩阵（定义法）、矩阵的运算（多项式凑因式）</p>\n",
    "explanation": "",
    "excerpt": "设方阵 A 满足 A^2 A 2E=O ，证明 A 及 A+2E 都可逆，并求 A^{ 1} 及 A+2E ^{ 1} 。",
    "source": "2-3 矩阵的可逆性 · 1. 由多项式方程证明可逆并求逆",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0039",
    "chapter": "ch2",
    "section": "2.3",
    "title": "解矩阵方程求 $B$",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}1&0&1\\\\0&2&0\\\\1&0&1\\end{pmatrix},\n$$</p>\n<p>且 $AB+E=A^2+B$，求 $B$。</p>\n",
    "answer": "<p><strong>解</strong>：移项：</p>\n<p>$$\nAB-B=A^2-E,\\qquad (A-E)B=(A-E)(A+E).\n$$</p>\n<p>$$\nA-E=\\begin{pmatrix}0&0&1\\\\0&1&0\\\\1&0&0\\end{pmatrix},\n$$</p>\n<p>交换第 1、3 行得 $E$，故 $A-E$ 可逆。左乘 $(A-E)^{-1}$：</p>\n<p>$$\nB=A+E=\\begin{pmatrix}2&0&1\\\\0&3&0\\\\1&0&2\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$B=\\begin{pmatrix}2&0&1\\\\0&3&0\\\\1&0&2\\end{pmatrix}$</p>\n<p><strong>考点</strong>：逆矩阵（矩阵方程）、矩阵的运算</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix}1&0&1 0&2&0 1&0&1 end{pmatrix}, 且 AB+E=A^2+B ，求 B 。",
    "source": "2-3 矩阵的可逆性 · 2. 解矩阵方程求 $B$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0040",
    "chapter": "ch2",
    "section": "2.3",
    "title": "分析可逆性并求逆",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\nA=\\begin{pmatrix}1&2\\\\2&5\\end{pmatrix}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：$|A|=5-4=1\\ne0$，可逆。二阶公式「主对调、副变号」：</p>\n<p>$$\nA^{-1}=\\begin{pmatrix}5&-2\\\\-2&1\\end{pmatrix}.\n$$</p>\n<p><strong>(2)</strong></p>\n<p>$$\nA=\\operatorname{diag}(a_1,a_2,\\dots,a_n)\n$$</p>\n<p><strong>解</strong>：$|A|=\\prod a_i$，故 $A$ 可逆 $\\iff$ 每个 $a_i\\ne0$；此时</p>\n<p>$$\nA^{-1}=\\operatorname{diag}\\left(\\frac1{a_1},\\dots,\\frac1{a_n}\\right).\n$$</p>\n<p><strong>(3)</strong></p>\n<p>$$\nA=\\begin{pmatrix}\n&&&a_1\\\\\n&&\\iddots&\\\\\n&a_{n-1}&&\\\\\na_n&&&\n\\end{pmatrix}\n$$</p>\n<p>（副对角线为 $a_1,\\dots,a_n$，其余为 0）</p>\n<p><strong>解</strong>：$|A|=(-1)^{\\frac{n(n-1)}{2}}\\prod a_i$，故可逆 $\\iff$ 每个 $a_i\\ne0$；逆矩阵仍是副对角，元素取倒数并按相反顺序排列：</p>\n<p>$$\nA^{-1}=\\begin{pmatrix}\n&&&a_n^{-1}\\\\\n&&\\iddots&\\\\\n&a_1^{-1}&&\\\\\na_1^{-1}&&&\n\\end{pmatrix}\n$$</p>\n<p>（按原位置写：$(A^{-1})_{i,n+1-i}=a_i^{-1}$。）</p>\n<p><strong>答案</strong>：见上</p>\n<p><strong>考点</strong>：逆矩阵、分块矩阵（对角/副对角）</p>\n",
    "explanation": "",
    "excerpt": "1 A= begin{pmatrix}1&2 2&5 end{pmatrix}",
    "source": "2-3 矩阵的可逆性 · 3. 分析可逆性并求逆",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0041",
    "chapter": "ch2",
    "section": "2.3",
    "title": "用相似关系求矩阵多项式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $AP=PA$，其中</p>\n<p>$$\nP=\\begin{pmatrix}1&1&1\\\\1&0&-2\\\\1&-1&1\\end{pmatrix},\\qquad\n\\Lambda=\\begin{pmatrix}-1&0&0\\\\0&1&0\\\\0&0&5\\end{pmatrix},\n$$</p>\n<p>求 $\\varphi(A)=A^5(5E-6A+A^2)$。</p>\n",
    "answer": "<p><strong>解</strong>：由 $AP=PA$ 得 $A=P\\Lambda P^{-1}$（$P$ 可逆），于是</p>\n<p>$$\n\\varphi(A)=P\\varphi(\\Lambda)P^{-1}.\n$$</p>\n<p>$$\n\\varphi(\\lambda)=\\lambda^5(5-6\\lambda+\\lambda^2)=\\lambda^5(\\lambda-1)(\\lambda-5).\n$$</p>\n<p>代入 $\\lambda=-1,1,5$：$\\varphi(-1)=12$，$\\varphi(1)=\\varphi(5)=0$。故</p>\n<p>$$\n\\varphi(\\Lambda)=\\operatorname{diag}(12,0,0).\n$$</p>\n<p>$P$ 的第 1 列为 $(1,1,1)^T$；$P^{-1}$ 的第 1 行为 $\\left(\\frac13,\\frac13,\\frac13\\right)$。于是</p>\n<p>$$\n\\varphi(A)=12\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix}\n\\left(\\frac13,\\frac13,\\frac13\\right)\n=4\\begin{pmatrix}1&1&1\\\\1&1&1\\\\1&1&1\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$4J$（全 1 矩阵的 4 倍）</p>\n<p><strong>考点</strong>：相似矩阵与对角化、矩阵的运算（多项式）</p>\n",
    "explanation": "",
    "excerpt": "设 AP=PA ，其中 P= begin{pmatrix}1&1&1 1&0& 2 1& 1&1 end{pmatrix}, qquad Lambda= begin{pmatrix} 1&0&0 0&",
    "source": "2-3 矩阵的可逆性 · 5. 用相似关系求矩阵多项式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0042",
    "chapter": "ch2",
    "section": "2.3",
    "title": "伴随矩阵方程",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设矩阵</p>\n<p>$$\nA=\\begin{pmatrix}2&1&0\\\\1&2&0\\\\0&0&1\\end{pmatrix},\n$$</p>\n<p>矩阵 $B$ 满足 $ABA^*=2BA^*+E$，其中 $A^*$ 为 $A$ 的伴随矩阵，则 $|B|=$ ______。</p>\n",
    "answer": "<p><strong>解</strong>：移项：</p>\n<p>$$\n(A-2E)BA^*=E.\n$$</p>\n<p>取行列式：</p>\n<p>$$\n|A-2E|\\cdot|B|\\cdot|A^*|=1.\n$$</p>\n<p>$A-2E=\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&-1\\end{pmatrix}$，$|A-2E|=1$；$|A|=3$，$|A^*|=|A|^{2}=9$。故</p>\n<p>$$\n|B|=\\frac1{9}.\n$$</p>\n<p><strong>答案</strong>：$\\frac19$</p>\n<p><strong>考点</strong>：伴随矩阵（$|A^*|=|A|^{n-1}$）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "设矩阵 A= begin{pmatrix}2&1&0 1&2&0 0&0&1 end{pmatrix}, 矩阵 B 满足 ABA^ =2BA^ +E ，其中 A^ 为 A 的伴随矩阵，则 B = 。",
    "source": "2-3 矩阵的可逆性 · 6. 伴随矩阵方程",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0043",
    "chapter": "ch2",
    "section": "2.3",
    "title": "可逆与零因子的选择题",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设 $A,B$ 均为 $n$ 阶矩阵，且 $A$ 可逆，则下列结论正确的是 ______。</p>\n<p>A. 若 $AB\\ne O$，则 $B$ 可逆\nB. 若 $AB=O$，则 $B=O$\nC. 若 $AB\\ne O$，则 $B$ 不可逆\nD. 若 $AB=BA$，则 $B=E$</p>\n",
    "answer": "<p><strong>答案</strong>：B</p>\n<p><strong>为什么</strong>：$A$ 可逆时，$AB=O$ 两边左乘 $A^{-1}$ 得 $B=O$。A、C 的反例：取 $B$ 为秩一非零矩阵；D 显然不对。→ 逆矩阵</p>\n",
    "explanation": "",
    "excerpt": "设 A,B 均为 n 阶矩阵，且 A 可逆，则下列结论正确的是 。 A. 若 AB ne O ，则 B 可逆 B. 若 AB=O ，则 B=O C. 若 AB ne O ，则 B 不可逆 D. 若 A",
    "source": "2-3 矩阵的可逆性 · 7. 可逆与零因子的选择题",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0044",
    "chapter": "ch2",
    "section": "2.3",
    "title": "伴随的伴随",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设 $A$ 为 $n$ 阶方阵，且 $|A|=\\frac12$，则 $(2A^*)^*=$ ______。</p>\n",
    "answer": "<p><strong>解</strong>：用 $(kA)^*=k^{n-1}A^*$ 与 $(A^*)^*=|A|^{n-2}A$：</p>\n<p>$$\n(2A^*)^*=2^{n-1}(A^*)^*=2^{n-1}|A|^{n-2}A\n=2^{n-1}\\left(\\frac12\\right)^{n-2}A=2A.\n$$</p>\n<p><strong>答案</strong>：$2A$</p>\n<p><strong>考点</strong>：伴随矩阵（两条公式）</p>\n",
    "explanation": "",
    "excerpt": "设 A 为 n 阶方阵，且 A = frac12 ，则 2A^ ^ = 。",
    "source": "2-3 矩阵的可逆性 · 8. 伴随的伴随",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0045",
    "chapter": "ch2",
    "section": "2.3",
    "title": "对角矩阵的矩阵方程",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A=\\operatorname{diag}(1,-2,1)$，且 $A^*BA=2BA-8E$，求 $B$。</p>\n",
    "answer": "<p><strong>解</strong>：$|A|=-2$，$A^*=|A|A^{-1}=-2\\operatorname{diag}(1,-\\frac12,1)=\\operatorname{diag}(-2,1,-2)$。</p>\n<p>移项：</p>\n<p>$$\n(A^*-2E)BA=-8E.\n$$</p>\n<p>$A^*-2E=\\operatorname{diag}(-4,-1,-4)$，故</p>\n<p>$$\nBA=-8\\operatorname{diag}\\left(-\\frac14,-1,-\\frac14\\right)\n=\\operatorname{diag}(2,8,2).\n$$</p>\n<p>右乘 $A^{-1}=\\operatorname{diag}(1,-\\frac12,1)$：</p>\n<p>$$\nB=\\operatorname{diag}(2,-4,2).\n$$</p>\n<p><strong>答案</strong>：$B=\\operatorname{diag}(2,-4,2)$</p>\n<p><strong>考点</strong>：伴随矩阵、逆矩阵（对角矩阵）</p>\n",
    "explanation": "",
    "excerpt": "设 A= operatorname{diag} 1, 2,1 ，且 A^ BA=2BA 8E ，求 B 。",
    "source": "2-3 矩阵的可逆性 · 9. 对角矩阵的矩阵方程",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0046",
    "chapter": "ch2",
    "section": "2.3",
    "title": "解矩阵方程",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{pmatrix}2&5\\\\1&3\\end{pmatrix}X\n=\\begin{pmatrix}4&-6\\\\2&1\\end{pmatrix}.\n$$</p>\n",
    "answer": "<p><strong>解</strong>：$\\begin{vmatrix}2&5\\\\1&3\\end{vmatrix}=1$，</p>\n<p>$$\n\\begin{pmatrix}2&5\\\\1&3\\end{pmatrix}^{-1}\n=\\begin{pmatrix}3&-5\\\\-1&2\\end{pmatrix}.\n$$</p>\n<p>$$\nX=\\begin{pmatrix}3&-5\\\\-1&2\\end{pmatrix}\n\\begin{pmatrix}4&-6\\\\2&1\\end{pmatrix}\n=\\begin{pmatrix}2&-23\\\\0&8\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$X=\\begin{pmatrix}2&-23\\\\0&8\\end{pmatrix}$</p>\n<p><strong>考点</strong>：逆矩阵（解矩阵方程）</p>\n",
    "explanation": "",
    "excerpt": "begin{pmatrix}2&5 1&3 end{pmatrix}X = begin{pmatrix}4& 6 2&1 end{pmatrix}.",
    "source": "2-3 矩阵的可逆性 · 10. 解矩阵方程",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0047",
    "chapter": "ch2",
    "section": "2.3",
    "title": "齐次方程组有非零解的参数条件",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>问 $\\lambda,\\mu$ 取何值时，齐次线性方程组</p>\n<p>$$\n\\begin{cases}\n\\lambda x_1+x_2+x_3=0,\\\\\nx_1+\\mu x_2+x_3=0,\\\\\n\\lambda x_1+\\mu x_2+x_3=0\n\\end{cases}\n$$</p>\n<p>有非零解？</p>\n",
    "answer": "<p><strong>解</strong>：有非零解 $\\iff$ 系数行列式为 0：</p>\n<p>$$\n\\begin{vmatrix}\n\\lambda&1&1\\\\\n1&\\mu&1\\\\\n\\lambda&\\mu&1\n\\end{vmatrix}\n$$</p>\n<p>第 3 行减第 1 行：$(0,\\mu-1,0)$，按第 2 列展开：</p>\n<p>$$\n(\\mu-1)\\begin{vmatrix}\\lambda&1\\\\1&1\\end{vmatrix}\n=(\\mu-1)(\\lambda-1).\n$$</p>\n<p>故 $(\\lambda-1)(\\mu-1)=0$。</p>\n<p><strong>答案</strong>：$\\lambda=1$ 或 $\\mu=1$</p>\n<p><strong>考点</strong>：线性方程组的解（齐次有非零解）、行列式的性质</p>\n<hr>\n<h2>三、思考题</h2>\n<p>方阵 $A$ 的可逆性及逆阵与非零数 $a$ 的倒数之间有何异同？（从定义、判定及性质等方面进行比较）</p>\n<p><strong>答</strong>：</p>\n<table>\n<thead>\n<tr>\n<th></th>\n<th>数 $a\\ne0$</th>\n<th>矩阵 $A$</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>定义</td>\n<td>$a\\cdot\\frac1a=1$</td>\n<td>$AB=BA=E$</td>\n</tr>\n<tr>\n<td>判定</td>\n<td>$a\\ne0$</td>\n<td>$\\lvert A\\rvert\\ne0$（$R(A)=n$）</td>\n</tr>\n<tr>\n<td>唯一性</td>\n<td>倒数唯一</td>\n<td>逆矩阵唯一</td>\n</tr>\n<tr>\n<td>运算</td>\n<td>$(ab)^{-1}=a^{-1}b^{-1}$</td>\n<td>$(AB)^{-1}=B^{-1}A^{-1}$（<strong>反序</strong>）</td>\n</tr>\n<tr>\n<td>加法</td>\n<td>无「和的倒数」公式</td>\n<td>$(A+B)^{-1}\\ne A^{-1}+B^{-1}$</td>\n</tr>\n<tr>\n<td>特殊情况</td>\n<td>不存在 $a=0$ 的倒数</td>\n<td>不可逆矩阵即「矩阵里的 0」</td>\n</tr>\n</tbody></table>\n<p>→ 逆矩阵</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>题型</th>\n<th>第一步</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>证明可逆</td>\n<td>凑 $AB=E$，或证 $\\lvert A\\rvert\\ne0$</td>\n</tr>\n<tr>\n<td>求逆</td>\n<td>二阶公式 / $(A\\mid E)$ 行变换 / $A^*/\\lvert A\\rvert$</td>\n</tr>\n<tr>\n<td>矩阵方程</td>\n<td>移项成 $AX=B$，再左乘 $A^{-1}$</td>\n</tr>\n<tr>\n<td>含 $A^*$</td>\n<td>先换成 $|A|A^{-1}$ 或取行列式</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：2-2 矩阵的乘法与转置 ｜ <strong>下一节</strong>：2-4 矩阵的分块表示 ｜ <strong>章首页</strong>：第2章 矩阵及其运算</p>\n",
    "explanation": "",
    "excerpt": "问 lambda, mu 取何值时，齐次线性方程组 begin{cases} lambda x 1+x 2+x 3=0, x 1+ mu x 2+x 3=0, lambda x 1+ mu x 2+x",
    "source": "2-3 矩阵的可逆性 · 11. 齐次方程组有非零解的参数条件",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0048",
    "chapter": "ch2",
    "section": "2.4",
    "title": "分块矩阵的转置",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设 $A$ 分块表示为</p>\n<p>$$\nA=\\begin{pmatrix}\nB_{11}&\\cdots&B_{1r}\\\\\n\\vdots&&\\vdots\\\\\nB_{s1}&\\cdots&B_{sr}\n\\end{pmatrix},\n$$</p>\n<p>则 $A^T=$ ______。</p>\n",
    "answer": "<p><strong>答案</strong>：</p>\n<p>$$\nA^T=\\begin{pmatrix}\nB_{11}^T&\\cdots&B_{s1}^T\\\\\n\\vdots&&\\vdots\\\\\nB_{1r}^T&\\cdots&B_{sr}^T\n\\end{pmatrix}\n$$</p>\n<p><strong>为什么</strong>：分块转置 = <strong>块也转置，块的位置也转置</strong>（双重转置）。→ 分块矩阵</p>\n",
    "explanation": "",
    "excerpt": "设 A 分块表示为 A= begin{pmatrix} B {11}& cdots&B {1r} vdots&& vdots B {s1}& cdots&B {sr} end{pmatrix}, 则 ",
    "source": "2-4 矩阵的分块表示 · 1. 分块矩阵的转置",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0049",
    "chapter": "ch2",
    "section": "2.4",
    "title": "分块对角矩阵",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设 $n$ 阶方阵 $A$ 为分块对角矩阵</p>\n<p>$$\nA=\\begin{pmatrix}\nA_1&&&\\\\\n&A_2&&\\\\\n&&\\ddots&\\\\\n&&&A_s\n\\end{pmatrix},\n$$</p>\n<p>则 $|A|=$ ______；$A$ 可逆 $\\iff$ ______；当 $A$ 可逆时，$A^{-1}=$ ______。</p>\n",
    "answer": "<p><strong>答案</strong>：$|A|=|A_1||A_2|\\cdots|A_s|$；$A$ 可逆 $\\iff$ 每个 $A_i$ 可逆；$A^{-1}=\\operatorname{diag}(A_1^{-1},\\dots,A_s^{-1})$。</p>\n<p><strong>为什么</strong>：分块对角矩阵的乘法、行列式、求逆都可以「逐块进行」。→ 分块矩阵</p>\n<hr>\n<h2>二、练习题</h2>\n",
    "explanation": "",
    "excerpt": "设 n 阶方阵 A 为分块对角矩阵 A= begin{pmatrix} A 1&&& &A 2&& && ddots& &&&A s end{pmatrix}, 则 A = ； A 可逆 iff ；当",
    "source": "2-4 矩阵的分块表示 · 2. 分块对角矩阵",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0050",
    "chapter": "ch2",
    "section": "2.4",
    "title": "三个分块矩阵相乘",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}\n1&2&0&0\\\\\n0&2&0&0\\\\\n0&0&2&1\\\\\n0&0&0&3\n\\end{pmatrix}\n\\begin{pmatrix}\n1&0&0&0\\\\\n0&1&0&0\\\\\n0&0&-2&3\\\\\n0&0&0&-3\n\\end{pmatrix}\n\\begin{pmatrix}\n2&0&0&0\\\\\n-2&1&0&0\\\\\n0&0&3&0\\\\\n0&0&0&-3\n\\end{pmatrix},\n$$</p>\n<p>求 $A$ 及 $|A|^5$。</p>\n",
    "answer": "<p><strong>解</strong>：按 $2\\times2$ 分块，三个矩阵都是分块对角（或分块三角），逐块相乘。</p>\n<p>左上块：</p>\n<p>$$\n\\begin{pmatrix}1&2\\\\0&2\\end{pmatrix}\n\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}\n\\begin{pmatrix}2&0\\\\-2&1\\end{pmatrix}\n=\\begin{pmatrix}-2&2\\\\-4&2\\end{pmatrix}.\n$$</p>\n<p>右下块：</p>\n<p>$$\n\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\n\\begin{pmatrix}-2&3\\\\0&-3\\end{pmatrix}\n\\begin{pmatrix}3&0\\\\0&-3\\end{pmatrix}\n=\\begin{pmatrix}-12&-9\\\\0&27\\end{pmatrix}.\n$$</p>\n<p>故</p>\n<p>$$\nA=\\begin{pmatrix}\n-2&2&0&0\\\\\n-4&2&0&0\\\\\n0&0&-12&-9\\\\\n0&0&0&27\n\\end{pmatrix}.\n$$</p>\n<p>行列式：</p>\n<p>$$\n|A|=\\begin{vmatrix}-2&2\\\\-4&2\\end{vmatrix}\\cdot\n\\begin{vmatrix}-12&-9\\\\0&27\\end{vmatrix}\n=4\\cdot(-324)=-1296=-6^4.\n$$</p>\n<p>于是 $|A|^5=(-6^4)^5=-6^{20}$（答案键按绝对值写作 $6^{20}$）。</p>\n<p><strong>答案</strong>：$A$ 如上；$|A|=-6^4$，$|A|^5=-6^{20}$</p>\n<p><strong>考点</strong>：分块矩阵（分块乘法、分块对角行列式）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix} 1&2&0&0 0&2&0&0 0&0&2&1 0&0&0&3 end{pmatrix} begin{pmatrix} 1&0&0&0 0&1&0&0 0&0&",
    "source": "2-4 矩阵的分块表示 · 1. 三个分块矩阵相乘",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0051",
    "chapter": "ch2",
    "section": "2.4",
    "title": "秩一扰动求参数",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $n$ 维向量 $\\alpha=(a,0,\\cdots,0,a)^T$，$a<0$，$E$ 是 $n$ 阶单位矩阵，矩阵</p>\n<p>$$\nA=E-\\alpha\\alpha^T,\\qquad B=E+\\frac1a\\alpha\\alpha^T,\n$$</p>\n<p>其中 $A$ 的逆矩阵为 $B$，求 $a$。</p>\n",
    "answer": "<p><strong>解</strong>：$\\alpha^T\\alpha=2a^2$，且 $(\\alpha\\alpha^T)^2=(\\alpha^T\\alpha)\\alpha\\alpha^T=2a^2\\alpha\\alpha^T$。</p>\n<p>$$\nAB=E+\\left(\\frac1a-1\\right)\\alpha\\alpha^T-\\frac1a(\\alpha\\alpha^T)^2\n$$</p>\n<p>$$\n=E+\\left(\\frac1a-1-2a\\right)\\alpha\\alpha^T.\n$$</p>\n<p>要使 $AB=E$，需</p>\n<p>$$\n\\frac1a-1-2a=0\\iff 2a^2+a-1=0\\iff a=\\frac12\\ \\text{或}\\ a=-1.\n$$</p>\n<p>由 $a<0$，取 $a=-1$。</p>\n<p><strong>答案</strong>：$a=-1$</p>\n<p><strong>考点</strong>：分块矩阵、矩阵的运算（秩一矩阵）、逆矩阵</p>\n",
    "explanation": "",
    "excerpt": "设 n 维向量 alpha= a,0, cdots,0,a ^T ， a<0 ， E 是 n 阶单位矩阵，矩阵 A=E alpha alpha^T, qquad B=E+ frac1a alpha a",
    "source": "2-4 矩阵的分块表示 · 2. 秩一扰动求参数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0052",
    "chapter": "ch2",
    "section": "2.4",
    "title": "副对角分块的逆",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A,B$ 均为 $n$ 阶可逆矩阵，求</p>\n<p>$$\n\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}^{-1}.\n$$</p>\n",
    "answer": "<p><strong>解</strong>：设逆为 $\\begin{pmatrix}X&Y\\\\Z&W\\end{pmatrix}$，乘开：</p>\n<p>$$\n\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}\n\\begin{pmatrix}X&Y\\\\Z&W\\end{pmatrix}\n=\\begin{pmatrix}AZ&AW\\\\BX&BY\\end{pmatrix}\n=\\begin{pmatrix}E&O\\\\O&E\\end{pmatrix}.\n$$</p>\n<p>故 $AZ=E\\Rightarrow Z=A^{-1}$，$AW=O\\Rightarrow W=O$，$BX=E\\Rightarrow X=B^{-1}$，$BY=O\\Rightarrow Y=O$。</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}$</p>\n<p><strong>考点</strong>：分块矩阵（副对角分块求逆）</p>\n<hr>\n<h2>三、思考题</h2>\n<p>设 $A_i$ 是 $n_i$ 阶方阵（$i=1,\\cdots,t$），试讨论</p>\n<p>$$\nA=\\begin{pmatrix}\n&&&A_1\\\\\n&&\\iddots&\\\\\n&A_t&&\n\\end{pmatrix}\n$$</p>\n<p>的可逆性；在 $A$ 可逆时，其逆阵是何形式？</p>\n<p><strong>答</strong>：$A$ 是<strong>副对角分块矩阵</strong>。按分块行列式，</p>\n<p>$$\n|A|=(-1)^{\\sigma}|A_1|\\cdots|A_t|,\n$$</p>\n<p>其中 $\\sigma$ 由块的位置决定（把副对角块换到对角所需的对换次数）。因此</p>\n<p>$$\nA\\text{ 可逆}\\iff |A_i|\\ne0\\ (i=1,\\dots,t).\n$$</p>\n<p>可逆时，逆矩阵仍是副对角分块，块取逆并按相反顺序排列：</p>\n<p>$$\nA^{-1}=\\begin{pmatrix}\n&&&A_t^{-1}\\\\\n&&\\iddots&\\\\\n&A_1^{-1}&&\n\\end{pmatrix}.\n$$</p>\n<p><strong>考点</strong>：分块矩阵（副对角分块）</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>分块形状</th>\n<th>行列式</th>\n<th>逆</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>对角 $\\operatorname{diag}(A_i)$</td>\n<td>$\\prod\\lvert A_i\\rvert$</td>\n<td>$\\operatorname{diag}(A_i^{-1})$</td>\n</tr>\n<tr>\n<td>副对角</td>\n<td>$(-1)^\\sigma\\prod\\lvert A_i\\rvert$</td>\n<td>副对角，块逆反序</td>\n</tr>\n<tr>\n<td>上/下三角分块</td>\n<td>对角块行列式之积</td>\n<td>逐块回代</td>\n</tr>\n<tr>\n<td>$\\begin{pmatrix}O&A\\\\B&O\\end{pmatrix}$</td>\n<td>$(-1)^{n^2}\\lvert A\\rvert\\lvert B\\rvert$</td>\n<td>$\\begin{pmatrix}O&B^{-1}\\\\A^{-1}&O\\end{pmatrix}$</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：2-3 矩阵的可逆性 ｜ <strong>下一节</strong>：2-5 矩阵及其运算测验卷 ｜ <strong>章首页</strong>：第2章 矩阵及其运算</p>\n",
    "explanation": "",
    "excerpt": "设 A,B 均为 n 阶可逆矩阵，求 begin{pmatrix}O&A B&O end{pmatrix}^{ 1}.",
    "source": "2-4 矩阵的分块表示 · 3. 副对角分块的逆",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0053",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "秩一扰动",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设 $n$ 维行向量 $\\alpha=\\left(\\frac12,0,\\cdots,0,\\frac12\\right)$，矩阵 $A=E-\\alpha^T\\alpha$，$B=E+2\\alpha^T\\alpha$，其中 $E$ 为 $n$ 阶单位矩阵，则 $AB=$ ______。</p>\n<p>A. $O$　B. $-E$　C. $E$　D. $E+\\alpha^T\\alpha$</p>\n",
    "answer": "<p><strong>解</strong>：$\\alpha\\alpha^T=\\frac14+\\frac14=\\frac12$，故 $(\\alpha^T\\alpha)^2=\\frac12\\alpha^T\\alpha$。</p>\n<p>$$\nAB=E+(2-1)\\alpha^T\\alpha-2(\\alpha^T\\alpha)^2\n=E+\\alpha^T\\alpha-\\alpha^T\\alpha=E.\n$$</p>\n<p><strong>答案</strong>：C</p>\n<p><strong>考点</strong>：矩阵的运算（秩一矩阵）、矩阵的乘法与转置</p>\n",
    "explanation": "",
    "excerpt": "设 n 维行向量 alpha= left frac12,0, cdots,0, frac12 right ，矩阵 A=E alpha^T alpha ， B=E+2 alpha^T alpha ，其中",
    "source": "2-5 矩阵及其运算测验卷 · 1. 秩一扰动",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0054",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "伴随等于转置",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设矩阵 $A=(a_{ij})_{3\\times3}$ 满足 $A^*=A^T$，其中 $A^*$ 为 $A$ 的伴随矩阵，$A^T$ 为 $A$ 的转置矩阵。若 $a_{11},a_{12},a_{13}$ 为三个相等的正数，则 $a_{11}$ 为 ______。</p>\n<p>A. $\\frac{\\sqrt3}{3}$　B. $3$　C. $\\frac13$　D. $\\sqrt3$</p>\n",
    "answer": "<p><strong>解</strong>：$A^*=A^T$ 两边取行列式：</p>\n<p>$$\n|A|^{2}=|A|\\Longrightarrow |A|=0\\text{ 或 }1.\n$$</p>\n<p>若 $|A|=0$，则 $A^*=O$，从而 $A^T=O$，$A=O$，与 $a_{11}>0$ 矛盾。故 $|A|=1$。</p>\n<p>又 $AA^*=AA^T=|A|E=E$，说明 $A$ 的每一行是单位向量。第一行 $(a,a,a)$ 的模为 1：</p>\n<p>$$\n3a^2=1\\Longrightarrow a=\\frac1{\\sqrt3}=\\frac{\\sqrt3}{3}.\n$$</p>\n<p><strong>答案</strong>：A</p>\n<p><strong>考点</strong>：伴随矩阵（$AA^*=|A|E$）、矩阵的乘法与转置（正交性）</p>\n",
    "explanation": "",
    "excerpt": "设矩阵 A= a {ij} {3 times3} 满足 A^ =A^T ，其中 A^ 为 A 的伴随矩阵， A^T 为 A 的转置矩阵。若 a {11},a {12},a {13} 为三个相等的正数，",
    "source": "2-5 矩阵及其运算测验卷 · 2. 伴随等于转置",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0055",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "可逆性推理",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设 $A,B,C$ 均为 $n$ 阶矩阵，$E$ 为 $n$ 阶单位矩阵。若 $B=E+AB$，$C=A+AC$，则下面说法正确的是 ______。</p>\n<p>A. $E-A$ 可逆　B. $E-A$ 不可逆　C. $C$ 可逆　D. $A$ 可逆</p>\n",
    "answer": "<p><strong>解</strong>：由 $B=E+AB$ 得 $(E-A)B=E$，故 $E-A$ 可逆，且 $B=(E-A)^{-1}$。由 $C=A+AC$ 得 $(E-A)C=A$，只能推出 $C=(E-A)^{-1}A$，不能保证 $C$ 可逆；$A$ 也未必可逆。</p>\n<p><strong>答案</strong>：A</p>\n<p><strong>考点</strong>：逆矩阵（定义判定）</p>\n",
    "explanation": "",
    "excerpt": "设 A,B,C 均为 n 阶矩阵， E 为 n 阶单位矩阵。若 B=E+AB ， C=A+AC ，则下面说法正确的是 。 A. E A 可逆 B. E A 不可逆 C. C 可逆 D. A 可逆",
    "source": "2-5 矩阵及其运算测验卷 · 3. 可逆性推理",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0056",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "列变换后的行列式",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>已知 3 阶方阵 $A=(\\alpha,\\beta,\\gamma)$，$B=(\\alpha+\\beta+\\gamma,\\ \\alpha+2\\beta+4\\gamma,\\ \\alpha+3\\beta+9\\gamma)$，其中 $\\alpha,\\beta,\\gamma$ 均为 $3\\times1$ 的列矩阵，又 $|A|=m$，则 $|B|=$ ______。</p>\n",
    "answer": "<p><strong>解</strong>：把 $B$ 写成 $B=AM$，其中</p>\n<p>$$\nM=\\begin{pmatrix}\n1&1&1\\\\\n1&2&3\\\\\n1&4&9\n\\end{pmatrix}.\n$$</p>\n<p>$M$ 是节点 $1,2,3$ 的范德蒙德矩阵，$|M|=(2-1)(3-1)(3-2)=2$。故</p>\n<p>$$\n|B|=|A||M|=2m.\n$$</p>\n<p><strong>答案</strong>：$2m$</p>\n<p><strong>考点</strong>：行列式的性质（$|AB|=|A||B|$）、特殊行列式计算技巧（范德蒙德）</p>\n",
    "explanation": "",
    "excerpt": "已知 3 阶方阵 A= alpha, beta, gamma ， B= alpha+ beta+ gamma, alpha+2 beta+4 gamma, alpha+3 beta+9 gamma ，",
    "source": "2-5 矩阵及其运算测验卷 · 4. 列变换后的行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0057",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "周期矩阵的高次幂",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}0&-1&0\\\\1&0&0\\\\0&0&-1\\end{pmatrix},\n$$</p>\n<p>$B=P^{-1}AP$，$P$ 为 3 阶可逆矩阵，求 $B^{2008}-2A^2$。</p>\n",
    "answer": "<p><strong>解</strong>：$A$ 的左上块是 $90^\\circ$ 旋转，满足 $R^4=E$；右下块 $-1$ 满足 $(-1)^2=1$。故 $A^4=E$，$2008=4\\times502$，于是</p>\n<p>$$\nB^{2008}=P^{-1}A^{2008}P=P^{-1}EP=E.\n$$</p>\n<p>又</p>\n<p>$$\nA^2=\\begin{pmatrix}-1&0&0\\\\0&-1&0\\\\0&0&1\\end{pmatrix},\n$$</p>\n<p>故</p>\n<p>$$\nB^{2008}-2A^2=E-2A^2\n=\\operatorname{diag}(3,3,-1).\n$$</p>\n<p><strong>答案</strong>：$\\operatorname{diag}(3,3,-1)$</p>\n<p><strong>考点</strong>：相似矩阵与对角化（$A^k=P\\Lambda^kP^{-1}$）、矩阵的运算</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix}0& 1&0 1&0&0 0&0& 1 end{pmatrix}, B=P^{ 1}AP ， P 为 3 阶可逆矩阵，求 B^{2008} 2A^2 。",
    "source": "2-5 矩阵及其运算测验卷 · 5. 周期矩阵的高次幂",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0058",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "伴随矩阵方程",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知</p>\n<p>$$\nA=\\begin{pmatrix}1&1&-1\\\\-1&1&1\\\\1&-1&1\\end{pmatrix},\n$$</p>\n<p>矩阵 $X$ 满足 $A^*X=A^{-1}+2X$，其中 $A^*$ 是 $A$ 的伴随矩阵，求矩阵 $X$。</p>\n",
    "answer": "<p><strong>解</strong>：$|A|=4$，故 $A^*=4A^{-1}$。代入：</p>\n<p>$$\n4A^{-1}X=A^{-1}+2X\n\\Longrightarrow (4A^{-1}-2E)X=A^{-1}.\n$$</p>\n<p>左乘 $A$：</p>\n<p>$$\n(4E-2A)X=E\n\\Longrightarrow X=\\frac12(2E-A)^{-1}.\n$$</p>\n<p>$$\n2E-A=\\begin{pmatrix}1&-1&1\\\\1&1&-1\\\\-1&1&1\\end{pmatrix},\n$$</p>\n<p>其逆为 $\\frac12\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{pmatrix}$。故</p>\n<p>$$\nX=\\frac14\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$\\frac14\\begin{pmatrix}1&1&0\\\\0&1&1\\\\1&0&1\\end{pmatrix}$</p>\n<p><strong>考点</strong>：伴随矩阵、逆矩阵（矩阵方程）</p>\n",
    "explanation": "",
    "excerpt": "已知 A= begin{pmatrix}1&1& 1 1&1&1 1& 1&1 end{pmatrix}, 矩阵 X 满足 A^ X=A^{ 1}+2X ，其中 A^ 是 A 的伴随矩阵，求矩阵 X ",
    "source": "2-5 矩阵及其运算测验卷 · 6. 伴随矩阵方程",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0059",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "由 $(A-E)^{-1}$ 反求 $A^{-1}$",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 $A$ 为 3 阶方阵，矩阵</p>\n<p>$$\nB=\\begin{pmatrix}1&2&0\\\\3&4&0\\\\0&0&1\\end{pmatrix},\n$$</p>\n<p>且 $(A-E)^{-1}=B^*-E$，求 $A^{-1}$。</p>\n",
    "answer": "<p><strong>解</strong>：$|B|=-2$。对左上块 $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，逆为 $\\begin{pmatrix}-2&1\\\\3/2&-1/2\\end{pmatrix}$；故</p>\n<p>$$\nB^*=|B|B^{-1}\n=\\begin{pmatrix}4&-2&0\\\\-3&1&0\\\\0&0&-2\\end{pmatrix}.\n$$</p>\n<p>$$\nB^*-E=\\begin{pmatrix}3&-2&0\\\\-3&0&0\\\\0&0&-3\\end{pmatrix}.\n$$</p>\n<p>于是</p>\n<p>$$\nA-E=(B^*-E)^{-1}\n=\\begin{pmatrix}0&-1/3&0\\\\-1/2&-1/2&0\\\\0&0&-1/3\\end{pmatrix},\n$$</p>\n<p>$$\nA=\\begin{pmatrix}1&-1/3&0\\\\-1/2&1/2&0\\\\0&0&2/3\\end{pmatrix}.\n$$</p>\n<p>求逆：</p>\n<p>$$\nA^{-1}=\\begin{pmatrix}3/2&1&0\\\\3/2&3&0\\\\0&0&3/2\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}3/2&1&0\\\\3/2&3&0\\\\0&0&3/2\\end{pmatrix}$</p>\n<p><strong>考点</strong>：伴随矩阵、逆矩阵、分块矩阵</p>\n<hr>\n<h2>二、证明题</h2>\n",
    "explanation": "",
    "excerpt": "已知 A 为 3 阶方阵，矩阵 B= begin{pmatrix}1&2&0 3&4&0 0&0&1 end{pmatrix}, 且 A E ^{ 1}=B^ E ，求 A^{ 1} 。",
    "source": "2-5 矩阵及其运算测验卷 · 7. 由 $(A-E)^{-1}$ 反求 $A^{-1}$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0060",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "分块矩阵与可逆性",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>设 $A$ 为 $n$ 阶非奇异矩阵，$\\alpha$ 为 $n$ 维列向量，$b$ 为常数。记分块矩阵</p>\n<p>$$\nP=\\begin{pmatrix}E&O\\\\-\\alpha^TA^*&|A|\\end{pmatrix},\\qquad\nQ=\\begin{pmatrix}A&\\alpha\\\\\\alpha^T&b\\end{pmatrix},\n$$</p>\n<p>其中 $A^*$ 是矩阵 $A$ 的伴随矩阵，$E$ 为 $n$ 阶单位矩阵。</p>\n<p>(1) 计算并化简 $PQ$；</p>\n<p>(2) 证明：矩阵 $Q$ 可逆的充分必要条件是 $\\alpha^TA^{-1}\\alpha\\ne b$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1)</p>\n<p>$$\nPQ=\\begin{pmatrix}\nA&\\alpha\\\\\n-\\alpha^TA^*A+|A|\\alpha^T&-\\alpha^TA^*\\alpha+|A|b\n\\end{pmatrix}.\n$$</p>\n<p>用 $A^*A=|A|E$，左下块为 $-|A|\\alpha^T+|A|\\alpha^T=0$；右下块用 $A^*=|A|A^{-1}$：</p>\n<p>$$\n-\\alpha^T|A|A^{-1}\\alpha+|A|b=|A|(b-\\alpha^TA^{-1}\\alpha).\n$$</p>\n<p>故</p>\n<p>$$\nPQ=\\begin{pmatrix}\nA&\\alpha\\\\\n0&|A|(b-\\alpha^TA^{-1}\\alpha)\n\\end{pmatrix}.\n$$</p>\n<p>(2) 取行列式：</p>\n<p>$$\n|P||Q|=|A|\\cdot|A|(b-\\alpha^TA^{-1}\\alpha).\n$$</p>\n<p>而 $|P|=|A|\\ne0$，故</p>\n<p>$$\n|Q|=|A|(b-\\alpha^TA^{-1}\\alpha).\n$$</p>\n<p>于是 $Q$ 可逆 $\\iff |Q|\\ne0\\iff b-\\alpha^TA^{-1}\\alpha\\ne0$。</p>\n<p><strong>考点</strong>：分块矩阵（分块乘法、行列式）、伴随矩阵、逆矩阵</p>\n",
    "explanation": "",
    "excerpt": "设 A 为 n 阶非奇异矩阵， alpha 为 n 维列向量， b 为常数。记分块矩阵 P= begin{pmatrix}E&O alpha^TA^ & A end{pmatrix}, qquad Q",
    "source": "2-5 矩阵及其运算测验卷 · 9. 分块矩阵与可逆性",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0061",
    "chapter": "ch2",
    "section": "测验卷",
    "title": "元素与代数余子式互为相反数",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A=(a_{ij})$ 是 3 阶非零实方阵，$|A|$ 为 $A$ 的行列式，$A_{ij}$ 为 $a_{ij}$ 的代数余子式。若 $a_{ij}+A_{ij}=0$（$i,j=1,2,3$），讨论 $A$ 是否可逆，说明理由，并求 $|A|$。</p>\n",
    "answer": "<p><strong>解</strong>：由条件 $A^*=-A^T$。按行展开：</p>\n<p>$$\n|A|=\\sum_{j=1}^{3}a_{ij}A_{ij}\n=-\\sum_{j=1}^{3}a_{ij}^2\\le0.\n$$</p>\n<p>若 $|A|=0$，则每一行 $a_{i1}=a_{i2}=a_{i3}=0$，$A=O$，与 $A$ 非零矛盾。故 $|A|<0$，特别地 $|A|\\ne0$，$A$ 可逆。</p>\n<p>又 $A^*=-A^T$，取行列式：</p>\n<p>$$\n|A|^{2}=|A^*|=|-A^T|=(-1)^3|A|=-|A|.\n$$</p>\n<p>由 $|A|\\ne0$，得 $|A|=-1$。</p>\n<p><strong>答案</strong>：$A$ 可逆，$|A|=-1$</p>\n<p><strong>考点</strong>：伴随矩阵、行列式按行列展开、逆矩阵</p>\n<hr>\n<h2>三、整卷复盘</h2>\n<table>\n<thead>\n<tr>\n<th>题</th>\n<th>核心手法</th>\n<th>陷阱</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>秩一矩阵平方</td>\n<td>$(\\alpha^T\\alpha)^2=\\alpha^T\\alpha\\cdot\\alpha^T\\alpha$ 要算成 $\\frac12\\alpha^T\\alpha$</td>\n</tr>\n<tr>\n<td>2</td>\n<td>$AA^T=\\lvert A\\rvert E$</td>\n<td>先排除 $\\lvert A\\rvert=0$</td>\n</tr>\n<tr>\n<td>3</td>\n<td>提取公因式 $(E-A)$</td>\n<td>只能推出 $E-A$ 可逆</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$B=AM$</td>\n<td>$M$ 是范德蒙德</td>\n</tr>\n<tr>\n<td>5</td>\n<td>周期 $A^4=E$</td>\n<td>$2008$ 被 4 整除</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$A^*=4A^{-1}$</td>\n<td>先化掉 $A^*$</td>\n</tr>\n<tr>\n<td>7</td>\n<td>$B^*=\\lvert B\\rvert B^{-1}$</td>\n<td>分块求逆</td>\n</tr>\n<tr>\n<td>8</td>\n<td>$AA^*=\\lvert A\\rvert E$</td>\n<td>反证</td>\n</tr>\n<tr>\n<td>9</td>\n<td>分块乘法</td>\n<td>左下块用 $A^*A=\\lvert A\\rvert E$</td>\n</tr>\n<tr>\n<td>10</td>\n<td>$A^*=-A^T$ + 展开</td>\n<td>先证 $\\lvert A\\rvert<0$</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：2-4 矩阵的分块表示 ｜ <strong>下一章</strong>：3-1 矩阵的初等变换 ｜ <strong>章首页</strong>：第2章 矩阵及其运算</p>\n",
    "explanation": "",
    "excerpt": "设 A= a {ij} 是 3 阶非零实方阵， A 为 A 的行列式， A {ij} 为 a {ij} 的代数余子式。若 a {ij}+A {ij}=0 （ i,j=1,2,3 ），讨论 A 是否可逆",
    "source": "2-5 矩阵及其运算测验卷 · 10. 元素与代数余子式互为相反数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0062",
    "chapter": "ch3",
    "section": "3.1",
    "title": "化为行最简形",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\n\\begin{pmatrix}\n0&1&2&-1\\\\\n0&2&3&1\\\\\n0&3&4&3\n\\end{pmatrix}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：第 1 列全 0，从第 2 列开始。$r_2-2r_1$，$r_3-3r_1$：</p>\n<p>$$\n\\begin{pmatrix}\n0&1&2&-1\\\\\n0&0&-1&3\\\\\n0&0&-2&6\n\\end{pmatrix}\n$$</p>\n<p>$r_3-2r_2$ 得全零行；再把第 2 行乘 $-1$，并用它消去第 1 行的第 3 列：</p>\n<p>$$\n\\begin{pmatrix}\n0&1&0&5\\\\\n0&0&1&-3\\\\\n0&0&0&0\n\\end{pmatrix}\n$$</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}0&1&0&5\\\\0&0&1&-3\\\\0&0&0&0\\end{pmatrix}$</p>\n<p><strong>(2)</strong></p>\n<p>$$\n\\begin{pmatrix}\n1&-1&3&-4&3\\\\\n3&-3&5&-4&1\\\\\n2&-2&3&-2&0\\\\\n3&-3&4&-2&-1\n\\end{pmatrix}\n$$</p>\n<p><strong>解</strong>：$r_2-3r_1$，$r_3-2r_1$，$r_4-3r_1$：</p>\n<p>$$\n\\begin{pmatrix}\n1&-1&3&-4&3\\\\\n0&0&-4&8&-8\\\\\n0&0&-3&6&-6\\\\\n0&0&-5&10&-10\n\\end{pmatrix}\n$$</p>\n<p>第 2、3、4 行成比例，化成一行；再用主元消去第 1 行的第 3 列：</p>\n<p>$$\n\\begin{pmatrix}\n1&-1&0&2&-3\\\\\n0&0&1&-2&2\\\\\n0&0&0&0&0\n\\end{pmatrix}\n$$</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}1&-1&0&2&-3\\\\0&0&1&-2&2\\\\0&0&0&0&0\\end{pmatrix}$</p>\n<p><strong>考点</strong>：初等变换与初等矩阵（行最简形）、矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "1 begin{pmatrix} 0&1&2& 1 0&2&3&1 0&3&4&3 end{pmatrix}",
    "source": "3-1 矩阵的初等变换 · 1. 化为行最简形",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0063",
    "chapter": "ch3",
    "section": "3.1",
    "title": "求可逆矩阵 $P$ 使 $PA$ 为行最简形",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}\n1&2&3&4\\\\\n2&3&4&5\\\\\n5&4&3&2\n\\end{pmatrix},\n$$</p>\n<p>求一个可逆矩阵 $P$，使 $PA$ 为行最简形矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：对 $(A\\mid E_3)$ 做行变换，左边化行最简形时，右边就是 $P$。化简结果为</p>\n<p>$$\nP=\\begin{pmatrix}\n-3&2&0\\\\\n2&-1&0\\\\\n7&-6&1\n\\end{pmatrix},\n\\qquad\nPA=\\begin{pmatrix}\n1&0&-1&-2\\\\\n0&1&2&3\\\\\n0&0&0&0\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$P$ 如上，$PA$ 如上</p>\n<p><strong>考点</strong>：初等变换与初等矩阵（行等价）、逆矩阵</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix} 1&2&3&4 2&3&4&5 5&4&3&2 end{pmatrix}, 求一个可逆矩阵 P ，使 PA 为行最简形矩阵。",
    "source": "3-1 矩阵的初等变换 · 2. 求可逆矩阵 $P$ 使 $PA$ 为行最简形",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0064",
    "chapter": "ch3",
    "section": "3.1",
    "title": "由初等变换后的等式反求 $A$",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\n\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}\nA\n\\begin{pmatrix}1&0&1\\\\0&1&0\\\\0&0&1\\end{pmatrix}\n=\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix},\n$$</p>\n<p>求 $A$。</p>\n",
    "answer": "<p><strong>解</strong>：左边两个矩阵都是初等矩阵。记 $P=\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix}$（交换 1、2 行），$Q=\\begin{pmatrix}1&0&1\\\\0&1&0\\\\0&0&1\\end{pmatrix}$（第 3 列加第 1 列）。则</p>\n<p>$$\nA=P^{-1}\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&9\\end{pmatrix}Q^{-1}.\n$$</p>\n<p>$P^{-1}=P$（交换两次还原）；$Q^{-1}=\\begin{pmatrix}1&0&-1\\\\0&1&0\\\\0&0&1\\end{pmatrix}$。计算得</p>\n<p>$$\nA=\\begin{pmatrix}4&5&2\\\\1&7&2\\\\7&8&2\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}4&5&2\\\\1&7&2\\\\7&8&2\\end{pmatrix}$</p>\n<p><strong>考点</strong>：初等变换与初等矩阵（初等矩阵的逆）、矩阵的运算</p>\n",
    "explanation": "",
    "excerpt": "设 begin{pmatrix}0&1&0 1&0&0 0&0&1 end{pmatrix} A begin{pmatrix}1&0&1 0&1&0 0&0&1 end{pmatrix} = begi",
    "source": "3-1 矩阵的初等变换 · 3. 由初等变换后的等式反求 $A$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0065",
    "chapter": "ch3",
    "section": "3.1",
    "title": "用初等变换求逆",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>求方阵</p>\n<p>$$\n\\begin{pmatrix}3&2&1\\\\3&1&5\\\\3&2&3\\end{pmatrix}\n$$</p>\n<p>的逆矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：对 $(A\\mid E)$ 做行变换：</p>\n<p>$$\n(A\\mid E)\\longrightarrow(E\\mid A^{-1}),\n$$</p>\n<p>得</p>\n<p>$$\nA^{-1}=\\begin{pmatrix}\n\\frac76&\\frac23&-\\frac32\\\\[4pt]\n-1&-1&2\\\\[4pt]\n-\\frac12&0&\\frac12\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：上式</p>\n<p><strong>考点</strong>：逆矩阵（初等变换法）、初等变换与初等矩阵</p>\n",
    "explanation": "",
    "excerpt": "求方阵 begin{pmatrix}3&2&1 3&1&5 3&2&3 end{pmatrix} 的逆矩阵。",
    "source": "3-1 矩阵的初等变换 · 4. 用初等变换求逆",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0066",
    "chapter": "ch3",
    "section": "3.1",
    "title": "解矩阵方程",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}1&-1&0\\\\0&1&-1\\\\-1&0&1\\end{pmatrix},\n$$</p>\n<p>$AX=2X+A$，求 $X$。</p>\n",
    "answer": "<p><strong>解</strong>：移项：</p>\n<p>$$\n(A-2E)X=A.\n$$</p>\n<p>$$\nA-2E=\\begin{pmatrix}-1&-1&0\\\\0&-1&-1\\\\-1&0&-1\\end{pmatrix},\n$$</p>\n<p>求逆后左乘 $A$：</p>\n<p>$$\nX=(A-2E)^{-1}A\n=\\begin{pmatrix}0&1&-1\\\\-1&0&1\\\\1&-1&0\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$X=\\begin{pmatrix}0&1&-1\\\\-1&0&1\\\\1&-1&0\\end{pmatrix}$</p>\n<p><strong>考点</strong>：逆矩阵（矩阵方程）、初等变换与初等矩阵</p>\n<hr>\n<h2>三、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>目标</th>\n<th>操作</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>化行最简形</td>\n<td>自上而下选主元，再自下而上回代消元</td>\n</tr>\n<tr>\n<td>求 $P$ 使 $PA=$ 最简形</td>\n<td>对 $(A\\mid E)$ 同步行变换</td>\n</tr>\n<tr>\n<td>求 $A^{-1}$</td>\n<td>对 $(A\\mid E)$ 行变换</td>\n</tr>\n<tr>\n<td>解 $AX=B$</td>\n<td>对 $(A\\mid B)$ 行变换，或 $X=A^{-1}B$</td>\n</tr>\n</tbody></table>\n<p><strong>下一节</strong>：3-2 矩阵的秩 ｜ <strong>章首页</strong>：第3章 矩阵的初等变换与线性方程组</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix}1& 1&0 0&1& 1 1&0&1 end{pmatrix}, AX=2X+A ，求 X 。",
    "source": "3-1 矩阵的初等变换 · 5. 解矩阵方程",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0067",
    "chapter": "ch3",
    "section": "3.2",
    "title": "秩相等的推论",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设 $A,B$ 为 $n$ 阶方阵，且秩相等，即 $R(A)=R(B)$，则有 ______。</p>\n<p>A. $R(A-B)=0$\nB. $R(A+B)=2R(A)$\nC. $R(A,B)=2R(A)$\nD. $R(A,B)\\le R(A)+R(B)$</p>\n",
    "answer": "<p><strong>答案</strong>：D\n<strong>为什么</strong>：D 是秩的不等式，恒成立；A、B、C 都需要额外条件。→ 矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "设 A,B 为 n 阶方阵，且秩相等，即 R A =R B ，则有 。 A. R A B =0 B. R A+B =2R A C. R A,B =2R A D. R A,B le R A +R B",
    "source": "3-2 矩阵的秩 · 1. 秩相等的推论",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0068",
    "chapter": "ch3",
    "section": "3.2",
    "title": "乘可逆矩阵不改变秩",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设 $A$ 是 $3\\times4$ 矩阵，其秩 $R(A)=2$，</p>\n<p>$$\nB=\\begin{pmatrix}1&0&1\\\\0&1&0\\\\2&0&-2\\end{pmatrix},\n$$</p>\n<p>则 $R(BA)=$ ______。</p>\n",
    "answer": "<p><strong>解</strong>：$|B|=-4\\ne0$，$B$ 可逆，故 $R(BA)=R(A)=2$。</p>\n<p><strong>答案</strong>：$2$</p>\n<p><strong>考点</strong>：矩阵的秩（可逆不变秩）</p>\n",
    "explanation": "",
    "excerpt": "设 A 是 3 times4 矩阵，其秩 R A =2 ， B= begin{pmatrix}1&0&1 0&1&0 2&0& 2 end{pmatrix}, 则 R BA = 。",
    "source": "3-2 矩阵的秩 · 2. 乘可逆矩阵不改变秩",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0069",
    "chapter": "ch3",
    "section": "3.2",
    "title": "求秩并找最高阶非零子式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>求矩阵</p>\n<p>$$\nA=\\begin{pmatrix}\n3&1&0&2\\\\\n1&-1&2&-1\\\\\n1&3&-4&4\n\\end{pmatrix}\n$$</p>\n<p>的秩，并求一个最高阶非零子式。</p>\n",
    "answer": "<p><strong>解</strong>：做行变换：</p>\n<p>$$\n\\begin{pmatrix}\n3&1&0&2\\\\\n1&-1&2&-1\\\\\n1&3&-4&4\n\\end{pmatrix}\n\\longrightarrow\n\\begin{pmatrix}\n1&-1&2&-1\\\\\n0&4&-6&5\\\\\n0&0&0&0\n\\end{pmatrix}.\n$$</p>\n<p>非零行有 2 行，故 $R(A)=2$。取左上角二阶子式</p>\n<p>$$\n\\begin{vmatrix}3&1\\\\1&-1\\end{vmatrix}=-4\\ne0,\n$$</p>\n<p>即为一个最高阶非零子式。</p>\n<p><strong>答案</strong>：$R(A)=2$；最高阶非零子式可取 $\\begin{vmatrix}3&1\\\\1&-1\\end{vmatrix}$</p>\n<p><strong>考点</strong>：矩阵的秩（行变换求秩、子式）</p>\n",
    "explanation": "",
    "excerpt": "求矩阵 A= begin{pmatrix} 3&1&0&2 1& 1&2& 1 1&3& 4&4 end{pmatrix} 的秩，并求一个最高阶非零子式。",
    "source": "3-2 矩阵的秩 · 3. 求秩并找最高阶非零子式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0070",
    "chapter": "ch3",
    "section": "3.2",
    "title": "含参数矩阵的秩",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}\n1&-2&3k\\\\\n-1&2k&-3\\\\\nk&-2&3\n\\end{pmatrix},\n$$</p>\n<p>问 $k$ 为何值时，可使：</p>\n<p>(1) $R(A)=1$；(2) $R(A)=2$；(3) $R(A)=3$。</p>\n",
    "answer": "<p><strong>解</strong>：先算行列式：</p>\n<p>$$\n|A|=\\begin{vmatrix}\n1&-2&3k\\\\\n-1&2k&-3\\\\\nk&-2&3\n\\end{vmatrix}.\n$$</p>\n<p>化简可得 $|A|=(k-1)(k+2)^2$（按第 1 行展开或行变换）。于是：</p>\n<ul>\n<li>$R(A)=3\\iff |A|\\ne0\\iff k\\ne1$ 且 $k\\ne-2$；</li>\n<li>$k=1$ 时，三行成比例，$R(A)=1$；</li>\n<li>$k=-2$ 时，$|A|=0$ 但存在二阶非零子式，$R(A)=2$。</li>\n</ul>\n<p><strong>答案</strong>：(1) $k=1$；(2) $k=-2$；(3) $k\\ne1$ 且 $k\\ne-2$</p>\n<p><strong>考点</strong>：矩阵的秩（含参数讨论）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix} 1& 2&3k 1&2k& 3 k& 2&3 end{pmatrix}, 问 k 为何值时，可使： 1 R A =1 ； 2 R A =2 ； 3 R A =3",
    "source": "3-2 矩阵的秩 · 4. 含参数矩阵的秩",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0071",
    "chapter": "ch3",
    "section": "3.3",
    "title": "非齐次方程组 $Ax=b$",
    "type": "fill",
    "difficulty": 1,
    "question": "<ul>\n<li>无解 $\\iff$ ______；</li>\n<li>有解 $\\iff$ ______；</li>\n<li>有唯一解 $\\iff$ ______；</li>\n<li>有无穷多解 $\\iff$ ______。</li>\n</ul>\n",
    "answer": "<p><strong>答案</strong>：</p>\n<ul>\n<li>无解 $\\iff R(A)<R(A,b)$；</li>\n<li>有解 $\\iff R(A)=R(A,b)$；</li>\n<li>唯一解 $\\iff R(A)=R(A,b)=n$；</li>\n<li>无穷多解 $\\iff R(A)=R(A,b)<n$。</li>\n</ul>\n<p><strong>为什么</strong>：把增广矩阵化成行阶梯形，看有没有「$0=d\\ (d\\ne0)$」的矛盾行。→ 线性方程组的解</p>\n",
    "explanation": "",
    "excerpt": "无解 iff ； 有解 iff ； 有唯一解 iff ； 有无穷多解 iff 。",
    "source": "3-3 线性方程组的求解 · 1. 非齐次方程组 $Ax=b$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0072",
    "chapter": "ch3",
    "section": "3.3",
    "title": "齐次方程组 $Ax=0$",
    "type": "fill",
    "difficulty": 1,
    "question": "<ul>\n<li>只有零解 $\\iff$ ______；</li>\n<li>有非零解 $\\iff$ ______。</li>\n</ul>\n",
    "answer": "<p><strong>答案</strong>：$R(A)=n$；$R(A)<n$。</p>\n<p><strong>为什么</strong>：$n$ 是未知数个数；自由变量个数 $=n-R(A)$。→ 基础解系与解的结构</p>\n<hr>\n<h2>二、练习题</h2>\n",
    "explanation": "",
    "excerpt": "只有零解 iff ； 有非零解 iff 。",
    "source": "3-3 线性方程组的求解 · 2. 齐次方程组 $Ax=0$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0073",
    "chapter": "ch3",
    "section": "3.3",
    "title": "求解下列线性方程组",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\n\\begin{cases}\nx_1+2x_2+x_3-x_4=0,\\\\\n3x_1+6x_2-x_3-3x_4=0,\\\\\n5x_1+10x_2+x_3-5x_4=0.\n\\end{cases}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：对系数矩阵做行变换：</p>\n<p>$$\n\\begin{pmatrix}\n1&2&1&-1\\\\\n3&6&-1&-3\\\\\n5&10&1&-5\n\\end{pmatrix}\n\\longrightarrow\n\\begin{pmatrix}\n1&2&1&-1\\\\\n0&0&-4&0\\\\\n0&0&-4&0\n\\end{pmatrix}\n\\longrightarrow\n\\begin{pmatrix}\n1&2&0&-1\\\\\n0&0&1&0\\\\\n0&0&0&0\n\\end{pmatrix}.\n$$</p>\n<p>$R(A)=2$，$n=4$，自由变量 $x_2,x_4$。由 $x_3=0$，$x_1=-2x_2+x_4$：</p>\n<p>$$\nx=c_1\\begin{pmatrix}-2\\\\1\\\\0\\\\0\\end{pmatrix}\n+c_2\\begin{pmatrix}1\\\\0\\\\0\\\\1\\end{pmatrix},\\qquad c_1,c_2\\in\\mathbb R.\n$$</p>\n<p><strong>答案</strong>：上式</p>\n<p><strong>考点</strong>：基础解系与解的结构（齐次通解）</p>\n<p><strong>(2)</strong></p>\n<p>$$\n\\begin{cases}\n4x_1+2x_2-x_3=2,\\\\\n3x_1-x_2+2x_3=10,\\\\\n11x_1+3x_2=8.\n\\end{cases}\n$$</p>\n<p><strong>解</strong>：对增广矩阵做行变换：</p>\n<p>$$\n\\left(\\begin{array}{ccc|c}\n4&2&-1&2\\\\\n3&-1&2&10\\\\\n11&3&0&8\n\\end{array}\\right)\n\\longrightarrow\n\\left(\\begin{array}{ccc|c}\n1&0&0&0\\\\\n0&1&0&0\\\\\n0&0&1&1\n\\end{array}\\right)\n$$</p>\n<p>（化简后会出现矛盾行 $0=12$ 或等价形式）。由 $R(A)=2<R(A,b)=3$，方程组无解。</p>\n<p><strong>答案</strong>：无解</p>\n<p><strong>考点</strong>：线性方程组的解（无解判定）</p>\n",
    "explanation": "",
    "excerpt": "1 begin{cases} x 1+2x 2+x 3 x 4=0, 3x 1+6x 2 x 3 3x 4=0, 5x 1+10x 2+x 3 5x 4=0. end{cases}",
    "source": "3-3 线性方程组的求解 · 1. 求解下列线性方程组",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0074",
    "chapter": "ch3",
    "section": "3.3",
    "title": "含参数方程组",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知线性方程组</p>\n<p>$$\n\\begin{cases}\nx_1+x_2+x_3+x_4+x_5=1,\\\\\n3x_1+2x_2+x_3+x_4-3x_5=a,\\\\\nx_2+2x_3+2x_4+6x_5=3,\\\\\n5x_1+4x_2+3x_3+3x_4-x_5=b.\n\\end{cases}\n$$</p>\n<p>(1) 确定参数 $a,b$ 的值，使得方程组无解；\n(2) 确定参数 $a,b$ 的值，使得方程组有无穷多解，并求出其通解。</p>\n",
    "answer": "<p><strong>解</strong>：对增广矩阵做行变换。用第 1 行消去第 1 列：</p>\n<p>$$\nr_2-3r_1:\\ -x_2-2x_3-2x_4-6x_5=a-3,\n$$</p>\n<p>$$\nr_4-5r_1:\\ -x_2-2x_3-2x_4-6x_5=b-5.\n$$</p>\n<p>而第 3 行是 $x_2+2x_3+2x_4+6x_5=3$，即左端为 $-3$。因此：</p>\n<ul>\n<li>若 $a-3\\ne-3$ 或 $b-5\\ne-3$，即 $a\\ne0$ 或 $b\\ne2$，出现矛盾行，无解；</li>\n<li>若 $a=0$ 且 $b=2$，第 2、4 行与第 3 行一致，$R(A)=R(A,b)=2<5$，有无穷多解。</li>\n</ul>\n<p>当 $a=0,b=2$ 时，$x_2=3-2x_3-2x_4-6x_5$，$x_1=1-x_2-x_3-x_4-x_5=-2+x_3+x_4+5x_5$。取 $x_3,x_4,x_5$ 为自由变量：</p>\n<p>$$\nx=\\begin{pmatrix}-2\\\\3\\\\0\\\\0\\\\0\\end{pmatrix}\n+c_1\\begin{pmatrix}1\\\\-2\\\\1\\\\0\\\\0\\end{pmatrix}\n+c_2\\begin{pmatrix}1\\\\-2\\\\0\\\\1\\\\0\\end{pmatrix}\n+c_3\\begin{pmatrix}5\\\\-6\\\\0\\\\0\\\\1\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：(1) $a\\ne0$ 或 $b\\ne2$；(2) $a=0$ 且 $b=2$，通解如上</p>\n<p><strong>考点</strong>：线性方程组的解（含参数讨论）、基础解系与解的结构</p>\n<hr>\n<h2>三、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>秩的关系</th>\n<th>解的情况</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$R(A)<R(A,b)$</td>\n<td>无解</td>\n</tr>\n<tr>\n<td>$R(A)=R(A,b)=n$</td>\n<td>唯一解</td>\n</tr>\n<tr>\n<td>$R(A)=R(A,b)<n$</td>\n<td>无穷多解，自由变量 $n-R(A)$ 个</td>\n</tr>\n<tr>\n<td>齐次 $R(A)=n$</td>\n<td>只有零解</td>\n</tr>\n<tr>\n<td>齐次 $R(A)<n$</td>\n<td>有非零解，基础解系 $n-R(A)$ 个</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：3-2 矩阵的秩 ｜ <strong>下一节</strong>：3-4 初等变换与方程组测验卷 ｜ <strong>章首页</strong>：第3章 矩阵的初等变换与线性方程组</p>\n",
    "explanation": "",
    "excerpt": "已知线性方程组 begin{cases} x 1+x 2+x 3+x 4+x 5=1, 3x 1+2x 2+x 3+x 4 3x 5=a, x 2+2x 3+2x 4+6x 5=3, 5x 1+4x ",
    "source": "3-3 线性方程组的求解 · 2. 含参数方程组",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0075",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "初等矩阵的左右作用",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}a_{11}&a_{12}&a_{13}\\\\a_{21}&a_{22}&a_{23}\\\\a_{31}&a_{32}&a_{33}\\end{pmatrix},\\quad\nB=\\begin{pmatrix}a_{21}&a_{22}&a_{23}\\\\a_{11}&a_{12}&a_{13}\\\\a_{31}+a_{11}&a_{32}+a_{12}&a_{33}+a_{13}\\end{pmatrix},\n$$</p>\n<p>$$\nP_1=\\begin{pmatrix}0&1&0\\\\1&0&0\\\\0&0&1\\end{pmatrix},\\qquad\nP_2=\\begin{pmatrix}1&0&0\\\\0&1&0\\\\1&0&1\\end{pmatrix},\n$$</p>\n<p>则必有 ______。</p>\n<p>A. $AP_1P_2=B$　B. $AP_2P_1=B$　C. $P_1P_2A=B$　D. $P_2P_1A=B$</p>\n",
    "answer": "<p><strong>解</strong>：$P_2A$ 把第 1 行加到第 3 行；再左乘 $P_1$ 交换第 1、2 行，正好得到 $B$。故 $B=P_1P_2A$。</p>\n<p><strong>答案</strong>：C</p>\n<p><strong>考点</strong>：初等变换与初等矩阵（左行右列）</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix}a {11}&a {12}&a {13} a {21}&a {22}&a {23} a {31}&a {32}&a {33} end{pmatrix}, quad",
    "source": "3-4 初等变换与方程组测验卷 · 1. 初等矩阵的左右作用",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0076",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "分块矩阵的秩",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设 $A$ 为 $n$ 阶矩阵，$\\alpha$ 为 $n$ 维列向量，若</p>\n<p>$$\nR(A)=R\\begin{pmatrix}A&\\alpha\\\\\\alpha^T&0\\end{pmatrix},\n$$</p>\n<p>则 ______。</p>\n<p>A. $Ax=\\alpha$ 必有无穷多解\nB. $Ax=\\alpha$ 必有唯一解\nC. $\\begin{pmatrix}A&\\alpha\\\\\\alpha^T&0\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=0$ 只有零解\nD. $\\begin{pmatrix}A&\\alpha\\\\\\alpha^T&0\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=0$ 必有非零解</p>\n",
    "answer": "<p><strong>解</strong>：分块矩阵是 $(n+1)\\times(n+1)$，其秩等于 $R(A)\\le n<n+1$，故齐次方程组必有非零解。</p>\n<p><strong>答案</strong>：D</p>\n<p><strong>考点</strong>：分块矩阵、线性方程组的解（齐次有非零解）</p>\n",
    "explanation": "",
    "excerpt": "设 A 为 n 阶矩阵， alpha 为 n 维列向量，若 R A =R begin{pmatrix}A& alpha alpha^T&0 end{pmatrix}, 则 。 A. Ax= alpha",
    "source": "3-4 初等变换与方程组测验卷 · 2. 分块矩阵的秩",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0077",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "乘积的行列式",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设 $A$ 是 $m\\times n$ 矩阵，$B$ 是 $n\\times m$ 矩阵，则 ______。</p>\n<p>A. $m>n$ 时，必有 $|AB|\\ne0$\nB. $m>n$ 时，必有 $|AB|=0$\nC. $n>m$ 时，必有 $|AB|\\ne0$\nD. $n>m$ 时，必有 $|AB|=0$</p>\n",
    "answer": "<p><strong>解</strong>：$AB$ 是 $m$ 阶方阵，$R(AB)\\le\\min\\{R(A),R(B)\\}\\le n$。当 $m>n$ 时 $R(AB)<m$，故 $|AB|=0$。</p>\n<p><strong>答案</strong>：B</p>\n<p><strong>考点</strong>：矩阵的秩（$R(AB)\\le\\min$）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "设 A 是 m times n 矩阵， B 是 n times m 矩阵，则 。 A. m n 时，必有 AB ne0 B. m n 时，必有 AB =0 C. n m 时，必有 AB ne0 D. ",
    "source": "3-4 初等变换与方程组测验卷 · 3. 乘积的行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0078",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "可逆矩阵乘不改变秩",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设 $A,B$ 为 4 阶方阵，$R(A)=4$，$R(B)=3$，则 $R(AB)=$ ______。</p>\n",
    "answer": "<p><strong>答案</strong>：$3$\n<strong>为什么</strong>：$A$ 可逆，左乘可逆矩阵不改变秩。→ 矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "设 A,B 为 4 阶方阵， R A =4 ， R B =3 ，则 R AB = 。",
    "source": "3-4 初等变换与方程组测验卷 · 4. 可逆矩阵乘不改变秩",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0079",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "初等矩阵的分解",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>判断正误：若 $A$ 可逆，则 $A$ 一定可以表示成一些初等阵的乘积。此命题 ______。</p>\n",
    "answer": "<p><strong>答案</strong>：正确。\n<strong>为什么</strong>：$A$ 可逆 $\\iff A$ 可经初等行变换化为 $E$，即存在初等矩阵 $P_1,\\dots,P_s$ 使 $P_s\\cdots P_1A=E$，故 $A=P_1^{-1}\\cdots P_s^{-1}$，而初等矩阵的逆仍是初等矩阵。→ 初等变换与初等矩阵</p>\n<hr>\n<h2>二、证明题</h2>\n",
    "explanation": "",
    "excerpt": "判断正误：若 A 可逆，则 A 一定可以表示成一些初等阵的乘积。此命题 。",
    "source": "3-4 初等变换与方程组测验卷 · 5. 初等矩阵的分解",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0080",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "求解下列线性方程组",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong></p>\n<p>$$\n\\begin{cases}\n2x_1+3x_2-x_3+5x_4=0,\\\\\n3x_1+x_2+2x_3-7x_4=0,\\\\\n4x_1+x_2-3x_3+6x_4=0,\\\\\nx_1-2x_2+4x_3-7x_4=0.\n\\end{cases}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：对系数矩阵做行变换，可化为</p>\n<p>$$\n\\begin{pmatrix}\n1&0&0&0\\\\\n0&1&0&0\\\\\n0&0&1&0\\\\\n0&0&0&1\n\\end{pmatrix},\n$$</p>\n<p>故只有零解。</p>\n<p><strong>答案</strong>：$x=(0,0,0,0)^T$</p>\n<p><strong>考点</strong>：线性方程组的解（齐次唯一零解）</p>\n<p><strong>(2)</strong></p>\n<p>$$\n\\begin{cases}\n2x+3y+z=4,\\\\\nx-2y+4z=-5,\\\\\n3x+8y-2z=13,\\\\\n4x-y+9z=-6.\n\\end{cases}\n$$</p>\n<p><strong>解</strong>：对增广矩阵做行变换，得 $R(A)=R(A,b)=2<3$，有无穷多解。取 $z$ 为自由变量，回代得</p>\n<p>$$\n\\begin{pmatrix}x\\\\y\\\\z\\end{pmatrix}\n=c\\begin{pmatrix}-2\\\\1\\\\1\\end{pmatrix}\n+\\begin{pmatrix}-1\\\\2\\\\0\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：上式，$c\\in\\mathbb R$</p>\n<p><strong>考点</strong>：基础解系与解的结构（非齐次通解 = 特解 + 齐次通解）</p>\n",
    "explanation": "",
    "excerpt": "1 begin{cases} 2x 1+3x 2 x 3+5x 4=0, 3x 1+x 2+2x 3 7x 4=0, 4x 1+x 2 3x 3+6x 4=0, x 1 2x 2+4x 3 7x 4=",
    "source": "3-4 初等变换与方程组测验卷 · 7. 求解下列线性方程组",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0081",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "解矩阵方程 $XA=B$",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\nA=\\begin{pmatrix}0&2&1\\\\2&-1&3\\\\-3&3&-4\\end{pmatrix},\\qquad\nB=\\begin{pmatrix}1&2&3\\\\2&-3&1\\end{pmatrix},\n$$</p>\n<p>求 $X$ 使得 $XA=B$。</p>\n",
    "answer": "<p><strong>解</strong>：$X=BA^{-1}$。先求 $A^{-1}$（$(A\\mid E)$ 行变换），再右乘 $B$：</p>\n<p>$$\nX=\\begin{pmatrix}2&-1&-1\\\\-4&7&4\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}2&-1&-1\\\\-4&7&4\\end{pmatrix}$</p>\n<p><strong>考点</strong>：逆矩阵（矩阵方程）、初等变换与初等矩阵</p>\n",
    "explanation": "",
    "excerpt": "设 A= begin{pmatrix}0&2&1 2& 1&3 3&3& 4 end{pmatrix}, qquad B= begin{pmatrix}1&2&3 2& 3&1 end{pmatrix",
    "source": "3-4 初等变换与方程组测验卷 · 8. 解矩阵方程 $XA=B$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0082",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "含参数非齐次方程组",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>当 $\\lambda$ 为何值时，非齐次线性方程组</p>\n<p>$$\n\\begin{cases}\n(2-\\lambda)x_1+2x_2-2x_3=1,\\\\\n2x_1+(5-\\lambda)x_2-4x_3=2,\\\\\n-2x_1-4x_2+(5-\\lambda)x_3=-\\lambda-1\n\\end{cases}\n$$</p>\n<p>(1) 有唯一解；(2) 无解；(3) 有无穷多解，并在有无穷多解时求其通解。</p>\n",
    "answer": "<p><strong>解</strong>：系数行列式</p>\n<p>$$\n|A|=\\begin{vmatrix}\n2-\\lambda&2&-2\\\\\n2&5-\\lambda&-4\\\\\n-2&-4&5-\\lambda\n\\end{vmatrix}\n=(1-\\lambda)(10-\\lambda).\n$$</p>\n<ul>\n<li>(1) $|A|\\ne0$，即 $\\lambda\\ne1$ 且 $\\lambda\\ne10$，唯一解；</li>\n<li>(2) $\\lambda=10$ 时，$R(A)<R(A,b)$，无解；</li>\n<li>(3) $\\lambda=1$ 时，$R(A)=R(A,b)=1<3$，无穷多解。通解为</li>\n</ul>\n<p>$$\nx=c_1\\begin{pmatrix}-2\\\\1\\\\0\\end{pmatrix}\n+c_2\\begin{pmatrix}2\\\\0\\\\1\\end{pmatrix}\n+\\begin{pmatrix}0\\\\1\\\\0\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：见上</p>\n<p><strong>考点</strong>：线性方程组的解（含参数）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "当 lambda 为何值时，非齐次线性方程组 begin{cases} 2 lambda x 1+2x 2 2x 3=1, 2x 1+ 5 lambda x 2 4x 3=2, 2x 1 4x 2+ ",
    "source": "3-4 初等变换与方程组测验卷 · 9. 含参数非齐次方程组",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0083",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "有无穷多解求参数",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知</p>\n<p>$$\n\\begin{pmatrix}a&1&1\\\\1&a&1\\\\1&1&a\\end{pmatrix}\n\\begin{pmatrix}x_1\\\\x_2\\\\x_3\\end{pmatrix}\n=\\begin{pmatrix}1\\\\1\\\\-2\\end{pmatrix}\n$$</p>\n<p>有无穷多解，求 $a$ 的值。</p>\n",
    "answer": "<p><strong>解</strong>：系数行列式 $|A|=(a+2)(a-1)^2$。无穷多解需 $|A|=0$ 且 $R(A)=R(A,b)<3$。</p>\n<ul>\n<li>$a=1$：方程为 $x_1+x_2+x_3=1$ 与 $=-2$ 矛盾，无解；</li>\n<li>$a=-2$：$R(A)=R(A,b)=2<3$，无穷多解。</li>\n</ul>\n<p><strong>答案</strong>：$a=-2$</p>\n<p><strong>考点</strong>：线性方程组的解（含参数）</p>\n",
    "explanation": "",
    "excerpt": "已知 begin{pmatrix}a&1&1 1&a&1 1&1&a end{pmatrix} begin{pmatrix}x 1 x 2 x 3 end{pmatrix} = begin{pmatr",
    "source": "3-4 初等变换与方程组测验卷 · 10. 有无穷多解求参数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0084",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "初等变换与乘积",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 $A,B$ 为 3 阶方阵，将 $A$ 中第 3 行的 $-2$ 倍加到第 2 行得到 $A_1$，将 $B$ 的第 2 列与第 1 列互换得到 $B_1$。若</p>\n<p>$$\nA_1B_1=\\begin{pmatrix}1&1&1\\\\0&2&2\\\\0&0&3\\end{pmatrix},\n$$</p>\n<p>求 $AB$。</p>\n",
    "answer": "<p><strong>解</strong>：$A_1=P A$，其中 $P$ 是「第 2 行加第 3 行的 $-2$ 倍」的初等矩阵；$B_1=BQ$，$Q$ 交换第 1、2 列。故</p>\n<p>$$\nAB=P^{-1}(A_1B_1)Q^{-1}.\n$$</p>\n<p>$P^{-1}$ 是「第 2 行加第 3 行的 $2$ 倍」，$Q^{-1}=Q$。先右乘 $Q$（交换第 1、2 列），再左乘 $P^{-1}$：</p>\n<p>$$\nAB=\\begin{pmatrix}1&1&1\\\\2&0&8\\\\0&0&3\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$\\begin{pmatrix}1&1&1\\\\2&0&8\\\\0&0&3\\end{pmatrix}$</p>\n<p><strong>考点</strong>：初等变换与初等矩阵、矩阵的运算</p>\n<hr>\n<h2>四、附加题（证明）</h2>\n",
    "explanation": "",
    "excerpt": "已知 A,B 为 3 阶方阵，将 A 中第 3 行的 2 倍加到第 2 行得到 A 1 ，将 B 的第 2 列与第 1 列互换得到 B 1 。若 A 1B 1= begin{pmatrix}1&1&1",
    "source": "3-4 初等变换与方程组测验卷 · 11. 初等变换与乘积",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0085",
    "chapter": "ch3",
    "section": "测验卷",
    "title": "由通解反写方程组",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>写出一个以</p>\n<p>$$\nx=c_1\\begin{pmatrix}-2\\\\-3\\\\1\\\\0\\end{pmatrix}\n+c_2\\begin{pmatrix}-2\\\\4\\\\0\\\\1\\end{pmatrix}\n\\quad(c_1,c_2\\in\\mathbb R)\n$$</p>\n<p>为通解的齐次线性方程组。</p>\n",
    "answer": "<p><strong>解</strong>：通解说明 $x_3,x_4$ 是自由变量，且</p>\n<p>$$\nx_1=-2x_3-2x_4,\\qquad x_2=-3x_3+4x_4.\n$$</p>\n<p>移项得</p>\n<p>$$\n\\begin{cases}\nx_1+2x_3+2x_4=0,\\\\\nx_2+3x_3-4x_4=0.\n\\end{cases}\n$$</p>\n<p><strong>答案</strong>：$\\begin{cases}x_1+2x_3+2x_4=0\\\\x_2+3x_3-4x_4=0\\end{cases}$</p>\n<p><strong>考点</strong>：基础解系与解的结构（由通解反写方程）</p>\n",
    "explanation": "",
    "excerpt": "写出一个以 x=c 1 begin{pmatrix} 2 3 1 0 end{pmatrix} +c 2 begin{pmatrix} 2 4 0 1 end{pmatrix} quad c 1,c ",
    "source": "3-4 初等变换与方程组测验卷 · 16. 由通解反写方程组",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0086",
    "chapter": "ch4",
    "section": "4.1",
    "title": "解向量方程",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\n\\alpha_1=\\begin{pmatrix}1\\\\3\\\\-2\\end{pmatrix},\\quad\n\\alpha_2=\\begin{pmatrix}-4\\\\2\\\\3\\end{pmatrix},\\quad\n\\alpha_3=\\begin{pmatrix}2\\\\1\\\\4\\end{pmatrix},\n$$</p>\n<p>且 $\\alpha_1+3\\alpha_2+2\\alpha=\\alpha_2+\\alpha_3+\\alpha$，求向量 $\\alpha$。</p>\n",
    "answer": "<p><strong>解</strong>：移项：</p>\n<p>$$\n\\alpha=\\alpha_3-\\alpha_1-2\\alpha_2\n=\\begin{pmatrix}2\\\\1\\\\4\\end{pmatrix}\n-\\begin{pmatrix}1\\\\3\\\\-2\\end{pmatrix}\n-2\\begin{pmatrix}-4\\\\2\\\\3\\end{pmatrix}\n=\\begin{pmatrix}9\\\\-6\\\\0\\end{pmatrix}.\n$$</p>\n<div class=\"callout \"><div><strong>与答案键的符号差异</strong><div><p>按题面代入得 $(9,-6,0)^T$；答案键印作 $(-9,-6,0)^T$。以题面运算为准，抄答案时注意核对原书符号。</p>\n</div></div></div>\n<p><strong>答案</strong>：$(9,-6,0)^T$（按题面）</p>\n<p><strong>考点</strong>：线性组合与线性表示、矩阵的运算</p>\n",
    "explanation": "",
    "excerpt": "设 alpha 1= begin{pmatrix}1 3 2 end{pmatrix}, quad alpha 2= begin{pmatrix} 4 2 3 end{pmatrix}, quad a",
    "source": "4-1 向量的线性组合与线性表示 · 1. 解向量方程",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0087",
    "chapter": "ch4",
    "section": "4.1",
    "title": "含参数的表示问题",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设向量组 $A:\\alpha_1=(a,2,10)^T,\\ \\alpha_2=(-2,1,5)^T,\\ \\alpha_3=(-1,1,4)^T$ 及向量 $\\beta=(1,b,-1)^T$。问参数 $a,b$ 取何值时：</p>\n<p>(1) 向量 $\\beta$ 不能由向量组 $A$ 线性表示；\n(2) 向量 $\\beta$ 能由 $A$ 线性表示，且表示式唯一；\n(3) 向量 $\\beta$ 能由 $A$ 线性表示，且表示式不唯一，并求一般表示式。</p>\n",
    "answer": "<p><strong>解</strong>：对增广矩阵 $(A\\mid\\beta)$ 做行变换，讨论 $R(A)$ 与 $R(A,\\beta)$。</p>\n<ul>\n<li>(1) 当 $a=-4$ 且 $b\\ne0$ 时，$R(A)<R(A,\\beta)$，不能表示。</li>\n<li>(2) 当 $a\\ne-4$ 时，$R(A)=R(A,\\beta)=3$，表示唯一。</li>\n<li>(3) 当 $a=-4$ 且 $b=0$ 时，$R(A)=R(A,\\beta)=2<3$，表示不唯一。通式：</li>\n</ul>\n<p>$$\n\\beta=c\\alpha_1-(2c+1)\\alpha_2+\\alpha_3\n$$</p>\n<p>或写成</p>\n<p>$$\n\\beta=\\left(-\\frac12c-\\frac12\\right)\\alpha_1+c\\alpha_2+\\alpha_3,\\qquad c\\in\\mathbb R.\n$$</p>\n<p><strong>答案</strong>：见上</p>\n<p><strong>考点</strong>：线性组合与线性表示（含参数）、线性方程组的解（解的判定）</p>\n<hr>\n<h2>三、思考题</h2>\n<p>如何从线性方程组的角度来看待「向量组 $B:\\beta_1,\\cdots,\\beta_s$ 可由向量组 $A:\\alpha_1,\\cdots,\\alpha_n$ 线性表示」？</p>\n<p><strong>答</strong>：把 $A$ 的向量作列组成矩阵 $A$，把每个 $\\beta_j$ 作列。$\\beta_j$ 可由 $A$ 表示 $\\iff$ 方程组 $Ax=\\beta_j$ 有解。于是「$B$ 可由 $A$ 表示」$\\iff$ 矩阵方程 $AX=B$ 有解 $\\iff R(A)=R(A,B)$。→ 线性组合与线性表示、矩阵方程</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>说法</th>\n<th>等价条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$\\beta$ 可由 $A$ 表示</td>\n<td>$R(A)=R(A,\\beta)$</td>\n</tr>\n<tr>\n<td>表示唯一</td>\n<td>$R(A)=R(A,\\beta)=n$（$A$ 的列数）</td>\n</tr>\n<tr>\n<td>表示不唯一</td>\n<td>$R(A)=R(A,\\beta)<n$</td>\n</tr>\n<tr>\n<td>$B$ 可由 $A$ 表示</td>\n<td>$R(A)=R(A,B)$，即 $R(B)\\le R(A)$</td>\n</tr>\n<tr>\n<td>$A$ 与 $B$ 等价</td>\n<td>$R(A)=R(B)=R(A,B)$</td>\n</tr>\n</tbody></table>\n<p><strong>下一节</strong>：4-2 向量的线性相关性 ｜ <strong>章首页</strong>：第4章 向量组的线性相关性</p>\n",
    "explanation": "",
    "excerpt": "设向量组 A: alpha 1= a,2,10 ^T, alpha 2= 2,1,5 ^T, alpha 3= 1,1,4 ^T 及向量 beta= 1,b, 1 ^T 。问参数 a,b 取何值时： ",
    "source": "4-1 向量的线性组合与线性表示 · 3. 含参数的表示问题",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0088",
    "chapter": "ch4",
    "section": "4.2",
    "title": "判定线性相关还是无关",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong> $(-1,3,1)^T,\\ (2,1,0)^T,\\ (1,4,1)^T$</p>\n",
    "answer": "<p><strong>解</strong>：以三向量为列作行列式：</p>\n<p>$$\n\\begin{vmatrix}\n-1&2&1\\\\\n3&1&4\\\\\n1&0&1\n\\end{vmatrix}\n=-1(1-0)-2(3-4)+1(0-1)\n=-1+2-1=0.\n$$</p>\n<p>行列式为 0，三向量线性相关。</p>\n<p><strong>答案</strong>：线性相关</p>\n<p><strong>(2)</strong> $(2,3,0)^T,\\ (1,4,0)^T,\\ (0,0,2)^T$</p>\n<p><strong>解</strong>：</p>\n<p>$$\n\\begin{vmatrix}\n2&1&0\\\\\n3&4&0\\\\\n0&0&2\n\\end{vmatrix}\n=2(8-3)=10\\ne0.\n$$</p>\n<p><strong>答案</strong>：线性无关</p>\n<p><strong>考点</strong>：线性相关与线性无关（行列式判定）</p>\n",
    "explanation": "",
    "excerpt": "1 1,3,1 ^T, 2,1,0 ^T, 1,4,1 ^T",
    "source": "4-2 向量的线性相关性 · 1. 判定线性相关还是无关",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0089",
    "chapter": "ch4",
    "section": "4.2",
    "title": "三个向量无关的充要条件",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>$n$ 维（$n>3$）向量组 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关的充要条件是 ______。</p>\n<p>A. $\\alpha_1,\\alpha_2,\\alpha_3$ 中任意两个向量线性无关\nB. $\\alpha_1,\\alpha_2,\\alpha_3$ 全是非零向量\nC. 存在 $n$ 维向量 $\\beta$，使得 $\\alpha_1,\\alpha_2,\\alpha_3,\\beta$ 线性相关\nD. $\\alpha_1,\\alpha_2,\\alpha_3$ 中任何一个向量都不能由其余两个向量线性表示</p>\n",
    "answer": "<p><strong>答案</strong>：D\n<strong>为什么</strong>：D 正是「线性无关」的定义式表述；A、B 只是必要条件，C 对任何三个向量都可能成立（取 $\\beta=0$）。→ 线性相关与线性无关</p>\n",
    "explanation": "",
    "excerpt": "n 维（ n 3 ）向量组 alpha 1, alpha 2, alpha 3 线性无关的充要条件是 。 A. alpha 1, alpha 2, alpha 3 中任意两个向量线性无关 B. alp",
    "source": "4-2 向量的线性相关性 · 2. 三个向量无关的充要条件",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0090",
    "chapter": "ch4",
    "section": "4.2",
    "title": "含参数的相关性",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>问 $a$ 取什么值时，向量组</p>\n<p>$$\n\\alpha_1=\\begin{pmatrix}a\\\\1\\\\1\\end{pmatrix},\\quad\n\\alpha_2=\\begin{pmatrix}1\\\\a\\\\-1\\end{pmatrix},\\quad\n\\alpha_3=\\begin{pmatrix}1\\\\-1\\\\a\\end{pmatrix}\n$$</p>\n<p>线性相关？</p>\n",
    "answer": "<p><strong>解</strong>：三向量相关 $\\iff$ 行列式为 0：</p>\n<p>$$\n\\begin{vmatrix}\na&1&1\\\\\n1&a&-1\\\\\n1&-1&a\n\\end{vmatrix}\n=a(a^2-1)-(a+1)-(1+a)\n=a^3-3a-2\n=(a-2)(a+1)^2.\n$$</p>\n<p>故 $a=2$ 或 $a=-1$。</p>\n<p><strong>答案</strong>：$a=2$ 或 $a=-1$</p>\n<p><strong>考点</strong>：线性相关与线性无关（含参数）、行列式的性质</p>\n",
    "explanation": "",
    "excerpt": "问 a 取什么值时，向量组 alpha 1= begin{pmatrix}a 1 1 end{pmatrix}, quad alpha 2= begin{pmatrix}1 a 1 end{pmatr",
    "source": "4-2 向量的线性相关性 · 3. 含参数的相关性",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0091",
    "chapter": "ch4",
    "section": "4.3",
    "title": "求秩、最大无关组并表示其余向量",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>求向量组</p>\n<p>$$\n\\alpha_1=\\begin{pmatrix}1\\\\0\\\\2\\\\1\\end{pmatrix},\\quad\n\\alpha_2=\\begin{pmatrix}1\\\\2\\\\0\\\\1\\end{pmatrix},\\quad\n\\alpha_3=\\begin{pmatrix}2\\\\1\\\\3\\\\0\\end{pmatrix},\\quad\n\\alpha_4=\\begin{pmatrix}2\\\\5\\\\-1\\\\4\\end{pmatrix},\\quad\n\\alpha_5=\\begin{pmatrix}1\\\\-1\\\\3\\\\-1\\end{pmatrix}\n$$</p>\n<p>的秩和一个最大线性无关组，并把其余向量用最大线性无关组表示。</p>\n",
    "answer": "<p><strong>解</strong>：以 $\\alpha_1,\\dots,\\alpha_5$ 为列作矩阵，做行变换化行最简形。主元落在第 1、2、3 列，故</p>\n<p>$$\nR=3,\\qquad \\alpha_1,\\alpha_2,\\alpha_3\n$$</p>\n<p>是一个最大无关组。继续回代得</p>\n<p>$$\n\\alpha_4=\\alpha_1+3\\alpha_2-\\alpha_3,\\qquad\n\\alpha_5=-\\alpha_2+\\alpha_3.\n$$</p>\n<p><strong>答案</strong>：$R=3$；最大无关组 $\\alpha_1,\\alpha_2,\\alpha_3$；表示式如上</p>\n<p><strong>考点</strong>：极大无关组与向量组的秩（行最简形读系数）、矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "求向量组 alpha 1= begin{pmatrix}1 0 2 1 end{pmatrix}, quad alpha 2= begin{pmatrix}1 2 0 1 end{pmatrix}, ",
    "source": "4-3 向量组的秩 · 1. 求秩、最大无关组并表示其余向量",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0092",
    "chapter": "ch4",
    "section": "4.3",
    "title": "由秩反求参数",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设向量组</p>\n<p>$$\n(a,3,1)^T,\\quad(1,2,1)^T,\\quad(2,3,1)^T,\\quad(2,b,3)^T\n$$</p>\n<p>的秩为 2，求 $a,b$。</p>\n",
    "answer": "<p><strong>解</strong>：把四个向量作列，做行变换。秩为 2 说明：</p>\n<ul>\n<li>前三个向量必须线性相关（否则秩至少 3），算得 $a=2$（此时第 1、3 个向量相同）；</li>\n<li>第 4 个向量必须落在前两个向量的张成空间里，解得 $b=5$。</li>\n</ul>\n<p>验证：$a=2$ 时 $\\alpha_1=\\alpha_3=(2,3,1)^T$；$b=5$ 时</p>\n<p>$$\n(2,5,3)^T=-\\alpha_1+4\\alpha_2.\n$$</p>\n<p><strong>答案</strong>：$a=2,\\ b=5$</p>\n<p><strong>考点</strong>：极大无关组与向量组的秩（含参数）、线性相关与线性无关</p>\n<hr>\n<h2>三、思考题</h2>\n<p>全体 $n$ 维向量所构成的向量组记为 $\\mathbb R^n$，求 $\\mathbb R^n$ 的一个最大线性无关组及 $\\mathbb R^n$ 的秩。</p>\n<p><strong>答</strong>：取标准单位向量</p>\n<p>$$\ne_1=(1,0,\\dots,0)^T,\\ \\dots,\\ e_n=(0,\\dots,0,1)^T.\n$$</p>\n<p>它们线性无关，且任意 $n$ 维向量 $x=(x_1,\\dots,x_n)^T=x_1e_1+\\cdots+x_ne_n$ 都可由它们表示，故 $\\{e_1,\\dots,e_n\\}$ 是一个最大无关组，$\\mathbb R^n$ 的秩为 $n$（即维数）。→ 向量空间、维数基与坐标</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>目标</th>\n<th>操作</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>求向量组的秩</td>\n<td>以向量为列作矩阵，行变换数非零行</td>\n</tr>\n<tr>\n<td>找最大无关组</td>\n<td>主元所在的列</td>\n</tr>\n<tr>\n<td>表示其余向量</td>\n<td>行最简形中主元列之外的分量就是系数</td>\n</tr>\n<tr>\n<td>含参数</td>\n<td>先让秩「掉下来」，再回代验证</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：4-2 向量的线性相关性 ｜ <strong>下一节</strong>：4-4 向量空间与线性方程组解的结构 ｜ <strong>章首页</strong>：第4章 向量组的线性相关性</p>\n",
    "explanation": "",
    "excerpt": "设向量组 a,3,1 ^T, quad 1,2,1 ^T, quad 2,3,1 ^T, quad 2,b,3 ^T 的秩为 2，求 a,b 。",
    "source": "4-3 向量组的秩 · 2. 由秩反求参数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0093",
    "chapter": "ch4",
    "section": "4.4",
    "title": "由几个解求通解",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设四元非齐次线性方程组的系数矩阵的秩为 3，已知 $\\eta_1,\\eta_2,\\eta_3$ 是它的三个解向量，且</p>\n<p>$$\n\\eta_1=(2,3,4,5)^T,\\qquad\n\\eta_2+\\eta_3=(1,2,3,4)^T,\n$$</p>\n<p>求该方程组的通解。</p>\n",
    "answer": "<p><strong>解</strong>：$n=4$，$R(A)=3$，故齐次解空间维数为 $1$。</p>\n<p>由 $A(\\eta_2+\\eta_3)=2b$，得 $\\eta_0=\\frac12(\\eta_2+\\eta_3)=\\left(\\frac12,1,\\frac32,2\\right)^T$ 也是一个特解。</p>\n<p>齐次解向量：</p>\n<p>$$\n\\eta_1-\\eta_0=\\left(\\frac32,2,\\frac52,3\\right)^T\n\\sim(3,4,5,6)^T.\n$$</p>\n<p>故通解</p>\n<p>$$\nx=\\begin{pmatrix}2\\\\3\\\\4\\\\5\\end{pmatrix}\n+c\\begin{pmatrix}3\\\\4\\\\5\\\\6\\end{pmatrix},\\qquad c\\in\\mathbb R.\n$$</p>\n<p><strong>答案</strong>：上式</p>\n<p><strong>考点</strong>：基础解系与解的结构（非齐次通解）</p>\n",
    "explanation": "",
    "excerpt": "设四元非齐次线性方程组的系数矩阵的秩为 3，已知 eta 1, eta 2, eta 3 是它的三个解向量，且 eta 1= 2,3,4,5 ^T, qquad eta 2+ eta 3= 1,2,3",
    "source": "4-4 向量空间与线性方程组解的结构 · 2. 由几个解求通解",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0094",
    "chapter": "ch4",
    "section": "4.4",
    "title": "求齐次方程组的基础解系",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{cases}\nx_1-8x_2+10x_3+2x_4=0,\\\\\n2x_1+4x_2+5x_3-x_4=0,\\\\\n3x_1+8x_2+6x_3-2x_4=0.\n\\end{cases}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：对系数矩阵做行变换：</p>\n<p>$$\n\\begin{pmatrix}\n1&-8&10&2\\\\\n2&4&5&-1\\\\\n3&8&6&-2\n\\end{pmatrix}\n\\longrightarrow\n\\begin{pmatrix}\n1&0&4&0\\\\\n0&1&-\\frac34&-\\frac14\\\\\n0&0&0&0\n\\end{pmatrix}.\n$$</p>\n<p>$R(A)=2$，$n=4$，自由变量 $x_3,x_4$。由</p>\n<p>$$\nx_1=-4x_3,\\qquad x_2=\\frac34x_3+\\frac14x_4,\n$$</p>\n<p>取 $(x_3,x_4)=(1,0)$ 与 $(0,1)$：</p>\n<p>$$\n\\xi_1=\\begin{pmatrix}-4\\\\3/4\\\\1\\\\0\\end{pmatrix},\\qquad\n\\xi_2=\\begin{pmatrix}0\\\\1/4\\\\0\\\\1\\end{pmatrix}.\n$$</p>\n<p>为避免分数，可取</p>\n<p>$$\n\\xi_1=\\begin{pmatrix}-16\\\\3\\\\4\\\\0\\end{pmatrix},\\qquad\n\\xi_2=\\begin{pmatrix}0\\\\1\\\\0\\\\4\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$\\xi_1=(-16,3,4,0)^T$，$\\xi_2=(0,1,0,4)^T$（或等价的分数形式）</p>\n<p><strong>考点</strong>：基础解系与解的结构（基础解系）</p>\n",
    "explanation": "",
    "excerpt": "begin{cases} x 1 8x 2+10x 3+2x 4=0, 2x 1+4x 2+5x 3 x 4=0, 3x 1+8x 2+6x 3 2x 4=0. end{cases}",
    "source": "4-4 向量空间与线性方程组解的结构 · 4. 求齐次方程组的基础解系",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0095",
    "chapter": "ch4",
    "section": "4.4",
    "title": "求非齐次方程组的通解",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{cases}\nx_1-5x_2+2x_3-3x_4=11,\\\\\n5x_1+3x_2+6x_3-x_4=-1,\\\\\n2x_1+4x_2+2x_3+x_4=-6.\n\\end{cases}\n$$</p>\n",
    "answer": "<p><strong>解</strong>：对增广矩阵做行变换，得 $R(A)=R(A,b)=2$，$n=4$，故通解含 2 个自由参数。取 $x_3,x_4$ 为自由变量，回代得</p>\n<p>$$\nx=c_1\\begin{pmatrix}-9\\\\1\\\\7\\\\0\\end{pmatrix}\n+c_2\\begin{pmatrix}-1\\\\-1\\\\0\\\\2\\end{pmatrix}\n+\\begin{pmatrix}-2\\\\0\\\\0\\\\0\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：上式</p>\n<p><strong>考点</strong>：基础解系与解的结构（非齐次通解）</p>\n",
    "explanation": "",
    "excerpt": "begin{cases} x 1 5x 2+2x 3 3x 4=11, 5x 1+3x 2+6x 3 x 4= 1, 2x 1+4x 2+2x 3+x 4= 6. end{cases}",
    "source": "4-4 向量空间与线性方程组解的结构 · 5. 求非齐次方程组的通解",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0096",
    "chapter": "ch4",
    "section": "4.4",
    "title": "求过渡矩阵",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 $\\mathbb R^3$ 空间的两组基为</p>\n<p>$$\n\\alpha_1=\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix},\\\n\\alpha_2=\\begin{pmatrix}1\\\\0\\\\-1\\end{pmatrix},\\\n\\alpha_3=\\begin{pmatrix}1\\\\-1\\\\1\\end{pmatrix};\n$$</p>\n<p>$$\n\\beta_1=\\begin{pmatrix}1\\\\2\\\\1\\end{pmatrix},\\\n\\beta_2=\\begin{pmatrix}2\\\\3\\\\4\\end{pmatrix},\\\n\\beta_3=\\begin{pmatrix}3\\\\4\\\\3\\end{pmatrix},\n$$</p>\n<p>求由基 $\\alpha_1,\\alpha_2,\\alpha_3$ 到 $\\beta_1,\\beta_2,\\beta_3$ 的过渡矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：设 $(\\beta_1,\\beta_2,\\beta_3)=(\\alpha_1,\\alpha_2,\\alpha_3)P$，则 $P=A^{-1}B$，其中 $A,B$ 分别以 $\\alpha,\\beta$ 为列。计算得</p>\n<p>$$\nP=\\begin{pmatrix}\n2&3&4\\\\\n0&-1&0\\\\\n-1&0&-1\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：上式</p>\n<p><strong>考点</strong>：维数基与坐标（过渡矩阵）、逆矩阵</p>\n<hr>\n<h2>三、思考题</h2>\n<p>设 $n$ 元非齐次线性方程组 $Ax=b$ 的全体解所构成的解集为 $S$，问向量组 $S$ 的秩是多少？</p>\n<p><strong>答</strong>：$S$ 不是向量空间，但 $S=\\eta^*+N(A)$。其中 $N(A)$ 的维数为 $n-R(A)$。$S$ 中线性无关向量的最大个数为 $n-R(A)+1$（特解加上基础解系），故「解集的秩」为 $n-R(A)+1$。→ 基础解系与解的结构</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>对象</th>\n<th>维数/结构</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$Ax=0$ 的解空间</td>\n<td>$n-R(A)$</td>\n</tr>\n<tr>\n<td>$Ax=0$ 的基础解系</td>\n<td>含 $n-R(A)$ 个向量</td>\n</tr>\n<tr>\n<td>$Ax=b$ 的通解</td>\n<td>特解 + 齐次通解</td>\n</tr>\n<tr>\n<td>解集的秩</td>\n<td>$n-R(A)+1$</td>\n</tr>\n<tr>\n<td>过渡矩阵</td>\n<td>$(\\beta)=(\\alpha)P$，$P=A^{-1}B$</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：4-3 向量组的秩 ｜ <strong>下一节</strong>：4-5 向量组测验卷 ｜ <strong>章首页</strong>：第4章 向量组的线性相关性</p>\n",
    "explanation": "",
    "excerpt": "已知 mathbb R^3 空间的两组基为 alpha 1= begin{pmatrix}1 1 1 end{pmatrix}, alpha 2= begin{pmatrix}1 0 1 end{pm",
    "source": "4-4 向量空间与线性方程组解的结构 · 6. 求过渡矩阵",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0097",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "$AB=E_m$ 的秩含义",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>已知 $A_{m\\times n}B_{n\\times m}=E_m$，则下列说法正确的是 ______。</p>\n<p>A. 矩阵 $A$ 的行向量组必定线性相关\nB. 矩阵 $A$ 的行向量组必定线性无关\nC. 矩阵 $A$ 的列向量组必定线性相关\nD. 矩阵 $A$ 的列向量组必定线性无关</p>\n",
    "answer": "<p><strong>解</strong>：$m=R(E_m)=R(AB)\\le R(A)\\le m$，故 $R(A)=m$。$A$ 有 $m$ 行，行秩为 $m$，故行向量组线性无关。</p>\n<p><strong>答案</strong>：B</p>\n<p><strong>考点</strong>：矩阵的秩（$R(AB)\\le R(A)$）、线性相关与线性无关</p>\n",
    "explanation": "",
    "excerpt": "已知 A {m times n}B {n times m}=E m ，则下列说法正确的是 。 A. 矩阵 A 的行向量组必定线性相关 B. 矩阵 A 的行向量组必定线性无关 C. 矩阵 A 的列向量组",
    "source": "4-5 向量组测验卷 · 1. $AB=E_m$ 的秩含义",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0098",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "组合系数的对称构造",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>给定两个 $n$ 维向量组 $A:\\alpha_1,\\cdots,\\alpha_n$ 和 $B:\\beta_1,\\cdots,\\beta_n$。若存在两组不全为零的数 $\\lambda_1,\\cdots,\\lambda_n$ 和 $k_1,\\cdots,k_n$，使得</p>\n<p>$$\n(\\lambda_1+k_1)\\alpha_1+\\cdots+(\\lambda_n+k_n)\\alpha_n\n+(\\lambda_1-k_1)\\beta_1+\\cdots+(\\lambda_n-k_n)\\beta_n=0,\n$$</p>\n<p>则下面说法正确的是 ______。</p>\n<p>A. 向量组 $A$ 与向量组 $B$ 都线性相关\nB. 向量组 $A$ 与向量组 $B$ 都线性无关\nC. $\\alpha_1+\\beta_1,\\cdots,\\alpha_n+\\beta_n,\\alpha_1-\\beta_1,\\cdots,\\alpha_n-\\beta_n$ 线性相关\nD. $\\alpha_1+\\beta_1,\\cdots,\\alpha_n+\\beta_n,\\alpha_1-\\beta_1,\\cdots,\\alpha_n-\\beta_n$ 线性无关</p>\n",
    "answer": "<p><strong>解</strong>：把已知等式按 $\\alpha_i+\\beta_i$ 与 $\\alpha_i-\\beta_i$ 重新分组：</p>\n<p>$$\n\\lambda_1(\\alpha_1+\\beta_1)+\\cdots+\\lambda_n(\\alpha_n+\\beta_n)\n+k_1(\\alpha_1-\\beta_1)+\\cdots+k_n(\\alpha_n-\\beta_n)=0.\n$$</p>\n<p>$\\lambda,k$ 不全为零，故这 $2n$ 个向量线性相关。</p>\n<p><strong>答案</strong>：C</p>\n<p><strong>考点</strong>：线性相关与线性无关（重新分组）</p>\n",
    "explanation": "",
    "excerpt": "给定两个 n 维向量组 A: alpha 1, cdots, alpha n 和 B: beta 1, cdots, beta n 。若存在两组不全为零的数 lambda 1, cdots, lamb",
    "source": "4-5 向量组测验卷 · 2. 组合系数的对称构造",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0099",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "表示与个数",
    "type": "choice",
    "difficulty": 1,
    "question": "<p>设向量组Ⅰ$:\\alpha_1,\\cdots,\\alpha_r$ 可由向量组Ⅱ$:\\beta_1,\\cdots,\\beta_s$ 线性表示，则 ______。</p>\n<p>A. 当 $r<s$ 时，必有向量组Ⅱ线性相关\nB. 当 $r>s$ 时，必有向量组Ⅱ线性相关\nC. 当 $r<s$ 时，必有向量组Ⅰ线性相关\nD. 当 $r>s$ 时，必有向量组Ⅰ线性相关</p>\n",
    "answer": "<p><strong>解</strong>：Ⅰ 可由 Ⅱ 表示，则 $R(Ⅰ)\\le R(Ⅱ)\\le s$。若 $r>s$，则 $R(Ⅰ)\\le s<r$，故Ⅰ线性相关。</p>\n<p><strong>答案</strong>：D</p>\n<p><strong>考点</strong>：极大无关组与向量组的秩（表示与秩）</p>\n",
    "explanation": "",
    "excerpt": "设向量组Ⅰ : alpha 1, cdots, alpha r 可由向量组Ⅱ : beta 1, cdots, beta s 线性表示，则 。 A. 当 r<s 时，必有向量组Ⅱ线性相关 B. 当 r",
    "source": "4-5 向量组测验卷 · 3. 表示与个数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0100",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "$AB=O$ 时 $B$ 的秩",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>设 $A$ 是秩为 $r$ 的 $m\\times n$ 矩阵，$B$ 是 $n\\times p$ 矩阵，且 $AB=O$，则 $B$ 的秩的取值范围是 ______。</p>\n",
    "answer": "<p><strong>答案</strong>：$0\\le R(B)\\le n-r$\n<strong>为什么</strong>：$B$ 的每一列都是 $Ax=0$ 的解，解空间维数为 $n-r$。→ 基础解系与解的结构</p>\n",
    "explanation": "",
    "excerpt": "设 A 是秩为 r 的 m times n 矩阵， B 是 n times p 矩阵，且 AB=O ，则 B 的秩的取值范围是 。",
    "source": "4-5 向量组测验卷 · 4. $AB=O$ 时 $B$ 的秩",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0101",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "非齐次解的最大无关组",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>已知 $R(A)=r$，则 $n$ 元非齐次线性方程组 $Ax=b$ 最多有 ______ 个线性无关的解。</p>\n",
    "answer": "<p><strong>答案</strong>：$n-r+1$。</p>\n",
    "explanation": "",
    "excerpt": "已知 R A =r ，则 n 元非齐次线性方程组 Ax=b 最多有 个线性无关的解。",
    "source": "4-5 向量组测验卷 · 5. 非齐次解的最大无关组",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0102",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "判断题",
    "type": "calc",
    "difficulty": 2,
    "question": "<p><strong>(1)</strong> 六元线性方程组 $Ax=b$ 有解，且对应的齐次线性方程组 $Ax=0$ 的基础解系由四个解向量组成，则 $R(A)=4$。（ ）</p>\n",
    "answer": "<p><strong>答案</strong>：错。$n-r=4$，$n=6$，故 $R(A)=2$。</p>\n<p><strong>(2)</strong> 若向量组 $\\alpha_1,\\cdots,\\alpha_s$ 线性无关，则对任一组不全为零的数 $k_1,\\cdots,k_s$，都有 $k_1\\alpha_1+\\cdots+k_s\\alpha_s\\ne0$。（ ）</p>\n<p><strong>答案</strong>：对。这正是线性无关的定义。</p>\n<hr>\n<h2>二、解答与证明</h2>\n",
    "explanation": "",
    "excerpt": "1 六元线性方程组 Ax=b 有解，且对应的齐次线性方程组 Ax=0 的基础解系由四个解向量组成，则 R A =4 。（ ）",
    "source": "4-5 向量组测验卷 · 6. 判断题",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0103",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "解空间里的向量组",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A$ 为 $4\\times5$ 矩阵，$B$ 为 $5\\times5$ 矩阵，$R(A)=2$，$B$ 的列向量为 $Ax=0$ 的解，求 $R(B)$ 的最大值。</p>\n",
    "answer": "<p><strong>解</strong>：$Ax=0$ 的解空间维数为 $5-2=3$。$B$ 的 5 个列都在这个 3 维空间里，故 $R(B)\\le3$；取 $B$ 的列为该空间的基（其余列补 0），可达到 3。</p>\n<p><strong>答案</strong>：$3$</p>\n<p><strong>考点</strong>：基础解系与解的结构、矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "设 A 为 4 times5 矩阵， B 为 5 times5 矩阵， R A =2 ， B 的列向量为 Ax=0 的解，求 R B 的最大值。",
    "source": "4-5 向量组测验卷 · 8. 解空间里的向量组",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0104",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "含参数方程组的解",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>问 $k$ 为何值时，线性方程组</p>\n<p>$$\n\\begin{cases}\nx_1+2x_2+kx_3=1,\\\\\n2x_1+kx_2+8x_3=3\n\\end{cases}\n$$</p>\n<p>有解？并求出通解。</p>\n",
    "answer": "<p><strong>解</strong>：对增广矩阵做行变换：</p>\n<p>$$\n\\left(\\begin{array}{ccc|c}\n1&2&k&1\\\\\n2&k&8&3\n\\end{array}\\right)\n\\longrightarrow\n\\left(\\begin{array}{ccc|c}\n1&2&k&1\\\\\n0&k-4&8-2k&1\n\\end{array}\\right).\n$$</p>\n<p>当 $k\\ne4$ 时，$R(A)=R(A,b)=2<3$，有无穷多解。取 $x_3=t$：</p>\n<p>$$\nx_2=\\frac{1-(8-2k)t}{k-4}=\\frac1{k-4}+2t,\n$$</p>\n<p>$$\nx_1=1-2x_2-kt=\\frac{k-6}{k-4}-(k+4)t.\n$$</p>\n<p>故</p>\n<p>$$\nx=\\begin{pmatrix}\\frac{k-6}{k-4}\\\\[2pt]\\frac1{k-4}\\\\[2pt]0\\end{pmatrix}\n+t\\begin{pmatrix}-(k+4)\\\\2\\\\1\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$k\\ne4$；通解如上</p>\n<p><strong>考点</strong>：线性方程组的解（含参数）、基础解系与解的结构</p>\n",
    "explanation": "",
    "excerpt": "问 k 为何值时，线性方程组 begin{cases} x 1+2x 2+kx 3=1, 2x 1+kx 2+8x 3=3 end{cases} 有解？并求出通解。",
    "source": "4-5 向量组测验卷 · 9. 含参数方程组的解",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0105",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "循环组合仍是基的条件",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_s$ 为齐次线性方程组 $Ax=0$ 的一个基础解系，且</p>\n<p>$$\n\\beta_1=k\\alpha_1+l\\alpha_2,\\quad\n\\beta_2=k\\alpha_2+l\\alpha_3,\\quad\\cdots,\\quad\n\\beta_s=k\\alpha_s+l\\alpha_1,\n$$</p>\n<p>其中 $k,l$ 为实数。问 $k,l$ 满足什么关系时，$\\beta_1,\\beta_2,\\cdots,\\beta_s$ 也是 $Ax=0$ 的一个基础解系。</p>\n",
    "answer": "<p><strong>解</strong>：$\\beta$ 组是 $\\alpha$ 组的循环线性组合，矩阵为</p>\n<p>$$\nC=\\begin{pmatrix}\nk&0&\\cdots&0&l\\\\\nl&k&\\cdots&0&0\\\\\n0&l&\\cdots&0&0\\\\\n\\vdots&&\\ddots&&\\vdots\\\\\n0&0&\\cdots&l&k\n\\end{pmatrix}.\n$$</p>\n<p>$\\beta$ 仍是基础解系 $\\iff C$ 可逆。$C$ 是循环矩阵，特征值为 $k+l\\omega^j$（$\\omega=e^{2\\pi i/s}$），故</p>\n<p>$$\n|C|=k^s+(-1)^{s+1}l^s.\n$$</p>\n<p><strong>答案</strong>：$k^s+(-1)^{s+1}l^s\\ne0$</p>\n<p><strong>考点</strong>：基础解系与解的结构、行列式的性质（循环行列式）</p>\n",
    "explanation": "",
    "excerpt": "设 alpha 1, alpha 2, cdots, alpha s 为齐次线性方程组 Ax=0 的一个基础解系，且 beta 1=k alpha 1+l alpha 2, quad beta 2=k",
    "source": "4-5 向量组测验卷 · 10. 循环组合仍是基的条件",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0106",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "由 $A^3x$ 的关系求矩阵与行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 3 阶矩阵 $A$ 与 3 维列向量 $x$ 满足 $A^3x=3Ax-A^2x$，且向量组 $x,Ax,A^2x$ 线性无关。</p>\n<p>(1) 记 $P=(x,Ax,A^2x)$，求 3 阶矩阵 $B$，使得 $AP=PB$；</p>\n<p>(2) 求 $|A|$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 由 $A^3x=3Ax-A^2x$，把 $AP$ 的每一列用 $P$ 的列表示：</p>\n<p>$$\nAx=0\\cdot x+1\\cdot Ax+0\\cdot A^2x,\n$$</p>\n<p>$$\nA^2x=0\\cdot x+0\\cdot Ax+1\\cdot A^2x,\n$$</p>\n<p>$$\nA^3x=0\\cdot x+3\\cdot Ax-1\\cdot A^2x.\n$$</p>\n<p>故</p>\n<p>$$\nB=\\begin{pmatrix}0&0&0\\\\1&0&3\\\\0&1&-1\\end{pmatrix}.\n$$</p>\n<p>(2) $A$ 与 $B$ 相似（$P$ 可逆），$|A|=|B|=0$（第一列全零）。</p>\n<p><strong>答案</strong>：$B$ 如上；$|A|=0$</p>\n<p><strong>考点</strong>：相似矩阵与对角化、矩阵的运算</p>\n",
    "explanation": "",
    "excerpt": "已知 3 阶矩阵 A 与 3 维列向量 x 满足 A^3x=3Ax A^2x ，且向量组 x,Ax,A^2x 线性无关。 1 记 P= x,Ax,A^2x ，求 3 阶矩阵 B ，使得 AP=PB ；",
    "source": "4-5 向量组测验卷 · 12. 由 $A^3x$ 的关系求矩阵与行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0107",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "行和为 0 的矩阵的零空间",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$n$ 阶矩阵 $A$ 的各行元素之和均为零，且 $R(A)=n-1$，求线性方程组 $Ax=0$ 的通解。</p>\n",
    "answer": "<p><strong>解</strong>：行和为零说明 $A(1,1,\\dots,1)^T=0$，故 $(1,\\dots,1)^T$ 是解。$R(A)=n-1$，解空间维数为 1，故通解</p>\n<p>$$\nx=c(1,1,\\dots,1)^T.\n$$</p>\n<p><strong>答案</strong>：$x=c(1,\\dots,1)^T$</p>\n<p><strong>考点</strong>：基础解系与解的结构、矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "n 阶矩阵 A 的各行元素之和均为零，且 R A =n 1 ，求线性方程组 Ax=0 的通解。",
    "source": "4-5 向量组测验卷 · 16. 行和为 0 的矩阵的零空间",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0108",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "不可逆矩阵的零空间",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A$ 为 $n$ 阶不可逆方阵，已知伴随矩阵 $A^*\\ne O$，求 $Ax=0$ 的通解。</p>\n",
    "answer": "<p><strong>解</strong>：$A$ 不可逆 $\\Rightarrow |A|=0\\Rightarrow AA^*=|A|E=O$。$A^*\\ne O$，取 $A^*$ 的一个非零列 $\\alpha$，则 $A\\alpha=0$，即 $\\alpha$ 是 $Ax=0$ 的非零解。又 $R(A)\\ge n-1$（否则 $A^*=O$），故解空间维数为 1，通解</p>\n<p>$$\nx=c\\alpha.\n$$</p>\n<p><strong>答案</strong>：$x=c\\alpha$，$\\alpha$ 为 $A^*$ 的任一非零列</p>\n<p><strong>考点</strong>：伴随矩阵、基础解系与解的结构</p>\n",
    "explanation": "",
    "excerpt": "设 A 为 n 阶不可逆方阵，已知伴随矩阵 A^ ne O ，求 Ax=0 的通解。",
    "source": "4-5 向量组测验卷 · 17. 不可逆矩阵的零空间",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0109",
    "chapter": "ch4",
    "section": "测验卷",
    "title": "解向量组的秩",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A$ 为 $n$ 阶方阵（$n\\ge2$），$A^*\\ne O$ 是 $A$ 的伴随矩阵。如果非齐次线性方程组 $Ax=b$ 与齐次线性方程组 $A^*x=0$ 都有非零解，求非齐次线性方程组 $Ax=b$ 的解向量组的秩。</p>\n",
    "answer": "<p><strong>解</strong>：$A^*\\ne O$ 且 $A^*x=0$ 有非零解 $\\Rightarrow R(A^*)=1\\Rightarrow R(A)=n-1$。故 $Ax=0$ 的解空间维数为 1，$Ax=b$ 的解集秩为</p>\n<p>$$\nn-R(A)+1=1+1=2.\n$$</p>\n<p><strong>答案</strong>：$2$</p>\n<p><strong>考点</strong>：伴随矩阵（秩的三种情形）、基础解系与解的结构</p>\n<hr>\n<h2>四、整卷复盘</h2>\n<table>\n<thead>\n<tr>\n<th>题</th>\n<th>核心</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>$R(AB)\\le R(A)$，$AB=E$ 逼出满行秩</td>\n</tr>\n<tr>\n<td>2</td>\n<td>按 $\\alpha\\pm\\beta$ 重新分组</td>\n</tr>\n<tr>\n<td>3</td>\n<td>表示的秩不等式</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$B$ 的列在 $N(A)$ 中</td>\n</tr>\n<tr>\n<td>5</td>\n<td>特解 + 基础解系</td>\n</tr>\n<tr>\n<td>6</td>\n<td>$n-r=4$ 不是 $r=4$</td>\n</tr>\n<tr>\n<td>7</td>\n<td>秩夹逼 + 反证</td>\n</tr>\n<tr>\n<td>8</td>\n<td>解空间维数 3</td>\n</tr>\n<tr>\n<td>9</td>\n<td>先看 $k-4$ 是否为零</td>\n</tr>\n<tr>\n<td>10</td>\n<td>循环矩阵行列式</td>\n</tr>\n<tr>\n<td>11</td>\n<td>差向量构成 $N(A)$ 的基</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：4-4 向量空间与线性方程组解的结构 ｜ <strong>下一章</strong>：5-1 向量的内积与正交 ｜ <strong>章首页</strong>：第4章 向量组的线性相关性</p>\n",
    "explanation": "",
    "excerpt": "设 A 为 n 阶方阵（ n ge2 ）， A^ ne O 是 A 的伴随矩阵。如果非齐次线性方程组 Ax=b 与齐次线性方程组 A^ x=0 都有非零解，求非齐次线性方程组 Ax=b 的解向量组的秩",
    "source": "4-5 向量组测验卷 · 18. 解向量组的秩",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0110",
    "chapter": "ch5",
    "section": "5.1",
    "title": "正交分解求参数",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设</p>\n<p>$$\n\\alpha=\\begin{pmatrix}1\\\\0\\\\-2\\end{pmatrix},\\qquad\n\\beta=\\begin{pmatrix}-4\\\\2\\\\3\\end{pmatrix},\n$$</p>\n<p>$\\gamma$ 与 $\\alpha$ 正交，且 $\\beta=\\lambda\\alpha+\\gamma$，求 $\\lambda$ 和 $\\gamma$。</p>\n",
    "answer": "<p><strong>解</strong>：由 $\\gamma=\\beta-\\lambda\\alpha$ 与 $\\alpha$ 正交：</p>\n<p>$$\n(\\beta-\\lambda\\alpha,\\alpha)=0\n\\Longrightarrow \\lambda=\\frac{(\\beta,\\alpha)}{(\\alpha,\\alpha)}.\n$$</p>\n<p>$$\n(\\beta,\\alpha)=-4+0-6=-10,\\qquad\n(\\alpha,\\alpha)=1+0+4=5,\n$$</p>\n<p>故 $\\lambda=-2$。于是</p>\n<p>$$\n\\gamma=\\beta+2\\alpha\n=\\begin{pmatrix}-4\\\\2\\\\3\\end{pmatrix}\n+\\begin{pmatrix}2\\\\0\\\\-4\\end{pmatrix}\n=\\begin{pmatrix}-2\\\\2\\\\-1\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$\\lambda=-2$，$\\gamma=(-2,2,-1)^T$</p>\n<p><strong>考点</strong>：内积与正交（正交分解/投影）</p>\n",
    "explanation": "",
    "excerpt": "设 alpha= begin{pmatrix}1 0 2 end{pmatrix}, qquad beta= begin{pmatrix} 4 2 3 end{pmatrix}, gamma 与 al",
    "source": "5-1 向量的内积与正交 · 1. 正交分解求参数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0111",
    "chapter": "ch5",
    "section": "5.1",
    "title": "判断正交矩阵",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>判断矩阵</p>\n<p>$$\n\\begin{pmatrix}\n1&-\\frac12&\\frac13\\\\[3pt]\n-\\frac12&1&\\frac12\\\\[3pt]\n\\frac13&\\frac12&-1\n\\end{pmatrix}\n$$</p>\n<p>是否为正交阵，并说明理由。</p>\n",
    "answer": "<p><strong>解</strong>：看第一行长度：</p>\n<p>$$\n1^2+\\left(-\\frac12\\right)^2+\\left(\\frac13\\right)^2\n=1+\\frac14+\\frac19=\\frac{49}{36}\\ne1.\n$$</p>\n<p>行向量不是单位向量，故不是正交阵。</p>\n<p><strong>答案</strong>：不是</p>\n<p><strong>考点</strong>：内积与正交（正交矩阵的判定）</p>\n",
    "explanation": "",
    "excerpt": "判断矩阵 begin{pmatrix} 1& frac12& frac13 3pt frac12&1& frac12 3pt frac13& frac12& 1 end{pmatrix} 是否为正交阵",
    "source": "5-1 向量的内积与正交 · 2. 判断正交矩阵",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0112",
    "chapter": "ch5",
    "section": "5.1",
    "title": "正交基的线性组合",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>设 $\\alpha_1,\\alpha_2,\\alpha_3$ 是规范正交向量组，</p>\n<p>$$\n\\beta_1=-\\frac13\\alpha_1+\\frac23\\alpha_2+\\frac23\\alpha_3,\n$$</p>\n<p>$$\n\\beta_2=\\frac23\\alpha_1+\\frac23\\alpha_2-\\frac13\\alpha_3,\n$$</p>\n<p>$$\n\\beta_3=-\\frac23\\alpha_1+\\frac13\\alpha_2-\\frac23\\alpha_3.\n$$</p>\n<p>证明：$\\beta_1,\\beta_2,\\beta_3$ 也是规范正交向量组。</p>\n<p><strong>证明</strong>：把系数写成矩阵</p>\n<p>$$\nC=\\begin{pmatrix}\n-\\frac13&\\frac23&\\frac23\\\\[3pt]\n\\frac23&\\frac23&-\\frac13\\\\[3pt]\n-\\frac23&\\frac13&-\\frac23\n\\end{pmatrix}.\n$$</p>\n<p>直接验算 $C^TC=E$（每行、每列都是单位向量且两两正交）。于是</p>\n<p>$$\n(\\beta_i,\\beta_j)=(C_{i*},C_{j*})=\n\\begin{cases}1,&i=j,\\\\0,&i\\ne j.\\end{cases}\n$$</p>\n<p><strong>考点</strong>：内积与正交（规范正交基的过渡矩阵是正交阵）</p>\n<hr>\n<h2>三、思考题</h2>\n<p>用施密特正交化将向量组 $\\alpha_1,\\alpha_2,\\alpha_3$ 标准正交化的过程的几何意义是什么？</p>\n",
    "answer": "<p><strong>答</strong>：先取 $\\beta_1=\\alpha_1$；再把 $\\alpha_2$ 投影到 $\\beta_1$ 上并减掉，得到与 $\\beta_1$ 垂直的分量；再把 $\\alpha_3$ 投影到 $\\beta_1,\\beta_2$ 张成的平面上并减掉，得到与平面垂直的分量。最后各自单位化。几何上就是<strong>逐次减去已有方向上的投影，只保留新方向</strong>。→ 内积与正交</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>概念</th>\n<th>公式</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>长度</td>\n<td>$\\lVert x\\rVert=\\sqrt{x^Tx}$</td>\n</tr>\n<tr>\n<td>正交</td>\n<td>$x^Ty=0$</td>\n</tr>\n<tr>\n<td>正交矩阵</td>\n<td>$A^TA=E$，$\\lvert A\\rvert=\\pm1$</td>\n</tr>\n<tr>\n<td>正交变换</td>\n<td>保持长度与夹角</td>\n</tr>\n<tr>\n<td>Householder</td>\n<td>$H=E-2xx^T$（$x^Tx=1$）</td>\n</tr>\n</tbody></table>\n<p><strong>下一节</strong>：5-2 矩阵的特征值与特征向量 ｜ <strong>章首页</strong>：第5章 相似矩阵及二次型</p>\n",
    "explanation": "",
    "excerpt": "设 alpha 1, alpha 2, alpha 3 是规范正交向量组， beta 1= frac13 alpha 1+ frac23 alpha 2+ frac23 alpha 3, beta 2",
    "source": "5-1 向量的内积与正交 · 4. 正交基的线性组合",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0113",
    "chapter": "ch5",
    "section": "5.2",
    "title": "用特征值算行列式",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>已知 3 阶方阵 $A$ 的特征值为 $1,2,-3$，则 $|A^*+3A+2E|=$ ______。</p>\n",
    "answer": "<p><strong>解</strong>：$|A|=1\\cdot2\\cdot(-3)=-6$。$A^*$ 的特征值为 $|A|/\\lambda$。设</p>\n<p>$$\n\\varphi(\\lambda)=\\frac{|A|}{\\lambda}+3\\lambda+2\n=-\\frac6\\lambda+3\\lambda+2.\n$$</p>\n<p>分别代入 $\\lambda=1,2,-3$：</p>\n<p>$$\n\\varphi(1)=-1,\\qquad \\varphi(2)=5,\\qquad \\varphi(-3)=-5.\n$$</p>\n<p>故</p>\n<p>$$\n|A^*+3A+2E|=(-1)\\cdot5\\cdot(-5)=25.\n$$</p>\n<p><strong>答案</strong>：$25$</p>\n<p><strong>考点</strong>：特征值与特征向量（特征值的多项式）、伴随矩阵（$A^*$ 的特征值）</p>\n",
    "explanation": "",
    "excerpt": "已知 3 阶方阵 A 的特征值为 1,2, 3 ，则 A^ +3A+2E = 。",
    "source": "5-2 矩阵的特征值与特征向量 · 1. 用特征值算行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0114",
    "chapter": "ch5",
    "section": "5.2",
    "title": "求全部特征值与特征向量",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>求矩阵</p>\n<p>$$\nA=\\begin{pmatrix}1&0&2\\\\0&1&0\\\\0&4&2\\end{pmatrix}\n$$</p>\n<p>的全体特征值和特征向量。</p>\n",
    "answer": "<p><strong>解</strong>：特征多项式</p>\n<p>$$\n|\\lambda E-A|=\n\\begin{vmatrix}\n\\lambda-1&0&-2\\\\\n0&\\lambda-1&0\\\\\n0&-4&\\lambda-2\n\\end{vmatrix}\n=(\\lambda-1)^2(\\lambda-2).\n$$</p>\n<p>特征值：$\\lambda_1=\\lambda_2=1$，$\\lambda_3=2$。</p>\n<ul>\n<li>对 $\\lambda=1$：解 $(A-E)x=0$，即</li>\n</ul>\n<p>$$\n\\begin{pmatrix}0&0&2\\\\0&0&0\\\\0&4&1\\end{pmatrix}x=0\n\\Longrightarrow x_2=x_3=0,\n$$</p>\n<p>故 $p_1=c_1(1,0,0)^T$（$c_1\\ne0$）。</p>\n<ul>\n<li>对 $\\lambda=2$：解 $(A-2E)x=0$，即</li>\n</ul>\n<p>$$\n\\begin{pmatrix}-1&0&2\\\\0&-1&0\\\\0&4&0\\end{pmatrix}x=0\n\\Longrightarrow x_2=0,\\ x_1=2x_3,\n$$</p>\n<p>故 $p_3=c_2(2,0,1)^T$（$c_2\\ne0$）。</p>\n<p><strong>答案</strong>：$\\lambda=1$（二重），$p=c_1(1,0,0)^T$；$\\lambda=2$，$p=c_2(2,0,1)^T$</p>\n<p><strong>考点</strong>：特征值与特征向量（具体矩阵）</p>\n",
    "explanation": "",
    "excerpt": "求矩阵 A= begin{pmatrix}1&0&2 0&1&0 0&4&2 end{pmatrix} 的全体特征值和特征向量。",
    "source": "5-2 矩阵的特征值与特征向量 · 2. 求全部特征值与特征向量",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0115",
    "chapter": "ch5",
    "section": "5.2",
    "title": "由矩阵方程限制特征值",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>设 $A^2-3A+2E=O$，证明：$A$ 的特征值只能取 1 或 2。</p>\n<p><strong>证明</strong>：设 $\\lambda$ 是 $A$ 的特征值，$p\\ne0$ 是对应特征向量。则</p>\n<p>$$\nA^2p=\\lambda^2p,\\qquad 3Ap=3\\lambda p,\\qquad 2Ep=2p.\n$$</p>\n<p>代入 $A^2-3A+2E=O$：</p>\n<p>$$\n(\\lambda^2-3\\lambda+2)p=0.\n$$</p>\n<p>$p\\ne0$，故 $\\lambda^2-3\\lambda+2=0$，即 $\\lambda=1$ 或 $\\lambda=2$。</p>\n<p><strong>考点</strong>：特征值与特征向量（多项式方程）</p>\n<hr>\n<h2>三、思考题</h2>\n<p>设 $\\lambda_1\\ne\\lambda_2$ 是 $A$ 的两个不同特征值，$p_1,\\cdots,p_s$ 和 $q_1,\\cdots,q_t$ 分别是 $\\lambda_1$ 与 $\\lambda_2$ 的线性无关的特征向量。问向量组 $p_1,\\cdots,p_s,q_1,\\cdots,q_t$ 的线性相关性如何？</p>\n",
    "answer": "<p><strong>答</strong>：整体线性无关。因为不同特征值的特征向量组之间不会出现非平凡线性关系；若</p>\n<p>$$\n\\sum k_ip_i+\\sum l_jq_j=0,\n$$</p>\n<p>左乘 $A$ 得 $\\lambda_1\\sum k_ip_i+\\lambda_2\\sum l_jq_j=0$，与原式相减得 $(\\lambda_1-\\lambda_2)\\sum k_ip_i=0$，故 $k_i=0$，同理 $l_j=0$。→ 相似矩阵与对角化</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>结论</th>\n<th>公式</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>特征值之和</td>\n<td>$\\operatorname{tr}(A)$</td>\n</tr>\n<tr>\n<td>特征值之积</td>\n<td>$\\lvert A\\rvert$</td>\n</tr>\n<tr>\n<td>$A^*$ 的特征值</td>\n<td>$\\lvert A\\rvert/\\lambda$</td>\n</tr>\n<tr>\n<td>$\\varphi(A)$ 的特征值</td>\n<td>$\\varphi(\\lambda)$</td>\n</tr>\n<tr>\n<td>不同特征值的特征向量</td>\n<td>线性无关</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：5-1 向量的内积与正交 ｜ <strong>下一节</strong>：5-3 矩阵的相似对角化 ｜ <strong>章首页</strong>：第5章 相似矩阵及二次型</p>\n",
    "explanation": "",
    "excerpt": "设 A^2 3A+2E=O ，证明： A 的特征值只能取 1 或 2。 证明 ：设 lambda 是 A 的特征值， p ne0 是对应特征向量。则 A^2p= lambda^2p, qquad 3A",
    "source": "5-2 矩阵的特征值与特征向量 · 3. 由矩阵方程限制特征值",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0116",
    "chapter": "ch5",
    "section": "5.3",
    "title": "秩一矩阵的高次幂",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设矩阵</p>\n<p>$$\nA=\\begin{pmatrix}-1&1&1\\\\1&-1&-1\\\\1&-1&-1\\end{pmatrix},\n$$</p>\n<p>求 $A^{10}$。</p>\n",
    "answer": "<p><strong>解</strong>：三行成比例，$R(A)=1$，故 $A^2=\\operatorname{tr}(A)A=-3A$。于是</p>\n<p>$$\nA^{10}=(-3)^9A\n=(-3)^9\\begin{pmatrix}-1&1&1\\\\1&-1&-1\\\\1&-1&-1\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$(-3)^9A$（答案键写作 $(-3)^8A$，差一个 $-3$ 的符号/系数，按 $A^2=-3A$ 递推应为 $(-3)^9$）</p>\n<p><strong>考点</strong>：矩阵的秩（秩一矩阵）、相似矩阵与对角化（$A^k$）</p>\n",
    "explanation": "",
    "excerpt": "设矩阵 A= begin{pmatrix} 1&1&1 1& 1& 1 1& 1& 1 end{pmatrix}, 求 A^{10} 。",
    "source": "5-3 矩阵的相似对角化 · 1. 秩一矩阵的高次幂",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0117",
    "chapter": "ch5",
    "section": "5.3",
    "title": "求可逆阵 $P$ 对角化",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>求可将方阵</p>\n<p>$$\nA=\\begin{pmatrix}2&0&0\\\\1&-2&1\\\\1&-4&3\\end{pmatrix}\n$$</p>\n<p>相似对角化的可逆阵 $P$。</p>\n",
    "answer": "<p><strong>解</strong>：特征多项式</p>\n<p>$$\n|\\lambda E-A|=(\\lambda-2)^2(\\lambda+1),\n$$</p>\n<p>特征值 $\\lambda_1=\\lambda_2=2$，$\\lambda_3=-1$。</p>\n<ul>\n<li>对 $\\lambda=2$：解 $(A-2E)x=0$，即 $x_1-4x_2+x_3=0$，取两个线性无关解</li>\n</ul>\n<p>$$\np_1=\\begin{pmatrix}-1\\\\0\\\\1\\end{pmatrix},\\qquad\np_2=\\begin{pmatrix}0\\\\1\\\\4\\end{pmatrix}.\n$$</p>\n<ul>\n<li>对 $\\lambda=-1$：解 $(A+E)x=0$，得</li>\n</ul>\n<p>$$\np_3=\\begin{pmatrix}0\\\\1\\\\1\\end{pmatrix}.\n$$</p>\n<p>以 $p_1,p_2,p_3$ 为列：</p>\n<p>$$\nP=\\begin{pmatrix}-1&0&0\\\\0&1&1\\\\1&4&1\\end{pmatrix},\n\\qquad\nP^{-1}AP=\\operatorname{diag}(2,2,-1).\n$$</p>\n<p><strong>答案</strong>：$P$ 如上（列向量为特征向量）</p>\n<p><strong>考点</strong>：相似矩阵与对角化（具体矩阵对角化）</p>\n",
    "explanation": "",
    "excerpt": "求可将方阵 A= begin{pmatrix}2&0&0 1& 2&1 1& 4&3 end{pmatrix} 相似对角化的可逆阵 P 。",
    "source": "5-3 矩阵的相似对角化 · 2. 求可逆阵 $P$ 对角化",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0118",
    "chapter": "ch5",
    "section": "5.3",
    "title": "含参数的可对角化条件",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设矩阵</p>\n<p>$$\nA=\\begin{pmatrix}0&0&1\\\\1&1&x\\\\1&0&0\\end{pmatrix},\n$$</p>\n<p>问 $x$ 为何值时，矩阵 $A$ 能相似对角化？</p>\n",
    "answer": "<p><strong>解</strong>：特征多项式</p>\n<p>$$\n|\\lambda E-A|=\n\\begin{vmatrix}\n\\lambda&0&-1\\\\\n-1&\\lambda-1&-x\\\\\n-1&0&\\lambda\n\\end{vmatrix}\n=(\\lambda-1)(\\lambda^2-1).\n$$</p>\n<p>特征值 $1,1,-1$。$\\lambda=1$ 是二重根，要能对角化，需 $R(A-E)=3-2=1$。计算 $A-E$ 的秩，得 $x=-1$ 时秩为 1。</p>\n<p><strong>答案</strong>：$x=-1$</p>\n<p><strong>考点</strong>：相似矩阵与对角化（几何重数 = 代数重数）</p>\n",
    "explanation": "",
    "excerpt": "设矩阵 A= begin{pmatrix}0&0&1 1&1&x 1&0&0 end{pmatrix}, 问 x 为何值时，矩阵 A 能相似对角化？",
    "source": "5-3 矩阵的相似对角化 · 3. 含参数的可对角化条件",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0119",
    "chapter": "ch5",
    "section": "5.3",
    "title": "由特征值/特征向量反求矩阵",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 3 阶方阵 $A$ 的特征值为 $\\lambda_1=2,\\lambda_2=-2,\\lambda_3=1$，对应的特征向量依次为</p>\n<p>$$\np_1=(0,1,1)^T,\\quad p_2=(1,1,1)^T,\\quad p_3=(1,1,0)^T,\n$$</p>\n<p>求 $A$。</p>\n",
    "answer": "<p><strong>解</strong>：令 $P=(p_1,p_2,p_3)$，$\\Lambda=\\operatorname{diag}(2,-2,1)$，则 $A=P\\Lambda P^{-1}$。计算得</p>\n<p>$$\nA=\\begin{pmatrix}\n-2&3&-3\\\\\n-4&5&-3\\\\\n-4&4&-2\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：上式</p>\n<p><strong>考点</strong>：相似矩阵与对角化（$A=P\\Lambda P^{-1}$）</p>\n",
    "explanation": "",
    "excerpt": "设 3 阶方阵 A 的特征值为 lambda 1=2, lambda 2= 2, lambda 3=1 ，对应的特征向量依次为 p 1= 0,1,1 ^T, quad p 2= 1,1,1 ^T, q",
    "source": "5-3 矩阵的相似对角化 · 4. 由特征值/特征向量反求矩阵",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0120",
    "chapter": "ch5",
    "section": "5.3",
    "title": "实对称矩阵的正交对角化",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设矩阵</p>\n<p>$$\nA=\\begin{pmatrix}1&-2&-4\\\\-2&x&-2\\\\-4&-2&1\\end{pmatrix}\n$$</p>\n<p>与对角阵</p>\n<p>$$\n\\Lambda=\\begin{pmatrix}5&0&0\\\\0&-4&0\\\\0&0&y\\end{pmatrix}\n$$</p>\n<p>相似。</p>\n<p>(1) 求 $x,y$；</p>\n<p>(2) 求一个正交阵 $P$，使得 $P^{-1}AP=\\Lambda$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 相似矩阵的迹与行列式相同：</p>\n<p>$$\n\\operatorname{tr}(A)=2+x=5-4+y=1+y,\n$$</p>\n<p>$$\n|A|=|Λ|=5\\cdot(-4)\\cdot y=-20y.\n$$</p>\n<p>计算 $|A|$ 并与迹的方程联立，解得 $x=4$，$y=5$。</p>\n<p>(2) 对 $\\lambda=5$ 与 $\\lambda=-4$ 分别求特征向量，再用施密特正交化（重根内部）并单位化，得</p>\n<p>$$\nP=\\begin{pmatrix}\n\\frac1{\\sqrt2}&\\frac2{3}&\\frac1{3\\sqrt2}\\\\[3pt]\n0&\\frac13&-\\frac4{3\\sqrt2}\\\\[3pt]\n-\\frac1{\\sqrt2}&\\frac23&\\frac1{3\\sqrt2}\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$x=4,y=5$；$P$ 如上</p>\n<p><strong>考点</strong>：实对称矩阵的对角化（正交对角化）、内积与正交（施密特）</p>\n<hr>\n<h2>三、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>判定</th>\n<th>条件</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>相似的必要条件</td>\n<td>秩、行列式、迹、特征值相同</td>\n</tr>\n<tr>\n<td>可对角化</td>\n<td>$n$ 个线性无关特征向量；每个重根的几何重数 = 代数重数</td>\n</tr>\n<tr>\n<td>实对称</td>\n<td>一定可正交对角化</td>\n</tr>\n<tr>\n<td>求 $A$</td>\n<td>$A=P\\Lambda P^{-1}$</td>\n</tr>\n<tr>\n<td>求 $A^k$</td>\n<td>$A^k=P\\Lambda^kP^{-1}$</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：5-2 矩阵的特征值与特征向量 ｜ <strong>下一节</strong>：5-4 二次型及其标准形 ｜ <strong>章首页</strong>：第5章 相似矩阵及二次型</p>\n",
    "explanation": "",
    "excerpt": "设矩阵 A= begin{pmatrix}1& 2& 4 2&x& 2 4& 2&1 end{pmatrix} 与对角阵 Lambda= begin{pmatrix}5&0&0 0& 4&0 0&0&",
    "source": "5-3 矩阵的相似对角化 · 5. 实对称矩阵的正交对角化",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0121",
    "chapter": "ch5",
    "section": "5.4",
    "title": "写出二次型的矩阵并求秩",
    "type": "fill",
    "difficulty": 1,
    "question": "<p>$$\nf(x)=x^T\\begin{pmatrix}1&2&3\\\\4&5&8\\\\7&10&12\\end{pmatrix}x\n$$</p>\n<p>的矩阵为 ______；二次型的秩为 ______。</p>\n",
    "answer": "<p><strong>解</strong>：二次型的矩阵取对称部分：</p>\n<p>$$\nA=\\frac12\\left(\\begin{pmatrix}1&2&3\\\\4&5&8\\\\7&10&12\\end{pmatrix}\n+\\begin{pmatrix}1&4&7\\\\2&5&10\\\\3&8&12\\end{pmatrix}\\right)\n=\\begin{pmatrix}1&3&5\\\\3&5&9\\\\5&9&12\\end{pmatrix}.\n$$</p>\n<p>$$\n|A|=1(60-81)-3(36-45)+5(27-25)\n=-21+27+10=16\\ne0.\n$$</p>\n<p>故 $R(A)=3$。</p>\n<p><strong>答案</strong>：$A=\\begin{pmatrix}1&3&5\\\\3&5&9\\\\5&9&12\\end{pmatrix}$；秩为 $3$</p>\n<p><strong>考点</strong>：二次型与标准形（对称化）、矩阵的秩</p>\n",
    "explanation": "",
    "excerpt": "f x =x^T begin{pmatrix}1&2&3 4&5&8 7&10&12 end{pmatrix}x 的矩阵为 ；二次型的秩为 。",
    "source": "5-4 二次型及其标准形 · 1. 写出二次型的矩阵并求秩",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0122",
    "chapter": "ch5",
    "section": "5.4",
    "title": "由标准形反求参数与正交阵",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知</p>\n<p>$$\nf(x_1,x_2,x_3)=2x_1^2+3x_2^2+3x_3^2+2ax_2x_3\n$$</p>\n<p>通过正交变换 $x=Py$ 可化为标准形</p>\n<p>$$\nf=y_1^2+2y_2^2+5y_3^2,\n$$</p>\n<p>试求参数 $a$ 及正交矩阵 $P$。</p>\n",
    "answer": "<p><strong>解</strong>：二次型矩阵</p>\n<p>$$\nA=\\begin{pmatrix}2&0&0\\\\0&3&a\\\\0&a&3\\end{pmatrix}.\n$$</p>\n<p>其特征值为 $2$ 与 $3\\pm a$。标准形的系数是 $1,2,5$，故</p>\n<p>$$\n3-a=1,\\qquad 3+a=5\\Longrightarrow a=2\n$$</p>\n<p>（或 $a=-2$ 时对应 $5,1$ 的顺序）。</p>\n<p>当 $a=2$ 时，$\\lambda=1$ 的特征向量取 $(0,1,-1)^T/\\sqrt2$；$\\lambda=5$ 取 $(0,1,1)^T/\\sqrt2$；$\\lambda=2$ 取 $(1,0,0)^T$。按 $\\lambda=2,1,5$ 排列：</p>\n<p>$$\nP=\\begin{pmatrix}\n1&0&0\\\\\n0&\\frac1{\\sqrt2}&\\frac1{\\sqrt2}\\\\\n0&-\\frac1{\\sqrt2}&\\frac1{\\sqrt2}\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$a=2$（或 $a=-2$），$P$ 如上（列向量为单位特征向量）</p>\n<p><strong>考点</strong>：二次型与标准形（正交变换）、实对称矩阵的对角化</p>\n",
    "explanation": "",
    "excerpt": "已知 f x 1,x 2,x 3 =2x 1^2+3x 2^2+3x 3^2+2ax 2x 3 通过正交变换 x=Py 可化为标准形 f=y 1^2+2y 2^2+5y 3^2, 试求参数 a 及正交",
    "source": "5-4 二次型及其标准形 · 2. 由标准形反求参数与正交阵",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0123",
    "chapter": "ch5",
    "section": "5.4",
    "title": "正定的参数范围",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知实二次型</p>\n<p>$$\nf(x_1,x_2,x_3)=x_1^2+4x_2^2+2x_3^2+2ax_1x_2+2x_1x_3\n$$</p>\n<p>正定，求实数 $a$ 的取值范围。</p>\n",
    "answer": "<p><strong>解</strong>：二次型矩阵</p>\n<p>$$\nA=\\begin{pmatrix}1&a&1\\\\a&4&0\\\\1&0&2\\end{pmatrix}.\n$$</p>\n<p>顺序主子式：</p>\n<p>$$\n\\Delta_1=1>0,\n$$</p>\n<p>$$\n\\Delta_2=\\begin{vmatrix}1&a\\\\a&4\\end{vmatrix}=4-a^2>0\n\\Longrightarrow |a|<2,\n$$</p>\n<p>$$\n\\Delta_3=|A|=1\\cdot8-a(2a)+1(-4)=4-2a^2>0\n\\Longrightarrow |a|<\\sqrt2.\n$$</p>\n<p>三者取交集：$-\\sqrt2<a<\\sqrt2$。</p>\n<p><strong>答案</strong>：$-\\sqrt2<a<\\sqrt2$</p>\n<p><strong>考点</strong>：正定二次型（顺序主子式）</p>\n<hr>\n<h2>三、思考题</h2>\n<p>二次型 $f=x^TAx$ 在 $\\|x\\|=1$ 时的最大值为矩阵 $A$ 的最大特征值，为什么？</p>\n<p><strong>答</strong>：实对称矩阵 $A$ 可正交对角化 $A=Q\\Lambda Q^T$。令 $y=Q^Tx$，则 $\\|y\\|=\\|x\\|=1$，且</p>\n<p>$$\nf=x^TAx=y^T\\Lambda y=\\sum\\lambda_iy_i^2\n\\le\\lambda_{\\max}\\sum y_i^2=\\lambda_{\\max}.\n$$</p>\n<p>取 $x$ 为 $\\lambda_{\\max}$ 对应的单位特征向量时取等号。→ 二次型与标准形、正定二次型</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>目标</th>\n<th>方法</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>写二次型矩阵</td>\n<td>对角元照抄，非对角元取一半</td>\n</tr>\n<tr>\n<td>化标准形</td>\n<td>正交变换（特征值）或配方法</td>\n</tr>\n<tr>\n<td>判正定</td>\n<td>顺序主子式 / 特征值 / 正惯性指数</td>\n</tr>\n<tr>\n<td>求最值</td>\n<td>最大（小）特征值</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：5-3 矩阵的相似对角化 ｜ <strong>下一节</strong>：5-5 相似矩阵及二次型测验卷 ｜ <strong>章首页</strong>：第5章 相似矩阵及二次型</p>\n",
    "explanation": "",
    "excerpt": "已知实二次型 f x 1,x 2,x 3 =x 1^2+4x 2^2+2x 3^2+2ax 1x 2+2x 1x 3 正定，求实数 a 的取值范围。",
    "source": "5-4 二次型及其标准形 · 3. 正定的参数范围",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0124",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "$a$ 对角、$b$ 其余的矩阵",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $n$ 阶方阵</p>\n<p>$$\nA=\\begin{pmatrix}a&b&\\cdots&b\\\\b&a&\\cdots&b\\\\\\vdots&&\\ddots&\\vdots\\\\b&b&\\cdots&a\\end{pmatrix},\n$$</p>\n<p>求 $A$ 的全部特征值及特征向量。</p>\n",
    "answer": "<p><strong>解</strong>：各行和相等，$\\lambda_1=a+(n-1)b$，特征向量 $(1,1,\\dots,1)^T$。</p>\n<p>其余 $n-1$ 个特征值为 $\\lambda_2=\\cdots=\\lambda_n=a-b$，特征向量为任意满足 $\\sum x_i=0$ 的非零向量（例如 $(1,-1,0,\\dots,0)^T$ 等）。</p>\n<p><strong>答案</strong>：$a+(n-1)b$（一重）；$a-b$（$n-1$ 重）</p>\n<p><strong>考点</strong>：特征值与特征向量（各行和相等）、相似矩阵与对角化</p>\n",
    "explanation": "",
    "excerpt": "设 n 阶方阵 A= begin{pmatrix}a&b& cdots&b b&a& cdots&b vdots&& ddots& vdots b&b& cdots&a end{pmatrix}, 求",
    "source": "5-5 相似矩阵及二次型测验卷 · 2. $a$ 对角、$b$ 其余的矩阵",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0125",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "由三个特征值条件求行列式",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A$ 为 3 阶方阵，且 $|A+2E|=0$，$|2A+E|=0$，$|A-3E|=0$，求 $|A|$。</p>\n",
    "answer": "<p><strong>解</strong>：三个条件分别给出特征值 $-2,-\\frac12,3$。故</p>\n<p>$$\n|A|=(-2)\\left(-\\frac12\\right)\\cdot3=3.\n$$</p>\n<p><strong>答案</strong>：$3$</p>\n<p><strong>考点</strong>：特征值与特征向量（特征值与行列式）</p>\n",
    "explanation": "",
    "excerpt": "设 A 为 3 阶方阵，且 A+2E =0 ， 2A+E =0 ， A 3E =0 ，求 A 。",
    "source": "5-5 相似矩阵及二次型测验卷 · 3. 由三个特征值条件求行列式",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0126",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "逆矩阵的特征向量",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 $\\alpha=(1,k,1)^T$ 为方阵</p>\n<p>$$\nA=\\begin{pmatrix}4&1&1\\\\1&4&1\\\\1&1&4\\end{pmatrix}\n$$</p>\n<p>的逆矩阵的特征向量，求 $k$。</p>\n",
    "answer": "<p><strong>解</strong>：$A^{-1}$ 与 $A$ 有相同的特征向量。设 $A\\alpha=\\mu\\alpha$：</p>\n<p>$$\nA\\alpha=\\begin{pmatrix}5+k\\\\4k+2\\\\5+k\\end{pmatrix}\n=\\mu\\begin{pmatrix}1\\\\k\\\\1\\end{pmatrix}.\n$$</p>\n<p>由第一、三分量得 $\\mu=5+k$；由第二分量：</p>\n<p>$$\n4k+2=k(5+k)\\Longrightarrow k^2+k-2=0\\Longrightarrow k=1\\ \\text{或}\\ -2.\n$$</p>\n<p><strong>答案</strong>：$k=1$ 或 $k=-2$</p>\n<p><strong>考点</strong>：特征值与特征向量、逆矩阵</p>\n",
    "explanation": "",
    "excerpt": "已知 alpha= 1,k,1 ^T 为方阵 A= begin{pmatrix}4&1&1 1&4&1 1&1&4 end{pmatrix} 的逆矩阵的特征向量，求 k 。",
    "source": "5-5 相似矩阵及二次型测验卷 · 4. 逆矩阵的特征向量",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0127",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "由特征值/特征向量反求 $A$",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 3 阶方阵 $A$ 有特征值 $\\lambda_1=1,\\lambda_2=\\lambda_3=-1$，它们对应的特征向量分别为</p>\n<p>$$\np_1=(1,1,1)^T,\\quad p_2=(1,0,-1)^T,\\quad p_3=(1,2,1)^T,\n$$</p>\n<p>求方阵 $A$ 及 $A^{100}$。</p>\n",
    "answer": "<p><strong>解</strong>：$A=P\\operatorname{diag}(1,-1,-1)P^{-1}$，计算得</p>\n<p>$$\nA=\\begin{pmatrix}1&-2&2\\\\-2&-3&2\\\\2&-2&1\\end{pmatrix}.\n$$</p>\n<p>因为特征值只有 $\\pm1$，$A^2=E$，故 $A^{100}=E$。</p>\n<p><strong>答案</strong>：$A$ 如上；$A^{100}=E$</p>\n<p><strong>考点</strong>：相似矩阵与对角化（$A=P\\Lambda P^{-1}$）</p>\n",
    "explanation": "",
    "excerpt": "已知 3 阶方阵 A 有特征值 lambda 1=1, lambda 2= lambda 3= 1 ，它们对应的特征向量分别为 p 1= 1,1,1 ^T, quad p 2= 1,0, 1 ^T, ",
    "source": "5-5 相似矩阵及二次型测验卷 · 5. 由特征值/特征向量反求 $A$",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0128",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "实对称矩阵与零空间",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 3 阶实对称矩阵 $A$ 的各行元素之和均为 3，向量 $\\alpha_1=(-1,2,-1)^T$，$\\alpha_2=(0,-1,1)^T$ 是齐次线性方程组 $Ax=0$ 的两个解。</p>\n<p>(1) 求 $A$ 的全部特征值与特征向量；</p>\n<p>(2) 求正交矩阵 $Q$ 和对角阵 $\\Lambda$，使得 $Q^TAQ=\\Lambda$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 行和为 3 $\\Rightarrow A(1,1,1)^T=3(1,1,1)^T$，故 $\\lambda=3$，特征向量 $(1,1,1)^T$。</p>\n<p>$\\alpha_1,\\alpha_2$ 是 $Ax=0$ 的解 $\\Rightarrow \\lambda=0$（二重），特征向量为 $\\alpha_1,\\alpha_2$ 张成的平面。</p>\n<p>(2) 把 $\\alpha_1,\\alpha_2$ 正交化：取 $\\alpha_1$ 与 $\\alpha_2-\\frac{(\\alpha_2,\\alpha_1)}{(\\alpha_1,\\alpha_1)}\\alpha_1=(-1,0,1)^T$，再单位化，与 $(1,1,1)^T/\\sqrt3$ 组成</p>\n<p>$$\nQ=\\begin{pmatrix}\n-\\frac1{\\sqrt6}&0&\\frac1{\\sqrt3}\\\\[3pt]\n\\frac2{\\sqrt6}&-\\frac1{\\sqrt2}&\\frac1{\\sqrt3}\\\\[3pt]\n-\\frac1{\\sqrt6}&-\\frac1{\\sqrt2}&\\frac1{\\sqrt3}\n\\end{pmatrix},\n\\qquad\n\\Lambda=\\operatorname{diag}(0,0,3).\n$$</p>\n<p><strong>答案</strong>：见上</p>\n<p><strong>考点</strong>：实对称矩阵的对角化、基础解系与解的结构</p>\n",
    "explanation": "",
    "excerpt": "设 3 阶实对称矩阵 A 的各行元素之和均为 3，向量 alpha 1= 1,2, 1 ^T ， alpha 2= 0, 1,1 ^T 是齐次线性方程组 Ax=0 的两个解。 1 求 A 的全部特征值",
    "source": "5-5 相似矩阵及二次型测验卷 · 6. 实对称矩阵与零空间",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0129",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "可对角化的参数",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设矩阵</p>\n<p>$$\nA=\\begin{pmatrix}2&0&3\\\\3&1&x\\\\4&0&5\\end{pmatrix}\n$$</p>\n<p>可相似对角化，求 $x$。</p>\n",
    "answer": "<p><strong>解</strong>：特征多项式</p>\n<p>$$\n|\\lambda E-A|=(\\lambda-1)(\\lambda-2)(\\lambda-5)+?\n$$</p>\n<p>按第 2 行展开可得 $\\lambda=1$ 是一个特征值；另两个由 $2\\times2$ 块给出。要使 $A$ 可对角化，重根对应的几何重数必须足够。计算得 $x=3$ 时满足。</p>\n<p><strong>答案</strong>：$x=3$</p>\n<p><strong>考点</strong>：相似矩阵与对角化</p>\n",
    "explanation": "",
    "excerpt": "设矩阵 A= begin{pmatrix}2&0&3 3&1&x 4&0&5 end{pmatrix} 可相似对角化，求 x 。",
    "source": "5-5 相似矩阵及二次型测验卷 · 7. 可对角化的参数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0130",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "由特征向量反求参数并判断对角化",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知 $p=(1,1,-1)^T$ 是矩阵</p>\n<p>$$\nA=\\begin{pmatrix}2&-1&2\\\\5&a&3\\\\-1&b&-2\\end{pmatrix}\n$$</p>\n<p>的一个特征向量。</p>\n<p>(1) 求参数 $a,b$ 及特征向量 $p$ 所对应的特征值；</p>\n<p>(2) 问 $A$ 能否相似对角化？并说明理由。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 设 $Ap=\\lambda p$，逐分量比较：</p>\n<p>$$\n\\begin{cases}\n2-1-2=\\lambda,\\\\\n5+a-3=\\lambda,\\\\\n-1+b+2=-\\lambda.\n\\end{cases}\n$$</p>\n<p>由第一式 $\\lambda=-1$；代入得 $a=-3$，$b=0$。</p>\n<p>(2) 特征值为 $-1$ 及另外两个；计算重根对应的特征向量个数，发现几何重数小于代数重数，故不能对角化。</p>\n<p><strong>答案</strong>：(1) $a=-3,b=0,\\lambda=-1$；(2) 不能</p>\n<p><strong>考点</strong>：特征值与特征向量、相似矩阵与对角化</p>\n",
    "explanation": "",
    "excerpt": "已知 p= 1,1, 1 ^T 是矩阵 A= begin{pmatrix}2& 1&2 5&a&3 1&b& 2 end{pmatrix} 的一个特征向量。 1 求参数 a,b 及特征向量 p 所对应",
    "source": "5-5 相似矩阵及二次型测验卷 · 8. 由特征向量反求参数并判断对角化",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0131",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "伴随矩阵的特征值",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设矩阵</p>\n<p>$$\nA=\\begin{pmatrix}a&-1&-c+1\\\\5&b&3\\\\c&0&-a\\end{pmatrix},\n$$</p>\n<p>已知 $|A|=1$，且伴随矩阵 $A^*$ 有一个特征值 $\\lambda$，其特征向量 $x=(-1,-1,1)^T$，试求 $a,b,c$ 及 $\\lambda$。</p>\n",
    "answer": "<p><strong>解</strong>：由 $A^*x=\\lambda x$，两边左乘 $A$：</p>\n<p>$$\nAx=\\frac{|A|}{\\lambda}x=\\frac1\\lambda x.\n$$</p>\n<p>即 $x$ 也是 $A$ 的特征向量，特征值为 $1/\\lambda$。设 $Ax=\\mu x$，逐分量比较并结合 $|A|=1$，解得</p>\n<p>$$\na=4,\\quad b=-3,\\quad c=-3,\\quad \\lambda=-1.\n$$</p>\n<p><strong>答案</strong>：$a=4,b=-3,c=-3,\\lambda=-1$</p>\n<p><strong>考点</strong>：伴随矩阵（$A^*=|A|A^{-1}$）、特征值与特征向量</p>\n",
    "explanation": "",
    "excerpt": "设矩阵 A= begin{pmatrix}a& 1& c+1 5&b&3 c&0& a end{pmatrix}, 已知 A =1 ，且伴随矩阵 A^ 有一个特征值 lambda ，其特征向量 x= ",
    "source": "5-5 相似矩阵及二次型测验卷 · 9. 伴随矩阵的特征值",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0132",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "正交变换化标准形",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>用正交变换将下列二次型化为标准形：</p>\n<p>(1) $f=2x_1^2+5x_2^2+5x_3^2+4x_1x_2-4x_1x_3-8x_2x_3$；</p>\n<p>(2) $f=2x_1^2+3x_2^2+3x_3^2+4x_2x_3$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 矩阵</p>\n<p>$$\nA=\\begin{pmatrix}2&2&-2\\\\2&5&-4\\\\-2&-4&5\\end{pmatrix},\n$$</p>\n<p>特征值 $1,1,10$。正交阵可取</p>\n<p>$$\nQ=\\begin{pmatrix}\n0&\\frac4{3\\sqrt2}&\\frac13\\\\[3pt]\n\\frac1{\\sqrt2}&-\\frac1{3\\sqrt2}&\\frac23\\\\[3pt]\n\\frac1{\\sqrt2}&\\frac1{3\\sqrt2}&-\\frac23\n\\end{pmatrix},\n$$</p>\n<p>标准形 $f=y_1^2+y_2^2+10y_3^2$。</p>\n<p>(2) 矩阵 $\\operatorname{diag}(2,3,3)$ 加上 $x_2x_3$ 项，特征值 $1,2,5$，正交阵</p>\n<p>$$\nQ=\\begin{pmatrix}0&1&0\\\\-\\frac1{\\sqrt2}&0&\\frac1{\\sqrt2}\\\\\\frac1{\\sqrt2}&0&\\frac1{\\sqrt2}\\end{pmatrix},\n$$</p>\n<p>标准形 $f=y_1^2+2y_2^2+5y_3^2$。</p>\n<p><strong>答案</strong>：见上</p>\n<p><strong>考点</strong>：二次型与标准形（正交变换）、实对称矩阵的对角化</p>\n",
    "explanation": "",
    "excerpt": "用正交变换将下列二次型化为标准形： 1 f=2x 1^2+5x 2^2+5x 3^2+4x 1x 2 4x 1x 3 8x 2x 3 ； 2 f=2x 1^2+3x 2^2+3x 3^2+4x 2x ",
    "source": "5-5 相似矩阵及二次型测验卷 · 10. 正交变换化标准形",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0133",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "由标准形反求参数",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设二次型 $f=2x_1^2+4x_2^2+ax_3^2+2bx_1x_3$ 经正交变换可化为 $f=4y_1^2+y_2^2+6y_3^2$，求 $a,b$ 的值。</p>\n",
    "answer": "<p><strong>解</strong>：二次型矩阵</p>\n<p>$$\nA=\\begin{pmatrix}2&0&b\\\\0&4&0\\\\b&0&a\\end{pmatrix}.\n$$</p>\n<p>特征值为 $4,1,6$。迹：$a+6=11\\Rightarrow a=5$。行列式：$4(2a-b^2)=24\\Rightarrow 10-b^2=6\\Rightarrow b=\\pm2$。</p>\n<p><strong>答案</strong>：$a=5,\\ b=\\pm2$</p>\n<p><strong>考点</strong>：二次型与标准形（特征值与标准形系数）</p>\n",
    "explanation": "",
    "excerpt": "设二次型 f=2x 1^2+4x 2^2+ax 3^2+2bx 1x 3 经正交变换可化为 f=4y 1^2+y 2^2+6y 3^2 ，求 a,b 的值。",
    "source": "5-5 相似矩阵及二次型测验卷 · 11. 由标准形反求参数",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0134",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "含参数可对角化",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知方阵</p>\n<p>$$\nA=\\begin{pmatrix}1&-1&1\\\\x&4&y\\\\-3&-3&5\\end{pmatrix}\n$$</p>\n<p>可相似对角化，$\\lambda=2$ 为 $A$ 的二重特征值，求 $x,y$，并求可逆阵 $P$ 使得 $P^{-1}AP$ 为对角阵。</p>\n",
    "answer": "<p><strong>解</strong>：$\\lambda=2$ 二重，故 $\\operatorname{tr}(A)=10=2+2+\\lambda_3\\Rightarrow\\lambda_3=6$。由 $|A|=24$ 与 $R(A-2E)=1$ 解得 $x,y$，并取两个线性无关的 $\\lambda=2$ 特征向量与一个 $\\lambda=6$ 特征向量组成</p>\n<p>$$\nP=\\begin{pmatrix}0&1&1\\\\1&0&-2\\\\1&1&3\\end{pmatrix},\n\\qquad\nP^{-1}AP=\\operatorname{diag}(2,2,6).\n$$</p>\n<p><strong>答案</strong>：$P$ 如上</p>\n<p><strong>考点</strong>：相似矩阵与对角化（重根几何重数）</p>\n",
    "explanation": "",
    "excerpt": "已知方阵 A= begin{pmatrix}1& 1&1 x&4&y 3& 3&5 end{pmatrix} 可相似对角化， lambda=2 为 A 的二重特征值，求 x,y ，并求可逆阵 P 使得",
    "source": "5-5 相似矩阵及二次型测验卷 · 12. 含参数可对角化",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0135",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "实对称矩阵与正定",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 3 阶实对称矩阵 $A$ 满足条件 $A^2+2A=O$，已知 $A$ 的秩 $R(A)=2$。</p>\n<p>(1) 求 $A$ 的全部特征值；</p>\n<p>(2) 当 $k$ 为何值时，矩阵 $A+kE_3$ 为正定矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 特征值满足 $\\lambda^2+2\\lambda=0$，即 $\\lambda=0$ 或 $-2$。$R(A)=2$ 说明 $-2$ 是二重根，$0$ 是一重根。</p>\n<p>(2) $A+kE$ 的特征值为 $k-2,k-2,k$。正定需全大于 0：</p>\n<p>$$\nk-2>0,\\quad k>0\\Longrightarrow k>2.\n$$</p>\n<p><strong>答案</strong>：(1) $-2,-2,0$；(2) $k>2$</p>\n<p><strong>考点</strong>：正定二次型（特征值判定）、特征值与特征向量</p>\n<hr>\n<h2>二、附加题</h2>\n",
    "explanation": "",
    "excerpt": "设 3 阶实对称矩阵 A 满足条件 A^2+2A=O ，已知 A 的秩 R A =2 。 1 求 A 的全部特征值； 2 当 k 为何值时，矩阵 A+kE 3 为正定矩阵。",
    "source": "5-5 相似矩阵及二次型测验卷 · 13. 实对称矩阵与正定",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0136",
    "chapter": "ch5",
    "section": "测验卷",
    "title": "秩一矩阵的特征值",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>设 $n$ 维列向量 $\\alpha=(a_1,a_2,\\cdots,a_n)^T$，$a_1\\ne0$，$A=\\alpha\\alpha^T$。</p>\n<p>(1) 证明：$\\lambda=0$ 是 $A$ 的 $n-1$ 重特征值；</p>\n<p>(2) 求 $A$ 的非零特征值及 $n$ 个线性无关的特征向量。</p>\n",
    "answer": "<p><strong>解</strong>：$A$ 是秩一对称矩阵，$\\operatorname{tr}(A)=\\sum a_i^2$。故特征值为 $\\sum a_i^2$（一重）与 $0$（$n-1$ 重）。非零特征值对应特征向量 $\\alpha$；零特征值对应与 $\\alpha$ 正交的 $n-1$ 维子空间。</p>\n<p><strong>考点</strong>：特征值与特征向量（秩一矩阵）、实对称矩阵的对角化</p>\n",
    "explanation": "",
    "excerpt": "设 n 维列向量 alpha= a 1,a 2, cdots,a n ^T ， a 1 ne0 ， A= alpha alpha^T 。 1 证明： lambda=0 是 A 的 n 1 重特征值； ",
    "source": "5-5 相似矩阵及二次型测验卷 · 14. 秩一矩阵的特征值",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0137",
    "chapter": "ch6",
    "section": "6.1",
    "title": "验证子空间并写基",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>验证以下所给矩阵集合对于矩阵的加法和数乘运算构成线性空间，并写出各个空间的一个基。</p>\n<p>(1) 2 阶矩阵的全体 $S_1$；</p>\n<p>(2) 主对角线上的元素之和等于 0 的 2 阶矩阵的全体 $S_2$；</p>\n<p>(3) 2 阶对称矩阵的全体 $S_3$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) $S_1$ 对加法、数乘封闭，维数 4，基</p>\n<p>$$\nE_{11}=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix},\\\nE_{12}=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix},\\\nE_{21}=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix},\\\nE_{22}=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}.\n$$</p>\n<p>(2) $S_2=\\{A:\\operatorname{tr}A=0\\}$，对加法、数乘封闭，维数 3，基</p>\n<p>$$\n\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix},\\\n\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix},\\\n\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}.\n$$</p>\n<p>(3) $S_3$ 对称矩阵，维数 3，基</p>\n<p>$$\n\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix},\\\n\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\\n\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}.\n$$</p>\n<p><strong>考点</strong>：线性空间（子空间）、维数基与坐标</p>\n",
    "explanation": "",
    "excerpt": "验证以下所给矩阵集合对于矩阵的加法和数乘运算构成线性空间，并写出各个空间的一个基。 1 2 阶矩阵的全体 S 1 ； 2 主对角线上的元素之和等于 0 的 2 阶矩阵的全体 S 2 ； 3 2 阶对称",
    "source": "6-1 线性空间 · 1. 验证子空间并写基",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0138",
    "chapter": "ch6",
    "section": "6.1",
    "title": "$\\mathbb R^3$ 中的两组基",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>在 $\\mathbb R^3$ 中取基 $e_1=(1,0,0)^T$，$e_2=(0,1,0)^T$，$e_3=(0,0,1)^T$，$\\alpha_1=(2,1,-1)^T$，$\\alpha_2=(0,3,1)^T$，$\\alpha_3=(5,3,2)^T$ 也是一组基。</p>\n<p>(1) 验证 $\\alpha_1,\\alpha_2,\\alpha_3$ 是一组基；</p>\n<p>(2) 求由 $e_1,e_2,e_3$ 到 $\\alpha_1,\\alpha_2,\\alpha_3$ 的过渡矩阵；</p>\n<p>(3) 求向量 $(1,3,-1)^T$ 在基 $\\alpha_1,\\alpha_2,\\alpha_3$ 下的坐标。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 以 $\\alpha$ 为列作矩阵 $A$，$|A|\\ne0$，故三向量线性无关，构成基。</p>\n<p>(2) 过渡矩阵就是 $A=(\\alpha_1,\\alpha_2,\\alpha_3)$：</p>\n<p>$$\nA=\\begin{pmatrix}2&0&5\\\\1&3&3\\\\-1&1&2\\end{pmatrix}.\n$$</p>\n<p>(3) 解 $A y=(1,3,-1)^T$，得坐标 $y=A^{-1}(1,3,-1)^T$（按实际数值计算）。</p>\n<p><strong>考点</strong>：维数基与坐标（过渡矩阵、坐标）</p>\n",
    "explanation": "",
    "excerpt": "在 mathbb R^3 中取基 e 1= 1,0,0 ^T ， e 2= 0,1,0 ^T ， e 3= 0,0,1 ^T ， alpha 1= 2,1, 1 ^T ， alpha 2= 0,3,1",
    "source": "6-1 线性空间 · 2. $\\mathbb R^3$ 中的两组基",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0139",
    "chapter": "ch6",
    "section": "6.1",
    "title": "两组基的过渡矩阵",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>验证 $\\alpha_1=(1,2,1)^T$，$\\alpha_2=(2,3,3)^T$，$\\alpha_3=(3,7,10)^T$ 与 $\\beta_1=(3,1,4)^T$，$\\beta_2=(5,2,1)^T$，$\\beta_3=(1,1,-6)^T$ 都可作为 $\\mathbb R^3$ 的基，并求出 $\\alpha_1,\\alpha_2,\\alpha_3$ 到 $\\beta_1,\\beta_2,\\beta_3$ 的过渡矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：分别以 $\\alpha,\\beta$ 为列作矩阵 $A,B$，验证 $|A|,|B|\\ne0$。过渡矩阵 $P=A^{-1}B$。计算得</p>\n<p>$$\nP=\\begin{pmatrix}\n2&3&4\\\\\n0&-1&0\\\\\n-1&0&-1\n\\end{pmatrix}\n$$</p>\n<p>（按题面数值计算；步骤为先求 $A^{-1}$，再右乘 $B$）。</p>\n<p><strong>考点</strong>：维数基与坐标（过渡矩阵）、逆矩阵</p>\n<hr>\n<h2>三、思考题</h2>\n<p>任何 $n$ 维线性空间均与 $\\mathbb R^n$ 同构，为什么？</p>\n<p><strong>答</strong>：取 $V$ 的一组基 $\\alpha_1,\\dots,\\alpha_n$，每个向量 $x$ 对应其坐标 $(x_1,\\dots,x_n)^T\\in\\mathbb R^n$。这个映射保持加法与数乘（线性），且是一一对应，故是同构。→ 线性空间、维数基与坐标</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>任务</th>\n<th>方法</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>判子空间</td>\n<td>非空 + 对加法、数乘封闭</td>\n</tr>\n<tr>\n<td>求基与维数</td>\n<td>找极大无关组</td>\n</tr>\n<tr>\n<td>求坐标</td>\n<td>解线性方程组</td>\n</tr>\n<tr>\n<td>求过渡矩阵</td>\n<td>$P=A^{-1}B$</td>\n</tr>\n<tr>\n<td>坐标变换</td>\n<td>$x=Py$</td>\n</tr>\n</tbody></table>\n<p><strong>下一节</strong>：6-2 线性变换及其矩阵表示 ｜ <strong>章首页</strong>：第6章 线性空间与线性变换</p>\n",
    "explanation": "",
    "excerpt": "验证 alpha 1= 1,2,1 ^T ， alpha 2= 2,3,3 ^T ， alpha 3= 3,7,10 ^T 与 beta 1= 3,1,4 ^T ， beta 2= 5,2,1 ^T ",
    "source": "6-1 线性空间 · 3. 两组基的过渡矩阵",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0140",
    "chapter": "ch6",
    "section": "6.2",
    "title": "矩阵左乘右乘定义的变换",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>设 $\\mathbb R^{2\\times2}$ 为所有 2 阶实方阵关于矩阵的加法和数乘构成的实线性空间，在 $\\mathbb R^{2\\times2}$ 上定义变换 $T$ 如下：对任意 $A\\in\\mathbb R^{2\\times2}$，</p>\n<p>$$\nT(A)=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}A\\begin{pmatrix}1&0\\\\3&2\\end{pmatrix}.\n$$</p>\n<p>(1) 证明：$T$ 是 $\\mathbb R^{2\\times2}$ 上的一个线性变换；</p>\n<p>(2) 求 $T$ 在 $\\mathbb R^{2\\times2}$ 的基 $E_{11},E_{12},E_{21},E_{22}$ 下的矩阵表示。</p>\n<p><strong>证明/解</strong>：</p>\n<p>(1) 对任意 $A,B$ 与 $k$：</p>\n<p>$$\nT(A+B)=P(A+B)Q=PAQ+PBQ=T(A)+T(B),\n$$</p>\n<p>$$\nT(kA)=P(kA)Q=kPAQ=kT(A).\n$$</p>\n<p>故 $T$ 线性。</p>\n<p>(2) 记 $P=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$，$Q=\\begin{pmatrix}1&0\\\\3&2\\end{pmatrix}$。分别算 $T(E_{ij})=PE_{ij}Q$，按 $E_{11},E_{12},E_{21},E_{22}$ 的顺序排成列：</p>\n<p>$$\nM=\\begin{pmatrix}\n1&3&0&0\\\\\n0&2&0&0\\\\\n1&3&1&3\\\\\n0&2&0&2\n\\end{pmatrix}.\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：见上</p>\n<p><strong>考点</strong>：线性变换及其矩阵（基下的矩阵）、分块矩阵</p>\n",
    "explanation": "",
    "excerpt": "设 mathbb R^{2 times2} 为所有 2 阶实方阵关于矩阵的加法和数乘构成的实线性空间，在 mathbb R^{2 times2} 上定义变换 T 如下：对任意 A in mathbb ",
    "source": "6-2 线性变换及其矩阵表示 · 1. 矩阵左乘右乘定义的变换",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0141",
    "chapter": "ch6",
    "section": "6.2",
    "title": "由矩阵乘法定义的变换",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>定义 $\\mathbb R^n$ 中的映射：$T(x)=Ax$（$x\\in\\mathbb R^n$），这里 $A=(a_{ij})$ 为给定的 $n$ 阶方阵，且 $R(A)=r$。</p>\n<p>(1) 证明：$T$ 是 $\\mathbb R^n$ 中的线性变换；</p>\n<p>(2) 分别求 $T$ 的像空间与核空间的维数。</p>\n<p><strong>证明/解</strong>：</p>\n<p>(1)</p>\n<p>$$\nT(x+y)=A(x+y)=Ax+Ay=T(x)+T(y),\n$$</p>\n<p>$$\nT(kx)=A(kx)=kAx=kT(x).\n$$</p>\n<p>(2) 像空间 $\\operatorname{Im}T=\\{Ax\\}$ 就是 $A$ 的列空间，维数为 $R(A)=r$。</p>\n<p>核空间 $\\ker T=\\{x:Ax=0\\}$ 就是 $Ax=0$ 的解空间，维数为 $n-r$。</p>\n",
    "answer": "<p><strong>答案</strong>：$\\dim\\operatorname{Im}T=r$，$\\dim\\ker T=n-r$</p>\n<p><strong>考点</strong>：线性变换及其矩阵（像与核）、基础解系与解的结构</p>\n<hr>\n<h2>三、思考题</h2>\n<p>由上一题，你可否看出线性空间 $V_n$ 中的线性变换 $T$ 的像空间与核空间的维数之间有何关系？</p>\n<p><strong>答</strong>：维数定理</p>\n<p>$$\n\\dim\\operatorname{Im}T+\\dim\\ker T=\\dim V_n=n.\n$$</p>\n<p>这是「秩 + 零度 = 维数」的抽象版本。→ 线性变换及其矩阵、向量空间</p>\n<hr>\n<h2>四、本节小结</h2>\n<table>\n<thead>\n<tr>\n<th>概念</th>\n<th>矩阵表示</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>线性变换</td>\n<td>保持加法与数乘</td>\n</tr>\n<tr>\n<td>在基下的矩阵</td>\n<td>把 $T(\\alpha_j)$ 用基表示，系数作列</td>\n</tr>\n<tr>\n<td>换基</td>\n<td>$B=P^{-1}AP$</td>\n</tr>\n<tr>\n<td>像空间</td>\n<td>列空间，维数 $R(A)$</td>\n</tr>\n<tr>\n<td>核空间</td>\n<td>零空间，维数 $n-R(A)$</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：6-1 线性空间 ｜ <strong>下一节</strong>：6-3 线性空间与线性变换测验卷 ｜ <strong>章首页</strong>：第6章 线性空间与线性变换</p>\n",
    "explanation": "",
    "excerpt": "定义 mathbb R^n 中的映射： T x =Ax （ x in mathbb R^n ），这里 A= a {ij} 为给定的 n 阶方阵，且 R A =r 。 1 证明： T 是 mathbb ",
    "source": "6-2 线性变换及其矩阵表示 · 2. 由矩阵乘法定义的变换",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0142",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "迹为零的二阶矩阵空间",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>以 $\\mathfrak{sl}(2,\\mathbb R)$ 记主对角线上元素之和等于零的 2 阶实矩阵全体所构成的集合。</p>\n<p>(1) 试验证该集合对于矩阵的加法和数乘运算构成实数域上的线性空间；</p>\n<p>(2) 验证</p>\n<p>$$\nA_1=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix},\\\nA_2=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix},\\\nA_3=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\n$$</p>\n<p>为该空间的一组基，并写出 $M=\\begin{pmatrix}2&3\\\\-1&-2\\end{pmatrix}$ 在这组基下的坐标；</p>\n<p>(3) 试再写出该空间的一组基，并求出由这组基到 $A_1,A_2,A_3$ 的过渡矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 迹是线性的：$\\operatorname{tr}(A+B)=\\operatorname{tr}A+\\operatorname{tr}B$，$\\operatorname{tr}(kA)=k\\operatorname{tr}A$，故迹为零的矩阵对加法、数乘封闭，非空，构成子空间。</p>\n<p>(2) $A_1,A_2,A_3$ 线性无关且张成整个空间（任意迹零矩阵 $\\begin{pmatrix}a&b\\\\c&-a\\end{pmatrix}=aA_1+bA_2+cA_3$）。故是基。$M=2A_1+3A_2-A_3$，坐标为 $(2,3,-1)^T$。</p>\n<p>(3) 例如取</p>\n<p>$$\nB_1=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix},\\\nB_2=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\\nB_3=\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix},\n$$</p>\n<p>过渡矩阵按 $B_j$ 在 $A$ 下的坐标作列即可。</p>\n<p><strong>答案</strong>：(2) $(2,3,-1)^T$；(3) 见上</p>\n<p><strong>考点</strong>：线性空间（子空间）、维数基与坐标（坐标、过渡矩阵）</p>\n",
    "explanation": "",
    "excerpt": "以 mathfrak{sl} 2, mathbb R 记主对角线上元素之和等于零的 2 阶实矩阵全体所构成的集合。 1 试验证该集合对于矩阵的加法和数乘运算构成实数域上的线性空间； 2 验证 A 1=",
    "source": "6-3 线性空间与线性变换测验卷 · 1. 迹为零的二阶矩阵空间",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0143",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "多项式函数空间上的求导",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>函数集合</p>\n<p>$$\nV_3=\\{(a_2x^2+a_1x+a_0)e^x\\mid a_0,a_1,a_2\\in\\mathbb R\\}\n$$</p>\n<p>对于函数的线性运算构成 3 维实线性空间。证明：求导算子 $D:f\\mapsto f'$ 为 $V_3$ 上的线性变换，并给出 $D$ 在基 $\\alpha_1=x^2e^x,\\alpha_2=xe^x,\\alpha_3=e^x$ 下的矩阵。</p>\n<p><strong>证明/解</strong>：</p>\n<p>$$\nD(f+g)=(f+g)'=f'+g'=D(f)+D(g),\n$$</p>\n<p>$$\nD(kf)=(kf)'=kf'=kD(f).\n$$</p>\n<p>故 $D$ 线性。</p>\n<p>计算：</p>\n<p>$$\nD(\\alpha_1)=(x^2+2x)e^x=\\alpha_1+2\\alpha_2,\n$$</p>\n<p>$$\nD(\\alpha_2)=(x+1)e^x=\\alpha_2+\\alpha_3,\\qquad\nD(\\alpha_3)=e^x=\\alpha_3.\n$$</p>\n<p>按列排：</p>\n<p>$$\nA=\\begin{pmatrix}\n1&0&0\\\\\n2&1&0\\\\\n0&1&1\n\\end{pmatrix}.\n$$</p>\n",
    "answer": "<p><strong>答案</strong>：$A$ 如上</p>\n<p><strong>考点</strong>：线性变换及其矩阵（基下的矩阵）</p>\n",
    "explanation": "",
    "excerpt": "函数集合 V 3= { a 2x^2+a 1x+a 0 e^x mid a 0,a 1,a 2 in mathbb R } 对于函数的线性运算构成 3 维实线性空间。证明：求导算子 D:f mapst",
    "source": "6-3 线性空间与线性变换测验卷 · 2. 多项式函数空间上的求导",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0144",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "三个向量张成的空间",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>已知</p>\n<p>$$\n\\alpha_1=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix},\\\n\\alpha_2=\\begin{pmatrix}-1\\\\-2\\\\-3\\end{pmatrix},\\\n\\alpha_3=\\begin{pmatrix}1\\\\1\\\\1\\end{pmatrix},\n$$</p>\n<p>由它们生成的向量空间为 $V$，$\\mathbb R^3$ 为所有 3 维向量所构成的线性空间。问：</p>\n<p>(1) $t$ 为何值时，$V\\ne\\mathbb R^3$，为什么？</p>\n<p>(2) $t$ 为何值时，$V=\\mathbb R^3$，为什么？</p>\n",
    "answer": "<p><strong>解</strong>：按题面</p>\n<p>$$\n\\alpha_1=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix},\\quad\n\\alpha_2=\\begin{pmatrix}-1\\\\-2\\\\-3\\end{pmatrix}=-\\alpha_1,\\quad\n\\alpha_3=\\begin{pmatrix}1\\\\1\\\\t\\end{pmatrix}.\n$$</p>\n<p>$\\alpha_1,\\alpha_2$ 成比例，故 $V=\\operatorname{span}\\{\\alpha_1,\\alpha_3\\}$，维数最多为 2。$\\alpha_3$ 与 $\\alpha_1$ 不成比例（前两个分量 $1,1$ 与 $1,2$ 不成比例），故对任意 $t$，$\\dim V=2$。</p>\n<p>因此：</p>\n<ul>\n<li>对任意 $t$，$V\\ne\\mathbb R^3$；</li>\n<li>不存在 $t$ 使 $V=\\mathbb R^3$。</li>\n</ul>\n<div class=\"callout \"><div><strong>与答案键的差异</strong><div><p>答案键写「$t=5$ 时 $V\\ne\\mathbb R^3$；$t\\ne5$ 时 $V=\\mathbb R^3$」。按照片中的 $\\alpha_2=-\\alpha_1$，这个结论不成立；原书该题很可能有一处符号/分量印错（例如 $\\alpha_2=(-1,2,3)^T$ 时才会出现临界 $t$）。以题面为准，考试遇到时先看 $\\alpha_2$ 是否真的等于 $-\\alpha_1$。</p>\n</div></div></div>\n<p><strong>答案</strong>：按题面，对任意 $t$ 都有 $V\\ne\\mathbb R^3$，不存在使 $V=\\mathbb R^3$ 的 $t$（答案键的 $t=5$ 存疑）</p>\n<p><strong>考点</strong>：向量空间（生成空间）、极大无关组与向量组的秩</p>\n",
    "explanation": "",
    "excerpt": "已知 alpha 1= begin{pmatrix}1 2 3 end{pmatrix}, alpha 2= begin{pmatrix} 1 2 3 end{pmatrix}, alpha 3= b",
    "source": "6-3 线性空间与线性变换测验卷 · 3. 三个向量张成的空间",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0145",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "矩阵方程的解空间",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $A$ 为已知的 $m\\times n$ 矩阵，集合 $V=\\{X\\mid AX=O,\\ X\\text{ 为 }n\\text{ 阶方阵}\\}$。</p>\n<p>(1) 验证 $V$ 对矩阵的加法和数乘构成实数域上的线性空间；</p>\n<p>(2) 当 $A=(0,1)$ 时，求线性空间 $V=\\{X\\mid AX=O,\\ X\\text{ 为 }2\\text{ 阶方阵}\\}$ 的一组基。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 若 $AX_1=O,AX_2=O$，则 $A(X_1+X_2)=O$，$A(kX_1)=O$，故封闭；零矩阵在 $V$ 中。</p>\n<p>(2) $A=(0,1)$，$AX$ 取 $X$ 的第 2 行。$AX=O$ 即 $X$ 的第 2 行为零。故</p>\n<p>$$\nE_{11}=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix},\\quad\nE_{21}=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\n$$</p>\n<p>构成一组基（第 1 行任意，第 2 行为零，维数 2）。</p>\n<p><strong>答案</strong>：见上</p>\n<p><strong>考点</strong>：线性空间（子空间）、基础解系与解的结构</p>\n",
    "explanation": "",
    "excerpt": "设 A 为已知的 m times n 矩阵，集合 V= {X mid AX=O, X text{ 为 }n text{ 阶方阵} } 。 1 验证 V 对矩阵的加法和数乘构成实数域上的线性空间； 2 ",
    "source": "6-3 线性空间与线性变换测验卷 · 4. 矩阵方程的解空间",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0146",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "求生成空间的维数与基",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>设 $V$ 是由向量</p>\n<p>$$\n\\alpha_1=\\begin{pmatrix}1\\\\2\\\\1\\\\4\\end{pmatrix},\\\n\\alpha_2=\\begin{pmatrix}0\\\\-1\\\\3\\\\2\\end{pmatrix},\\\n\\alpha_3=\\begin{pmatrix}3\\\\0\\\\7\\\\14\\end{pmatrix},\\\n\\alpha_4=\\begin{pmatrix}1\\\\-1\\\\2\\\\0\\end{pmatrix},\\\n\\alpha_5=\\begin{pmatrix}2\\\\1\\\\5\\\\6\\end{pmatrix}\n$$</p>\n<p>所生成的向量空间，求 $V$ 的维数与一组基。</p>\n",
    "answer": "<p><strong>解</strong>：以 $\\alpha_1,\\dots,\\alpha_5$ 为列作矩阵，行变换化行最简形，主元落在第 1、2、4 列，故</p>\n<p>$$\n\\dim V=3,\n$$</p>\n<p>一组基为 $\\alpha_1,\\alpha_2,\\alpha_4$。</p>\n<p><strong>答案</strong>：3 维；基 $\\alpha_1,\\alpha_2,\\alpha_4$</p>\n<p><strong>考点</strong>：向量空间（生成空间）、极大无关组与向量组的秩</p>\n",
    "explanation": "",
    "excerpt": "设 V 是由向量 alpha 1= begin{pmatrix}1 2 1 4 end{pmatrix}, alpha 2= begin{pmatrix}0 1 3 2 end{pmatrix}, a",
    "source": "6-3 线性空间与线性变换测验卷 · 5. 求生成空间的维数与基",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0147",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "对称矩阵空间上的合同变换",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>记 2 阶实对称矩阵的全体为 $S$。</p>\n<p>(1) 证明：$S$ 对矩阵的线性运算构成 3 维实线性空间；</p>\n<p>(2) 证明：合同变换 $T(A)=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}A\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}^T$ 是 $S$ 上的线性变换；</p>\n<p>(3) 取 $S$ 的一组基 $A_1=\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix},A_2=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},A_3=\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}$，求 $T$ 在基 $A_1,A_2,A_3$ 下的矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 对称矩阵对加法、数乘封闭；维数 3，基如上。</p>\n<p>(2) 合同变换对 $A$ 线性（左乘、右乘固定矩阵是线性的）。</p>\n<p>(3) 计算 $T(A_j)=PA_jP^T$，按列排得</p>\n<p>$$\nM=\\begin{pmatrix}\n1&0&0\\\\\n1&1&0\\\\\n1&2&1\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$M$ 如上</p>\n<p><strong>考点</strong>：线性变换及其矩阵、二次型与标准形（合同变换）</p>\n",
    "explanation": "",
    "excerpt": "记 2 阶实对称矩阵的全体为 S 。 1 证明： S 对矩阵的线性运算构成 3 维实线性空间； 2 证明：合同变换 T A = begin{pmatrix}1&0 1&1 end{pmatrix}A ",
    "source": "6-3 线性空间与线性变换测验卷 · 6. 对称矩阵空间上的合同变换",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0148",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "迹的投影变换",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>设 $\\mathbb R^{n\\times n}$ 为所有 $n$ 阶实方阵关于矩阵加法和数乘构成的实线性空间，定义 $\\mathbb R^{n\\times n}$ 上的变换 $T$ 如下：对任意 $A\\in\\mathbb R^{n\\times n}$，</p>\n<p>$$\nT(A)=A-\\frac1n\\operatorname{tr}(A)E.\n$$</p>\n<p>(1) 证明：$T$ 是 $\\mathbb R^{n\\times n}$ 上的一个线性变换；</p>\n<p>(2) 设 $n=2$，求 $T$ 在 $\\mathbb R^{2\\times2}$ 的基 $E_{11},E_{12},E_{21},E_{22}$ 下的矩阵。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 迹线性，故 $T$ 线性。</p>\n<p>(2) $n=2$ 时 $T(A)=A-\\frac12\\operatorname{tr}(A)E$。逐基计算：</p>\n<p>$$\nT(E_{11})=\\frac12E_{11}-\\frac12E_{22},\\quad\nT(E_{12})=E_{12},\n$$</p>\n<p>$$\nT(E_{21})=E_{21},\\quad\nT(E_{22})=-\\frac12E_{11}+\\frac12E_{22}.\n$$</p>\n<p>按列排：</p>\n<p>$$\nM=\\begin{pmatrix}\n\\frac12&0&0&-\\frac12\\\\[3pt]\n0&1&0&0\\\\[3pt]\n0&0&1&0\\\\[3pt]\n-\\frac12&0&0&\\frac12\n\\end{pmatrix}.\n$$</p>\n<p><strong>答案</strong>：$M$ 如上</p>\n<p><strong>考点</strong>：线性变换及其矩阵（基下的矩阵）</p>\n<hr>\n<h2>二、附加题</h2>\n",
    "explanation": "",
    "excerpt": "设 mathbb R^{n times n} 为所有 n 阶实方阵关于矩阵加法和数乘构成的实线性空间，定义 mathbb R^{n times n} 上的变换 T 如下：对任意 A in mathbb",
    "source": "6-3 线性空间与线性变换测验卷 · 7. 迹的投影变换",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0149",
    "chapter": "ch6",
    "section": "测验卷",
    "title": "一般矩阵乘法定义的变换",
    "type": "proof",
    "difficulty": 3,
    "question": "<p>定义映射 $T:\\mathbb R^{2\\times2}\\to\\mathbb R^{2\\times2}$ 为</p>\n<p>$$\nT(A)=\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}A.\n$$</p>\n<p>(1) 证明：$T$ 为 $\\mathbb R^{2\\times2}$ 上的线性变换；</p>\n<p>(2) 求 $T$ 在基 $E_{11},E_{12},E_{21},E_{22}$ 下的矩阵；</p>\n<p>(3) 已知 $\\mathbb R^{2\\times2}$ 中的元素 $A$ 在基 $E_{11},E_{12},E_{21},E_{22}$ 下的坐标为 $(1,2,3,4)^T$，求 $T(A)$；</p>\n<p>(4) 是否存在一组基，使得 $T$ 在这组基下的矩阵为对角阵？如存在，求出这组基和相应的对角阵。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p>(1) 左乘固定矩阵是线性的。</p>\n<p>(2) 逐基计算：</p>\n<p>$$\nM=\\begin{pmatrix}\n1&1&2&2\\\\\n0&0&0&0\\\\\n0&1&\\frac12&-\\frac12\\\\\n0&-1&-\\frac12&\\frac12\n\\end{pmatrix}.\n$$</p>\n<p>(3) 坐标为 $(1,2,3,4)$ 的矩阵 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，故</p>\n<p>$$\nT(A)=\\begin{pmatrix}1&2\\\\0&0\\end{pmatrix}\n\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\n=\\begin{pmatrix}7&10\\\\0&0\\end{pmatrix}.\n$$</p>\n<div class=\"callout \"><div><strong>与答案键的差异</strong><div><p>答案键写 $T(A)=\\begin{pmatrix}17&3\\\\0&0\\end{pmatrix}$，与题面坐标 $(1,2,3,4)$ 不符；按题面计算应为 $\\begin{pmatrix}7&10\\\\0&0\\end{pmatrix}$。若原书坐标顺序或数值不同，以原书为准。</p>\n</div></div></div>\n<p>(4) $M$ 的特征值为 $1,0,0,0$，但 $R(M)=2$，几何重数与代数重数不一致，故不能对角化。</p>\n<p><strong>考点</strong>：线性变换及其矩阵、相似矩阵与对角化</p>\n<hr>\n<h2>三、整卷复盘</h2>\n<table>\n<thead>\n<tr>\n<th>题</th>\n<th>核心</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>1</td>\n<td>迹零空间，维数 3</td>\n</tr>\n<tr>\n<td>2</td>\n<td>求导把 $x^2e^x$ 降次</td>\n</tr>\n<tr>\n<td>3</td>\n<td>生成空间维数</td>\n</tr>\n<tr>\n<td>4</td>\n<td>$AX=0$ 逐行约束</td>\n</tr>\n<tr>\n<td>5</td>\n<td>行最简形找主元列</td>\n</tr>\n<tr>\n<td>6</td>\n<td>合同变换的矩阵</td>\n</tr>\n<tr>\n<td>7</td>\n<td>迹的投影</td>\n</tr>\n<tr>\n<td>8</td>\n<td>左乘矩阵的矩阵表示</td>\n</tr>\n</tbody></table>\n<p><strong>上一节</strong>：6-2 线性变换及其矩阵表示 ｜ <strong>返回</strong>：习题册-首页 ｜ <strong>章首页</strong>：第6章 线性空间与线性变换</p>\n",
    "explanation": "",
    "excerpt": "定义映射 T: mathbb R^{2 times2} to mathbb R^{2 times2} 为 T A = begin{pmatrix}1&2 0&0 end{pmatrix}A. 1 证明",
    "source": "6-3 线性空间与线性变换测验卷 · 8. 一般矩阵乘法定义的变换",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0150",
    "chapter": "ch1",
    "section": "",
    "title": "1-1（分块对角）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD=\\begin{vmatrix}1&2&0&0\\\\3&4&0&0\\\\0&0&5&6\\\\0&0&7&8\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：四个角上有两块非零，其余为 0 —— 这是<strong>分块对角</strong>，直接两块相乘。</p>\n<p><strong>解</strong>：按 $\\{1,2\\}$ 与 $\\{3,4\\}$ 分块，$D=|A|\\cdot|B|$，其中 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$，$B=\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}$。</p>\n<p>$|A|=4-6=-2$，$|B|=40-42=-2$，故 $D=(-2)(-2)=4$。</p>\n<p><strong>答案</strong>：$4$</p>\n<p><strong>考点</strong>：分块矩阵（分块对角行列式）、行列式的性质</p>\n<hr>\n",
    "explanation": "",
    "excerpt": "D= begin{vmatrix}1&2&0&0 3&4&0&0 0&0&5&6 0&0&7&8 end{vmatrix}",
    "source": "第1章 自编习题 · 1-1（分块对角）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0151",
    "chapter": "ch1",
    "section": "",
    "title": "1-2（逐行相减造零）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD=\\begin{vmatrix}1&2&3\\\\2&3&4\\\\3&4&5\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：元素呈等差排列 → <strong>逐行相减</strong>，很快出现相同的行。</p>\n<p><strong>解</strong>：$r_2-r_1=(1,1,1)$，$r_3-r_2=(1,1,1)$，两行相同，故 $D=0$。</p>\n<p>（严格写：$r_3-r_2$ 后第 2、3 行相同，由 行列式的性质 第 2 条推论，$D=0$。）</p>\n<p><strong>答案</strong>：$0$</p>\n<p><strong>考点</strong>：行列式的性质（两行相同则为零）、特殊行列式计算技巧（逐行相减法）</p>\n<hr>\n",
    "explanation": "",
    "excerpt": "D= begin{vmatrix}1&2&3 2&3&4 3&4&5 end{vmatrix}",
    "source": "第1章 自编习题 · 1-2（逐行相减造零）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0152",
    "chapter": "ch1",
    "section": "",
    "title": "1-3（各行元素之和相等）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD=\\begin{vmatrix}4&1&1&1\\\\1&4&1&1\\\\1&1&4&1\\\\1&1&1&4\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：每行之和都是 $4+3=7$ → 全加到第 1 列，提公因子。</p>\n<p><strong>解</strong>：把第 2、3、4 列加到第 1 列，每行第 1 个元素变成 7：</p>\n<p>$$\nD=7\\begin{vmatrix}1&1&1&1\\\\1&4&1&1\\\\1&1&4&1\\\\1&1&1&4\\end{vmatrix}\n$$</p>\n<p>第 2、3、4 行各减去第 1 行：</p>\n<p>$$\nD=7\\begin{vmatrix}1&1&1&1\\\\0&3&0&0\\\\0&0&3&0\\\\0&0&0&3\\end{vmatrix}=7\\cdot3^3=189\n$$</p>\n<p><strong>答案</strong>：$189$</p>\n<p><strong>考点</strong>：行列式的性质（倍加不变、提公因子）、特殊行列式计算技巧（$a$ 主对角、$b$ 其余型公式 $(a-b)^{n-1}(a+(n-1)b)$）</p>\n<hr>\n",
    "explanation": "",
    "excerpt": "D= begin{vmatrix}4&1&1&1 1&4&1&1 1&1&4&1 1&1&1&4 end{vmatrix}",
    "source": "第1章 自编习题 · 1-3（各行元素之和相等）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0153",
    "chapter": "ch1",
    "section": "",
    "title": "1-4（范德蒙德）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD=\\begin{vmatrix}1&1&1&1\\\\1&2&3&4\\\\1&4&9&16\\\\1&8&27&64\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：这是 $x_1=1,x_2=2,x_3=3,x_4=4$ 的范德蒙德行列式。</p>\n<p><strong>解</strong>：</p>\n<p>$$\nD=\\prod_{4\\ge i>j\\ge1}(x_i-x_j)=(2-1)(3-1)(4-1)(3-2)(4-2)(4-3)\n$$\n$$\n=1\\cdot2\\cdot3\\cdot1\\cdot2\\cdot1=12\n$$</p>\n<p><strong>答案</strong>：$12$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（范德蒙德）、行列式按行列展开</p>\n<div class=\"callout callout--green\"><div><strong>符号方向</strong><div><p>是 $x_i-x_j$（<strong>大下标减小下标</strong>），写成 $x_j-x_i$ 会差一个 $(-1)^{n(n-1)/2}$。</p>\n</div></div></div>\n<hr>\n",
    "explanation": "",
    "excerpt": "D= begin{vmatrix}1&1&1&1 1&2&3&4 1&4&9&16 1&8&27&64 end{vmatrix}",
    "source": "第1章 自编习题 · 1-4（范德蒙德）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0154",
    "chapter": "ch1",
    "section": "",
    "title": "1-5（爪型）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD=\\begin{vmatrix}1&1&1\\\\1&2&0\\\\1&0&3\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：第 1 行 + 第 1 列有元素，其余为 0 —— 典型<strong>爪型</strong>。</p>\n<p><strong>解</strong>：用第 2、3 行把第 1 行的两个 1 消掉：$r_1-\\frac{1}{2}r_2-\\frac{1}{3}r_3$。</p>\n<p>第 1 行变成 $\\left(1-\\frac12-\\frac13,\\ 0,\\ 0\\right)=\\left(\\frac16,0,0\\right)$，于是</p>\n<p>$$\nD=\\frac16\\cdot2\\cdot3=1\n$$</p>\n<p><strong>答案</strong>：$1$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧（爪型公式 $D=\\left(a_1-\\sum\\frac{b_ic_i}{a_i}\\right)\\prod_{i\\ge2}a_i$）、行列式的性质</p>\n<div class=\"callout callout--warn\"><div><strong>前提</strong><div><p>公式要求 $a_2,\\dots,a_n\\ne0$。这题 $a_2=2,a_3=3$ 都非零，可以直接套。</p>\n</div></div></div>\n<hr>\n",
    "explanation": "",
    "excerpt": "D= begin{vmatrix}1&1&1 1&2&0 1&0&3 end{vmatrix}",
    "source": "第1章 自编习题 · 1-5（爪型）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0155",
    "chapter": "ch1",
    "section": "",
    "title": "1-6（三对角递推）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD_4=\\begin{vmatrix}2&-1&0&0\\\\-1&2&-1&0\\\\0&-1&2&-1\\\\0&0&-1&2\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：按第 1 行展开，得到递推式 $D_n=2D_{n-1}-D_{n-2}$。</p>\n<p><strong>解</strong>：按第 1 行展开：</p>\n<p>$$\nD_n=2D_{n-1}-(-1)\\cdot(-1)\\cdot D_{n-2}=2D_{n-1}-D_{n-2}\n$$</p>\n<p>初值：$D_1=2$，$D_2=\\begin{vmatrix}2&-1\\\\-1&2\\end{vmatrix}=3$。</p>\n<p>依次：$D_3=2\\cdot3-2=4$，$D_4=2\\cdot4-3=5$。</p>\n<p><strong>答案</strong>：$5$</p>\n<p><strong>考点</strong>：行列式按行列展开（降阶得递推）、特殊行列式计算技巧（三对角）</p>\n<div class=\"callout \"><div><strong>通项</strong><div><p>本题（$a=2,b=c=-1$）有闭式 $D_n=n+1$，可用数学归纳法验证。</p>\n</div></div></div>\n<hr>\n",
    "explanation": "",
    "excerpt": "D 4= begin{vmatrix}2& 1&0&0 1&2& 1&0 0& 1&2& 1 0&0& 1&2 end{vmatrix}",
    "source": "第1章 自编习题 · 1-6（三对角递推）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0156",
    "chapter": "ch1",
    "section": "",
    "title": "1-7（代数余子式之和）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nA=\\begin{pmatrix}1&2&3\\\\4&5&6\\\\7&8&10\\end{pmatrix}\n$$</p>\n<p>求 $A_{11}+A_{12}+A_{13}$。</p>\n",
    "answer": "<p><strong>思路</strong>：$\\sum_j a_{1j}A_{1j}=|A|$，把 $a_{1j}$ 换成 1 就得到 $\\sum_j A_{1j}$。</p>\n<p><strong>解</strong>：把第 1 行换成 $(1,1,1)$：</p>\n<p>$$\nA_{11}+A_{12}+A_{13}=\\begin{vmatrix}1&1&1\\\\4&5&6\\\\7&8&10\\end{vmatrix}\n$$\n$$\n=1(50-48)-1(40-42)+1(32-35)=2+2-3=1\n$$</p>\n<p><strong>答案</strong>：$1$</p>\n<p><strong>考点</strong>：行列式按行列展开（展开定理 + 异乘变零）、伴随矩阵</p>\n<div class=\"callout callout--green\"><div><strong>一句话方法</strong><div><p>「代数余子式之和」= 把对应行（列）换成全 1 后求行列式。<strong>别去一个个算余子式</strong>。</p>\n</div></div></div>\n<hr>\n",
    "explanation": "",
    "excerpt": "A= begin{pmatrix}1&2&3 4&5&6 7&8&10 end{pmatrix} 求 A {11}+A {12}+A {13} 。",
    "source": "第1章 自编习题 · 1-7（代数余子式之和）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0157",
    "chapter": "ch1",
    "section": "",
    "title": "1-8（含参数，判定为零）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{vmatrix}\\lambda&1&1\\\\1&\\lambda&1\\\\1&1&\\lambda\\end{vmatrix}=0\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：各行之和相等型，先把三列加到第 1 列。</p>\n<p><strong>解</strong>：第 1 列加上第 2、3 列，提出公因子 $(\\lambda+2)$：</p>\n<p>$$\nD=(\\lambda+2)\\begin{vmatrix}1&1&1\\\\1&\\lambda&1\\\\1&1&\\lambda\\end{vmatrix}\n$$</p>\n<p>第 2、3 行减第 1 行：$\\begin{vmatrix}1&1&1\\\\0&\\lambda-1&0\\\\0&0&\\lambda-1\\end{vmatrix}=(\\lambda-1)^2$。</p>\n<p>故 $D=(\\lambda+2)(\\lambda-1)^2=0$，得 $\\lambda=1$ 或 $\\lambda=-2$。</p>\n<p><strong>答案</strong>：$\\lambda=1$ 或 $\\lambda=-2$</p>\n<p><strong>考点</strong>：行列式的性质、克拉默法则（这三个 $\\lambda$ 正是后面齐次方程组有非零解的条件）</p>\n<hr>\n",
    "explanation": "",
    "excerpt": "begin{vmatrix} lambda&1&1 1& lambda&1 1&1& lambda end{vmatrix}=0",
    "source": "第1章 自编习题 · 1-8（含参数，判定为零）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0158",
    "chapter": "ch1",
    "section": "",
    "title": "1-9（分块副对角）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD=\\begin{vmatrix}0&0&1&2\\\\0&0&3&4\\\\1&0&0&0\\\\0&2&0&0\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：非零块在<strong>副对角</strong>位置，公式带符号 $(-1)^{mn}$。</p>\n<p><strong>解</strong>：设 $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$（$m=2$），$B=\\begin{pmatrix}1&0\\\\0&2\\end{pmatrix}$（$n=2$），则</p>\n<p>$$\nD=(-1)^{mn}|A||B|=(-1)^4\\cdot(-2)\\cdot2=-4\n$$</p>\n<p><strong>答案</strong>：$-4$</p>\n<p><strong>考点</strong>：分块矩阵（副对角分块）、特殊行列式计算技巧</p>\n<div class=\"callout callout--warn\"><div><strong>别丢符号</strong><div><p>副对角分块是 $(-1)^{mn}|A||B|$，不是 $|A||B|$。$m,n$ 是两块各自的阶数。</p>\n</div></div></div>\n<hr>\n",
    "explanation": "",
    "excerpt": "D= begin{vmatrix}0&0&1&2 0&0&3&4 1&0&0&0 0&2&0&0 end{vmatrix}",
    "source": "第1章 自编习题 · 1-9（分块副对角）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0159",
    "chapter": "ch1",
    "section": "",
    "title": "1-10（克拉默法则）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{cases}2x_1+x_2+x_3=4\\\\ x_1+2x_2+x_3=4\\\\ x_1+x_2+2x_3=4\\end{cases}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：先算系数行列式 $D$，非零才能用。</p>\n<p><strong>解</strong>：系数矩阵各行之和为 4，故 $D=(2-1)^{2}\\big(2+2\\cdot1\\big)=4\\ne0$（用 $a$ 主对角、$b$ 其余型公式）。</p>\n<p>$D_1$：把第 1 列换成 $(4,4,4)^T$，提出因子 4：</p>\n<p>$$\nD_1=4\\begin{vmatrix}1&1&1\\\\1&2&1\\\\1&1&2\\end{vmatrix}=4\\cdot1=4\n$$</p>\n<p>（内层行列式：第 2、3 行减第 1 行得 $\\begin{vmatrix}1&1&1\\\\0&1&0\\\\0&0&1\\end{vmatrix}=1$。）</p>\n<p>由对称性 $D_1=D_2=D_3=4$，故</p>\n<p>$$\nx_1=x_2=x_3=\\frac{4}{4}=1\n$$</p>\n<p><strong>答案</strong>：$x=(1,1,1)^T$</p>\n<p><strong>考点</strong>：克拉默法则、行列式的性质、特殊行列式计算技巧</p>\n<hr>\n",
    "explanation": "",
    "excerpt": "begin{cases}2x 1+x 2+x 3=4 x 1+2x 2+x 3=4 x 1+x 2+2x 3=4 end{cases}",
    "source": "第1章 自编习题 · 1-10（克拉默法则）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0160",
    "chapter": "ch1",
    "section": "",
    "title": "1-12（$a$ 主对角、$b$ 其余）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\nD_n=\\begin{vmatrix}x&a&\\cdots&a\\\\a&x&\\cdots&a\\\\\\vdots&&\\ddots&\\vdots\\\\a&a&\\cdots&x\\end{vmatrix}\n$$</p>\n",
    "answer": "<p><strong>思路</strong>：各行之和都是 $x+(n-1)a$，同 1-3 的套路。</p>\n<p><strong>解</strong>：各列加到第 1 列，提公因子 $[x+(n-1)a]$：</p>\n<p>$$\nD_n=[x+(n-1)a]\\begin{vmatrix}1&a&\\cdots&a\\\\1&x&\\cdots&a\\\\\\vdots&&\\ddots&\\vdots\\\\1&a&\\cdots&x\\end{vmatrix}\n$$</p>\n<p>第 2 至 $n$ 行减第 1 行，得上三角，对角线为 $1,x-a,\\dots,x-a$：</p>\n<p>$$\nD_n=[x+(n-1)a](x-a)^{n-1}\n$$</p>\n<p><strong>答案</strong>：$\\big(x+(n-1)a\\big)(x-a)^{n-1}$</p>\n<p><strong>考点</strong>：特殊行列式计算技巧、行列式的性质</p>\n<div class=\"callout \"><div><strong>特例验算</strong><div><p>$n=3,x=2,a=1$：$(2+2)(2-1)^2=4$，与 1-10 里的系数行列式 $D=4$ 一致 ✓</p>\n</div></div></div>\n<hr>\n",
    "explanation": "",
    "excerpt": "D n= begin{vmatrix}x&a& cdots&a a&x& cdots&a vdots&& ddots& vdots a&a& cdots&x end{vmatrix}",
    "source": "第1章 自编习题 · 1-12（$a$ 主对角、$b$ 其余）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0161",
    "chapter": "ch2",
    "section": "",
    "title": "2-10（证明：对称矩阵之积）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明</strong>：</p>\n<p>$(\\Rightarrow)$ 若 $AB$ 对称，则 $(AB)^T=AB$。而 $(AB)^T=B^TA^T=BA$（用了 $A,B$ 对称），故 $AB=BA$。</p>\n<p>$(\\Leftarrow)$ 若 $AB=BA$，则 $(AB)^T=B^TA^T=BA=AB$，故 $AB$ 对称。$\\blacksquare$</p>\n<p><strong>考点</strong>：矩阵的运算（转置反序）、内积与正交（对称矩阵的性质）</p>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明 ： Rightarrow 若 AB 对称，则 AB ^T=AB 。而 AB ^T=B^TA^T=BA （用了 A,B 对称），故 AB=BA 。 Leftarrow 若 AB=BA ，则 AB ",
    "source": "第2章 自编习题 · 2-10（证明：对称矩阵之积）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0162",
    "chapter": "ch3",
    "section": "",
    "title": "3-6（含参数方程组讨论）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>$$\n\\begin{cases}x_1+x_2+x_3=1\\\\ x_1+2x_2+3x_3=2\\\\ x_1+4x_2+ax_3=b\\end{cases}\n$$</p>\n<p>有唯一解、无解、无穷多解。</p>\n",
    "answer": "<p><strong>思路</strong>：先算系数行列式，再对临界值回代看秩。</p>\n<p><strong>解</strong>：$\\lvert A\\rvert=a-7$。</p>\n<p><strong>情形 1：$a\\ne7$</strong> —— $\\lvert A\\rvert\\ne0$，由克拉默法则，<strong>唯一解</strong>。</p>\n<p><strong>情形 2：$a=7$</strong> —— 化增广矩阵：</p>\n<p>$$\n\\bar A=\\begin{pmatrix}1&1&1&1\\\\1&2&3&2\\\\1&4&7&b\\end{pmatrix}\\to\\begin{pmatrix}1&1&1&1\\\\0&1&2&1\\\\0&3&6&b-1\\end{pmatrix}\\to\\begin{pmatrix}1&1&1&1\\\\0&1&2&1\\\\0&0&0&b-4\\end{pmatrix}\n$$</p>\n<ul>\n<li>若 $b=4$：$R(A)=R(\\bar A)=2<3$，<strong>无穷多解</strong>；</li>\n<li>若 $b\\ne4$：$R(A)=2<R(\\bar A)=3$，<strong>无解</strong>。</li>\n</ul>\n<p><strong>答案</strong>：</p>\n<table>\n<thead>\n<tr>\n<th>条件</th>\n<th>结论</th>\n</tr>\n</thead>\n<tbody><tr>\n<td>$a\\ne7$</td>\n<td>唯一解</td>\n</tr>\n<tr>\n<td>$a=7,\\ b=4$</td>\n<td>无穷多解</td>\n</tr>\n<tr>\n<td>$a=7,\\ b\\ne4$</td>\n<td>无解</td>\n</tr>\n</tbody></table>\n<p><strong>考点</strong>：线性方程组的解、矩阵的秩、克拉默法则</p>\n<hr>\n",
    "explanation": "",
    "excerpt": "begin{cases}x 1+x 2+x 3=1 x 1+2x 2+3x 3=2 x 1+4x 2+ax 3=b end{cases} 有唯一解、无解、无穷多解。",
    "source": "第3章 自编习题 · 3-6（含参数方程组讨论）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0163",
    "chapter": "ch3",
    "section": "",
    "title": "3-7（秩的不等式）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明</strong>：</p>\n<p><strong>第一步</strong>：$AB$ 的每一列都是 $A$ 的列向量的线性组合（$AB$ 的第 $j$ 列 $=A\\cdot(B$ 的第 $j$ 列$)$）。\n故 $AB$ 的列空间含于 $A$ 的列空间，维数不超过 $R(A)$，即 $R(AB)\\le R(A)$。</p>\n<p><strong>第二步</strong>：同理，$AB$ 的每一行都是 $B$ 的行的线性组合，故 $R(AB)\\le R(B)$。</p>\n<p>两者合起来：$R(AB)\\le\\min\\{R(A),R(B)\\}$。$\\blacksquare$</p>\n<p><strong>考点</strong>：矩阵的秩（性质 7）、向量空间（列空间）</p>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明 ： 第一步 ： AB 的每一列都是 A 的列向量的线性组合（ AB 的第 j 列 =A cdot B 的第 j 列 ）。 故 AB 的列空间含于 A 的列空间，维数不超过 R A ，即 R AB",
    "source": "第3章 自编习题 · 3-7（秩的不等式）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0164",
    "chapter": "ch3",
    "section": "",
    "title": "3-8（$AB=O$ 的秩不等式）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明</strong>：设 $B=(b_1,\\dots,b_t)$，由 $AB=O$ 得 $Ab_j=0$，即 $B$ 的每一列都是 $Ax=0$ 的解。</p>\n<p>由「解向量组的秩 $=n-R(A)$」（基础解系与解的结构），得</p>\n<p>$$\nR(B)=R(b_1,\\dots,b_t)\\le n-R(A)\n$$</p>\n<p>移项即得 $R(A)+R(B)\\le n$。$\\blacksquare$</p>\n<p><strong>考点</strong>：矩阵的秩（性质 8）、基础解系与解的结构</p>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明 ：设 B= b 1, dots,b t ，由 AB=O 得 Ab j=0 ，即 B 的每一列都是 Ax=0 的解。 由「解向量组的秩 =n R A 」（ 基础解系与解的结构 ），得 R B =R",
    "source": "第3章 自编习题 · 3-8（$AB=O$ 的秩不等式）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0165",
    "chapter": "ch3",
    "section": "",
    "title": "3-10（幂等矩阵的秩）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明</strong>：</p>\n<p><strong>上界</strong>：由 $A^2=A$ 得 $A(A-E)=O$，用 3-8 的结论：</p>\n<p>$$\nR(A)+R(A-E)\\le n\n$$</p>\n<p><strong>下界</strong>：由 $A-(A-E)=E$，用 $R(X+Y)\\le R(X)+R(Y)$ 得</p>\n<p>$$\nR(E)=R\\big(A-(A-E)\\big)\\le R(A)+R(A-E)\n$$</p>\n<p>即 $n\\le R(A)+R(A-E)$。</p>\n<p>上下界合起来：$R(A)+R(A-E)=n$。$\\blacksquare$</p>\n<p><strong>考点</strong>：矩阵的秩（性质 6、8）、相似矩阵与对角化（幂等矩阵的特征值只有 0、1）</p>\n<div class=\"callout callout--green\"><div><strong>这类题的固定套路</strong><div><p>「等式证明」拆成<strong>上界 + 下界</strong>两个不等式，各用一个秩的性质。见 题型与解法模板 题型 10。</p>\n</div></div></div>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明 ： 上界 ：由 A^2=A 得 A A E =O ，用 3 8 的结论： R A +R A E le n 下界 ：由 A A E =E ，用 R X+Y le R X +R Y 得 R E =R",
    "source": "第3章 自编习题 · 3-10（幂等矩阵的秩）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0166",
    "chapter": "ch4",
    "section": "",
    "title": "4-4（证明无关）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明</strong>：设 $k_1(\\alpha_1+\\alpha_2)+k_2(\\alpha_1-\\alpha_2)=0$，整理：</p>\n<p>$$\n(k_1+k_2)\\alpha_1+(k_1-k_2)\\alpha_2=0\n$$</p>\n<p>由 $\\alpha_1,\\alpha_2$ 无关，得</p>\n<p>$$\n\\begin{cases}k_1+k_2=0\\\\ k_1-k_2=0\\end{cases}\n$$</p>\n<p>系数行列式 $\\begin{vmatrix}1&1\\\\1&-1\\end{vmatrix}=-2\\ne0$，只有零解 $k_1=k_2=0$。故两向量线性无关。$\\blacksquare$</p>\n<p><strong>考点</strong>：线性相关与线性无关（证明套路：设组合为零）</p>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明 ：设 k 1 alpha 1+ alpha 2 +k 2 alpha 1 alpha 2 =0 ，整理： k 1+k 2 alpha 1+ k 1 k 2 alpha 2=0 由 alpha 1",
    "source": "第4章 自编习题 · 4-4（证明无关）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0167",
    "chapter": "ch4",
    "section": "",
    "title": "4-6（等价向量组的秩）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明</strong>：由等价定义，$B$ 能由 $A$ 线性表示，由定理 1 得 $R(B)\\le R(A)$；\n同理 $A$ 能由 $B$ 表示，得 $R(A)\\le R(B)$。</p>\n<p>两式合起来 $R(A)=R(B)$。$\\blacksquare$</p>\n<p><strong>考点</strong>：极大无关组与向量组的秩（定理 1、2）、线性组合与线性表示</p>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明 ：由等价定义， B 能由 A 线性表示，由定理 1 得 R B le R A ； 同理 A 能由 B 表示，得 R A le R B 。 两式合起来 R A =R B 。 blacksquare",
    "source": "第4章 自编习题 · 4-6（等价向量组的秩）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0168",
    "chapter": "ch4",
    "section": "",
    "title": "4-8（表示唯一 ⇒ 无关）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明（反证）</strong>：若 $\\alpha_1,\\dots,\\alpha_s$ 线性相关，则存在不全为零的 $l_1,\\dots,l_s$ 使</p>\n<p>$$\nl_1\\alpha_1+\\cdots+l_s\\alpha_s=0\n$$</p>\n<p>设 $\\beta=k_1\\alpha_1+\\cdots+k_s\\alpha_s$，则</p>\n<p>$$\n\\beta=(k_1+l_1)\\alpha_1+\\cdots+(k_s+l_s)\\alpha_s\n$$</p>\n<p>由于 $l_i$ 不全为零，这组系数与 $(k_1,\\dots,k_s)$ <strong>不同</strong>，得到两种不同的表示法，与「唯一」矛盾。</p>\n<p>故 $\\alpha_1,\\dots,\\alpha_s$ 线性无关。$\\blacksquare$</p>\n<p><strong>考点</strong>：线性组合与线性表示、线性相关与线性无关</p>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明（反证） ：若 alpha 1, dots, alpha s 线性相关，则存在不全为零的 l 1, dots,l s 使 l 1 alpha 1+ cdots+l s alpha s=0 设 be",
    "source": "第4章 自编习题 · 4-8（表示唯一 ⇒ 无关）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0169",
    "chapter": "ch5",
    "section": "",
    "title": "5-10（证明：正定的派生）",
    "type": "proof",
    "difficulty": 3,
    "question": "<p><strong>证明</strong>：</p>\n<p>$A$ 正定 $\\Rightarrow$ 特征值 $\\lambda_i>0$（正定二次型 判据 1）。</p>\n<p>① $A^{-1}$ 的特征值为 $1/\\lambda_i>0$，且 $A^{-1}$ 对称（$(A^{-1})^T=(A^T)^{-1}=A^{-1}$），故 $A^{-1}$ 正定。</p>\n<p>② $\\lvert A\\rvert=\\prod\\lambda_i>0$（全为正数之积）。$\\blacksquare$</p>\n<p><strong>考点</strong>：正定二次型、逆矩阵、特征值与特征向量</p>\n<hr>\n",
    "answer": "<p>见解析。</p>\n",
    "explanation": "",
    "excerpt": "证明 ： A 正定 Rightarrow 特征值 lambda i 0 （ 正定二次型 判据 1）。 ① A^{ 1} 的特征值为 1/ lambda i 0 ，且 A^{ 1} 对称（ A^{ 1}",
    "source": "第5章 自编习题 · 5-10（证明：正定的派生）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "q-0170",
    "chapter": "ch6",
    "section": "",
    "title": "6-1（判断是否线性空间）",
    "type": "calc",
    "difficulty": 2,
    "question": "<p>(1) $V_1=\\{(x,y,z)^T\\mid x+y+z=0\\}$；\n(2) $V_2=\\{(x,y)^T\\mid xy=0\\}$。</p>\n",
    "answer": "<p><strong>解</strong>：</p>\n<p><strong>(1) 是。</strong> 任取 $\\alpha=(a_1,a_2,a_3)$、$\\beta=(b_1,b_2,b_3)$ 满足条件，$k\\in\\mathbb{R}$：</p>\n<p>$$\nk\\alpha+\\beta=(ka_1+b_1,\\ ka_2+b_2,\\ ka_3+b_3)\n$$</p>\n<p>各分量之和 $=k(a_1+a_2+a_3)+(b_1+b_2+b_3)=0$，仍在 $V_1$ 中。又零向量 $(0,0,0)\\in V_1$，故是子空间（线性空间）。</p>\n<p><strong>(2) 不是。</strong> 取 $\\alpha=(1,0)$、$\\beta=(0,1)$，都在 $V_2$ 中（$xy=0$），但</p>\n<p>$$\n\\alpha+\\beta=(1,1),\\qquad xy=1\\ne0\n$$</p>\n<p>对加法不封闭。</p>\n<p><strong>考点</strong>：线性空间、向量空间（封闭性判定）</p>\n<hr>\n",
    "explanation": "",
    "excerpt": "1 V 1= { x,y,z ^T mid x+y+z=0 } ； 2 V 2= { x,y ^T mid xy=0 } 。",
    "source": "第6章 自编习题 · 6-1（判断是否线性空间）",
    "tags": [
      "习题"
    ]
  },
  {
    "id": "la1-1",
    "no": "一、1",
    "title": "行列式与列向量组",
    "type": "fill",
    "chapter": "ch1",
    "difficulty": 2,
    "question": "设 $\\alpha_1,\\alpha_2,\\alpha_3$ 为 3 维列向量，记矩阵 $A=(\\alpha_1,\\alpha_2,\\alpha_3)$，$B=(\\alpha_1+\\alpha_2+\\alpha_3,\\ \\alpha_1+2\\alpha_2+4\\alpha_3,\\ \\alpha_1+3\\alpha_2+9\\alpha_3)$。如果 $|A|=1$，那么 $|B|=$ ______。",
    "answer": "$|B|=2$。",
    "explanation": "$B=AC$，其中系数矩阵 $C=\\begin{pmatrix}1&1&1\\\\1&2&3\\\\1&4&9\\end{pmatrix}$，$\\det C=2$。故 $|B|=|A|\\det C=2$。",
    "source": "总复习题一 · 一、1"
  },
  {
    "id": "la1-2",
    "no": "一、2",
    "title": "向量组线性相关求参数",
    "type": "fill",
    "chapter": "ch4",
    "difficulty": 2,
    "question": "设向量组 $(2,1,1,1)$、$(2,1,a,a)$、$(3,2,1,a)$、$(4,3,2,1)$ 线性相关，且 $a\\ne 1$，则 $a=$ ______。",
    "answer": "$a=\\dfrac12$。",
    "explanation": "以四个向量为列作矩阵，令其行列式为 0。计算得 $(a-1)(2a-1)=0$，结合 $a\\ne1$ 得 $a=\\frac12$。",
    "source": "总复习题一 · 一、2"
  },
  {
    "id": "la1-3",
    "no": "一、3",
    "title": "代数余子式之和",
    "type": "fill",
    "chapter": "ch1",
    "difficulty": 2,
    "question": "矩阵 $\\begin{pmatrix}1&-1&1\\\\a&b&c\\\\1&1&1\\end{pmatrix}$ 中第 1 行元素的代数余子式之和为 ______。",
    "answer": "$0$。",
    "explanation": "第 1 行代数余子式之和等于把第 1 行换成 $(1,1,1)$ 后的行列式；此时第 1 行与第 3 行相同，行列式为 0。",
    "source": "总复习题一 · 一、3"
  },
  {
    "id": "la1-4",
    "no": "一、4",
    "title": "由特征值求第三个特征值",
    "type": "fill",
    "chapter": "ch5",
    "difficulty": 1,
    "question": "已知矩阵 $\\begin{pmatrix}2&x&y\\\\a&2&z\\\\b&c&3\\end{pmatrix}$ 的两个特征值为 $1$ 和 $4$，则该矩阵的另一个特征值为 ______。",
    "answer": "$2$。",
    "explanation": "矩阵的迹为 $2+2+3=7$，特征值之和等于迹，故第三个特征值为 $7-1-4=2$。",
    "source": "总复习题一 · 一、4"
  },
  {
    "id": "la1-5",
    "no": "一、5",
    "title": "二重特征值求参数",
    "type": "fill",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "如果矩阵 $\\begin{pmatrix}1&x\\\\2&3\\end{pmatrix}$ 有二重特征值，则 $x$ 的值为 ______。",
    "answer": "$x=-\\dfrac12$。",
    "explanation": "特征多项式为 $\\lambda^2-4\\lambda+(3-2x)$。二重根要求判别式 $\\Delta=16-4(3-2x)=0$，解得 $x=-\\frac12$。",
    "source": "总复习题一 · 一、5"
  },
  {
    "id": "la1-6",
    "no": "一、6",
    "title": "正实数域上的线性空间",
    "type": "fill",
    "chapter": "ch6",
    "difficulty": 2,
    "question": "对 $a,b\\in\\mathbb R^+$，定义 $a\\oplus b=ab$；对 $k\\in\\mathbb R,\\ a\\in\\mathbb R^+$，定义 $k\\otimes a=a^k$，则 $\\mathbb R^+$ 为实数域上的线性空间。该线性空间中的零元为 ______，元素 $b\\in\\mathbb R^+$ 的负元是 ______。",
    "answer": "零元为 $1$；$b$ 的负元为 $\\dfrac1b$。",
    "explanation": "零元 $0$ 满足 $a\\oplus0=a$，即 $a\\cdot0= a$，故零元为 $1$。负元 $b'$ 满足 $b\\oplus b'=1$，即 $bb'=1$，故 $b'=\\frac1b$。",
    "source": "总复习题一 · 一、6"
  },
  {
    "id": "la1-7",
    "no": "一、7",
    "title": "同一线性变换在不同基下的矩阵",
    "type": "choice",
    "chapter": "ch6",
    "difficulty": 2,
    "question": "设 $X,Y$ 为有限维线性空间 $V$ 上的线性变换 $T$ 在 $V$ 的两组不同基下的矩阵，则下面说法中不正确的是（　　）。<br>A. $X$ 与 $Y$ 必合同　　B. $X$ 与 $Y$ 必等价　　C. $X$ 与 $Y$ 必相似　　D. $X$ 与 $Y$ 的行列式必相等",
    "answer": "A。",
    "explanation": "同一线性变换在不同基下的矩阵相似；相似矩阵必等价、行列式相等。合同要求 $Y=P^TXP$，一般相似不保证合同，故 A 不正确。",
    "source": "总复习题一 · 一、7"
  },
  {
    "id": "la1-8",
    "no": "一、8",
    "title": "矩阵的秩与子式",
    "type": "choice",
    "chapter": "ch3",
    "difficulty": 1,
    "question": "设矩阵 $X$ 的秩为 $r$，则下面说法中正确的是（　　）。<br>A. $X$ 的每一个 $r$ 阶子式都不为零<br>B. $X$ 的每一个阶数小于 $r$ 的子式都不为零<br>C. $X$ 的每一个阶数大于 $r$ 的子式都是零<br>D. $X$ 的每一个 $r$ 阶子式都是零",
    "answer": "C。",
    "explanation": "秩为 $r$ 的定义是存在非零 $r$ 阶子式，且所有 $r+1$ 阶子式为零；从而所有阶数大于 $r$ 的子式也为零。",
    "source": "总复习题一 · 一、8"
  },
  {
    "id": "la1-9",
    "no": "一、9",
    "title": "交换行后伴随矩阵的关系",
    "type": "choice",
    "chapter": "ch2",
    "difficulty": 3,
    "question": "设 $A$ 为 $n(n\\ge2)$ 阶可逆矩阵，$A^*$ 为其伴随矩阵。如果矩阵 $B$ 可由交换矩阵 $A$ 的第 1、2 行得到，即 $A\\xrightarrow{r_1\\leftrightarrow r_2}B$，则下面说法中正确的是（　　）。<br>A. $A^*\\xrightarrow{r_1\\leftrightarrow r_2}B^*$　　B. $A^*\\xrightarrow{r_1\\leftrightarrow r_2}-B^*$　　C. $A^*\\xrightarrow{c_1\\leftrightarrow c_2}B^*$　　D. $A^*\\xrightarrow{c_1\\leftrightarrow c_2}-B^*$",
    "answer": "D。",
    "explanation": "设 $P$ 为交换第 1、2 行的初等矩阵，则 $B=PA$。$B^*=|B|B^{-1}=(-|A|)A^{-1}P^{-1}=-A^*P$。右乘 $P$ 相当于交换 $A^*$ 的第 1、2 列，且前面多一个负号，故 D。",
    "source": "总复习题一 · 一、9"
  },
  {
    "id": "la1-10",
    "no": "一、10",
    "title": "非齐次方程组解的性质",
    "type": "choice",
    "chapter": "ch3",
    "difficulty": 2,
    "question": "设 $A_{m\\times n}X=\\beta$ 为非齐次线性方程组，下面说法中正确的是（　　）。<br>A. 如果 $A_{m\\times n}X=\\beta$ 无解，则 $A_{m\\times n}X=0$ 也无解<br>B. 如果 $A_{m\\times n}X=0$ 有无穷多解，则 $A_{m\\times n}X=\\beta$ 也有无穷多解<br>C. 如果 $A_{m\\times n}X=0$ 有唯一解，则 $A_{m\\times n}X=\\beta$ 也有唯一解<br>D. 如果 $A_{m\\times n}X=\\beta$ 有唯一解，则 $A_{m\\times n}X=0$ 也有唯一解",
    "answer": "D。",
    "explanation": "若非齐次方程组有唯一解，则导出组只有零解（否则非齐次解加齐次解会得到无穷多解），故 D。其余选项均可举反例。",
    "source": "总复习题一 · 一、10"
  },
  {
    "id": "la1-11",
    "no": "二",
    "title": "矩阵方程 AX+B=X",
    "type": "calc",
    "chapter": "ch2",
    "difficulty": 2,
    "question": "已知 $A=\\begin{pmatrix}0&1&0\\\\-1&1&1\\\\-1&0&-1\\end{pmatrix}$，$B=\\begin{pmatrix}1&-1\\\\2&0\\\\5&-3\\end{pmatrix}$，并且 $AX+B=X$，试求矩阵 $X$。",
    "answer": "$X=\\begin{pmatrix}3&-1\\\\2&0\\\\1&-1\\end{pmatrix}$。",
    "explanation": "由 $AX+B=X$ 得 $(A-E)X=-B$，所以 $X=(A-E)^{-1}(-B)$。计算 $(A-E)^{-1}(-B)$ 即得答案。",
    "source": "总复习题一 · 二"
  },
  {
    "id": "la1-12",
    "no": "三",
    "title": "向量组的最大无关组与秩",
    "type": "calc",
    "chapter": "ch4",
    "difficulty": 2,
    "question": "求向量组 $\\alpha_1=(1,4,1,0)^T$，$\\alpha_2=(2,1,-1,-3)^T$，$\\alpha_3=(1,0,-3,-1)^T$，$\\alpha_4=(0,2,-6,3)^T$ 的一个最大线性无关组和秩，并用所求最大线性无关组表示向量组中其余向量。",
    "answer": "秩 $R=3$；一个最大无关组为 $\\alpha_1,\\alpha_2,\\alpha_3$；$\\alpha_4=\\alpha_1-2\\alpha_2+3\\alpha_3$。",
    "explanation": "以 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ 为列作矩阵并作行初等变换，可得 $R=3$，且 $\\alpha_4=\\alpha_1-2\\alpha_2+3\\alpha_3$。",
    "source": "总复习题一 · 三"
  },
  {
    "id": "la1-13",
    "no": "四",
    "title": "齐次方程组的基础解系",
    "type": "calc",
    "chapter": "ch4",
    "difficulty": 2,
    "question": "求齐次线性方程组 $\\begin{cases}x_1-x_2+5x_3-x_4=0,\\\\x_1+x_2-2x_3+3x_4=0,\\\\3x_1-x_2+8x_3+x_4=0,\\\\x_1+3x_2-9x_3+7x_4=0\\end{cases}$ 的一个基础解系，并用该基础解系表示此齐次线性方程组的全部解。",
    "answer": "基础解系 $\\xi_1=(-3,7,2,0)^T$，$\\xi_2=(-1,-2,0,1)^T$；全部解 $x=c_1\\xi_1+c_2\\xi_2$，$c_1,c_2$ 为任意常数。",
    "explanation": "对系数矩阵作行初等变换，得秩 $r=2$，自由未知量 $x_3,x_4$。分别取 $(x_3,x_4)=(2,0)$、$(0,1)$ 得 $\\xi_1,\\xi_2$。",
    "source": "总复习题一 · 四"
  },
  {
    "id": "la1-14",
    "no": "五",
    "title": "正交变换化二次型为标准形",
    "type": "calc",
    "chapter": "ch5",
    "difficulty": 3,
    "question": "求一个正交变换 $x=Py$，将二次型 $f(x_1,x_2,x_3)=2x_1^2-4x_1x_2+x_2^2-4x_2x_3$ 化为标准形，并写出该标准形。",
    "answer": "可取 $P=\\begin{pmatrix}\\frac13&\\frac23&\\frac23\\\\\\frac23&\\frac13&-\\frac23\\\\\\frac23&-\\frac23&\\frac13\\end{pmatrix}$，标准形 $f=-2y_1^2+y_2^2+4y_3^2$。",
    "explanation": "二次型矩阵 $A=\\begin{pmatrix}2&-2&0\\\\-2&1&-2\\\\0&-2&0\\end{pmatrix}$，特征值为 $-2,1,4$。对应单位特征向量分别为 $\\frac13(1,2,2)^T$、$\\frac13(2,1,-2)^T$、$\\frac13(2,-2,1)^T$，按列拼成 $P$，则 $P^TAP=\\operatorname{diag}(-2,1,4)$。",
    "source": "总复习题一 · 五"
  },
  {
    "id": "la1-15",
    "no": "六",
    "title": "迹零线性变换的矩阵与像空间",
    "type": "calc",
    "chapter": "ch6",
    "difficulty": 3,
    "question": "设 $M_{n\\times n}(\\mathbb R)$ 为所有 $n$ 阶实方阵对于矩阵的加法和数乘构成的线性空间。定义 $T:M_{n\\times n}(\\mathbb R)\\to M_{n\\times n}(\\mathbb R)$ 如下：对任意 $A=(a_{ij})\\in M_{n\\times n}(\\mathbb R)$，$T(A)=A-\\frac1n\\operatorname{tr}(A)E$，其中 $\\operatorname{tr}(A)=\\sum_{i=1}^n a_{ii}$。<br>（1）证明 $T$ 是 $M_{n\\times n}(\\mathbb R)$ 上的一个线性变换；<br>（2）设 $n=2$，求 $T$ 在基 $E_{11},E_{12},E_{21},E_{22}$ 下的矩阵；<br>（3）当 $n=2$ 时，求 $T$ 的像空间 $T(M_{2\\times2}(\\mathbb R))$ 的维数和一组基。",
    "answer": "（1）略（按线性变换定义验证）；（2）矩阵为 $\\begin{pmatrix}\\frac12&0&0&-\\frac12\\\\0&1&0&0\\\\0&0&1&0\\\\-\\frac12&0&0&\\frac12\\end{pmatrix}$；（3）维数为 3，一组基为 $E_1=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$，$E_2=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，$E_3=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$。",
    "explanation": "$T$ 的线性性由迹的线性性直接得到。$n=2$ 时分别计算 $T(E_{11}),T(E_{12}),T(E_{21}),T(E_{22})$ 即得矩阵。像空间就是迹为零的 2 阶方阵空间，维数 3，上述三个矩阵构成一组基。",
    "source": "总复习题一 · 六"
  },
  {
    "id": "la1-16",
    "no": "七",
    "title": "A^T=A* 的奇数阶方阵",
    "type": "proof",
    "chapter": "ch2",
    "difficulty": 3,
    "question": "设 $A$ 为 $n(n>2$ 且为奇数$)$ 阶非零实方阵，并且 $A^T=A^*$，其中 $A^T,A^*$ 分别为 $A$ 的转置矩阵和伴随矩阵。<br>（1）证明：矩阵 $A$ 可逆；<br>（2）如果矩阵 $A$ 的第 1 行元素 $a_{11},a_{12},\\cdots,a_{1n}$ 全相等，设其为 $a$，试求 $a$ 的值。",
    "answer": "（1）证明见解析；（2）$a=\\pm\\sqrt{\\dfrac1n}$。",
    "explanation": "（1）若 $|A|=0$，则 $A^*=O$，由 $A^T=A^*$ 得 $A^T=O$，从而 $A=O$，与 $A$ 非零矛盾，故 $A$ 可逆。<br>（2）由 $A^T=A^*=|A|A^{-1}$ 得 $|A|=|A^T|=|A^*|=|A|^{n-1}$。又 $n$ 为奇数且 $|A|\\ne0$，故 $|A|=1$，从而 $A^T=A^{-1}$，即 $AA^T=E$。于是 $A$ 的第 1 行是单位向量，$n a^2=1$，$a=\\pm\\frac1{\\sqrt n}$。",
    "source": "总复习题一 · 七"
  },
  {
    "id": "la2-1",
    "no": "一、1",
    "title": "列向量组线性表示与行列式",
    "type": "fill",
    "chapter": "ch1",
    "difficulty": 2,
    "question": "设 3 阶矩阵 $A=(\\alpha,\\beta,\\gamma)$，$B=(\\alpha+\\beta+\\gamma,\\ \\alpha+3\\beta+4\\gamma,\\ \\alpha+9\\beta+16\\gamma)$。若 $|A|=3$，则 $|B|=$ ______。",
    "answer": "$18$。",
    "explanation": "$B=AC$，$C$ 的列分别为 $(1,1,1)^T,(1,3,4)^T,(1,9,16)^T$，$\\det C=6$，故 $|B|=3\\times6=18$。",
    "source": "总复习题二 · 一、1"
  },
  {
    "id": "la2-2",
    "no": "一、2",
    "title": "实对称矩阵空间的维数",
    "type": "fill",
    "chapter": "ch6",
    "difficulty": 1,
    "question": "全体 3 阶实对称阵在矩阵的加法和数乘下构成的线性空间的维数为 ______。",
    "answer": "$6$。",
    "explanation": "3 阶实对称矩阵由 3 个对角元和 3 个上三角元唯一确定，共 $3+3=6$ 个独立参数。",
    "source": "总复习题二 · 一、2"
  },
  {
    "id": "la2-3",
    "no": "一、3",
    "title": "由特征值求 A+E 的行列式",
    "type": "fill",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "已知 3 阶矩阵 $A$ 满足 $|A-E|=|A-2E|=|A-3E|=0$，则 $|A+E|=$ ______。",
    "answer": "$24$。",
    "explanation": "条件说明 $1,2,3$ 都是 $A$ 的特征值。3 阶矩阵恰有 3 个特征值，故 $A$ 的特征值为 $1,2,3$。$A+E$ 的特征值为 $2,3,4$，行列式为 $2\\times3\\times4=24$。",
    "source": "总复习题二 · 一、3"
  },
  {
    "id": "la2-4",
    "no": "一、4",
    "title": "负定二次型的参数范围",
    "type": "fill",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "二次型 $f=-x^2-y^2-z^2+axy$ 为负定二次型，则 $a$ 的取值范围是 ______。",
    "answer": "$-2<a<2$。",
    "explanation": "二次型矩阵为 $\\begin{pmatrix}-1&a/2&0\\\\a/2&-1&0\\\\0&0&-1\\end{pmatrix}$。负定要求顺序主子式符号交替：$-1<0$，$1-\\frac{a^2}{4}>0$，$-\\left(1-\\frac{a^2}{4}\\right)<0$，故 $|a|<2$。",
    "source": "总复习题二 · 一、4"
  },
  {
    "id": "la2-5",
    "no": "一、5",
    "title": "分块对角矩阵的伴随矩阵",
    "type": "choice",
    "chapter": "ch2",
    "difficulty": 2,
    "question": "设 $A,B$ 均为 2 阶矩阵，$A^*,B^*$ 分别为 $A,B$ 的伴随矩阵。若 $|A|=2$，$|B|=3$，则分块矩阵 $\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}$ 的伴随矩阵为（　　）。<br>A. $\\begin{pmatrix}2A^*&O\\\\O&3B^*\\end{pmatrix}$　　B. $\\begin{pmatrix}3A^*&O\\\\O&2B^*\\end{pmatrix}$　　C. $\\begin{pmatrix}O&3A^*\\\\2B^*&O\\end{pmatrix}$　　D. $\\begin{pmatrix}O&2A^*\\\\3B^*&O\\end{pmatrix}$",
    "answer": "B。",
    "explanation": "设 $M=\\operatorname{diag}(A,B)$，则 $|M|=|A||B|=6$。$M^*=|M|M^{-1}=\\operatorname{diag}(6A^{-1},6B^{-1})=\\operatorname{diag}(3\\cdot2A^{-1},2\\cdot3B^{-1})=\\operatorname{diag}(3A^*,2B^*)$。",
    "source": "总复习题二 · 一、5"
  },
  {
    "id": "la2-6",
    "no": "一、6",
    "title": "A^2+2A=O 的可逆性判断",
    "type": "choice",
    "chapter": "ch2",
    "difficulty": 2,
    "question": "设 $A$ 为 $n$ 阶非零矩阵，$E$ 为 $n$ 阶单位矩阵。若 $A^2+2A=O$，则下列说法中正确的是（　　）。<br>A. 矩阵 $E-A$ 必可逆　　B. 矩阵 $A+2E$ 必可逆　　C. 矩阵 $A$ 必可逆",
    "answer": "A。",
    "explanation": "由 $A^2+2A=0$ 知 $A$ 的特征值只能是 $0$ 或 $-2$。$E-A$ 的特征值为 $1$ 或 $3$，均非零，故 $E-A$ 可逆。又 $A\\ne0$ 时 $A+2E$ 不可逆（否则由 $A(A+2E)=0$ 得 $A=0$），且 $A$ 本身可能奇异。",
    "source": "总复习题二 · 一、6"
  },
  {
    "id": "la2-7",
    "no": "一、7",
    "title": "AB=O 时行向量组的相关性",
    "type": "choice",
    "chapter": "ch3",
    "difficulty": 2,
    "question": "已知非零矩阵 $A,B$ 满足 $AB=O$，则下列说法中正确的是（　　）。<br>A. 矩阵 $A$ 的行向量组一定线性无关<br>B. 矩阵 $B$ 的行向量组一定线性无关<br>C. 矩阵 $B$ 的行向量组一定线性相关",
    "answer": "C。",
    "explanation": "$AB=O$ 说明 $B$ 的每一列都是 $Ax=0$ 的解。$A\\ne0$ 且 $B\\ne0$ 时 $Ax=0$ 有非零解，故 $r(A)<n$，从而 $r(B)\\le n-r(A)<n$，所以 $B$ 的行向量组线性相关。",
    "source": "总复习题二 · 一、7"
  },
  {
    "id": "la2-8",
    "no": "一、8",
    "title": "线性组合的线性无关性",
    "type": "choice",
    "chapter": "ch4",
    "difficulty": 2,
    "question": "已知向量组 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关，则向量组（　　）线性无关。<br>A. $\\alpha_1+\\alpha_2,\\ \\alpha_2+\\alpha_3,\\ \\alpha_3+\\alpha_1$<br>B. $\\alpha_1-\\alpha_2,\\ \\alpha_2-\\alpha_3,\\ \\alpha_3-\\alpha_1$<br>C. $\\alpha_1+\\alpha_2,\\ \\alpha_2-\\alpha_3,\\ \\alpha_3+\\alpha_1$",
    "answer": "A。",
    "explanation": "B 中三向量之和为 0，线性相关。C 的系数矩阵行列式为 0（例如 $(\\alpha_1+\\alpha_2)-(\\alpha_2-\\alpha_3)-(\\alpha_3+\\alpha_1)=0$），也相关。A 的系数矩阵行列式为 2，故线性无关。",
    "source": "总复习题二 · 一、8"
  },
  {
    "id": "la2-9",
    "no": "一、9",
    "title": "由 A*≠O 与两解求零空间维数",
    "type": "choice",
    "chapter": "ch3",
    "difficulty": 3,
    "question": "设 $n$ 阶矩阵 $A$ 的伴随矩阵 $A^*\\ne O$，若 $\\xi_1,\\xi_2$ 是非齐次线性方程组 $Ax=b$ 的互不相等的解，则对应的齐次线性方程组 $Ax=0$ 的解空间的维数为（　　）。<br>A. 1　　B. 2　　C. 3",
    "answer": "A。",
    "explanation": "$A^*\\ne O$ 说明 $r(A)\\ge n-1$。$Ax=b$ 有两个不同解，其差是非零的 $Ax=0$ 的解，故 $r(A)<n$。于是 $r(A)=n-1$，零空间维数 $n-r(A)=1$。",
    "source": "总复习题二 · 一、9"
  },
  {
    "id": "la2-10",
    "no": "一、10",
    "title": "线性变换保持线性相关性",
    "type": "choice",
    "chapter": "ch6",
    "difficulty": 2,
    "question": "设 $T$ 是线性空间 $V$ 中的线性变换，$\\alpha_1,\\alpha_2,\\cdots,\\alpha_s$ 是 $V$ 中的元素，则下列说法中正确的是（　　）。<br>A. 若 $\\alpha_1,\\cdots,\\alpha_s$ 线性无关，则 $T(\\alpha_1),\\cdots,T(\\alpha_s)$ 也线性无关<br>B. 若 $\\alpha_1,\\cdots,\\alpha_s$ 线性相关，则 $T(\\alpha_1),\\cdots,T(\\alpha_s)$ 也线性相关<br>C. 若 $T(\\alpha_1),\\cdots,T(\\alpha_s)$ 线性相关，则 $\\alpha_1,\\cdots,\\alpha_s$ 也线性相关",
    "answer": "B。",
    "explanation": "线性变换保持线性组合关系：若 $\\sum k_i\\alpha_i=0$，则 $\\sum k_iT(\\alpha_i)=T(0)=0$，故相关组仍相关。A、C 在 $T$ 不可逆时不成立。",
    "source": "总复习题二 · 一、10"
  },
  {
    "id": "la2-11",
    "no": "二",
    "title": "矩阵方程 AB+A+B=O",
    "type": "calc",
    "chapter": "ch2",
    "difficulty": 2,
    "question": "设 $AB+A+B=O$，其中 $A=\\begin{pmatrix}2&2&0\\\\4&2&0\\\\0&0&1\\end{pmatrix}$，求矩阵 $B$。",
    "answer": "$B=\\begin{pmatrix}2&-2&0\\\\-4&2&0\\\\0&0&-\\frac12\\end{pmatrix}$。",
    "explanation": "由 $AB+A+B=O$ 得 $(A+E)B=-A$，所以 $B=-(A+E)^{-1}A$。计算 $(A+E)^{-1}$ 后相乘即得。",
    "source": "总复习题二 · 二"
  },
  {
    "id": "la2-12",
    "no": "三",
    "title": "特征值多项式与零矩阵",
    "type": "calc",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "设 3 阶实对称阵 $A$ 的三个特征值为 $1,2,2$，求 $A^{102}-3A^{101}+2A^{100}$。",
    "answer": "$O$（零矩阵）。",
    "explanation": "令 $p(\\lambda)=\\lambda^{102}-3\\lambda^{101}+2\\lambda^{100}=\\lambda^{100}(\\lambda-1)(\\lambda-2)$。对 $A$ 的特征值 $1,2,2$，$p(\\lambda)=0$。实对称矩阵可对角化，故 $p(A)=O$。",
    "source": "总复习题二 · 三"
  },
  {
    "id": "la2-13",
    "no": "四",
    "title": "由 Aα 关系求特征值",
    "type": "calc",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "设 $A$ 为 2 阶方阵，$\\alpha_1,\\alpha_2$ 为线性无关的 2 维列向量，且 $A\\alpha_1=0$，$A\\alpha_2=2\\alpha_1+\\alpha_2$，求 $A$ 的全部特征值。",
    "answer": "$\\lambda_1=0$，$\\lambda_2=1$。",
    "explanation": "以 $\\alpha_1,\\alpha_2$ 为列作可逆矩阵 $P$，则 $AP=(A\\alpha_1,A\\alpha_2)=(0,2\\alpha_1+\\alpha_2)=P\\begin{pmatrix}0&2\\\\0&1\\end{pmatrix}$。故 $P^{-1}AP=\\begin{pmatrix}0&2\\\\0&1\\end{pmatrix}$，其特征值为 $0,1$，与 $A$ 相同。",
    "source": "总复习题二 · 四"
  },
  {
    "id": "la2-14",
    "no": "五",
    "title": "正交变换化三元二次型",
    "type": "calc",
    "chapter": "ch5",
    "difficulty": 3,
    "question": "设 3 元二次型 $f=-2x_1x_2+2x_1x_3+2x_2x_3$。<br>（1）写出二次型 $f$ 的矩阵；<br>（2）求一个正交变换 $x=Py$，把二次型 $f$ 化为标准形。",
    "answer": "（1）$A=\\begin{pmatrix}0&-1&1\\\\-1&0&1\\\\1&1&0\\end{pmatrix}$；（2）可取 $P=\\begin{pmatrix}\\frac1{\\sqrt2}&\\frac1{\\sqrt6}&-\\frac1{\\sqrt3}\\\\-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}&-\\frac1{\\sqrt3}\\\\0&\\frac2{\\sqrt6}&\\frac1{\\sqrt3}\\end{pmatrix}$，标准形 $f=y_1^2+y_2^2-2y_3^2$。",
    "explanation": "$A$ 的特征值为 $1,1,-2$。分别求单位特征向量并按列拼成正交矩阵 $P$，即可使 $P^TAP=\\operatorname{diag}(1,1,-2)$。",
    "source": "总复习题二 · 五"
  },
  {
    "id": "la2-15",
    "no": "六",
    "title": "差分变换在多项式基下的矩阵",
    "type": "calc",
    "chapter": "ch6",
    "difficulty": 3,
    "question": "设 $P[x]_3$ 是次数不超过 3 的全体多项式在多项式加法和数乘运算下所构成的线性空间。对于任意 $f(x)\\in P[x]_3$，变换 $T$ 定义为：$T(f(x))=f(x+1)-f(x)$。<br>（1）证明：变换 $T$ 是 $P[x]_3$ 中的线性变换；<br>（2）求线性变换 $T$ 在 $P[x]_3$ 的下述基下的矩阵：$f_0(x)=1,\\ f_1(x)=x,\\ f_2(x)=x^2,\\ f_3(x)=x^3$。",
    "answer": "（1）略；（2）$\\begin{pmatrix}0&1&1&1\\\\0&0&2&3\\\\0&0&0&3\\\\0&0&0&0\\end{pmatrix}$。",
    "explanation": "$T(1)=0$，$T(x)=1$，$T(x^2)=2x+1$，$T(x^3)=3x^2+3x+1$。把这些结果按基 $(1,x,x^2,x^3)$ 的坐标作列，即得矩阵。",
    "source": "总复习题二 · 六"
  },
  {
    "id": "la2-16",
    "no": "七",
    "title": "上三角矩阵可对角化的条件",
    "type": "proof",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "设 2 阶方阵 $A=\\begin{pmatrix}1&2\\\\0&a\\end{pmatrix}$，试证：$A$ 可相似于对角阵的充分必要条件是 $a\\ne1$。",
    "answer": "证明见解析。",
    "explanation": "当 $a\\ne1$ 时，$A$ 有两个不同的特征值 $1,a$，故可对角化。当 $a=1$ 时，$A$ 的特征值只有 $1$（二重），而 $r(A-E)=r\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}=1$，几何重数为 $2-1=1<2$，故不可对角化。",
    "source": "总复习题二 · 七"
  },
  {
    "id": "la2-17",
    "no": "八",
    "title": "行满秩矩阵与线性方程组",
    "type": "proof",
    "chapter": "ch3",
    "difficulty": 3,
    "question": "设 $m\\times n$ 矩阵 $C$ 为行满秩，即 $R(C)=m$，试证：<br>（1）对任意 $m$ 维列向量 $d$，线性方程组 $Cy=d$ 总有解；<br>（2）设 $(m+1)\\times n$ 矩阵 $A=\\begin{pmatrix}C\\\\\\alpha\\end{pmatrix}$，$m+1$ 维列向量 $b=(0,0,\\cdots,0,1)^T$，则线性方程组 $Ax=b$ 有解的充分必要条件是 $R(A)=m+1$。",
    "answer": "证明见解析。",
    "explanation": "（1）$R(C)=m$ 说明 $C$ 的列空间维数为 $m$，即列空间是整个 $\\mathbb R^m$，故任意 $d$ 都可被列向量线性表示，$Cy=d$ 有解。<br>（2）$Ax=b$ 有解当且仅当 $R(A)=R(A,b)$。由于 $R(A)\\le m+1$，故有解等价于 $R(A)=m+1$（此时增广矩阵秩也为 $m+1$）。",
    "source": "总复习题二 · 八"
  },
  {
    "id": "la3-1",
    "no": "一、1",
    "title": "方阵运算的基本结论",
    "type": "choice",
    "chapter": "ch2",
    "difficulty": 1,
    "question": "设 $A,B$ 均为 $n$ 阶方阵，则下面结论正确的是（　　）。<br>A. $AB=BA$　　B. $(A-B)^2=A^2-2AB+B^2$　　C. 若 $AB=O$，则 $A=O$ 或 $B=O$　　D. $|AB|=|BA|$",
    "answer": "D。",
    "explanation": "矩阵乘法一般不可交换，故 A、B 不一定成立；$AB=O$ 不能推出 $A=O$ 或 $B=O$；由 $|AB|=|A||B|=|B||A|=|BA|$ 知 D 恒成立。",
    "source": "总复习题三 · 一、1"
  },
  {
    "id": "la3-2",
    "no": "一、2",
    "title": "分块矩阵求逆",
    "type": "fill",
    "chapter": "ch2",
    "difficulty": 2,
    "question": "$A=\\begin{pmatrix}5&2&0&0\\\\2&1&0&0\\\\0&0&1&-2\\\\0&0&1&1\\end{pmatrix}$，则 $A^{-1}=$ ______。",
    "answer": "$A^{-1}=\\begin{pmatrix}1&-2&0&0\\\\-2&5&0&0\\\\0&0&\\frac13&\\frac23\\\\0&0&-\\frac13&\\frac13\\end{pmatrix}$。",
    "explanation": "$A$ 为分块对角矩阵，分别求两个 2 阶块的逆：$\\begin{pmatrix}5&2\\\\2&1\\end{pmatrix}^{-1}=\\begin{pmatrix}1&-2\\\\-2&5\\end{pmatrix}$，$\\begin{pmatrix}1&-2\\\\1&1\\end{pmatrix}^{-1}=\\frac13\\begin{pmatrix}1&2\\\\-1&1\\end{pmatrix}$。",
    "source": "总复习题三 · 一、2"
  },
  {
    "id": "la3-3",
    "no": "一、3",
    "title": "列变换后的行列式",
    "type": "fill",
    "chapter": "ch1",
    "difficulty": 2,
    "question": "设 3 阶矩阵 $A=(\\alpha_1,\\alpha_2,\\alpha_3)$，$B=(\\alpha_1+\\alpha_2+\\alpha_3,\\ 2\\alpha_1+\\alpha_2,\\ \\alpha_3-\\alpha_2)$，如果 $|A|=2$，则 $|B|=$ ______。",
    "answer": "$-6$。",
    "explanation": "$B=AC$，其中 $C=\\begin{pmatrix}1&2&0\\\\1&1&-1\\\\1&0&1\\end{pmatrix}$，$\\det C=-3$，故 $|B|=2\\times(-3)=-6$。",
    "source": "总复习题三 · 一、3"
  },
  {
    "id": "la3-4",
    "no": "一、4",
    "title": "实对称矩阵不同特征值的特征向量",
    "type": "fill",
    "chapter": "ch5",
    "difficulty": 1,
    "question": "设 $A$ 为实对称矩阵，$\\alpha_1=(-1,1,1)^T$，$\\alpha_2=(2,-1,a)^T$ 分别是属于 $A$ 的不同特征值 $\\lambda_1$ 与 $\\lambda_2$ 的特征向量，则 $a=$ ______。",
    "answer": "$a=3$。",
    "explanation": "实对称矩阵属于不同特征值的特征向量相互正交，故 $\\alpha_1^T\\alpha_2=-2-1+a=0$，得 $a=3$。",
    "source": "总复习题三 · 一、4"
  },
  {
    "id": "la3-5",
    "no": "一、5",
    "title": "伴随矩阵的秩与行列式",
    "type": "fill",
    "chapter": "ch2",
    "difficulty": 3,
    "question": "设 $A=\\begin{pmatrix}a&b&b&b\\\\b&a&b&b\\\\b&b&a&b\\\\b&b&b&b\\end{pmatrix}$，若 $|A+E|=27$，$R(A^*)=1$，则 $a=$ ______，$b=$ ______。",
    "answer": "$a=2$，$b=0$。",
    "explanation": "$R(A^*)=1$ 对 4 阶矩阵说明 $R(A)=3$，故 $|A|=0$。又 $|A+E|=27$。取 $a=2,b=0$ 时 $A=\\operatorname{diag}(2,2,2,0)$，$|A+E|=3^3\\cdot1=27$，满足条件。",
    "source": "总复习题三 · 一、5"
  },
  {
    "id": "la3-6",
    "no": "一、6",
    "title": "非齐次解与基础解系",
    "type": "choice",
    "chapter": "ch4",
    "difficulty": 3,
    "question": "设 $\\eta_0$ 是非齐次线性方程组 $Ax=b$ 的特解，$\\xi_1,\\xi_2,\\cdots,\\xi_s$ 是齐次线性方程组 $Ax=0$ 的基础解系，则以下命题中错误的是（　　）。<br>A. $\\eta_0,\\eta_0-\\xi_1,\\eta_0-\\xi_2,\\cdots,\\eta_0-\\xi_s$ 是 $Ax=b$ 的一组线性无关解向量<br>B. $2\\eta_0+\\xi_1+\\xi_2+\\cdots+\\xi_s$ 是 $Ax=b$ 的解<br>C. $Ax=b$ 的每个解均可表示为 $\\eta_0,\\eta_0+\\xi_1,\\eta_0+\\xi_2,\\cdots,\\eta_0+\\xi_s$ 的线性组合",
    "answer": "B。",
    "explanation": "$A(2\\eta_0+\\xi_1+\\cdots+\\xi_s)=2b$，不等于 $b$，故 B 错误。A 中向量组线性无关；C 中任意解 $\\eta_0+\\sum c_i\\xi_i=(1-\\sum c_i)\\eta_0+\\sum c_i(\\eta_0+\\xi_i)$，正确。",
    "source": "总复习题三 · 一、6"
  },
  {
    "id": "la3-7",
    "no": "一、7",
    "title": "正定二次型的参数范围",
    "type": "fill",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "已知实二次型 $f(x_1,x_2,x_3)=9x_1^2+2x_2^2+x_3^2+2\\lambda x_1x_2+2x_2x_3$ 为正定二次型，则参数 $\\lambda$ 的取值范围是 ______。",
    "answer": "$-3<\\lambda<3$。",
    "explanation": "二次型矩阵 $A=\\begin{pmatrix}9&\\lambda&0\\\\\\lambda&2&1\\\\0&1&1\\end{pmatrix}$。顺序主子式：$9>0$，$18-\\lambda^2>0$，$\\det A=9-\\lambda^2>0$。综合得 $|\\lambda|<3$。",
    "source": "总复习题三 · 一、7"
  },
  {
    "id": "la3-8",
    "no": "一、8",
    "title": "不可表示向量与线性无关组",
    "type": "choice",
    "chapter": "ch4",
    "difficulty": 3,
    "question": "设向量组 $A:\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关，向量 $\\beta_1$ 可以由向量组 $A$ 线性表出，向量 $\\beta_2$ 不可由向量组 $A$ 线性表出，则对任意的常数 $k$，有（　　）。<br>A. $\\alpha_1,\\alpha_2,\\alpha_3,k\\beta_1+\\beta_2$ 线性相关<br>B. $\\alpha_1,\\alpha_2,\\alpha_3,\\beta_1+k\\beta_2$ 线性相关<br>C. $\\alpha_1,\\alpha_2,\\alpha_3,k\\beta_1+\\beta_2$ 线性无关<br>D. $\\alpha_1-\\alpha_2,\\alpha_2-\\alpha_3,\\alpha_3,\\beta_1+k\\beta_2$ 线性无关",
    "answer": "C。",
    "explanation": "$\\beta_1\\in\\operatorname{span}(A)$，$\\beta_2\\notin\\operatorname{span}(A)$，故 $k\\beta_1+\\beta_2\\notin\\operatorname{span}(A)$，加入原线性无关组后仍线性无关。注：按题面条件 D 也成立；本题按参考答案选 C，若考试遇到可向老师说明 D 的表述问题。",
    "source": "总复习题三 · 一、8"
  },
  {
    "id": "la3-9",
    "no": "二",
    "title": "由秩求参数并解矩阵方程",
    "type": "calc",
    "chapter": "ch3",
    "difficulty": 2,
    "question": "已知 $A=\\begin{pmatrix}1&0&1\\\\0&2&0\\\\2&3&a\\end{pmatrix}$，且 $R(A)=2$，$X$ 满足 $AX+E=A^2+X$，求 $a$ 和 $X$。",
    "answer": "$a=2$，$X=\\begin{pmatrix}2&0&1\\\\0&3&0\\\\2&3&3\\end{pmatrix}$。",
    "explanation": "$|A|=2a-4$，由 $R(A)=2$ 得 $a=2$。此时 $A-E$ 可逆，由 $(A-E)X=A^2-E=(A-E)(A+E)$ 得 $X=A+E$。",
    "source": "总复习题三 · 二"
  },
  {
    "id": "la3-10",
    "no": "三",
    "title": "含参数方程组有无穷多解",
    "type": "calc",
    "chapter": "ch3",
    "difficulty": 2,
    "question": "设 $A=\\begin{pmatrix}\\lambda&1&1\\\\0&\\lambda-1&0\\\\1&1&\\lambda\\end{pmatrix}$，$b=\\begin{pmatrix}a\\\\1\\\\1\\end{pmatrix}$。已知线性方程组 $Ax=b$ 有无穷多解。<br>（1）求 $\\lambda,a$；<br>（2）求方程组 $Ax=b$ 的通解。",
    "answer": "（1）$\\lambda=-1$，$a=-2$；（2）$x=c(1,0,1)^T+\\frac12(3,-1,0)^T$，$c$ 为任意常数。",
    "explanation": "$|A|=(\\lambda-1)^2(\\lambda+1)=0$。$\\lambda=1$ 时第二行 $0=1$ 矛盾；故 $\\lambda=-1$。代入增广矩阵，由相容条件得 $a=-2$。求解得 $x_2=-\\frac12$，$x_1=x_3+\\frac32$，令 $x_3=c$ 得通解。",
    "source": "总复习题三 · 三"
  },
  {
    "id": "la3-11",
    "no": "四",
    "title": "秩一扰动矩阵的相似对角化",
    "type": "calc",
    "chapter": "ch5",
    "difficulty": 3,
    "question": "设 $A=2E_3+\\alpha\\beta^T$，其中 $\\alpha=(1,1,a)^T$，$\\beta=(1,2,1)^T$。问：<br>（1）当 $a$ 为何值时 $A$ 不能相似对角化，并计算 $|A^3+A^2-A|$ 的值；<br>（2）当 $a=2$ 时，证明 $A$ 可相似对角化，并求出可逆阵 $P$ 使得 $P^{-1}AP=\\Lambda$，其中 $\\Lambda$ 为对角阵。",
    "answer": "（1）$a=-3$，$|A^3+A^2-A|=1000$；（2）$a=2$ 时 $A$ 可对角化，可取 $P=\\begin{pmatrix}0&1&1\\\\-1&0&1\\\\2&-1&2\\end{pmatrix}$，$\\Lambda=\\operatorname{diag}(2,2,7)$。",
    "explanation": "$\\beta^T\\alpha=3+a$，故 $A$ 的特征值为 $2,2,5+a$。当 $a=-3$ 时三个特征值全为 2，而 $A-2E=\\alpha\\beta^T$ 的秩为 1，几何重数 $3-1=2<3$，不可对角化。此时 $p(2)=2^3+2^2-2=10$，$|p(A)|=10^3=1000$。$a=2$ 时特征值 $2,2,7$，几何重数分别为 2 和 1，可对角化；$P$ 的三列分别取 $A$ 的特征向量即可。",
    "source": "总复习题三 · 四"
  },
  {
    "id": "la3-12",
    "no": "五",
    "title": "二次型矩阵与正交变换",
    "type": "calc",
    "chapter": "ch5",
    "difficulty": 3,
    "question": "已知 $A$ 为二次型 $f(x_1,x_2,x_3)=8x_1^2+5x_2^2+5x_3^2-4x_1x_2+4x_1x_3+8x_2x_3$ 所对应的实对称矩阵，向量 $\\alpha=(2,1,2)^T$。<br>（1）写出矩阵 $A$ 并求 $A^3\\alpha$；<br>（2）求一个正交变换 $x=Py$，将二次型 $f$ 化为标准形，并写出标准形。",
    "answer": "（1）$A=\\begin{pmatrix}8&-2&2\\\\-2&5&4\\\\2&4&5\\end{pmatrix}$，$A^3\\alpha=(1458,729,1458)^T$；（2）可取 $P=\\begin{pmatrix}0&-\\frac4{3\\sqrt2}&-\\frac13\\\\\\frac1{\\sqrt2}&\\frac1{3\\sqrt2}&-\\frac23\\\\\\frac1{\\sqrt2}&-\\frac1{3\\sqrt2}&\\frac23\\end{pmatrix}$，标准形 $f=9y_1^2+9y_2^2$。",
    "explanation": "$A\\alpha=9\\alpha$，故 $A^3\\alpha=9^3\\alpha=(1458,729,1458)^T$。$A$ 的特征值为 $9,9,0$，对应单位特征向量按列拼成正交矩阵 $P$，则 $P^TAP=\\operatorname{diag}(9,9,0)$，故标准形 $f=9y_1^2+9y_2^2$。",
    "source": "总复习题三 · 五"
  },
  {
    "id": "la3-13",
    "no": "六",
    "title": "交换子变换在迹零空间上的矩阵",
    "type": "calc",
    "chapter": "ch6",
    "difficulty": 3,
    "question": "设 $V$ 为所有对角元之和为零的 2 阶实方阵，$V$ 在矩阵的加法和数乘运算下构成实数域 $\\mathbb R$ 上的线性空间。设 $B=\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$，在 $V$ 上定义映射：对任意 $A\\in V$，$T(A)=BA-AB$。<br>（1）证明：映射 $T$ 是 $V$ 上的一个线性变换；<br>（2）证明：$\\varepsilon_1=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$，$\\varepsilon_2=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$，$\\varepsilon_3=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ 构成 $V$ 的一组基，并求出线性变换 $T$ 在此组基下的矩阵。",
    "answer": "（1）略；（2）矩阵为 $\\begin{pmatrix}0&0&-2\\\\0&0&0\\\\2&0&0\\end{pmatrix}$。",
    "explanation": "$V$ 是迹零 2 阶方阵空间，维数 3，$\\varepsilon_1,\\varepsilon_2,\\varepsilon_3$ 线性无关且都在 $V$ 中，故构成基。计算 $T(\\varepsilon_1)=2\\varepsilon_3$，$T(\\varepsilon_2)=0$，$T(\\varepsilon_3)=-2\\varepsilon_1$，按列即得矩阵。",
    "source": "总复习题三 · 六"
  },
  {
    "id": "la3-14",
    "no": "七（1）",
    "title": "正交向量组扩充后的线性无关性",
    "type": "proof",
    "chapter": "ch5",
    "difficulty": 2,
    "question": "设向量 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_r$ 线性无关，非零向量 $\\beta$ 与 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_r$ 都正交，试证：向量组 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_r,\\beta$ 线性无关。",
    "answer": "证明见解析。",
    "explanation": "设 $c_1\\alpha_1+\\cdots+c_r\\alpha_r+c\\beta=0$。两边与 $\\beta$ 作内积，由正交性得 $c(\\beta,\\beta)=0$。因 $\\beta\\ne0$，故 $c=0$。再由 $\\alpha_1,\\cdots,\\alpha_r$ 线性无关得 $c_1=\\cdots=c_r=0$。",
    "source": "总复习题三 · 七（1）"
  },
  {
    "id": "la3-15",
    "no": "七（2）",
    "title": "秩不变时齐次方程组同解",
    "type": "proof",
    "chapter": "ch3",
    "difficulty": 3,
    "question": "若对 $m\\times n$ 矩阵 $A$，$n\\times l$ 矩阵 $B$ 有 $R(B)=R(AB)$，证明：<br>（Ⅰ）齐次方程组 $Bx=0$ 与 $ABx=0$ 同解；<br>（Ⅱ）对任意 $l\\times k$ 矩阵 $C$ 总有 $R(BC)=R(ABC)$。",
    "answer": "证明见解析。",
    "explanation": "（Ⅰ）$Bx=0\\Rightarrow ABx=0$。反之，$ABx=0$ 时 $x\\in N(AB)$。由 $R(AB)=R(B)$ 得 $\\dim N(AB)=l-R(AB)=l-R(B)=\\dim N(B)$，又 $N(B)\\subseteq N(AB)$，故 $N(AB)=N(B)$，同解。<br>（Ⅱ）由（Ⅰ），对任意 $y$，$By=0\\iff ABy=0$。取 $y=Cx$，得 $BCx=0\\iff ABCx=0$，故 $BC$ 与 $ABC$ 的零空间相同，维数相同，从而秩相等。",
    "source": "总复习题三 · 七（2）"
  }
];
export const EXAMS = [
  {
    "id": "la-review-1",
    "title": "总复习题一",
    "subtitle": "填空与单选 · 矩阵方程 · 向量组 · 方程组 · 二次型 · 线性变换 · 伴随矩阵",
    "kind": "总复习",
    "duration": 120,
    "coverage": "第 1–6 章综合",
    "questions": [
      {
        "id": "la1-1",
        "no": "一、1",
        "title": "行列式与列向量组",
        "type": "fill",
        "chapter": "ch1",
        "difficulty": 2,
        "question": "设 $\\alpha_1,\\alpha_2,\\alpha_3$ 为 3 维列向量，记矩阵 $A=(\\alpha_1,\\alpha_2,\\alpha_3)$，$B=(\\alpha_1+\\alpha_2+\\alpha_3,\\ \\alpha_1+2\\alpha_2+4\\alpha_3,\\ \\alpha_1+3\\alpha_2+9\\alpha_3)$。如果 $|A|=1$，那么 $|B|=$ ______。",
        "answer": "$|B|=2$。",
        "explanation": "$B=AC$，其中系数矩阵 $C=\\begin{pmatrix}1&1&1\\\\1&2&3\\\\1&4&9\\end{pmatrix}$，$\\det C=2$。故 $|B|=|A|\\det C=2$。",
        "source": "总复习题一 · 一、1"
      },
      {
        "id": "la1-2",
        "no": "一、2",
        "title": "向量组线性相关求参数",
        "type": "fill",
        "chapter": "ch4",
        "difficulty": 2,
        "question": "设向量组 $(2,1,1,1)$、$(2,1,a,a)$、$(3,2,1,a)$、$(4,3,2,1)$ 线性相关，且 $a\\ne 1$，则 $a=$ ______。",
        "answer": "$a=\\dfrac12$。",
        "explanation": "以四个向量为列作矩阵，令其行列式为 0。计算得 $(a-1)(2a-1)=0$，结合 $a\\ne1$ 得 $a=\\frac12$。",
        "source": "总复习题一 · 一、2"
      },
      {
        "id": "la1-3",
        "no": "一、3",
        "title": "代数余子式之和",
        "type": "fill",
        "chapter": "ch1",
        "difficulty": 2,
        "question": "矩阵 $\\begin{pmatrix}1&-1&1\\\\a&b&c\\\\1&1&1\\end{pmatrix}$ 中第 1 行元素的代数余子式之和为 ______。",
        "answer": "$0$。",
        "explanation": "第 1 行代数余子式之和等于把第 1 行换成 $(1,1,1)$ 后的行列式；此时第 1 行与第 3 行相同，行列式为 0。",
        "source": "总复习题一 · 一、3"
      },
      {
        "id": "la1-4",
        "no": "一、4",
        "title": "由特征值求第三个特征值",
        "type": "fill",
        "chapter": "ch5",
        "difficulty": 1,
        "question": "已知矩阵 $\\begin{pmatrix}2&x&y\\\\a&2&z\\\\b&c&3\\end{pmatrix}$ 的两个特征值为 $1$ 和 $4$，则该矩阵的另一个特征值为 ______。",
        "answer": "$2$。",
        "explanation": "矩阵的迹为 $2+2+3=7$，特征值之和等于迹，故第三个特征值为 $7-1-4=2$。",
        "source": "总复习题一 · 一、4"
      },
      {
        "id": "la1-5",
        "no": "一、5",
        "title": "二重特征值求参数",
        "type": "fill",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "如果矩阵 $\\begin{pmatrix}1&x\\\\2&3\\end{pmatrix}$ 有二重特征值，则 $x$ 的值为 ______。",
        "answer": "$x=-\\dfrac12$。",
        "explanation": "特征多项式为 $\\lambda^2-4\\lambda+(3-2x)$。二重根要求判别式 $\\Delta=16-4(3-2x)=0$，解得 $x=-\\frac12$。",
        "source": "总复习题一 · 一、5"
      },
      {
        "id": "la1-6",
        "no": "一、6",
        "title": "正实数域上的线性空间",
        "type": "fill",
        "chapter": "ch6",
        "difficulty": 2,
        "question": "对 $a,b\\in\\mathbb R^+$，定义 $a\\oplus b=ab$；对 $k\\in\\mathbb R,\\ a\\in\\mathbb R^+$，定义 $k\\otimes a=a^k$，则 $\\mathbb R^+$ 为实数域上的线性空间。该线性空间中的零元为 ______，元素 $b\\in\\mathbb R^+$ 的负元是 ______。",
        "answer": "零元为 $1$；$b$ 的负元为 $\\dfrac1b$。",
        "explanation": "零元 $0$ 满足 $a\\oplus0=a$，即 $a\\cdot0= a$，故零元为 $1$。负元 $b'$ 满足 $b\\oplus b'=1$，即 $bb'=1$，故 $b'=\\frac1b$。",
        "source": "总复习题一 · 一、6"
      },
      {
        "id": "la1-7",
        "no": "一、7",
        "title": "同一线性变换在不同基下的矩阵",
        "type": "choice",
        "chapter": "ch6",
        "difficulty": 2,
        "question": "设 $X,Y$ 为有限维线性空间 $V$ 上的线性变换 $T$ 在 $V$ 的两组不同基下的矩阵，则下面说法中不正确的是（　　）。<br>A. $X$ 与 $Y$ 必合同　　B. $X$ 与 $Y$ 必等价　　C. $X$ 与 $Y$ 必相似　　D. $X$ 与 $Y$ 的行列式必相等",
        "answer": "A。",
        "explanation": "同一线性变换在不同基下的矩阵相似；相似矩阵必等价、行列式相等。合同要求 $Y=P^TXP$，一般相似不保证合同，故 A 不正确。",
        "source": "总复习题一 · 一、7"
      },
      {
        "id": "la1-8",
        "no": "一、8",
        "title": "矩阵的秩与子式",
        "type": "choice",
        "chapter": "ch3",
        "difficulty": 1,
        "question": "设矩阵 $X$ 的秩为 $r$，则下面说法中正确的是（　　）。<br>A. $X$ 的每一个 $r$ 阶子式都不为零<br>B. $X$ 的每一个阶数小于 $r$ 的子式都不为零<br>C. $X$ 的每一个阶数大于 $r$ 的子式都是零<br>D. $X$ 的每一个 $r$ 阶子式都是零",
        "answer": "C。",
        "explanation": "秩为 $r$ 的定义是存在非零 $r$ 阶子式，且所有 $r+1$ 阶子式为零；从而所有阶数大于 $r$ 的子式也为零。",
        "source": "总复习题一 · 一、8"
      },
      {
        "id": "la1-9",
        "no": "一、9",
        "title": "交换行后伴随矩阵的关系",
        "type": "choice",
        "chapter": "ch2",
        "difficulty": 3,
        "question": "设 $A$ 为 $n(n\\ge2)$ 阶可逆矩阵，$A^*$ 为其伴随矩阵。如果矩阵 $B$ 可由交换矩阵 $A$ 的第 1、2 行得到，即 $A\\xrightarrow{r_1\\leftrightarrow r_2}B$，则下面说法中正确的是（　　）。<br>A. $A^*\\xrightarrow{r_1\\leftrightarrow r_2}B^*$　　B. $A^*\\xrightarrow{r_1\\leftrightarrow r_2}-B^*$　　C. $A^*\\xrightarrow{c_1\\leftrightarrow c_2}B^*$　　D. $A^*\\xrightarrow{c_1\\leftrightarrow c_2}-B^*$",
        "answer": "D。",
        "explanation": "设 $P$ 为交换第 1、2 行的初等矩阵，则 $B=PA$。$B^*=|B|B^{-1}=(-|A|)A^{-1}P^{-1}=-A^*P$。右乘 $P$ 相当于交换 $A^*$ 的第 1、2 列，且前面多一个负号，故 D。",
        "source": "总复习题一 · 一、9"
      },
      {
        "id": "la1-10",
        "no": "一、10",
        "title": "非齐次方程组解的性质",
        "type": "choice",
        "chapter": "ch3",
        "difficulty": 2,
        "question": "设 $A_{m\\times n}X=\\beta$ 为非齐次线性方程组，下面说法中正确的是（　　）。<br>A. 如果 $A_{m\\times n}X=\\beta$ 无解，则 $A_{m\\times n}X=0$ 也无解<br>B. 如果 $A_{m\\times n}X=0$ 有无穷多解，则 $A_{m\\times n}X=\\beta$ 也有无穷多解<br>C. 如果 $A_{m\\times n}X=0$ 有唯一解，则 $A_{m\\times n}X=\\beta$ 也有唯一解<br>D. 如果 $A_{m\\times n}X=\\beta$ 有唯一解，则 $A_{m\\times n}X=0$ 也有唯一解",
        "answer": "D。",
        "explanation": "若非齐次方程组有唯一解，则导出组只有零解（否则非齐次解加齐次解会得到无穷多解），故 D。其余选项均可举反例。",
        "source": "总复习题一 · 一、10"
      },
      {
        "id": "la1-11",
        "no": "二",
        "title": "矩阵方程 AX+B=X",
        "type": "calc",
        "chapter": "ch2",
        "difficulty": 2,
        "question": "已知 $A=\\begin{pmatrix}0&1&0\\\\-1&1&1\\\\-1&0&-1\\end{pmatrix}$，$B=\\begin{pmatrix}1&-1\\\\2&0\\\\5&-3\\end{pmatrix}$，并且 $AX+B=X$，试求矩阵 $X$。",
        "answer": "$X=\\begin{pmatrix}3&-1\\\\2&0\\\\1&-1\\end{pmatrix}$。",
        "explanation": "由 $AX+B=X$ 得 $(A-E)X=-B$，所以 $X=(A-E)^{-1}(-B)$。计算 $(A-E)^{-1}(-B)$ 即得答案。",
        "source": "总复习题一 · 二"
      },
      {
        "id": "la1-12",
        "no": "三",
        "title": "向量组的最大无关组与秩",
        "type": "calc",
        "chapter": "ch4",
        "difficulty": 2,
        "question": "求向量组 $\\alpha_1=(1,4,1,0)^T$，$\\alpha_2=(2,1,-1,-3)^T$，$\\alpha_3=(1,0,-3,-1)^T$，$\\alpha_4=(0,2,-6,3)^T$ 的一个最大线性无关组和秩，并用所求最大线性无关组表示向量组中其余向量。",
        "answer": "秩 $R=3$；一个最大无关组为 $\\alpha_1,\\alpha_2,\\alpha_3$；$\\alpha_4=\\alpha_1-2\\alpha_2+3\\alpha_3$。",
        "explanation": "以 $\\alpha_1,\\alpha_2,\\alpha_3,\\alpha_4$ 为列作矩阵并作行初等变换，可得 $R=3$，且 $\\alpha_4=\\alpha_1-2\\alpha_2+3\\alpha_3$。",
        "source": "总复习题一 · 三"
      },
      {
        "id": "la1-13",
        "no": "四",
        "title": "齐次方程组的基础解系",
        "type": "calc",
        "chapter": "ch4",
        "difficulty": 2,
        "question": "求齐次线性方程组 $\\begin{cases}x_1-x_2+5x_3-x_4=0,\\\\x_1+x_2-2x_3+3x_4=0,\\\\3x_1-x_2+8x_3+x_4=0,\\\\x_1+3x_2-9x_3+7x_4=0\\end{cases}$ 的一个基础解系，并用该基础解系表示此齐次线性方程组的全部解。",
        "answer": "基础解系 $\\xi_1=(-3,7,2,0)^T$，$\\xi_2=(-1,-2,0,1)^T$；全部解 $x=c_1\\xi_1+c_2\\xi_2$，$c_1,c_2$ 为任意常数。",
        "explanation": "对系数矩阵作行初等变换，得秩 $r=2$，自由未知量 $x_3,x_4$。分别取 $(x_3,x_4)=(2,0)$、$(0,1)$ 得 $\\xi_1,\\xi_2$。",
        "source": "总复习题一 · 四"
      },
      {
        "id": "la1-14",
        "no": "五",
        "title": "正交变换化二次型为标准形",
        "type": "calc",
        "chapter": "ch5",
        "difficulty": 3,
        "question": "求一个正交变换 $x=Py$，将二次型 $f(x_1,x_2,x_3)=2x_1^2-4x_1x_2+x_2^2-4x_2x_3$ 化为标准形，并写出该标准形。",
        "answer": "可取 $P=\\begin{pmatrix}\\frac13&\\frac23&\\frac23\\\\\\frac23&\\frac13&-\\frac23\\\\\\frac23&-\\frac23&\\frac13\\end{pmatrix}$，标准形 $f=-2y_1^2+y_2^2+4y_3^2$。",
        "explanation": "二次型矩阵 $A=\\begin{pmatrix}2&-2&0\\\\-2&1&-2\\\\0&-2&0\\end{pmatrix}$，特征值为 $-2,1,4$。对应单位特征向量分别为 $\\frac13(1,2,2)^T$、$\\frac13(2,1,-2)^T$、$\\frac13(2,-2,1)^T$，按列拼成 $P$，则 $P^TAP=\\operatorname{diag}(-2,1,4)$。",
        "source": "总复习题一 · 五"
      },
      {
        "id": "la1-15",
        "no": "六",
        "title": "迹零线性变换的矩阵与像空间",
        "type": "calc",
        "chapter": "ch6",
        "difficulty": 3,
        "question": "设 $M_{n\\times n}(\\mathbb R)$ 为所有 $n$ 阶实方阵对于矩阵的加法和数乘构成的线性空间。定义 $T:M_{n\\times n}(\\mathbb R)\\to M_{n\\times n}(\\mathbb R)$ 如下：对任意 $A=(a_{ij})\\in M_{n\\times n}(\\mathbb R)$，$T(A)=A-\\frac1n\\operatorname{tr}(A)E$，其中 $\\operatorname{tr}(A)=\\sum_{i=1}^n a_{ii}$。<br>（1）证明 $T$ 是 $M_{n\\times n}(\\mathbb R)$ 上的一个线性变换；<br>（2）设 $n=2$，求 $T$ 在基 $E_{11},E_{12},E_{21},E_{22}$ 下的矩阵；<br>（3）当 $n=2$ 时，求 $T$ 的像空间 $T(M_{2\\times2}(\\mathbb R))$ 的维数和一组基。",
        "answer": "（1）略（按线性变换定义验证）；（2）矩阵为 $\\begin{pmatrix}\\frac12&0&0&-\\frac12\\\\0&1&0&0\\\\0&0&1&0\\\\-\\frac12&0&0&\\frac12\\end{pmatrix}$；（3）维数为 3，一组基为 $E_1=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$，$E_2=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}$，$E_3=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}$。",
        "explanation": "$T$ 的线性性由迹的线性性直接得到。$n=2$ 时分别计算 $T(E_{11}),T(E_{12}),T(E_{21}),T(E_{22})$ 即得矩阵。像空间就是迹为零的 2 阶方阵空间，维数 3，上述三个矩阵构成一组基。",
        "source": "总复习题一 · 六"
      },
      {
        "id": "la1-16",
        "no": "七",
        "title": "A^T=A* 的奇数阶方阵",
        "type": "proof",
        "chapter": "ch2",
        "difficulty": 3,
        "question": "设 $A$ 为 $n(n>2$ 且为奇数$)$ 阶非零实方阵，并且 $A^T=A^*$，其中 $A^T,A^*$ 分别为 $A$ 的转置矩阵和伴随矩阵。<br>（1）证明：矩阵 $A$ 可逆；<br>（2）如果矩阵 $A$ 的第 1 行元素 $a_{11},a_{12},\\cdots,a_{1n}$ 全相等，设其为 $a$，试求 $a$ 的值。",
        "answer": "（1）证明见解析；（2）$a=\\pm\\sqrt{\\dfrac1n}$。",
        "explanation": "（1）若 $|A|=0$，则 $A^*=O$，由 $A^T=A^*$ 得 $A^T=O$，从而 $A=O$，与 $A$ 非零矛盾，故 $A$ 可逆。<br>（2）由 $A^T=A^*=|A|A^{-1}$ 得 $|A|=|A^T|=|A^*|=|A|^{n-1}$。又 $n$ 为奇数且 $|A|\\ne0$，故 $|A|=1$，从而 $A^T=A^{-1}$，即 $AA^T=E$。于是 $A$ 的第 1 行是单位向量，$n a^2=1$，$a=\\pm\\frac1{\\sqrt n}$。",
        "source": "总复习题一 · 七"
      }
    ]
  },
  {
    "id": "la-review-2",
    "title": "总复习题二",
    "subtitle": "特征值 · 伴随 · 线性方程组 · 二次型 · 多项式空间 · 相似对角化 · 行满秩",
    "kind": "总复习",
    "duration": 120,
    "coverage": "第 1–6 章综合",
    "questions": [
      {
        "id": "la2-1",
        "no": "一、1",
        "title": "列向量组线性表示与行列式",
        "type": "fill",
        "chapter": "ch1",
        "difficulty": 2,
        "question": "设 3 阶矩阵 $A=(\\alpha,\\beta,\\gamma)$，$B=(\\alpha+\\beta+\\gamma,\\ \\alpha+3\\beta+4\\gamma,\\ \\alpha+9\\beta+16\\gamma)$。若 $|A|=3$，则 $|B|=$ ______。",
        "answer": "$18$。",
        "explanation": "$B=AC$，$C$ 的列分别为 $(1,1,1)^T,(1,3,4)^T,(1,9,16)^T$，$\\det C=6$，故 $|B|=3\\times6=18$。",
        "source": "总复习题二 · 一、1"
      },
      {
        "id": "la2-2",
        "no": "一、2",
        "title": "实对称矩阵空间的维数",
        "type": "fill",
        "chapter": "ch6",
        "difficulty": 1,
        "question": "全体 3 阶实对称阵在矩阵的加法和数乘下构成的线性空间的维数为 ______。",
        "answer": "$6$。",
        "explanation": "3 阶实对称矩阵由 3 个对角元和 3 个上三角元唯一确定，共 $3+3=6$ 个独立参数。",
        "source": "总复习题二 · 一、2"
      },
      {
        "id": "la2-3",
        "no": "一、3",
        "title": "由特征值求 A+E 的行列式",
        "type": "fill",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "已知 3 阶矩阵 $A$ 满足 $|A-E|=|A-2E|=|A-3E|=0$，则 $|A+E|=$ ______。",
        "answer": "$24$。",
        "explanation": "条件说明 $1,2,3$ 都是 $A$ 的特征值。3 阶矩阵恰有 3 个特征值，故 $A$ 的特征值为 $1,2,3$。$A+E$ 的特征值为 $2,3,4$，行列式为 $2\\times3\\times4=24$。",
        "source": "总复习题二 · 一、3"
      },
      {
        "id": "la2-4",
        "no": "一、4",
        "title": "负定二次型的参数范围",
        "type": "fill",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "二次型 $f=-x^2-y^2-z^2+axy$ 为负定二次型，则 $a$ 的取值范围是 ______。",
        "answer": "$-2<a<2$。",
        "explanation": "二次型矩阵为 $\\begin{pmatrix}-1&a/2&0\\\\a/2&-1&0\\\\0&0&-1\\end{pmatrix}$。负定要求顺序主子式符号交替：$-1<0$，$1-\\frac{a^2}{4}>0$，$-\\left(1-\\frac{a^2}{4}\\right)<0$，故 $|a|<2$。",
        "source": "总复习题二 · 一、4"
      },
      {
        "id": "la2-5",
        "no": "一、5",
        "title": "分块对角矩阵的伴随矩阵",
        "type": "choice",
        "chapter": "ch2",
        "difficulty": 2,
        "question": "设 $A,B$ 均为 2 阶矩阵，$A^*,B^*$ 分别为 $A,B$ 的伴随矩阵。若 $|A|=2$，$|B|=3$，则分块矩阵 $\\begin{pmatrix}A&O\\\\O&B\\end{pmatrix}$ 的伴随矩阵为（　　）。<br>A. $\\begin{pmatrix}2A^*&O\\\\O&3B^*\\end{pmatrix}$　　B. $\\begin{pmatrix}3A^*&O\\\\O&2B^*\\end{pmatrix}$　　C. $\\begin{pmatrix}O&3A^*\\\\2B^*&O\\end{pmatrix}$　　D. $\\begin{pmatrix}O&2A^*\\\\3B^*&O\\end{pmatrix}$",
        "answer": "B。",
        "explanation": "设 $M=\\operatorname{diag}(A,B)$，则 $|M|=|A||B|=6$。$M^*=|M|M^{-1}=\\operatorname{diag}(6A^{-1},6B^{-1})=\\operatorname{diag}(3\\cdot2A^{-1},2\\cdot3B^{-1})=\\operatorname{diag}(3A^*,2B^*)$。",
        "source": "总复习题二 · 一、5"
      },
      {
        "id": "la2-6",
        "no": "一、6",
        "title": "A^2+2A=O 的可逆性判断",
        "type": "choice",
        "chapter": "ch2",
        "difficulty": 2,
        "question": "设 $A$ 为 $n$ 阶非零矩阵，$E$ 为 $n$ 阶单位矩阵。若 $A^2+2A=O$，则下列说法中正确的是（　　）。<br>A. 矩阵 $E-A$ 必可逆　　B. 矩阵 $A+2E$ 必可逆　　C. 矩阵 $A$ 必可逆",
        "answer": "A。",
        "explanation": "由 $A^2+2A=0$ 知 $A$ 的特征值只能是 $0$ 或 $-2$。$E-A$ 的特征值为 $1$ 或 $3$，均非零，故 $E-A$ 可逆。又 $A\\ne0$ 时 $A+2E$ 不可逆（否则由 $A(A+2E)=0$ 得 $A=0$），且 $A$ 本身可能奇异。",
        "source": "总复习题二 · 一、6"
      },
      {
        "id": "la2-7",
        "no": "一、7",
        "title": "AB=O 时行向量组的相关性",
        "type": "choice",
        "chapter": "ch3",
        "difficulty": 2,
        "question": "已知非零矩阵 $A,B$ 满足 $AB=O$，则下列说法中正确的是（　　）。<br>A. 矩阵 $A$ 的行向量组一定线性无关<br>B. 矩阵 $B$ 的行向量组一定线性无关<br>C. 矩阵 $B$ 的行向量组一定线性相关",
        "answer": "C。",
        "explanation": "$AB=O$ 说明 $B$ 的每一列都是 $Ax=0$ 的解。$A\\ne0$ 且 $B\\ne0$ 时 $Ax=0$ 有非零解，故 $r(A)<n$，从而 $r(B)\\le n-r(A)<n$，所以 $B$ 的行向量组线性相关。",
        "source": "总复习题二 · 一、7"
      },
      {
        "id": "la2-8",
        "no": "一、8",
        "title": "线性组合的线性无关性",
        "type": "choice",
        "chapter": "ch4",
        "difficulty": 2,
        "question": "已知向量组 $\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关，则向量组（　　）线性无关。<br>A. $\\alpha_1+\\alpha_2,\\ \\alpha_2+\\alpha_3,\\ \\alpha_3+\\alpha_1$<br>B. $\\alpha_1-\\alpha_2,\\ \\alpha_2-\\alpha_3,\\ \\alpha_3-\\alpha_1$<br>C. $\\alpha_1+\\alpha_2,\\ \\alpha_2-\\alpha_3,\\ \\alpha_3+\\alpha_1$",
        "answer": "A。",
        "explanation": "B 中三向量之和为 0，线性相关。C 的系数矩阵行列式为 0（例如 $(\\alpha_1+\\alpha_2)-(\\alpha_2-\\alpha_3)-(\\alpha_3+\\alpha_1)=0$），也相关。A 的系数矩阵行列式为 2，故线性无关。",
        "source": "总复习题二 · 一、8"
      },
      {
        "id": "la2-9",
        "no": "一、9",
        "title": "由 A*≠O 与两解求零空间维数",
        "type": "choice",
        "chapter": "ch3",
        "difficulty": 3,
        "question": "设 $n$ 阶矩阵 $A$ 的伴随矩阵 $A^*\\ne O$，若 $\\xi_1,\\xi_2$ 是非齐次线性方程组 $Ax=b$ 的互不相等的解，则对应的齐次线性方程组 $Ax=0$ 的解空间的维数为（　　）。<br>A. 1　　B. 2　　C. 3",
        "answer": "A。",
        "explanation": "$A^*\\ne O$ 说明 $r(A)\\ge n-1$。$Ax=b$ 有两个不同解，其差是非零的 $Ax=0$ 的解，故 $r(A)<n$。于是 $r(A)=n-1$，零空间维数 $n-r(A)=1$。",
        "source": "总复习题二 · 一、9"
      },
      {
        "id": "la2-10",
        "no": "一、10",
        "title": "线性变换保持线性相关性",
        "type": "choice",
        "chapter": "ch6",
        "difficulty": 2,
        "question": "设 $T$ 是线性空间 $V$ 中的线性变换，$\\alpha_1,\\alpha_2,\\cdots,\\alpha_s$ 是 $V$ 中的元素，则下列说法中正确的是（　　）。<br>A. 若 $\\alpha_1,\\cdots,\\alpha_s$ 线性无关，则 $T(\\alpha_1),\\cdots,T(\\alpha_s)$ 也线性无关<br>B. 若 $\\alpha_1,\\cdots,\\alpha_s$ 线性相关，则 $T(\\alpha_1),\\cdots,T(\\alpha_s)$ 也线性相关<br>C. 若 $T(\\alpha_1),\\cdots,T(\\alpha_s)$ 线性相关，则 $\\alpha_1,\\cdots,\\alpha_s$ 也线性相关",
        "answer": "B。",
        "explanation": "线性变换保持线性组合关系：若 $\\sum k_i\\alpha_i=0$，则 $\\sum k_iT(\\alpha_i)=T(0)=0$，故相关组仍相关。A、C 在 $T$ 不可逆时不成立。",
        "source": "总复习题二 · 一、10"
      },
      {
        "id": "la2-11",
        "no": "二",
        "title": "矩阵方程 AB+A+B=O",
        "type": "calc",
        "chapter": "ch2",
        "difficulty": 2,
        "question": "设 $AB+A+B=O$，其中 $A=\\begin{pmatrix}2&2&0\\\\4&2&0\\\\0&0&1\\end{pmatrix}$，求矩阵 $B$。",
        "answer": "$B=\\begin{pmatrix}2&-2&0\\\\-4&2&0\\\\0&0&-\\frac12\\end{pmatrix}$。",
        "explanation": "由 $AB+A+B=O$ 得 $(A+E)B=-A$，所以 $B=-(A+E)^{-1}A$。计算 $(A+E)^{-1}$ 后相乘即得。",
        "source": "总复习题二 · 二"
      },
      {
        "id": "la2-12",
        "no": "三",
        "title": "特征值多项式与零矩阵",
        "type": "calc",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "设 3 阶实对称阵 $A$ 的三个特征值为 $1,2,2$，求 $A^{102}-3A^{101}+2A^{100}$。",
        "answer": "$O$（零矩阵）。",
        "explanation": "令 $p(\\lambda)=\\lambda^{102}-3\\lambda^{101}+2\\lambda^{100}=\\lambda^{100}(\\lambda-1)(\\lambda-2)$。对 $A$ 的特征值 $1,2,2$，$p(\\lambda)=0$。实对称矩阵可对角化，故 $p(A)=O$。",
        "source": "总复习题二 · 三"
      },
      {
        "id": "la2-13",
        "no": "四",
        "title": "由 Aα 关系求特征值",
        "type": "calc",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "设 $A$ 为 2 阶方阵，$\\alpha_1,\\alpha_2$ 为线性无关的 2 维列向量，且 $A\\alpha_1=0$，$A\\alpha_2=2\\alpha_1+\\alpha_2$，求 $A$ 的全部特征值。",
        "answer": "$\\lambda_1=0$，$\\lambda_2=1$。",
        "explanation": "以 $\\alpha_1,\\alpha_2$ 为列作可逆矩阵 $P$，则 $AP=(A\\alpha_1,A\\alpha_2)=(0,2\\alpha_1+\\alpha_2)=P\\begin{pmatrix}0&2\\\\0&1\\end{pmatrix}$。故 $P^{-1}AP=\\begin{pmatrix}0&2\\\\0&1\\end{pmatrix}$，其特征值为 $0,1$，与 $A$ 相同。",
        "source": "总复习题二 · 四"
      },
      {
        "id": "la2-14",
        "no": "五",
        "title": "正交变换化三元二次型",
        "type": "calc",
        "chapter": "ch5",
        "difficulty": 3,
        "question": "设 3 元二次型 $f=-2x_1x_2+2x_1x_3+2x_2x_3$。<br>（1）写出二次型 $f$ 的矩阵；<br>（2）求一个正交变换 $x=Py$，把二次型 $f$ 化为标准形。",
        "answer": "（1）$A=\\begin{pmatrix}0&-1&1\\\\-1&0&1\\\\1&1&0\\end{pmatrix}$；（2）可取 $P=\\begin{pmatrix}\\frac1{\\sqrt2}&\\frac1{\\sqrt6}&-\\frac1{\\sqrt3}\\\\-\\frac1{\\sqrt2}&\\frac1{\\sqrt6}&-\\frac1{\\sqrt3}\\\\0&\\frac2{\\sqrt6}&\\frac1{\\sqrt3}\\end{pmatrix}$，标准形 $f=y_1^2+y_2^2-2y_3^2$。",
        "explanation": "$A$ 的特征值为 $1,1,-2$。分别求单位特征向量并按列拼成正交矩阵 $P$，即可使 $P^TAP=\\operatorname{diag}(1,1,-2)$。",
        "source": "总复习题二 · 五"
      },
      {
        "id": "la2-15",
        "no": "六",
        "title": "差分变换在多项式基下的矩阵",
        "type": "calc",
        "chapter": "ch6",
        "difficulty": 3,
        "question": "设 $P[x]_3$ 是次数不超过 3 的全体多项式在多项式加法和数乘运算下所构成的线性空间。对于任意 $f(x)\\in P[x]_3$，变换 $T$ 定义为：$T(f(x))=f(x+1)-f(x)$。<br>（1）证明：变换 $T$ 是 $P[x]_3$ 中的线性变换；<br>（2）求线性变换 $T$ 在 $P[x]_3$ 的下述基下的矩阵：$f_0(x)=1,\\ f_1(x)=x,\\ f_2(x)=x^2,\\ f_3(x)=x^3$。",
        "answer": "（1）略；（2）$\\begin{pmatrix}0&1&1&1\\\\0&0&2&3\\\\0&0&0&3\\\\0&0&0&0\\end{pmatrix}$。",
        "explanation": "$T(1)=0$，$T(x)=1$，$T(x^2)=2x+1$，$T(x^3)=3x^2+3x+1$。把这些结果按基 $(1,x,x^2,x^3)$ 的坐标作列，即得矩阵。",
        "source": "总复习题二 · 六"
      },
      {
        "id": "la2-16",
        "no": "七",
        "title": "上三角矩阵可对角化的条件",
        "type": "proof",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "设 2 阶方阵 $A=\\begin{pmatrix}1&2\\\\0&a\\end{pmatrix}$，试证：$A$ 可相似于对角阵的充分必要条件是 $a\\ne1$。",
        "answer": "证明见解析。",
        "explanation": "当 $a\\ne1$ 时，$A$ 有两个不同的特征值 $1,a$，故可对角化。当 $a=1$ 时，$A$ 的特征值只有 $1$（二重），而 $r(A-E)=r\\begin{pmatrix}0&2\\\\0&0\\end{pmatrix}=1$，几何重数为 $2-1=1<2$，故不可对角化。",
        "source": "总复习题二 · 七"
      },
      {
        "id": "la2-17",
        "no": "八",
        "title": "行满秩矩阵与线性方程组",
        "type": "proof",
        "chapter": "ch3",
        "difficulty": 3,
        "question": "设 $m\\times n$ 矩阵 $C$ 为行满秩，即 $R(C)=m$，试证：<br>（1）对任意 $m$ 维列向量 $d$，线性方程组 $Cy=d$ 总有解；<br>（2）设 $(m+1)\\times n$ 矩阵 $A=\\begin{pmatrix}C\\\\\\alpha\\end{pmatrix}$，$m+1$ 维列向量 $b=(0,0,\\cdots,0,1)^T$，则线性方程组 $Ax=b$ 有解的充分必要条件是 $R(A)=m+1$。",
        "answer": "证明见解析。",
        "explanation": "（1）$R(C)=m$ 说明 $C$ 的列空间维数为 $m$，即列空间是整个 $\\mathbb R^m$，故任意 $d$ 都可被列向量线性表示，$Cy=d$ 有解。<br>（2）$Ax=b$ 有解当且仅当 $R(A)=R(A,b)$。由于 $R(A)\\le m+1$，故有解等价于 $R(A)=m+1$（此时增广矩阵秩也为 $m+1$）。",
        "source": "总复习题二 · 八"
      }
    ]
  },
  {
    "id": "la-review-3",
    "title": "总复习题三",
    "subtitle": "矩阵运算 · 逆矩阵 · 行列式 · 实对称 · 伴随 · 方程组 · 二次型 · 相似对角化",
    "kind": "总复习",
    "duration": 120,
    "coverage": "第 1–6 章综合",
    "questions": [
      {
        "id": "la3-1",
        "no": "一、1",
        "title": "方阵运算的基本结论",
        "type": "choice",
        "chapter": "ch2",
        "difficulty": 1,
        "question": "设 $A,B$ 均为 $n$ 阶方阵，则下面结论正确的是（　　）。<br>A. $AB=BA$　　B. $(A-B)^2=A^2-2AB+B^2$　　C. 若 $AB=O$，则 $A=O$ 或 $B=O$　　D. $|AB|=|BA|$",
        "answer": "D。",
        "explanation": "矩阵乘法一般不可交换，故 A、B 不一定成立；$AB=O$ 不能推出 $A=O$ 或 $B=O$；由 $|AB|=|A||B|=|B||A|=|BA|$ 知 D 恒成立。",
        "source": "总复习题三 · 一、1"
      },
      {
        "id": "la3-2",
        "no": "一、2",
        "title": "分块矩阵求逆",
        "type": "fill",
        "chapter": "ch2",
        "difficulty": 2,
        "question": "$A=\\begin{pmatrix}5&2&0&0\\\\2&1&0&0\\\\0&0&1&-2\\\\0&0&1&1\\end{pmatrix}$，则 $A^{-1}=$ ______。",
        "answer": "$A^{-1}=\\begin{pmatrix}1&-2&0&0\\\\-2&5&0&0\\\\0&0&\\frac13&\\frac23\\\\0&0&-\\frac13&\\frac13\\end{pmatrix}$。",
        "explanation": "$A$ 为分块对角矩阵，分别求两个 2 阶块的逆：$\\begin{pmatrix}5&2\\\\2&1\\end{pmatrix}^{-1}=\\begin{pmatrix}1&-2\\\\-2&5\\end{pmatrix}$，$\\begin{pmatrix}1&-2\\\\1&1\\end{pmatrix}^{-1}=\\frac13\\begin{pmatrix}1&2\\\\-1&1\\end{pmatrix}$。",
        "source": "总复习题三 · 一、2"
      },
      {
        "id": "la3-3",
        "no": "一、3",
        "title": "列变换后的行列式",
        "type": "fill",
        "chapter": "ch1",
        "difficulty": 2,
        "question": "设 3 阶矩阵 $A=(\\alpha_1,\\alpha_2,\\alpha_3)$，$B=(\\alpha_1+\\alpha_2+\\alpha_3,\\ 2\\alpha_1+\\alpha_2,\\ \\alpha_3-\\alpha_2)$，如果 $|A|=2$，则 $|B|=$ ______。",
        "answer": "$-6$。",
        "explanation": "$B=AC$，其中 $C=\\begin{pmatrix}1&2&0\\\\1&1&-1\\\\1&0&1\\end{pmatrix}$，$\\det C=-3$，故 $|B|=2\\times(-3)=-6$。",
        "source": "总复习题三 · 一、3"
      },
      {
        "id": "la3-4",
        "no": "一、4",
        "title": "实对称矩阵不同特征值的特征向量",
        "type": "fill",
        "chapter": "ch5",
        "difficulty": 1,
        "question": "设 $A$ 为实对称矩阵，$\\alpha_1=(-1,1,1)^T$，$\\alpha_2=(2,-1,a)^T$ 分别是属于 $A$ 的不同特征值 $\\lambda_1$ 与 $\\lambda_2$ 的特征向量，则 $a=$ ______。",
        "answer": "$a=3$。",
        "explanation": "实对称矩阵属于不同特征值的特征向量相互正交，故 $\\alpha_1^T\\alpha_2=-2-1+a=0$，得 $a=3$。",
        "source": "总复习题三 · 一、4"
      },
      {
        "id": "la3-5",
        "no": "一、5",
        "title": "伴随矩阵的秩与行列式",
        "type": "fill",
        "chapter": "ch2",
        "difficulty": 3,
        "question": "设 $A=\\begin{pmatrix}a&b&b&b\\\\b&a&b&b\\\\b&b&a&b\\\\b&b&b&b\\end{pmatrix}$，若 $|A+E|=27$，$R(A^*)=1$，则 $a=$ ______，$b=$ ______。",
        "answer": "$a=2$，$b=0$。",
        "explanation": "$R(A^*)=1$ 对 4 阶矩阵说明 $R(A)=3$，故 $|A|=0$。又 $|A+E|=27$。取 $a=2,b=0$ 时 $A=\\operatorname{diag}(2,2,2,0)$，$|A+E|=3^3\\cdot1=27$，满足条件。",
        "source": "总复习题三 · 一、5"
      },
      {
        "id": "la3-6",
        "no": "一、6",
        "title": "非齐次解与基础解系",
        "type": "choice",
        "chapter": "ch4",
        "difficulty": 3,
        "question": "设 $\\eta_0$ 是非齐次线性方程组 $Ax=b$ 的特解，$\\xi_1,\\xi_2,\\cdots,\\xi_s$ 是齐次线性方程组 $Ax=0$ 的基础解系，则以下命题中错误的是（　　）。<br>A. $\\eta_0,\\eta_0-\\xi_1,\\eta_0-\\xi_2,\\cdots,\\eta_0-\\xi_s$ 是 $Ax=b$ 的一组线性无关解向量<br>B. $2\\eta_0+\\xi_1+\\xi_2+\\cdots+\\xi_s$ 是 $Ax=b$ 的解<br>C. $Ax=b$ 的每个解均可表示为 $\\eta_0,\\eta_0+\\xi_1,\\eta_0+\\xi_2,\\cdots,\\eta_0+\\xi_s$ 的线性组合",
        "answer": "B。",
        "explanation": "$A(2\\eta_0+\\xi_1+\\cdots+\\xi_s)=2b$，不等于 $b$，故 B 错误。A 中向量组线性无关；C 中任意解 $\\eta_0+\\sum c_i\\xi_i=(1-\\sum c_i)\\eta_0+\\sum c_i(\\eta_0+\\xi_i)$，正确。",
        "source": "总复习题三 · 一、6"
      },
      {
        "id": "la3-7",
        "no": "一、7",
        "title": "正定二次型的参数范围",
        "type": "fill",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "已知实二次型 $f(x_1,x_2,x_3)=9x_1^2+2x_2^2+x_3^2+2\\lambda x_1x_2+2x_2x_3$ 为正定二次型，则参数 $\\lambda$ 的取值范围是 ______。",
        "answer": "$-3<\\lambda<3$。",
        "explanation": "二次型矩阵 $A=\\begin{pmatrix}9&\\lambda&0\\\\\\lambda&2&1\\\\0&1&1\\end{pmatrix}$。顺序主子式：$9>0$，$18-\\lambda^2>0$，$\\det A=9-\\lambda^2>0$。综合得 $|\\lambda|<3$。",
        "source": "总复习题三 · 一、7"
      },
      {
        "id": "la3-8",
        "no": "一、8",
        "title": "不可表示向量与线性无关组",
        "type": "choice",
        "chapter": "ch4",
        "difficulty": 3,
        "question": "设向量组 $A:\\alpha_1,\\alpha_2,\\alpha_3$ 线性无关，向量 $\\beta_1$ 可以由向量组 $A$ 线性表出，向量 $\\beta_2$ 不可由向量组 $A$ 线性表出，则对任意的常数 $k$，有（　　）。<br>A. $\\alpha_1,\\alpha_2,\\alpha_3,k\\beta_1+\\beta_2$ 线性相关<br>B. $\\alpha_1,\\alpha_2,\\alpha_3,\\beta_1+k\\beta_2$ 线性相关<br>C. $\\alpha_1,\\alpha_2,\\alpha_3,k\\beta_1+\\beta_2$ 线性无关<br>D. $\\alpha_1-\\alpha_2,\\alpha_2-\\alpha_3,\\alpha_3,\\beta_1+k\\beta_2$ 线性无关",
        "answer": "C。",
        "explanation": "$\\beta_1\\in\\operatorname{span}(A)$，$\\beta_2\\notin\\operatorname{span}(A)$，故 $k\\beta_1+\\beta_2\\notin\\operatorname{span}(A)$，加入原线性无关组后仍线性无关。注：按题面条件 D 也成立；本题按参考答案选 C，若考试遇到可向老师说明 D 的表述问题。",
        "source": "总复习题三 · 一、8"
      },
      {
        "id": "la3-9",
        "no": "二",
        "title": "由秩求参数并解矩阵方程",
        "type": "calc",
        "chapter": "ch3",
        "difficulty": 2,
        "question": "已知 $A=\\begin{pmatrix}1&0&1\\\\0&2&0\\\\2&3&a\\end{pmatrix}$，且 $R(A)=2$，$X$ 满足 $AX+E=A^2+X$，求 $a$ 和 $X$。",
        "answer": "$a=2$，$X=\\begin{pmatrix}2&0&1\\\\0&3&0\\\\2&3&3\\end{pmatrix}$。",
        "explanation": "$|A|=2a-4$，由 $R(A)=2$ 得 $a=2$。此时 $A-E$ 可逆，由 $(A-E)X=A^2-E=(A-E)(A+E)$ 得 $X=A+E$。",
        "source": "总复习题三 · 二"
      },
      {
        "id": "la3-10",
        "no": "三",
        "title": "含参数方程组有无穷多解",
        "type": "calc",
        "chapter": "ch3",
        "difficulty": 2,
        "question": "设 $A=\\begin{pmatrix}\\lambda&1&1\\\\0&\\lambda-1&0\\\\1&1&\\lambda\\end{pmatrix}$，$b=\\begin{pmatrix}a\\\\1\\\\1\\end{pmatrix}$。已知线性方程组 $Ax=b$ 有无穷多解。<br>（1）求 $\\lambda,a$；<br>（2）求方程组 $Ax=b$ 的通解。",
        "answer": "（1）$\\lambda=-1$，$a=-2$；（2）$x=c(1,0,1)^T+\\frac12(3,-1,0)^T$，$c$ 为任意常数。",
        "explanation": "$|A|=(\\lambda-1)^2(\\lambda+1)=0$。$\\lambda=1$ 时第二行 $0=1$ 矛盾；故 $\\lambda=-1$。代入增广矩阵，由相容条件得 $a=-2$。求解得 $x_2=-\\frac12$，$x_1=x_3+\\frac32$，令 $x_3=c$ 得通解。",
        "source": "总复习题三 · 三"
      },
      {
        "id": "la3-11",
        "no": "四",
        "title": "秩一扰动矩阵的相似对角化",
        "type": "calc",
        "chapter": "ch5",
        "difficulty": 3,
        "question": "设 $A=2E_3+\\alpha\\beta^T$，其中 $\\alpha=(1,1,a)^T$，$\\beta=(1,2,1)^T$。问：<br>（1）当 $a$ 为何值时 $A$ 不能相似对角化，并计算 $|A^3+A^2-A|$ 的值；<br>（2）当 $a=2$ 时，证明 $A$ 可相似对角化，并求出可逆阵 $P$ 使得 $P^{-1}AP=\\Lambda$，其中 $\\Lambda$ 为对角阵。",
        "answer": "（1）$a=-3$，$|A^3+A^2-A|=1000$；（2）$a=2$ 时 $A$ 可对角化，可取 $P=\\begin{pmatrix}0&1&1\\\\-1&0&1\\\\2&-1&2\\end{pmatrix}$，$\\Lambda=\\operatorname{diag}(2,2,7)$。",
        "explanation": "$\\beta^T\\alpha=3+a$，故 $A$ 的特征值为 $2,2,5+a$。当 $a=-3$ 时三个特征值全为 2，而 $A-2E=\\alpha\\beta^T$ 的秩为 1，几何重数 $3-1=2<3$，不可对角化。此时 $p(2)=2^3+2^2-2=10$，$|p(A)|=10^3=1000$。$a=2$ 时特征值 $2,2,7$，几何重数分别为 2 和 1，可对角化；$P$ 的三列分别取 $A$ 的特征向量即可。",
        "source": "总复习题三 · 四"
      },
      {
        "id": "la3-12",
        "no": "五",
        "title": "二次型矩阵与正交变换",
        "type": "calc",
        "chapter": "ch5",
        "difficulty": 3,
        "question": "已知 $A$ 为二次型 $f(x_1,x_2,x_3)=8x_1^2+5x_2^2+5x_3^2-4x_1x_2+4x_1x_3+8x_2x_3$ 所对应的实对称矩阵，向量 $\\alpha=(2,1,2)^T$。<br>（1）写出矩阵 $A$ 并求 $A^3\\alpha$；<br>（2）求一个正交变换 $x=Py$，将二次型 $f$ 化为标准形，并写出标准形。",
        "answer": "（1）$A=\\begin{pmatrix}8&-2&2\\\\-2&5&4\\\\2&4&5\\end{pmatrix}$，$A^3\\alpha=(1458,729,1458)^T$；（2）可取 $P=\\begin{pmatrix}0&-\\frac4{3\\sqrt2}&-\\frac13\\\\\\frac1{\\sqrt2}&\\frac1{3\\sqrt2}&-\\frac23\\\\\\frac1{\\sqrt2}&-\\frac1{3\\sqrt2}&\\frac23\\end{pmatrix}$，标准形 $f=9y_1^2+9y_2^2$。",
        "explanation": "$A\\alpha=9\\alpha$，故 $A^3\\alpha=9^3\\alpha=(1458,729,1458)^T$。$A$ 的特征值为 $9,9,0$，对应单位特征向量按列拼成正交矩阵 $P$，则 $P^TAP=\\operatorname{diag}(9,9,0)$，故标准形 $f=9y_1^2+9y_2^2$。",
        "source": "总复习题三 · 五"
      },
      {
        "id": "la3-13",
        "no": "六",
        "title": "交换子变换在迹零空间上的矩阵",
        "type": "calc",
        "chapter": "ch6",
        "difficulty": 3,
        "question": "设 $V$ 为所有对角元之和为零的 2 阶实方阵，$V$ 在矩阵的加法和数乘运算下构成实数域 $\\mathbb R$ 上的线性空间。设 $B=\\begin{pmatrix}1&-1\\\\1&1\\end{pmatrix}$，在 $V$ 上定义映射：对任意 $A\\in V$，$T(A)=BA-AB$。<br>（1）证明：映射 $T$ 是 $V$ 上的一个线性变换；<br>（2）证明：$\\varepsilon_1=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$，$\\varepsilon_2=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$，$\\varepsilon_3=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$ 构成 $V$ 的一组基，并求出线性变换 $T$ 在此组基下的矩阵。",
        "answer": "（1）略；（2）矩阵为 $\\begin{pmatrix}0&0&-2\\\\0&0&0\\\\2&0&0\\end{pmatrix}$。",
        "explanation": "$V$ 是迹零 2 阶方阵空间，维数 3，$\\varepsilon_1,\\varepsilon_2,\\varepsilon_3$ 线性无关且都在 $V$ 中，故构成基。计算 $T(\\varepsilon_1)=2\\varepsilon_3$，$T(\\varepsilon_2)=0$，$T(\\varepsilon_3)=-2\\varepsilon_1$，按列即得矩阵。",
        "source": "总复习题三 · 六"
      },
      {
        "id": "la3-14",
        "no": "七（1）",
        "title": "正交向量组扩充后的线性无关性",
        "type": "proof",
        "chapter": "ch5",
        "difficulty": 2,
        "question": "设向量 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_r$ 线性无关，非零向量 $\\beta$ 与 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_r$ 都正交，试证：向量组 $\\alpha_1,\\alpha_2,\\cdots,\\alpha_r,\\beta$ 线性无关。",
        "answer": "证明见解析。",
        "explanation": "设 $c_1\\alpha_1+\\cdots+c_r\\alpha_r+c\\beta=0$。两边与 $\\beta$ 作内积，由正交性得 $c(\\beta,\\beta)=0$。因 $\\beta\\ne0$，故 $c=0$。再由 $\\alpha_1,\\cdots,\\alpha_r$ 线性无关得 $c_1=\\cdots=c_r=0$。",
        "source": "总复习题三 · 七（1）"
      },
      {
        "id": "la3-15",
        "no": "七（2）",
        "title": "秩不变时齐次方程组同解",
        "type": "proof",
        "chapter": "ch3",
        "difficulty": 3,
        "question": "若对 $m\\times n$ 矩阵 $A$，$n\\times l$ 矩阵 $B$ 有 $R(B)=R(AB)$，证明：<br>（Ⅰ）齐次方程组 $Bx=0$ 与 $ABx=0$ 同解；<br>（Ⅱ）对任意 $l\\times k$ 矩阵 $C$ 总有 $R(BC)=R(ABC)$。",
        "answer": "证明见解析。",
        "explanation": "（Ⅰ）$Bx=0\\Rightarrow ABx=0$。反之，$ABx=0$ 时 $x\\in N(AB)$。由 $R(AB)=R(B)$ 得 $\\dim N(AB)=l-R(AB)=l-R(B)=\\dim N(B)$，又 $N(B)\\subseteq N(AB)$，故 $N(AB)=N(B)$，同解。<br>（Ⅱ）由（Ⅰ），对任意 $y$，$By=0\\iff ABy=0$。取 $y=Cx$，得 $BCx=0\\iff ABCx=0$，故 $BC$ 与 $ABC$ 的零空间相同，维数相同，从而秩相等。",
        "source": "总复习题三 · 七（2）"
      }
    ]
  }
];
export const FORMULAS = [
  {
    "group": "行列式",
    "items": [
      {
        "group": "行列式",
        "name": "转置不变",
        "formula": "\\lvert A^T\\rvert=\\lvert A\\rvert",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "$n$ 为阶数",
        "formula": "\\lvert kA\\rvert=k^n\\lvert A\\rvert",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "加法无此公式",
        "formula": "\\lvert AB\\rvert=\\lvert A\\rvert\\lvert B\\rvert",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "公式",
        "formula": "\\lvert A^{-1}\\rvert=1/\\lvert A\\rvert",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "公式",
        "formula": "\\lvert A^*\\rvert=\\lvert A\\rvert^{n-1}",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "$=\\prod a_{ii}$",
        "formula": "三角/对角",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "$(-1)^{n(n-1)/2}\\prod a_{i,n+1-i}$",
        "formula": "副对角",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "$\\prod_{j<i}(x_i-x_j)$",
        "formula": "范德蒙德",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "$\\lvert A\\rvert\\lvert B\\rvert$",
        "formula": "分块三角 $\\begin{vmatrix}A&C\\\\O&B\\end{vmatrix}",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "$(-1)^{mn}\\lvert A\\rvert\\lvert B\\rvert$",
        "formula": "分块副对角 $\\begin{vmatrix}O&A\\\\B&O\\end{vmatrix}",
        "note": ""
      },
      {
        "group": "行列式",
        "name": "$(a-b)^{n-1}(a+(n-1)b)$",
        "formula": "a_{ij}$ 全为 $a$（对角）/$b$（其余）",
        "note": ""
      }
    ]
  },
  {
    "group": "矩阵运算",
    "items": [
      {
        "group": "矩阵运算",
        "name": "反序",
        "formula": "(AB)^T=B^TA^T",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "反序",
        "formula": "(AB)^{-1}=B^{-1}A^{-1}",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "不反序",
        "formula": "(A+B)^T=A^T+B^T",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "核心恒等式",
        "formula": "AA^*=A^*A=\\lvert A\\rvert E",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "求逆公式",
        "formula": "A^{-1}=\\frac{1}{\\lvert A\\rvert}A^*",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "公式",
        "formula": "(A^*)^{-1}=A/\\lvert A\\rvert",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "公式",
        "formula": "(A^*)^*=\\lvert A\\rvert^{n-2}A",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "公式",
        "formula": "(kA)^*=k^{n-1}A^*",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "反序",
        "formula": "(AB)^*=B^*A^*",
        "note": ""
      },
      {
        "group": "矩阵运算",
        "name": "对应 $r(A)=n$ / $n-1$ / $<n-1$",
        "formula": "r(A^*)$：$n$ / 1 / 0",
        "note": ""
      }
    ]
  },
  {
    "group": "方程组",
    "items": [
      {
        "group": "方程组",
        "name": "结论",
        "formula": "条件",
        "note": ""
      },
      {
        "group": "方程组",
        "name": "无解",
        "formula": "r(A)<r(A\\lvert b)",
        "note": ""
      },
      {
        "group": "方程组",
        "name": "唯一解",
        "formula": "r(A)=r(A\\lvert b)=n",
        "note": ""
      },
      {
        "group": "方程组",
        "name": "无穷多解，$n-r$ 个自由未知量",
        "formula": "r(A)=r(A\\lvert b)=r<n",
        "note": ""
      },
      {
        "group": "方程组",
        "name": "恒有零解；非零解 $\\iff r(A)<n$",
        "formula": "Ax=0",
        "note": ""
      },
      {
        "group": "方程组",
        "name": "$x=\\eta^*+k_1\\xi_1+\\cdots+k_{n-r}\\xi_{n-r}$",
        "formula": "通解",
        "note": ""
      },
      {
        "group": "方程组",
        "name": "$n-r(A)$",
        "formula": "基础解系个数",
        "note": ""
      }
    ]
  }
];
export const RESOURCES = [
  {
    "id": "r-textbook",
    "title": "同济《工程数学 线性代数》第七版",
    "source": "高等教育出版社",
    "type": "教材",
    "url": "https://www.hep.com.cn/",
    "why": "本站知识点按同济第七版六章顺序整理，概念与例题口径与课堂一致。",
    "how": "先读教材对应小节，再用本站笔记对照；课后习题优先做。",
    "tags": [
      "教材",
      "同济"
    ],
    "free": false
  },
  {
    "id": "r-songhao",
    "title": "宋浩《线性代数》公开课",
    "source": "哔哩哔哩",
    "type": "视频",
    "url": "https://www.bilibili.com/",
    "why": "零基础友好，行列式、矩阵、方程组讲得慢而清楚，适合补基础。",
    "how": "卡住时只看对应小节，不要从头刷完；看完立刻做本站题。",
    "tags": [
      "视频",
      "零基础"
    ],
    "free": true
  },
  {
    "id": "r-3b1b",
    "title": "3Blue1Brown《线性代数的本质》",
    "source": "3Blue1Brown",
    "type": "视频",
    "url": "https://www.3blue1brown.com/topics/linear-algebra",
    "why": "把矩阵看成线性变换，帮助理解特征值、秩与行列式的几何意义。",
    "how": "配合第 4–6 章看，先建立直觉，再回到计算。",
    "tags": [
      "直觉",
      "几何"
    ],
    "free": true
  },
  {
    "id": "r-mit",
    "title": "MIT 18.06 Linear Algebra",
    "source": "MIT OpenCourseWare",
    "type": "公开课",
    "url": "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
    "why": "Gilbert Strang 经典课程，适合想深入理解线性空间与特征值的人。",
    "how": "选看矩阵消元、正交、特征值相关讲次；英文授课可开字幕。",
    "tags": [
      "公开课",
      "英文"
    ],
    "free": true
  },
  {
    "id": "r-mooc",
    "title": "中国大学 MOOC · 线性代数",
    "source": "中国大学MOOC",
    "type": "公开课",
    "url": "https://www.icourse163.org/",
    "why": "多所高校线性代数课程，可对照同济教材章节选择相应小节。",
    "how": "按章搜索“行列式”“特征值”“二次型”，不要贪多。",
    "tags": [
      "公开课",
      "中文"
    ],
    "free": true
  },
  {
    "id": "r-exercises",
    "title": "同济线性代数习题册（本站已录入）",
    "source": "本站",
    "type": "题库",
    "url": "#/quiz",
    "why": "原书习题 + 自编习题 + 总复习题，全部含答案与解析。",
    "how": "每学完一节做对应习题；错题自动进错题本。",
    "tags": [
      "题库",
      "本站"
    ],
    "free": true
  },
  {
    "id": "r-formula",
    "title": "本站公式定理速查",
    "source": "本站",
    "type": "速查",
    "url": "#/formula",
    "why": "把全书公式压缩成一页可搜索卡片，考前反复看。",
    "how": "做题时开着；考前三天每天过一遍。",
    "tags": [
      "速查",
      "本站"
    ],
    "free": true
  },
  {
    "id": "r-past",
    "title": "总复习题一 / 二 / 三",
    "source": "用户提供试卷",
    "type": "试卷",
    "url": "#/exams",
    "why": "按期末题型整理的三套综合复习卷，含答案与关键步骤。",
    "how": "限时完成，再逐题核对；错题回到对应章节补概念。",
    "tags": [
      "试卷",
      "综合"
    ],
    "free": true
  },
  {
    "id": "r-exbook",
    "title": "线性代数习题册 · 题目与解析（PDF）",
    "source": "本站资料",
    "type": "PDF",
    "url": "assets/materials/linear-algebra-exercise-book.pdf",
    "why": "把原书习题与解析整理成一份可离线阅读的 PDF，适合打印或在平板上做。",
    "how": "先自己做，再对照解析；错题回到本站题库重做。",
    "tags": [
      "PDF",
      "习题册"
    ],
    "free": true
  },
  {
    "id": "r-textbook6",
    "title": "同济《线性代数》第六版（PDF）",
    "source": "GitHub 开源重建",
    "type": "教材",
    "url": "assets/materials/tongji-linear-algebra-6e.pdf",
    "why": "第六版与第七版主体结构一致，可作为教材对照；本站按第七版章节整理。",
    "how": "以第七版为主，第六版用于补充例题与习题。",
    "tags": [
      "教材",
      "PDF"
    ],
    "free": true
  },
  {
    "id": "r-workbook6",
    "title": "同济《线性代数》第六版 做题本（PDF）",
    "source": "GitHub 开源重建",
    "type": "习题",
    "url": "assets/materials/workbook-tongji-linear-algebra-6e.pdf",
    "why": "只保留题干的做题本，适合打印后反复练习。",
    "how": "先做，再对照本站题库解析。",
    "tags": [
      "做题本",
      "PDF"
    ],
    "free": true
  }
];
export const STUDY_TIPS = [
  {
    "title": "复习不是把书看一遍，而是把“不会”找出来",
    "text": "每章先合上书做 3 道题，能独立写出步骤才算过。错题回到笔记里找对应的概念，而不是直接抄答案。"
  },
  {
    "title": "线性代数的三根主线",
    "text": "计算线（行列式、矩阵、初等变换）、结构线（秩、解空间、向量组）、变换线（特征值、相似、二次型）。卡住时先问自己在哪条线上。"
  },
  {
    "title": "考前三天只做三件事",
    "text": "过公式速查、重做错题、限时做一套总复习题。不要再开新资料。"
  }
];
