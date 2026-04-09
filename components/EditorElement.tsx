
import React, { useRef, useEffect } from 'react';
import { ScriptElement, ElementType } from '../types';
import { ELEMENT_METADATA } from '../constants';

interface EditorElementProps {
  element: ScriptElement;
  isActive: boolean;
  onUpdate: (id: string, content: string) => void;
  onFocus: (id: string) => void;
  onKeyDown: (e: React.KeyboardEvent, id: string) => void;
}

export const EditorElement: React.FC<EditorElementProps> = ({ 
  element, 
  isActive, 
  onUpdate, 
  onFocus, 
  onKeyDown 
}) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const metadata = ELEMENT_METADATA[element.type];

  useEffect(() => {
    if (isActive && contentRef.current) {
      contentRef.current.focus();
      // Move cursor to end
      const range = document.createRange();
      const sel = window.getSelection();
      range.selectNodeContents(contentRef.current);
      range.collapse(false);
      sel?.removeAllRanges();
      sel?.addRange(range);
    }
  }, [isActive]);

  const handleInput = () => {
    if (contentRef.current) {
      onUpdate(element.id, contentRef.current.innerText);
    }
  };

  return (
    <div 
      className={`group relative screenplay-font outline-none transition-all duration-200 ${metadata.styles} ${isActive ? 'bg-blue-50/30' : ''}`}
      onClick={() => onFocus(element.id)}
    >
      <div
        ref={contentRef}
        contentEditable
        suppressContentEditableWarning
        className="w-full h-full min-h-[1.5em] outline-none whitespace-pre-wrap break-words"
        onInput={handleInput}
        onKeyDown={(e) => onKeyDown(e, element.id)}
        onFocus={() => onFocus(element.id)}
      >
        {element.content}
      </div>
      
      {/* Label for accessibility/navigation */}
      <span className="absolute -left-32 top-0 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-gray-400 font-sans uppercase tracking-widest hidden lg:block">
        {metadata.label}
      </span>
    </div>
  );
};
