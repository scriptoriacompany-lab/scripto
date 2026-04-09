
import { ScriptProject } from '../types';

export const downloadScriptAsText = (project: ScriptProject) => {
  const content = project.elements.map(e => {
    switch (e.type) {
      case 'TITLE': return `\n\n\n\n\n${e.content.toUpperCase()}\n\n\n\n\n`;
      case 'SCENE_HEADING': return `\n${e.content.toUpperCase()}\n`;
      case 'CHARACTER': return `\n          ${e.content.toUpperCase()}`;
      case 'DIALOGUE': return `     ${e.content}`;
      case 'PARENTHETICAL': return `        (${e.content})`;
      case 'TRANSITION': return `\n                                       ${e.content.toUpperCase()}\n`;
      default: return `\n${e.content}\n`;
    }
  }).join('\n');

  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.title.replace(/\s+/g, '_')}_Script.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
