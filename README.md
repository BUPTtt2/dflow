# Dev Flow Skills

基于 7 步法的开发流程技能系统，帮助你在 Trae IDE 或 Claude Code 中规范开发流程。

## 特性

- 🎯 **结构化开发流程**: 讨论 → 定义 → 方案 → 骨架 → 开发 → 审查 → 交付
- 📝 **文档强制沉淀**: 每个步骤自动生成 MD 文档
- ✅ **前置条件检查**: 确保流程按顺序执行
- 🔍 **批判精神**: 每个步骤都有自我审查清单
- 🐛 **调试诊断**: 内置失稳状态诊断和调试能力

## 支持的 Skills

| Skill | 用途 | 触发词 |
|-------|------|--------|
| `discuss` | 需求讨论 | 讨论一下、聊聊需求、我想做xxx |
| `define` | 问题定义 | 问题定义、需求分析 |
| `select` | 方案选择 | 方案选择、哪个方案好 |
| `skeleton` | 系统骨架 | 系统骨架、架构设计 |
| `build` | 最小闭环开发 | 开始开发、写代码 |
| `security` | 安全审查 | 安全审查、风险识别 |
| `qa` | QA 自检 | QA 自检、测试验证 |
| `deliver` | 交付准备 | 交付、完成任务 |
| `diagnose` | 失稳诊断 | 我卡住了、感觉乱了 |
| `debug` | 调试分析 | 调试、找 bug |

## 安装

```bash
# 克隆项目
git clone https://github.com/your-username/dev-flow-skills.git
cd dev-flow-skills

# 安装依赖
npm install
```

## 使用方式

### 方式 1: 在 Trae IDE 中使用

1. 将项目复制到你的工作目录
2. 在 Trae 中使用自然语言触发 skill，例如：
   - "我想做一个计算器"
   - "@define 开始定义问题"
   - "@select 进行方案选择"

### 方式 2: 在 Claude Code (VSCode) 中使用

```bash
# 直接运行测试
node test.js
```

### 方式 3: 作为模块引入

```javascript
const DevFlow = require('./src');

const devFlow = new DevFlow();

// 触发技能
const result = await devFlow.processMessage('@define 做一个待办应用');

// 获取可用技能列表
const skills = devFlow.listSkills();
```

## 开发流程

```
discuss → define → select → skeleton → build → security → qa → deliver
   ↓         ↓         ↓          ↓          ↓
（讨论）  （生成文档）（生成文档）（生成文档）（生成文档）
```

每个步骤都会：
1. 检查前置条件是否满足
2. 执行相应的逻辑
3. 生成文档到 `docs/` 目录
4. 验证文档是否成功生成

## 项目结构

```
dev-flow-skills/
├── src/
│   ├── skill_engine.js      # 技能引擎
│   ├── doc_generator.js     # 文档生成器
│   ├── index.js             # 主入口
│   └── skills/              # 各技能执行器
│       ├── discuss.js
│       ├── define.js
│       └── ...
├── .trae/skills/            # Skill 定义文件
│   └── */SKILL.md
├── docs/                    # 生成的文档
├── test.js                  # 测试脚本
└── package.json
```

## 文档输出

| Skill | 文档输出 |
|-------|---------|
| `discuss` | `docs/_需求讨论记录.md` (可选) |
| `define` | `docs/00-问题定义.md` |
| `select` | `docs/01-方案选择.md` |
| `skeleton` | `docs/02-系统骨架.md` |
| `build` | `docs/03-最小闭环-里程碑-N.md` |
| `security` | `docs/04-安全审查.md` |
| `qa` | `docs/05-QA自检.md` |
| `deliver` | `docs/06-交付.md` |
| `debug` | `docs/07-调试报告.md` |

## 运行测试

```bash
npm test
```

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License