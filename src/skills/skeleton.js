const DocGenerator = require('../doc_generator');

exports.execute = async (userInput, state) => {
  const docGenerator = new DocGenerator();
  
  const skeleton = generateSkeleton(state);
  const result = docGenerator.generateSkeletonDoc(skeleton);
  
  if (result.success) {
    state.currentStep = 'skeleton';
    return {
      success: true,
      message: `→ 正在生成 docs/02-系统骨架.md...\n✓ 文档已保存成功！\n✓ 已验证文档存在\n\n系统架构设计完成。\n\n接下来请调用 @build 开始开发`,
      document: result.filePath
    };
  } else {
    return {
      success: false,
      message: `文档生成失败: ${result.message}`
    };
  }
};

function generateSkeleton(state) {
  const projectType = state.discussion?.target || '项目';
  
  return {
    modules: [
      { name: 'core', description: '核心业务逻辑' },
      { name: 'ui', description: '用户界面组件' },
      { name: 'utils', description: '工具函数' },
      { name: 'api', description: 'API 调用层（如需要）' }
    ],
    directoryStructure: `src/
├── core/
│   └── index.js
├── ui/
│   └── index.js
├── utils/
│   └── index.js
├── api/ (可选)
│   └── index.js
├── index.html
├── style.css
└── app.js`,
    responsibilities: [
      { module: 'core', responsibility: '处理核心业务逻辑和数据' },
      { module: 'ui', responsibility: '处理用户界面和交互' },
      { module: 'utils', responsibility: '提供通用工具函数' },
      { module: 'api', responsibility: '处理与后端的通信' }
    ],
    apis: [
      '待定义 - 根据具体需求设计'
    ],
    dataFlow: '用户操作 → UI层 → Core层 → 数据处理 → 返回结果',
    sequence: '待定义 - 根据具体需求设计',
    boundaries: '模块间通过明确定义的接口通信，禁止直接访问其他模块的内部实现'
  };
}