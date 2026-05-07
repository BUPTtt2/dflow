const fs = require('fs');
const path = require('path');

class DocGenerator {
  constructor() {
    this.docsDir = path.join(__dirname, '..', 'docs');
    if (!fs.existsSync(this.docsDir)) {
      fs.mkdirSync(this.docsDir, { recursive: true });
    }
  }

  generateDefineDoc(requirement) {
    const content = `# 问题定义

## 最终交付物
${requirement.deliverable || '待确认'}

## 硬约束
${requirement.constraints ? requirement.constraints.map(c => `- ${c}`).join('\n') : '待确认'}

## 隐含要求
${requirement.implicitRequirements ? requirement.implicitRequirements.map(r => `- ${r}`).join('\n') : '待确认'}

## 完成标准
${requirement.completion标准 || '待确认'}

## 风险点
${requirement.risks ? requirement.risks.map(r => `- ${r}`).join('\n') : '待确认'}

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

    return this.writeFile('00-问题定义.md', content);
  }

  generateSelectDoc(options, selectedOption) {
    let content = `# 方案选择

## 可用方案

`;

    options.forEach((option, index) => {
      content += `### 方案${index + 1}: ${option.name}

**大致怎么做**: ${option.description}

**主要优点**:
${option.advantages.map(a => `- ${a}`).join('\n')}

**主要风险**:
${option.risks.map(r => `- ${r}`).join('\n')}

**实现复杂度**: ${option.complexity}

**可测试性**: ${option.testability}

---

`;
    });

    content += `## 推荐方案
**方案${selectedOption + 1}**: ${options[selectedOption].name}

**推荐理由**: 待补充

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

    return this.writeFile('01-方案选择.md', content);
  }

  generateSkeletonDoc(skeleton) {
    const content = `# 系统骨架设计

## 模块拆分
${skeleton.modules ? skeleton.modules.map(m => `- **${m.name}**: ${m.description}`).join('\n') : '待设计'}

## 目录结构
\`\`\`
${skeleton.directoryStructure || '待设计'}
\`\`\`

## 各模块职责
${skeleton.responsibilities ? skeleton.responsibilities.map(r => `- **${r.module}**: ${r.responsibility}`).join('\n') : '待设计'}

## 核心接口/API
${skeleton.apis ? skeleton.apis.map(api => `- ${api}`).join('\n') : '待设计'}

## 关键数据链路
${skeleton.dataFlow || '待设计'}

## 主链路时序
${skeleton.sequence || '待设计'}

## 权限、隔离和边界
${skeleton.boundaries || '待设计'}

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

    return this.writeFile('02-系统骨架.md', content);
  }

  generateBuildDoc(milestone, milestoneNum, content) {
    const docContent = `# 最小闭环 - 里程碑${milestoneNum}

## 里程碑目标
${milestone}

## 完成内容
${content || '待补充'}

## 最短验证方式
- 验证步骤: 待补充
- 预期结果: 待补充
- 实际结果: 待补充
- 是否通过: 待验证

## 批判审查
- [ ] 功能真的实现了吗？
- [ ] 边界情况都考虑到了吗？
- [ ] 有没有未测试的路径？
- [ ] 代码质量能接受吗？

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

    return this.writeFile(`03-最小闭环-里程碑-${milestoneNum}.md`, docContent);
  }

  generateSecurityDoc(issues) {
    let content = `# 安全审查报告

## 问题清单

`;

    issues.forEach((issue, index) => {
      content += `### ${index + 1}. [${issue.level}] ${issue.title}

**入口**: ${issue.entry || '未知'}

**模块**: ${issue.module || '未知'}

**行为**: ${issue.behavior}

**修复建议**: ${issue.fix}

---

`;
    });

    content += `## 风险优先级汇总
- 严重: ${issues.filter(i => i.level === '严重').length} 个
- 中等: ${issues.filter(i => i.level === '中等').length} 个
- 低: ${issues.filter(i => i.level === '低').length} 个

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

    return this.writeFile('04-安全审查.md', content);
  }

  generateQADoc(testResults) {
    const content = `# QA自检报告

## 主链路测试
${testResults.mainTests ? testResults.mainTests.map(t => `- [${t.passed ? 'x' : ' '}] ${t.name}`).join('\n') : '待测试'}

## 关键异常路径测试
${testResults.exceptionTests ? testResults.exceptionTests.map(t => `- [${t.passed ? 'x' : ' '}] ${t.name}`).join('\n') : '待测试'}

## 当前最值得跑的测试命令
${testResults.testCommand || 'npm test'}

## 未验证部分
${testResults.unverified ? testResults.unverified.map(u => `- ${u}`).join('\n') : '无'}

## 当前缺口（按严重程度）
${testResults.gaps ? testResults.gaps.map(g => `- [${g.level}] ${g.description}`).join('\n') : '无'}

## 交付判断
**结论**: ${testResults.canDeliver ? '可以交付' : '不能交付'}

**原因**: ${testResults.reason || '待评估'}

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

    return this.writeFile('05-QA自检.md', content);
  }

  generateDeliverDoc(deliverables) {
    const content = `# 交付材料

## README

### 启动方式
${deliverables.startup || '待补充'}

### 验证方法
${deliverables.validation || '待补充'}

### 测试命令
${deliverables.testCommand || 'npm test'}

---

## 设计说明

${deliverables.design || '待补充'}

---

## 测试说明

**已验证**:
${deliverables.verified ? deliverables.verified.map(v => `- ${v}`).join('\n') : '无'}

**未验证**:
${deliverables.unverified ? deliverables.unverified.map(u => `- ${u}`).join('\n') : '无'}

---

## 风险提示

${deliverables.risks ? deliverables.risks.map(r => `- ${r}`).join('\n') : '无'}

---

## 演示顺序

${deliverables.demoOrder || '待补充'}

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;

    return this.writeFile('06-交付.md', content);
  }

  writeFile(filename, content) {
    const filePath = path.join(this.docsDir, filename);
    try {
      fs.writeFileSync(filePath, content, 'utf8');
      return { success: true, filePath, message: `文档已保存: ${filename}` };
    } catch (err) {
      return { success: false, message: `保存失败: ${err.message}` };
    }
  }

  fileExists(filename) {
    return fs.existsSync(path.join(this.docsDir, filename));
  }

  listDocs() {
    return fs.readdirSync(this.docsDir).filter(f => f.endsWith('.md'));
  }
}

module.exports = DocGenerator;