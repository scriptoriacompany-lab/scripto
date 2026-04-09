
export enum ElementType {
  SCENE_HEADING = 'SCENE_HEADING',
  ACTION = 'ACTION',
  CHARACTER = 'CHARACTER',
  DIALOGUE = 'DIALOGUE',
  PARENTHETICAL = 'PARENTHETICAL',
  TRANSITION = 'TRANSITION',
  TITLE = 'TITLE'
}

export interface ScriptElement {
  id: string;
  type: ElementType;
  content: string;
}

export interface ScriptProject {
  id: string;
  title: string;
  author: string;
  lastModified: number;
  elements: ScriptElement[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  isLoggedIn: boolean;
}
