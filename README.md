# Time Weaver - 时光织者

[![Version](https://img.shields.io/badge/version-0.7.2-blue.svg)](https://github.com/harry720320/time-weaver-skill)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

> 一个游戏化开放式穿越小说写作技能。让作者和主角一起探索未知时空，通过选择驱动的叙事方式，创造沉浸式的穿越小说写作体验。

---

## ✨ 核心理念

Time Weaver 采用**探索式写作**方法：

- 🎲 **作者和主角一样**，不知道接下来会发生什么
- 🎯 **选择驱动**，每一个选择都可能改变故事的走向
- 🌈 **开放式剧情**，没有固定的剧本，结局可能是死亡、成功，或归于平凡
- 🚀 **让创作过程本身成为一场冒险**

---

## 📦 安装

### 作为 OpenClaw Agent Skill 使用

1. 克隆仓库到 OpenClaw skills 目录：
```bash
cd ~/.openclaw/workspace/skills
git clone https://github.com/harry720320/time-weaver-skill.git time-weaver
```

2. 安装依赖（用于 EPUB 导出功能）：
```bash
cd time-weaver/scripts
npm install
```

---

## 🚀 使用方法

在 OpenClaw 中直接调用：

```
/time-weaver
```

或

```
启动时光织者
```

---

## 📝 写作流程

### 第一步：选择写作风格
调用 `writing-style` 子技能，选择你喜欢的写作风格。

**当前可用风格**：
- 📝 **猫腻风格**：细腻的人物刻画、幽默的叙事节奏、宏大的世界观、草蛇灰线的布局

### 第二步：选择细节描写程度
影响每章字数和描写细腻度：

| 档次 | 每章字数 | 特点 |
|:---:|:---:|---|
| 🔹 **低** | 1000字以上 | 节奏快，侧重剧情推进 |
| 🔸 **中** ⭐默认 | 2000字以上 | 平衡节奏与细节 |
| 🔶 **高** | 3000字以上 | 细腻描写，沉浸感强 |

### 第三步：选择篇幅长度
影响整体情节规划和章节数量：

| 篇幅 | 章节数 | 特点 |
|:---:|:---:|---|
| 📕 **短篇** | 约10章 | 单线剧情，快速体验 |
| 📗 **中篇** ⭐默认 | 约50章 | 多线展开，深度探索 |
| 📘 **长篇** | 100章以上 | 宏大叙事，史诗格局 |

### 第四步：生成年代背景
调用 `era-generator` 子技能生成交互式年代背景。

支持的时代类型：
- 🏛️ 国内历史（秦/汉/唐/宋/明/清等）
- 🌍 国外历史（欧洲/日本/埃及等）
- 🎭 虚构时代（仙侠/玄幻/蒸汽朋克等）
- 🚀 未来世界
- ☢️ 末日废土

### 第五步：生成主角
调用 `character-generator` 子技能创建主角档案。

包括：
- 基础属性（姓名、年龄、性别）
- 穿越前身份背景
- 性格特征
- 核心能力/金手指
- 人际关系
- 初始目标与动机

### 第六步：生成初始场景
调用 `scene-generator` 子技能创建5个初始穿越场景供选择。

### 第七步：智能命名
调用 `novel-namer` 子技能根据设定生成小说书名。

### 第八步：循环写作
调用 `chapter-generator` 子技能开始章节循环写作。

---

## 🔧 子技能清单

| 子技能 | 功能描述 |
|--------|----------|
| [writing-style](./sub-skills/writing-style/) | 写作风格指导（猫腻风格） |
| [era-generator](./sub-skills/era-generator/) | 生成交互式年代背景 |
| [character-generator](./sub-skills/character-generator/) | 生成主角角色档案 |
| [scene-generator](./sub-skills/scene-generator/) | 生成初始穿越场景 |
| [novel-namer](./sub-skills/novel-namer/) | 智能小说命名 |
| [chapter-generator](./sub-skills/chapter-generator/) | 章节循环生成 |
| [epub-exporter](./sub-skills/epub-exporter/) | 导出 EPUB 电子书 |
| [novel-publisher](./sub-skills/novel-publisher/) | 发布到在线平台 |

---

## 📁 项目结构

```
time-weaver/
├── SKILL.md                    # 主技能入口
├── LICENSE                     # MIT 许可证
├── README.md                   # 本文件
├── references/                 # 参考资料
│   ├── maoni-style.md         # 猫腻风格参考
│   ├── era-settings.md        # 年代设定参考
│   ├── protagonist-templates.md # 主角模板
│   └── character-generator.md # 角色生成参考
├── scripts/                    # 实用脚本
│   ├── cli.js                 # 命令行工具
│   ├── export-epub.js         # EPUB 导出
│   └── package.json           # 依赖配置
└── sub-skills/                # 子技能目录
    ├── writing-style/
    ├── era-generator/
    ├── character-generator/
    ├── scene-generator/
    ├── novel-namer/
    ├── chapter-generator/
    ├── epub-exporter/
    └── novel-publisher/
```

---

## 📚 输出文件结构

创作过程中会生成以下文件：

```
.learnings/books/{书名}/
├── WORLD.md           # 世界模型（年代、地点、规则）
├── CHARACTERS.md      # 角色档案
├── PLOT.md            # 情节大纲
├── PUBLISH_STATUS.md  # 发布状态
└── chapters/
    ├── chapter_01.md
    ├── chapter_02.md
    └── ...
```

---

## 🛠️ 进阶功能

### 导出 EPUB
```bash
cd scripts
node export-epub.js {书名}
```

### 发布到平台
调用 `novel-publisher` 子技能，将小说发布到 Time Weaver 在线平台。

---

## 🤝 贡献

欢迎提交 Issue 和 PR！

---

## 📄 许可证

[MIT](LICENSE) © 2026 Time Weaver

---

## 🌟 致谢

感谢猫腻老师的写作风格启发，以及所有穿越小说爱好者的支持。

**Happy Writing! 🚀**
