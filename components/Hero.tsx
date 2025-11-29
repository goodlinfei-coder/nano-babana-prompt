import React from 'react';
import { BookOpen, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-2">
        <div className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1.5">
          <Zap className="w-3 h-3" />
          Nano Banana 2 (Gemini 3 Pro) 提示词大典
        </div>
      </div>
      <h1 className="text-4xl font-bold text-white mb-2">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
          全领域提示词用法演示
        </span>
      </h1>
      <p className="text-slate-400 max-w-2xl leading-relaxed">
        无需 API Key。探索 Gemini 3 Pro 图像生成模型的最佳实践。选择领域、复制模板，并学习如何构建能激发模型潜力的提示词结构。
      </p>
    </div>
  );
};

export default Hero;