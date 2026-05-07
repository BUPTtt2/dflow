const fs = require('fs');
const path = require('path');

class SkillEngine {
  constructor() {
    this.skills = {};
    this.currentState = {};
    this.skillDir = path.join(__dirname, '..', '.trae', 'skills');
    this.docsDir = path.join(__dirname, '..', 'docs');
    this.loadSkills();
  }

  loadSkills() {
    try {
      const skillFolders = fs.readdirSync(this.skillDir);
      skillFolders.forEach(folder => {
        const skillPath = path.join(this.skillDir, folder, 'SKILL.md');
        if (fs.existsSync(skillPath)) {
          const content = fs.readFileSync(skillPath, 'utf8');
          const frontmatter = this.parseFrontmatter(content);
          if (frontmatter.name) {
            this.skills[frontmatter.name] = {
              name: frontmatter.name,
              description: frontmatter.description || '',
              content: content,
              triggerWords: this.extractTriggerWords(frontmatter.description)
            };
          }
        }
      });
    } catch (err) {
      console.error('Error loading skills:', err);
    }
  }

  parseFrontmatter(content) {
    const match = content.match(/^---\n([\s\S]*?)\n---/);
    if (match) {
      const frontmatter = match[1];
      const result = {};
      frontmatter.split('\n').forEach(line => {
        const [key, value] = line.split(':').map(s => s.trim());
        if (key && value) {
          result[key] = value.replace(/^["']|["']$/g, '');
        }
      });
      return result;
    }
    return {};
  }

  extractTriggerWords(description) {
    if (!description) return [];
    const match = description.match(/触发词：([^。]*)/);
    return match ? match[1].split('、').map(s => s.trim()) : [];
  }

  detectSkill(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('@')) {
      const skillMatch = lowerMessage.match(/@(\w+)/);
      if (skillMatch && this.skills[skillMatch[1]]) {
        return this.skills[skillMatch[1]];
      }
    }

    for (const [name, skill] of Object.entries(this.skills)) {
      if (skill.triggerWords.some(word => lowerMessage.includes(word.toLowerCase()))) {
        return skill;
      }
    }

    return null;
  }

  async executeSkill(skillName, userInput) {
    if (!this.skills[skillName]) {
      return { success: false, message: `技能 ${skillName} 不存在` };
    }

    const skill = this.skills[skillName];
    
    if (skillName !== 'discuss' && skillName !== 'diagnose') {
      const preCheck = await this.checkPrerequisites(skillName);
      if (!preCheck.passed) {
        return { success: false, message: preCheck.message };
      }
    }

    const executor = require(`./skills/${skillName}`);
    return executor.execute(userInput, this.currentState);
  }

  async checkPrerequisites(skillName) {
    const prerequisites = {
      'select': ['00-问题定义.md'],
      'skeleton': ['01-方案选择.md'],
      'build': ['02-系统骨架.md'],
      'security': ['03-最小闭环-里程碑-'],
      'qa': ['04-安全审查.md'],
      'deliver': ['05-QA自检.md']
    };

    if (!prerequisites[skillName]) {
      return { passed: true };
    }

    const requiredFiles = prerequisites[skillName];
    for (const file of requiredFiles) {
      const filePath = path.join(this.docsDir, file);
      if (file.includes('-里程碑-')) {
        const milestoneFiles = fs.readdirSync(this.docsDir).filter(f => f.startsWith('03-最小闭环-里程碑'));
        if (milestoneFiles.length === 0) {
          return { passed: false, message: `需要先完成至少一个里程碑，请先执行 @build` };
        }
      } else if (!fs.existsSync(filePath)) {
        return { passed: false, message: `前置条件未满足：docs/${file} 不存在，请先执行相应的技能` };
      }
    }

    return { passed: true };
  }

  saveState(key, value) {
    this.currentState[key] = value;
    fs.writeFileSync(
      path.join(__dirname, '..', '.trae', 'state.json'),
      JSON.stringify(this.currentState, null, 2)
    );
  }

  loadState() {
    const statePath = path.join(__dirname, '..', '.trae', 'state.json');
    if (fs.existsSync(statePath)) {
      this.currentState = JSON.parse(fs.readFileSync(statePath, 'utf8'));
    }
  }
}

module.exports = SkillEngine;