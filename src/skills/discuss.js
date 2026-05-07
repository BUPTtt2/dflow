const DocGenerator = require('../doc_generator');

exports.execute = async (userInput, state) => {
  const docGenerator = new DocGenerator();
  
  state.discussion = {
    target: '',
    coreFeatures: [],
    constraints: [],
    questions: []
  };

  return {
    success: true,
    message: `好的！我们来讨论一下 "${userInput.replace(/@discuss\s*/i, '').trim()}"。\n\n我会问你几个问题来帮助理清需求：\n\n1. 你想做什么样的${getNoun(userInput)}？\n2. 它要解决什么问题？\n3. 必须有哪些功能？\n4. 有什么约束条件吗？\n\n请慢慢思考，我们可以一步步来讨论。`,
    action: 'awaiting_input'
  };
};

function getNoun(input) {
  const match = input.match(/做一个(.+)/);
  return match ? match[1] : '项目';
}