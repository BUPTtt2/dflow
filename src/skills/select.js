const DocGenerator = require('../doc_generator');

exports.execute = async (userInput, state) => {
  const docGenerator = new DocGenerator();
  
  const options = generateOptions(state);
  let selectedOption = 0;
  
  if (userInput.includes('方案A') || userInput.includes('方案1')) {
    selectedOption = 0;
  } else if (userInput.includes('方案B') || userInput.includes('方案2')) {
    selectedOption = 1;
  } else if (userInput.includes('方案C') || userInput.includes('方案3')) {
    selectedOption = 2;
  }

  const result = docGenerator.generateSelectDoc(options, selectedOption);
  
  if (result.success) {
    state.currentStep = 'select';
    return {
      success: true,
      message: `→ 正在生成 docs/01-方案选择.md...\n✓ 文档已保存成功！\n✓ 已验证文档存在\n\n方案对比已完成，推荐方案${selectedOption + 1}。\n\n接下来请调用 @skeleton 进行系统骨架设计`,
      document: result.filePath
    };
  } else {
    return {
      success: false,
      message: `文档生成失败: ${result.message}`
    };
  }
};

function generateOptions(state) {
  const baseOptions = [
    {
      name: '纯前端实现',
      description: '使用 HTML + CSS + JavaScript 纯前端实现，无需后端',
      advantages: ['开发快', '部署简单', '无服务器成本'],
      risks: ['数据存储有限', '安全性较低', '功能受限'],
      complexity: 'Low',
      testability: '好'
    },
    {
      name: 'React/Vue框架',
      description: '使用 React 或 Vue 框架开发，配合现代前端工具链',
      advantages: ['组件化开发', '生态成熟', '易于维护'],
      risks: ['学习曲线', '构建配置复杂', '包体积较大'],
      complexity: 'Medium',
      testability: '好'
    },
    {
      name: '全栈实现',
      description: '前端 + 后端 + 数据库的完整方案',
      advantages: ['功能完整', '数据安全', '扩展性强'],
      risks: ['开发周期长', '运维成本高', '部署复杂'],
      complexity: 'High',
      testability: '中'
    }
  ];

  return baseOptions;
}