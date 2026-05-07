exports.execute = async (userInput, state) => {
  const diagnosis = diagnoseState(userInput, state);
  
  return {
    success: true,
    message: `## 当前状态诊断

**问题类型**: ${diagnosis.type}

**判断依据**: ${diagnosis.reason}

**建议停止**: ${diagnosis.stop}

**建议聚焦**: ${diagnosis.focus}

**下一步**: ${diagnosis.next}`,
    diagnosis: diagnosis.type
  };
};

function diagnoseState(input, state) {
  const keywords = {
    confused: ['模糊', '不清楚', '不知道', '不确定', '迷茫'],
    stuck: ['卡住', '反复', '无法前进', '没有进展', '原地踏步'],
    overwhelmed: ['太多', '混乱', '信息太多', '状态丢失', '记不住'],
    conflict: ['打架', '冲突', '不一致', '矛盾', '边界'],
    unsure: ['不知道能不能', '不确定是否', '感觉差不多', '不知道是否完成']
  };

  const lowerInput = input.toLowerCase();
  
  if (keywords.confused.some(k => lowerInput.includes(k))) {
    return {
      type: '认知失稳',
      reason: '目标、约束、优先级开始变模糊',
      stop: '停止继续推进，避免做无用功',
      focus: '重新明确目标和约束条件',
      next: '调用 @define 重新定义问题'
    };
  }
  
  if (keywords.stuck.some(k => lowerInput.includes(k))) {
    return {
      type: '路径失稳',
      reason: '卡在同一条思路里反复尝试',
      stop: '停止重复相同的操作',
      focus: '尝试不同的解决思路',
      next: '调用 @select 重新评估方案'
    };
  }
  
  if (keywords.overwhelmed.some(k => lowerInput.includes(k))) {
    return {
      type: '上下文失稳',
      reason: '信息太多，关键状态开始丢失',
      stop: '停止添加更多信息',
      focus: '整理和记录关键信息',
      next: '查看 docs/ 目录中的文档，找回状态'
    };
  }
  
  if (keywords.conflict.some(k => lowerInput.includes(k))) {
    return {
      type: '协作失稳',
      reason: '多人或多agent的边界和结果开始打架',
      stop: '停止并行操作',
      focus: '明确责任边界和接口定义',
      next: '调用 @skeleton 重新梳理架构'
    };
  }
  
  if (keywords.unsure.some(k => lowerInput.includes(k))) {
    return {
      type: '验收失稳',
      reason: '看起来差不多了，但还不能判断能不能交',
      stop: '停止添加新功能',
      focus: '进行QA自检，明确验收标准',
      next: '调用 @qa 进行质量检查'
    };
  }
  
  return {
    type: '状态正常',
    reason: '未检测到失稳状态',
    stop: '无需停止',
    focus: '继续按计划推进',
    next: '根据当前步骤调用相应的技能'
  };
}