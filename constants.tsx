
import React from 'react';
import { ElementType } from './types';

export const ELEMENT_METADATA: Record<ElementType, { label: string; shortcut: string; styles: string }> = {
  [ElementType.TITLE]: {
    label: 'Title',
    shortcut: 'Ctrl+1',
    styles: 'text-center font-bold uppercase text-2xl mb-12 mt-8'
  },
  [ElementType.SCENE_HEADING]: {
    label: 'Scene Heading',
    shortcut: 'Ctrl+2',
    styles: 'font-bold uppercase mb-4 mt-8'
  },
  [ElementType.ACTION]: {
    label: 'Action',
    shortcut: 'Ctrl+3',
    styles: 'mb-4'
  },
  [ElementType.CHARACTER]: {
    label: 'Character',
    shortcut: 'Ctrl+4',
    styles: 'w-1/2 mx-auto text-center uppercase mt-6'
  },
  [ElementType.DIALOGUE]: {
    label: 'Dialogue',
    shortcut: 'Ctrl+5',
    styles: 'w-2/3 mx-auto text-center mb-2'
  },
  [ElementType.PARENTHETICAL]: {
    label: 'Parenthetical',
    shortcut: 'Ctrl+6',
    styles: 'w-1/3 mx-auto text-center text-sm italic'
  },
  [ElementType.TRANSITION]: {
    label: 'Transition',
    shortcut: 'Ctrl+7',
    styles: 'text-right uppercase mt-8 mb-4'
  }
};

export const INITIAL_SCRIPT: ElementType[] = [
  ElementType.TITLE,
  ElementType.SCENE_HEADING,
  ElementType.ACTION
];
