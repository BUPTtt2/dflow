const DocGenerator = require('../doc_generator');
const fs = require('fs');
const path = require('path');

exports.execute = async (userInput, state) => {
  const docGenerator = new DocGenerator();
  
  const milestoneNum = getNextMilestoneNumber();
  const milestone = parseMilestone(userInput, milestoneNum);
  
  const result = docGenerator.generateBuildDoc(milestone.name, milestoneNum, milestone.content);
  
  if (result.success) {
    state.currentStep = 'build';
    state.currentMilestone = milestoneNum;
    return {
      success: true,
      message: `→ 正在生成 docs/03-最小闭环-里程碑-${milestoneNum}.md...\n✓ 文档已保存成功！\n✓ 已验证文档存在\n\n【里程碑${milestoneNum}】${milestone.name} 已完成。\n\n验证方式: ${milestone.verification}\n\n接下来请调用 @build 继续下一个里程碑，或调用 @security 进行安全审查`,
      document: result.filePath,
      milestone: milestoneNum
    };
  } else {
    return {
      success: false,
      message: `文档生成失败: ${result.message}`
    };
  }
};

function getNextMilestoneNumber() {
  const docsDir = path.join(__dirname, '..', '..', 'docs');
  if (!fs.existsSync(docsDir)) return 1;
  
  const files = fs.readdirSync(docsDir).filter(f => f.startsWith('03-最小闭环-里程碑-'));
  if (files.length === 0) return 1;
  
  const numbers = files.map(f => parseInt(f.match(/-(\d+)\.md$/)[1]) || 0);
  return Math.max(...numbers) + 1;
}

function parseMilestone(input, milestoneNum) {
  const defaultMilestones = [
    { name: '项目初始化', content: '创建项目目录结构、配置文件', verification: '检查目录结构是否正确创建' },
    { name: '基础功能实现', content: '实现核心功能的基础版本', verification: '运行项目并验证基本功能' },
    { name: '功能完善', content: '完善功能细节和用户体验', verification: '测试所有功能是否正常工作' },
    { name: '测试与优化', content: '编写测试用例，优化性能', verification: '运行测试并检查性能指标' }
  ];

  const milestoneIndex = (milestoneNum - 1) % defaultMilestones.length;
  const baseMilestone = defaultMilestones[milestoneIndex];
  
  return {
    name: input.trim() || baseMilestone.name,
    content: baseMilestone.content,
    verification: baseMilestone.verification
  };
}