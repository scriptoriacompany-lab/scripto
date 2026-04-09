
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { EditorElement } from './components/EditorElement';
import { AIAssistant } from './components/AIAssistant';
import { ScriptProject, ScriptElement, ElementType } from './types';
import { downloadScriptAsText } from './utils/export';
import { Save, Download, Clock, Share2, Play, ChevronRight, FileText } from 'lucide-react';

const STORAGE_KEY = 'scripto_projects_v1';

const App: React.FC = () => {
  const [project, setProject] = useState<ScriptProject>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
    return {
      id: 'default-project',
      title: 'Untold Story',
      author: 'Unknown Writer',
      lastModified: Date.now(),
      elements: [
        { id: '1', type: ElementType.TITLE, content: 'Untold Story' },
        { id: '2', type: ElementType.SCENE_HEADING, content: 'EXT. CITY STREET - NIGHT' },
        { id: '3', type: ElementType.ACTION, content: 'Rain slicked asphalt reflects the neon pulse of the city.' },
      ]
    };
  });

  const [activeElementId, setActiveElementId] = useState<string | null>('3');
  const [isSaving, setIsSaving] = useState(false);
  const [wordCount, setWordCount] = useState(0);

  // Autosave effect
  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(project));
      setIsSaving(true);
      setTimeout(() => setIsSaving(false), 1000);
    }, 2000);
    return () => clearTimeout(timer);
  }, [project]);

  // Update word count
  useEffect(() => {
    const count = project.elements.reduce((acc, el) => {
      return acc + (el.content ? el.content.trim().split(/\s+/).length : 0);
    }, 0);
    setWordCount(count);
  }, [project.elements]);

  const updateElement = useCallback((id: string, content: string) => {
    setProject(prev => ({
      ...prev,
      lastModified: Date.now(),
      elements: prev.elements.map(el => el.id === id ? { ...el, content } : el)
    }));
  }, []);

  const addElementAfter = useCallback((currentId: string, type: ElementType, content: string = '') => {
    const newId = Math.random().toString(36).substr(2, 9);
    setProject(prev => {
      const idx = prev.elements.findIndex(el => el.id === currentId);
      const newElements = [...prev.elements];
      newElements.splice(idx + 1, 0, { id: newId, type, content });
      return { ...prev, elements: newElements };
    });
    setActiveElementId(newId);
  }, []);

  const deleteElement = useCallback((id: string) => {
    setProject(prev => {
      if (prev.elements.length <= 1) return prev;
      const idx = prev.elements.findIndex(el => el.id === id);
      const prevEl = prev.elements[idx - 1];
      setActiveElementId(prevEl?.id || prev.elements[idx + 1].id);
      return {
        ...prev,
        elements: prev.elements.filter(el => el.id !== id)
      };
    });
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    const currentEl = project.elements.find(el => el.id === id);
    if (!currentEl) return;

    // Enter Key
    if (e.key === 'Enter') {
      e.preventDefault();
      let nextType = ElementType.ACTION;

      if (currentEl.type === ElementType.SCENE_HEADING) nextType = ElementType.ACTION;
      else if (currentEl.type === ElementType.CHARACTER) nextType = ElementType.DIALOGUE;
      else if (currentEl.type === ElementType.DIALOGUE) nextType = ElementType.CHARACTER;
      else if (currentEl.type === ElementType.TRANSITION) nextType = ElementType.SCENE_HEADING;

      addElementAfter(id, nextType);
    }

    // Backspace Key at start of empty block
    if (e.key === 'Backspace' && currentEl.content === '') {
      e.preventDefault();
      deleteElement(id);
    }

    // Tab Key
    if (e.key === 'Tab') {
      e.preventDefault();
      const types = Object.values(ElementType);
      const currentIdx = types.indexOf(currentEl.type);
      const nextIdx = (currentIdx + 1) % types.length;
      
      setProject(prev => ({
        ...prev,
        elements: prev.elements.map(el => el.id === id ? { ...el, type: types[nextIdx] } : el)
      }));
    }
  };

  const handleSuggestion = (text: string, type?: ElementType) => {
    if (activeElementId) {
      if (type) {
        addElementAfter(activeElementId, type, text);
      } else {
        updateElement(activeElementId, text);
      }
    }
  };

  const activeIdx = project.elements.findIndex(el => el.id === activeElementId);
  const context = project.elements.slice(0, activeIdx + 1);

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex">
      <Sidebar 
        elements={project.elements} 
        onSceneClick={(id) => setActiveElementId(id)} 
        activeId={activeElementId}
      />

      <main className="flex-1 ml-64 mr-80 flex flex-col items-center">
        {/* Toolbar */}
        <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-10 px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <input 
                type="text" 
                value={project.title}
                onChange={(e) => setProject(prev => ({...prev, title: e.target.value}))}
                className="text-lg font-bold bg-transparent border-none focus:outline-none focus:ring-0 w-64"
              />
              <div className="flex items-center gap-2 text-[10px] text-gray-400 uppercase font-bold tracking-widest">
                <Clock size={10} />
                <span>Last Edit: {new Date(project.lastModified).toLocaleTimeString()}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
             <div className="flex items-center gap-1.5 bg-gray-100 rounded-full px-4 py-1.5 text-xs text-gray-500 mr-4">
                <FileText size={14} />
                {wordCount} words
             </div>

            {isSaving ? (
              <span className="text-xs text-green-600 flex items-center gap-1 font-medium">
                <Save size={14} /> Saved
              </span>
            ) : (
              <span className="text-xs text-gray-400 flex items-center gap-1 font-medium">
                <Clock size={14} /> Synced
              </span>
            )}

            <div className="h-8 w-[1px] bg-gray-200 mx-2" />
            
            <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              <Share2 size={18} />
            </button>
            <button 
              onClick={() => downloadScriptAsText(project)}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-all active:scale-95"
            >
              <Download size={18} /> Export PDF
            </button>
          </div>
        </header>

        {/* Writing Surface */}
        <div className="w-[8.5in] min-h-[11in] bg-white my-12 shadow-[0_0_50px_rgba(0,0,0,0.05)] p-[1.5in] pb-[4in] rounded-sm relative overflow-hidden">
          {project.elements.map((el) => (
            <EditorElement
              key={el.id}
              element={el}
              isActive={activeElementId === el.id}
              onUpdate={updateElement}
              onFocus={setActiveElementId}
              onKeyDown={handleKeyDown}
            />
          ))}
          
          {/* Subtle cursor focus line for current scene */}
          <div className="absolute left-0 w-1 bg-blue-400 opacity-20 transition-all duration-300" 
               style={{ 
                 top: `${activeIdx * 24}px`, 
                 height: '24px' 
               }} />
        </div>

        {/* Shortcuts Helper */}
        <div className="fixed bottom-8 bg-white/80 backdrop-blur-md border border-gray-200 px-6 py-3 rounded-full shadow-lg flex items-center gap-8 text-[10px] font-bold text-gray-500 uppercase tracking-widest z-30">
          <div className="flex items-center gap-1.5">
            <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-900 border border-gray-300">Tab</span>
            Cycle Element
          </div>
          <div className="flex items-center gap-1.5">
             <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-900 border border-gray-300">Enter</span>
            Next Line
          </div>
          <div className="flex items-center gap-1.5">
             <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-900 border border-gray-300">Backspace</span>
            Delete
          </div>
        </div>
      </main>

      <AIAssistant 
        context={context} 
        onSuggestionClick={handleSuggestion}
      />
    </div>
  );
};

export default App;
