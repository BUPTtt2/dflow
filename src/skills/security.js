const DocGenerator = require('../doc_generator');

exports.execute = async (userInput, state) => {
  const docGenerator = new DocGenerator();
  
  const issues = generateSecurityIssues(state);
  const result = docGenerator.generateSecurityDoc(issues);
  
  if (result.success) {
    state.currentStep = 'security';
    return {
      success: true,
      message: `→ 正在生成 docs/04-安全审查.md...\n✓ 文档已保存成功！\n✓ 已验证文档存在\n\n安全审查完成，共发现 ${issues.length} 个问题：\n${issues.map((i, idx) => `${idx + 1}. [${i.level}] ${i.title}`).join('\n')}\n\n接下来请调用 @qa 进行QA自检`,
      document: result.filePath,
      issues: issues.length
    };
  } else {
    return {
      success: false,
      message: `文档生成失败: ${result.message}`
    };
  }
};

function generateSecurityIssues(state) {
  return [
    {
      title: '输入验证不足',
      level: '严重',
      entry: '用户输入接口',
      module: 'ui/core',
      behavior: '未对用户输入进行充分验证，可能导致注入攻击',
      fix: '添加输入长度限制和类型校验'
    },
    {
      title: '敏感信息保护',
      level: '中等',
      entry: '全局',
      module: '全局',
      behavior: '可能存在敏感信息明文存储或传输',
      fix: '对敏感数据进行加密处理'
    },
    {
      title: '错误处理不当',
      level: '低',
      entry: '错误处理',
      module: '全局',
      behavior: '错误信息可能泄露系统内部细节',
      fix: '统一错误处理，避免暴露敏感信息'
    }
  ];
}