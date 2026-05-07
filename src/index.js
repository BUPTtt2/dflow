const SkillEngine = require('./skill_engine');

class DevFlow {
  constructor() {
    this.engine = new SkillEngine();
    this.engine.loadState();
  }

  async processMessage(message) {
    const skill = this.engine.detectSkill(message);
    
    if (!skill) {
      return { success: false, message: '未识别到技能，请使用 @skill-name 格式调用，或使用触发词触发' };
    }

    console.log(`检测到技能: ${skill.name}`);
    
    const result = await this.engine.executeSkill(skill.name, message);
    return result;
  }

  listSkills() {
    return Object.values(this.engine.skills).map(skill => ({
      name: skill.name,
      description: skill.description,
      triggerWords: skill.triggerWords
    }));
  }
}

module.exports = DevFlow;