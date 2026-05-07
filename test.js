const DevFlow = require('./src');

async function main() {
  const devFlow = new DevFlow();
  
  console.log('=== 开发流程技能系统 ===');
  console.log('可用技能:');
  devFlow.listSkills().forEach(skill => {
    console.log(`- @${skill.name}: ${skill.description}`);
  });
  console.log('\n');

  const testMessages = [
    '@discuss 做一个待办应用',
    '@define\n1. 交付物: 待办应用\n2. 约束: 纯前端\n3. 要求: 简洁美观\n4. 完成: 能增删改查\n5. 风险: 数据持久化',
    '@select',
    '@skeleton',
    '@build 创建UI界面',
    '@build 实现添加功能',
    '@security',
    '@qa',
    '@deliver'
  ];

  for (const message of testMessages) {
    console.log(`\n--- 输入: ${message} ---`);
    const result = await devFlow.processMessage(message);
    console.log(`输出: ${result.message}`);
    
    if (!result.success) {
      console.log('流程终止');
      break;
    }
    
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  console.log('\n=== 测试完成 ===');
}

main().catch(err => {
  console.error('测试出错:', err);
});