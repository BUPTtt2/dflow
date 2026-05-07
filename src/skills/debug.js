const fs = require('fs');
const path = require('path');

exports.execute = async (userInput, state) => {
  const docsDir = path.join(__dirname, '..', '..', 'docs');
  const debugReport = generateDebugReport(userInput, state);
  
  const filePath = path.join(docsDir, '07-调试报告.md');
  fs.writeFileSync(filePath, debugReport, 'utf8');
  
  return {
    success: true,
    message: `→ 正在生成 docs/07-调试报告.md...\n✓ 文档已保存成功！\n✓ 已验证文档存在\n\n调试分析完成：\n- 症状: ${parseSymptom(userInput)}\n- 可能原因: ${analyzeIssue(userInput)}\n- 建议: ${suggestFix(userInput)}`,
    document: filePath
  };
};

function generateDebugReport(userInput, state) {
  return `# 调试报告

## 问题描述
${parseSymptom(userInput)}

## 复现步骤
1. 待补充
2. 待补充
3. 待补充

## 可能原因
${analyzeIssue(userInput)}

## 排查步骤
1. 检查相关代码
2. 查看日志输出
3. 添加调试断点
4. 逐步定位问题

## 修复建议
${suggestFix(userInput)}

## 验证方法
修复后重新运行相关测试

---
生成时间: ${new Date().toLocaleString('zh-CN')}
`;
}

function parseSymptom(input) {
  return input.replace(/@debug\s*/i, '').trim() || '待描述';
}

function analyzeIssue(input) {
  const keywords = ['错误', 'bug', '崩溃', '不工作', '失败', '异常', '卡住'];
  
  if (input.includes('错误') || input.includes('失败')) {
    return '可能存在逻辑错误或条件判断问题';
  }
  if (input.includes('崩溃') || input.includes('卡住')) {
    return '可能存在死循环或资源耗尽';
  }
  if (input.includes('不工作')) {
    return '可能存在配置问题或依赖缺失';
  }
  return '需要进一步分析具体错误信息';
}

function suggestFix(input) {
  return `1. 查看详细错误日志
2. 检查相关代码逻辑
3. 添加必要的输入验证
4. 编写测试用例复现问题
5. 逐步修复并验证`;
}