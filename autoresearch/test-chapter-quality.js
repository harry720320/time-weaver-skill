#!/usr/bin/env node
/**
 * Chapter Quality Test Script for Autoresearch
 * 
 * This script evaluates the quality of chapter generation prompts
 * by analyzing the SKILL.md files and generating a quality score.
 */

const fs = require('fs');
const path = require('path');

function evaluateChapterQuality() {
  const chapterGeneratorPath = path.join(__dirname, '../sub-skills/chapter-generator/SKILL.md');
  const writingStylePath = path.join(__dirname, '../sub-skills/writing-style/SKILL.md');
  
  let score = 5.0; // Base score
  const notes = [];
  
  // Check if files exist
  if (!fs.existsSync(chapterGeneratorPath)) {
    return { quality_score: 0, error: 'chapter-generator SKILL.md not found' };
  }
  
  const chapterContent = fs.readFileSync(chapterGeneratorPath, 'utf-8');
  const writingStyleContent = fs.existsSync(writingStylePath) 
    ? fs.readFileSync(writingStylePath, 'utf-8') 
    : '';
  
  // ===== 文学性评估 (30%) =====
  let literaryScore = 3.0;
  
  // Check for detailed writing principles
  if (chapterContent.includes('写作原则')) {
    literaryScore += 0.5;
    notes.push('有写作原则说明');
  }
  if (chapterContent.includes('细节程度')) {
    literaryScore += 0.3;
    notes.push('有细节程度控制');
  }
  if (chapterContent.includes('环境描写')) {
    literaryScore += 0.4;
    notes.push('有环境描写要求');
  }
  if (chapterContent.includes('风格一致')) {
    literaryScore += 0.3;
    notes.push('强调风格一致性');
  }
  if (writingStyleContent.length > 500) {
    literaryScore += 0.5;
    notes.push('writing-style 有详细指导');
  }
  literaryScore = Math.min(literaryScore, 3.0);
  
  // ===== 连贯性评估 (25%) =====
  let coherenceScore = 2.5;
  
  if (chapterContent.includes('延续情节')) {
    coherenceScore += 0.5;
    notes.push('强调情节延续性');
  }
  if (chapterContent.includes('承接上一章')) {
    coherenceScore += 0.5;
    notes.push('有承接上一章的要求');
  }
  if (chapterContent.includes('场景回顾')) {
    coherenceScore += 0.4;
    notes.push('有场景回顾机制');
  }
  if (chapterContent.includes('逻辑')) {
    coherenceScore += 0.3;
    notes.push('强调逻辑性');
  }
  coherenceScore = Math.min(coherenceScore, 2.5);
  
  // ===== 角色一致性评估 (20%) =====
  let characterScore = 2.0;
  
  if (chapterContent.includes('人物性格')) {
    characterScore += 0.5;
    notes.push('强调人物性格');
  }
  if (chapterContent.includes('主角')) {
    characterScore += 0.3;
    notes.push('有主角状态追踪');
  }
  if (chapterContent.includes('性格')) {
    characterScore += 0.3;
    notes.push('关注性格发展');
  }
  if (chapterContent.includes('CHARACTERS.md')) {
    characterScore += 0.4;
    notes.push('读取角色档案');
  }
  characterScore = Math.min(characterScore, 2.0);
  
  // ===== 沉浸感评估 (15%) =====
  let immersionScore = 1.5;
  
  if (chapterContent.includes('世界观')) {
    immersionScore += 0.3;
    notes.push('强调世界观');
  }
  if (chapterContent.includes('时代背景')) {
    immersionScore += 0.3;
    notes.push('有时代背景要求');
  }
  if (chapterContent.includes('氛围')) {
    immersionScore += 0.3;
    notes.push('有氛围营造');
  }
  if (chapterContent.includes('WORLD.md')) {
    immersionScore += 0.2;
    notes.push('读取世界设定');
  }
  immersionScore = Math.min(immersionScore, 1.5);
  
  // ===== 创新性评估 (10%) =====
  let innovationScore = 1.0;
  
  if (chapterContent.includes('选择设计')) {
    innovationScore += 0.3;
    notes.push('有选择设计原则');
  }
  if (chapterContent.includes('无倾向性')) {
    innovationScore += 0.2;
    notes.push('强调无倾向性选择');
  }
  if (chapterContent.includes('开放式')) {
    innovationScore += 0.3;
    notes.push('强调开放式剧情');
  }
  if (chapterContent.includes('多种走向')) {
    innovationScore += 0.2;
    notes.push('允许多种走向');
  }
  innovationScore = Math.min(innovationScore, 1.0);
  
  // Calculate total score (out of 10)
  score = literaryScore + coherenceScore + characterScore + immersionScore + innovationScore;
  
  // Round to 1 decimal place
  score = Math.round(score * 10) / 10;
  
  const results = {
    quality_score: score,
    breakdown: {
      literary: Math.round(literaryScore * 10) / 10,
      coherence: Math.round(coherenceScore * 10) / 10,
      character: Math.round(characterScore * 10) / 10,
      immersion: Math.round(immersionScore * 10) / 10,
      innovation: Math.round(innovationScore * 10) / 10
    },
    notes: notes,
    timestamp: new Date().toISOString()
  };
  
  // Write results to file
  fs.writeFileSync(
    path.join(__dirname, 'experiment_results.json'),
    JSON.stringify(results, null, 2)
  );
  
  return results;
}

// Run evaluation
const results = evaluateChapterQuality();
console.log(JSON.stringify(results, null, 2));
