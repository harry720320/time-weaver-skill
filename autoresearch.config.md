# Autoresearch Configuration

## Goal
优化 time-weaver 技能的章节生成质量，提升文学性、连贯性和角色一致性。

## Metric
- **Name**: quality_score (综合质量分)
- **Direction**: higher is better
- **Range**: 1-10
- **Extract command**: `cat experiment_results.json | jq '.quality_score'`

评分维度（权重）：
- 文学性 (30%): 语言优美、描写生动、符合猫腻风格
- 连贯性 (25%): 情节衔接流畅、逻辑合理
- 角色一致性 (20%): 角色性格、行为符合设定
- 沉浸感 (15%): 场景描写、氛围营造
- 创新性 (10%): 情节创意、选择设计

## Target Files
- `sub-skills/chapter-generator/SKILL.md` (写作原则、章节结构、选择设计原则)
- `sub-skills/writing-style/SKILL.md` (猫腻风格指导)

## Read-Only Files
- `sub-skills/character-generator/SKILL.md` (角色生成保持不变)
- `sub-skills/era-generator/SKILL.md` (年代设定保持不变)
- `sub-skills/scene-generator/SKILL.md` (场景生成保持不变)
- `.learnings/books/` (现有书籍数据作为测试基准)

## Run Command
```bash
node autoresearch/test-chapter-quality.js
```

测试脚本会：
1. 读取现有书籍《深水盗墓人》的 WORLD/CHARACTERS/PLOT 设定
2. 使用当前提示词生成一章内容
3. 使用 LLM 评估生成质量
4. 输出 quality_score 到 experiment_results.json

## Time Budget
- **Per experiment**: 60 seconds
- **Kill timeout**: 120 seconds

## Constraints
- 不得删除或大幅重构现有章节生成流程
- 必须保持与现有书籍数据的兼容性
- 不得引入新的外部依赖
- 每次只修改一个提示词元素

## Branch
autoresearch/chapter-quality-optimization

## Notes
- 使用《深水盗墓人》前4章作为测试基准
- 每次生成第5章（新章节）来测试改进效果
- 评估基于 LLM 评分，可能存在一定方差
