
import React from 'react';
import { ScriptElement, ElementType } from '../types';
import { LayoutList, Search, HelpCircle, User, Settings, FolderOpen, Save } from 'lucide-react';

interface SidebarProps {
  elements: ScriptElement[];
  onSceneClick: (id: string) => void;
  activeId: string | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ elements, onSceneClick, activeId }) => {
  const scenes = elements.filter(e => e.type === ElementType.SCENE_HEADING);

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col fixed left-0 top-0 z-20 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">S</div>
          Scripto
        </h1>
        <button className="text-gray-400 hover:text-gray-600">
          <FolderOpen size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-2">
        <div className="mb-6">
          <h2 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center justify-between">
            Scenes
            <span className="bg-gray-100 text-gray-600 py-0.5 px-1.5 rounded text-[10px]">{scenes.length}</span>
          </h2>
          <div className="space-y-0.5">
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => onSceneClick(scene.id)}
                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                  activeId === scene.id 
                    ? 'bg-blue-50 text-blue-700 font-medium' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span className="text-gray-400 mr-2 text-[10px]">{idx + 1}</span>
                {scene.content || 'Untitled Scene'}
              </button>
            ))}
            {scenes.length === 0 && (
              <p className="px-3 py-4 text-xs text-gray-400 italic">No scenes defined yet...</p>
            )}
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
        <div className="flex items-center gap-3 px-1">
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium text-gray-700 truncate">John Doe</p>
            <p className="text-[10px] text-gray-500 uppercase font-semibold">Pro Writer</p>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <Settings size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
