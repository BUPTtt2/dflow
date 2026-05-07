#!/usr/bin/env node

const DevFlow = require('./src');

async function main() {
  const args = process.argv.slice(2);
  const devFlow = new DevFlow();

  if (args.length === 0) {
    console.log(`
Dev Flow Skills - 开发流程技能系统

用法:
  npx dev-flow <skill> [参数]    执行指定技能
  npx dev-flow list              列出所有可用技能
  npx dev-flow status            查看当前项目状态
  npx dev-flow help              显示帮助信息

示例:
  npx dev-flow @define 做一个待办应用
  npx dev-flow @discuss 想做一个博客系统
  npx dev-flow list

可用技能:
${devFlow.listSkills().map(s => `  @${s.name}: ${s.description.split('。')[0]}`).join('\n')}
`);
    return;
  }

  const command = args[0];

  if (command === 'list') {
    console.log('\n可用技能:\n');
    devFlow.listSkills().forEach(skill => {
      console.log(`@${skill.name}`);
      console.log(`  描述: ${skill.description.split('。')[0]}`);
      console.log(`  触发词: ${skill.triggerWords.join(', ')}`);
      console.log();
    });
    return;
  }

  if (command === 'status') {
    const docsDir = require('path').join(__dirname, '..', 'docs');
    const fs = require('fs');
    
    console.log('\n项目文档状态:\n');
    
    const docs = fs.existsSync(docsDir) ? fs.readdirSync(docsDir) : [];
    const docMap = {
      '00-问题定义.md': { name: '问题定义', done: false },
      '01-方案选择.md': { name: '方案选择', done: false },
      '02-系统骨架.md': { name: '系统骨架', done: false },
      '04-安全审查.md': { name: '安全审查', done: false },
      '05-QA自检.md': { name: 'QA自检', done: false },
      '06-交付.md': { name: '交付', done: false }
    };
    
    docs.forEach(doc => {
      if (docMap[doc]) docMap[doc].done = true;
      if (doc.startsWith('03-最小闭环-里程碑-')) {
        docMap['build'] = docMap['build'] || { name: '开发里程碑', done: false, count: 0 };
        docMap['build'].count++;
        docMap['build'].done = true;
      }
    });
    
    Object.values(docMap).forEach(item => {
      const status = item.done ? '✅' : '⬜';
      const count = item.count ? ` (${item.count}个)` : '';
      console.log(`  ${status} ${item.name}${count}`);
    });
    
    console.log();
    return;
  }

  if (command === 'help') {
    console.log(`
Dev Flow Skills 帮助

这是一个基于 7 步法的开发流程技能系统。

使用方法:

1. 在 Trae IDE 中:
   - 直接输入 "@技能名" 或触发词
   - 例如: "@define 做一个计算器"

2. 在终端中:
   - npx dev-flow @define 做一个计算器

3. 作为模块使用:
   const DevFlow = require('./src');
   const flow = new DevFlow();
   await flow.processMessage('@define 做一个待办应用');

流程顺序:
  discuss → define → select → skeleton → build → security → qa → deliver

更多信息请访问: https://github.com/your-username/dev-flow-skills
`);
    return;
  }

  const message = args.join(' ');
  console.log(`\n执行: ${message}\n`);

  const result = await devFlow.processMessage(message);
  console.log(result.message);

  if (!result.success) {
    process.exit(1);
  }
}

main().catch(err => {
  console.error('错误:', err.message);
  process.exit(1);
});