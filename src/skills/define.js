const DocGenerator = require('../doc_generator');

exports.execute = async (userInput, state) => {
  const docGenerator = new DocGenerator();
  
  const requirement = parseRequirement(userInput, state);
  const result = docGenerator.generateDefineDoc(requirement);
  
  if (result.success) {
    state.currentStep = 'define';
    return {
      success: true,
      message: `→ 正在生成 docs/00-问题定义.md...\n✓ 文档已保存成功！\n✓ 已验证文档存在\n\n接下来请调用 @select 进行方案选择`,
      document: result.filePath
    };
  } else {
    return {
      success: false,
      message: `文档生成失败: ${result.message}`
    };
  }
};

function parseRequirement(input, state) {
  const lines = input.split('\n').filter(line => line.trim());
  const requirement = {
    deliverable: '',
    constraints: [],
    implicitRequirements: [],
    completion标准: '',
    risks: []
  };

  lines.forEach(line => {
    if (line.includes('交付物') || line.includes('目标')) {
      requirement.deliverable = line.replace(/[12345]+\.?\s*[交付物目标].*?:?\s*/i, '').trim();
    } else if (line.includes('约束')) {
      requirement.constraints.push(line.replace(/[12345]+\.?\s*约束.*?:?\s*/i, '').trim());
    } else if (line.includes('要求')) {
      requirement.implicitRequirements.push(line.replace(/[12345]+\.?\s*要求.*?:?\s*/i, '').trim());
    } else if (line.includes('完成') || line.includes('验收')) {
      requirement.completion标准 = line.replace(/[12345]+\.?\s*[完成验收].*?:?\s*/i, '').trim();
    } else if (line.includes('风险')) {
      requirement.risks.push(line.replace(/[12345]+\.?\s*风险.*?:?\s*/i, '').trim());
    }
  });

  if (!requirement.deliverable && state.discussion) {
    requirement.deliverable = state.discussion.target || input.trim();
  }

  return requirement;
}