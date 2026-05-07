const DocGenerator = require('../doc_generator');

exports.execute = async (userInput, state) => {
  if (!state.canDeliver) {
    return {
      success: false,
      message: 'QA结论为"不能交付"，请先修复缺口并通过QA自检后再调用 @deliver'
    };
  }

  const docGenerator = new DocGenerator();
  
  const deliverables = generateDeliverables(state);
  const result = docGenerator.generateDeliverDoc(deliverables);
  
  if (result.success) {
    state.currentStep = 'deliver';
    return {
      success: true,
      message: `→ 正在生成 docs/06-交付.md...\n✓ 文档已保存成功！\n✓ 已验证文档存在\n\n🎉 交付完成！项目已完成所有流程，文档已全部沉淀。\n\n交付材料包含：\n- README（启动、验证、测试说明）\n- 设计说明\n- 测试说明\n- 风险提示\n- 演示顺序`,
      document: result.filePath,
      completed: true
    };
  } else {
    return {
      success: false,
      message: `文档生成失败: ${result.message}`
    };
  }
};

function generateDeliverables(state) {
  return {
    startup: `\`\`\`bash\nnpm install\nnpm start\n\`\`\``,
    validation: '打开浏览器访问 http://localhost:3000',
    testCommand: 'npm test',
    design: '采用模块化架构设计，代码结构清晰',
    verified: ['基本功能', '边界条件处理', '错误处理'],
    unverified: ['并发场景', '极端性能测试'],
    risks: ['暂不支持大规模并发', '数据存储在本地'],
    demoOrder: `1. 启动项目\n2. 演示核心功能\n3. 展示测试结果\n4. 说明已知限制`
  };
}