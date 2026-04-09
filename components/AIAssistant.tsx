
import React, { useState } from 'react';
// Added LayoutList to the imports from lucide-react
import { Sparkles, Loader2, MessageSquare, Plus, RefreshCw, Wand2, LayoutList } from 'lucide-react';
import { getDialogueSuggestion, getSceneIdea } from '../services/geminiService';
import { ScriptElement, ElementType } from '../types';

interface AIAssistantProps {
  context: ScriptElement[];
  onSuggestionClick: (text: string, type?: ElementType) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ context, onSuggestionClick }) => {
  const [loading, setLoading] = useState(false);
  const [dialogueSuggestions, setDialogueSuggestions] = useState<string[]>([]);
  const [sceneIdea, setSceneIdea] = useState<{ heading: string; action: string } | null>(null);

  const lastCharacter = context.filter(e => e.type === ElementType.CHARACTER).pop()?.content || "Character";

  const fetchDialogue = async () => {
    setLoading(true);
    const results = await getDialogueSuggestion(context, lastCharacter);
    setDialogueSuggestions(results);
    setLoading(false);
  };

  const fetchScene = async () => {
    setLoading(true);
    const result = await getSceneIdea(context);
    setSceneIdea(result);
    setLoading(false);
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 h-screen fixed right-0 top-0 flex flex-col z-20">
      <div className="p-4 border-b border-gray-100 flex items-center gap-2">
        <Sparkles className="text-blue-500" size={20} />
        <h2 className="font-bold text-gray-800">AI Script Mate</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-8 no-scrollbar">
        {/* Dialogue Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
              <MessageSquare size={14} />
              Dialogue Assist
            </h3>
            <button 
              onClick={fetchDialogue}
              disabled={loading}
              className="text-blue-600 hover:bg-blue-50 p-1 rounded-md disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
          
          <div className="space-y-3">
            {dialogueSuggestions.length > 0 ? (
              dialogueSuggestions.map((text, i) => (
                <div 
                  key={i} 
                  onClick={() => onSuggestionClick(text)}
                  className="p-3 border border-gray-100 rounded-lg text-sm bg-gray-50 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-all group"
                >
                  <p className="text-gray-700 italic">"{text}"</p>
                  <div className="mt-2 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-[10px] text-blue-600 font-bold">Add Line</span>
                    <Plus size={12} className="text-blue-600" />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-6 px-4 border-2 border-dashed border-gray-100 rounded-xl">
                <p className="text-xs text-gray-400 mb-4">Select a character and click refresh to get dialogue ideas.</p>
                <button 
                  onClick={fetchDialogue}
                  className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 mx-auto"
                >
                  <Wand2 size={12} /> Suggest Dialogue
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Scene Suggestion */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-2">
              <LayoutList size={14} />
              Next Scene Idea
            </h3>
            <button 
              onClick={fetchScene}
              disabled={loading}
              className="text-blue-600 hover:bg-blue-50 p-1 rounded-md disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>

          {sceneIdea ? (
            <div 
              onClick={() => {
                onSuggestionClick(sceneIdea.heading, ElementType.SCENE_HEADING);
                setTimeout(() => onSuggestionClick(sceneIdea.action, ElementType.ACTION), 0);
              }}
              className="p-4 border border-blue-100 rounded-lg bg-blue-50 cursor-pointer hover:border-blue-300 transition-all group"
            >
              <h4 className="font-bold text-xs text-blue-900 uppercase mb-2">{sceneIdea.heading}</h4>
              <p className="text-xs text-blue-700 leading-relaxed">{sceneIdea.action}</p>
              <div className="mt-4 flex items-center justify-center gap-1 py-1.5 bg-blue-600 text-white rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                <Plus size={10} /> INSERT SCENE
              </div>
            </div>
          ) : (
            <div className="text-center py-6 px-4 border-2 border-dashed border-gray-100 rounded-xl">
              <p className="text-xs text-gray-400 mb-4">Click below to generate a transition or next scene idea.</p>
              <button 
                 onClick={fetchScene}
                 className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 mx-auto"
              >
                <Sparkles size={12} /> Brainstorm Scene
              </button>
            </div>
          )}
        </section>
      </div>

      <div className="p-4 bg-gray-900 text-white">
        <p className="text-[10px] text-gray-400 mb-2 uppercase tracking-tighter">Pro Tip</p>
        <p className="text-xs italic leading-snug">"Great dialogue isn't what people say; it's what they're trying to hide."</p>
      </div>
    </div>
  );
};
