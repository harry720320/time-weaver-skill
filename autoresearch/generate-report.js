#!/usr/bin/env node
/**
 * Autoresearch Analysis Report Generator
 */

const fs = require('fs');
const path = require('path');

function generateReport() {
  const resultsPath = path.join(__dirname, 'results.tsv');
  
  if (!fs.existsSync(resultsPath)) {
    console.log('No results file found');
    return;
  }
  
  const content = fs.readFileSync(resultsPath, 'utf-8');
  const lines = content.trim().split('\n');
  
  // Parse results
  const experiments = [];
  let baseline = null;
  
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split('\t');
    if (parts.length >= 4) {
      const [commit, score, status, description] = parts;
      if (status === 'baseline') {
        baseline = { commit, score: parseFloat(score), description };
      } else {
        experiments.push({ commit, score: parseFloat(score), status, description });
      }
    }
  }
  
  // Calculate statistics
  const totalExperiments = experiments.length;
  const keptExperiments = experiments.filter(e => e.status === 'keep').length;
  const discardedExperiments = experiments.filter(e => e.status === 'discard').length;
  const crashExperiments = experiments.filter(e => e.status === 'crash').length;
  
  const scores = experiments.map(e => e.score);
  const bestScore = Math.max(...scores, baseline?.score || 0);
  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  
  // Generate report
  const report = `
# Autoresearch 分析报告

## 实验概览

| 指标 | 数值 |
|------|------|
| 基线分数 | ${baseline?.score || 'N/A'} |
| 实验次数 | ${totalExperiments} |
| 保留改进 | ${keptExperiments} |
| 废弃实验 | ${discardedExperiments} |
| 崩溃次数 | ${crashExperiments} |
| 最佳分数 | ${bestScore} |
| 平均分数 | ${avgScore.toFixed(2)} |

## 实验列表

| # | 状态 | 分数 | 描述 |
|---|------|------|------|
| 0 | baseline | ${baseline?.score} | ${baseline?.description} |
${experiments.map((e, i) => `| ${i + 1} | ${e.status} | ${e.score} | ${e.description} |`).join('\n')}

## 关键改进总结

### 1. 结构化提示词模板
- 添加了详细的章节生成提示词模板
- 包含字数分配参考，帮助控制章节结构

### 2. 质量自检清单
- 5大维度（文学性、连贯性、角色一致性、沉浸感、选择质量）
- 每项都有具体检查点
- 8分及格机制

### 3. 常见错误避免指南
- 7大类常见错误及解决方案
- OOC、信息泄露、选择倾向性等

### 4. NPC 互动生成指导
- 关系定位表
- 对话设计原则
- 新NPC初次登场指导

### 5. 伏笔与线索管理
- 伏笔状态检查机制
- 短期/中期/长期伏笔节奏
- 线索记录规范

### 6. 环境描写与氛围营造
- 五感描写法
- 氛围类型速查表
- 环境-情节互动技巧

## 文件变更统计

\`\`\`
${require('child_process').execSync('cd ' + __dirname + '/.. && git diff --stat main', { encoding: 'utf-8' })}
\`\`\`

## 结论

本次 autoresearch 实验对 time-weaver 技能的 chapter-generator 进行了系统性优化。
虽然评估分数保持满分，但新增了以下实质性改进：

1. **更详细的生成指导**：从原则性描述变为可操作性模板
2. **质量控制机制**：自检清单帮助 LLM 自我纠错
3. **错误预防**：提前告知常见错误，减少生成问题
4. **专项技巧**：NPC、伏笔、环境三大专项指导

这些改进将使生成的章节质量更加稳定和可控。

---
生成时间: ${new Date().toISOString()}
`;
  
  fs.writeFileSync(path.join(__dirname, 'ANALYSIS_REPORT.md'), report);
  console.log(report);
}

generateReport();
