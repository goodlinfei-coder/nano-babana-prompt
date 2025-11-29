import React from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import { PromptTemplate } from '../types';

interface TemplateCardProps {
  template: PromptTemplate;
  onSelect: (prompt: string) => void;
  isSelected: boolean;
}

const TemplateCard: React.FC<TemplateCardProps> = ({ template, onSelect, isSelected }) => {
  return (
    <div 
      onClick={() => onSelect(template.prompt)}
      className={`
        cursor-pointer p-4 rounded-xl border transition-all duration-200 group relative overflow-hidden
        ${isSelected 
          ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_20px_rgba(37,99,235,0.15)]' 
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-600 hover:bg-slate-800'
        }
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className={`font-semibold text-sm ${isSelected ? 'text-blue-400' : 'text-slate-200'}`}>
          {template.title}
        </h3>
        {isSelected && <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />}
      </div>
      <p className="text-xs text-slate-400 line-clamp-2 mb-3">
        {template.description}
      </p>
      <div className="flex items-center text-xs font-medium text-slate-500 group-hover:text-blue-400 transition-colors">
        试用此模板 <ArrowRight className="w-3 h-3 ml-1" />
      </div>
    </div>
  );
};

export default TemplateCard;