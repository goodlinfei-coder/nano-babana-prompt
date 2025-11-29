import React, { useState, useEffect } from 'react';
import { 
  Copy, Type, Camera, Box, PenTool, 
  LayoutTemplate, AlertCircle, CheckCircle2, 
  Terminal, Palette, Quote, ScanLine, Github, Globe
} from 'lucide-react';
import Hero from './components/Hero';
import TemplateCard from './components/TemplateCard';
import { PromptTemplate, AspectRatio, CategoryData } from './types';

// Categories with descriptions
const CATEGORIES: CategoryData[] = [
  { id: 'photography', name: '专业摄影', icon: Camera, description: '模拟高端相机镜头、光影与构图。' },
  { id: '3d', name: '3D 渲染', icon: Box, description: 'C4D, Blender, Octane 等渲染风格。' },
  { id: 'design', name: '商业设计', icon: PenTool, description: 'Logo, UI图标, 矢量图形与贴纸。' },
  { id: 'illustration', name: '艺术插画', icon: Palette, description: '水彩, 油画, 动漫与数字艺术。' },
  { id: 'typography', name: '文字融合', icon: Type, description: '将文字自然融入物体或场景中。' },
];

const TEMPLATES: Record<string, PromptTemplate[]> = {
  photography: [
    {
      id: 'portrait-cyber',
      category: 'photography',
      title: '赛博朋克人像',
      description: '高细节的未来主义风格人像，强调霓虹光影。',
      tags: ['Cinematic', 'Neon', '8k'],
      prompt: "Cinematic portrait of a cyberpunk hacker in a rainy neon city, vibrant pink and blue lighting, wet skin texture, highly detailed, 8k resolution, photorealistic, depth of field."
    },
    {
      id: 'nature-macro',
      category: 'photography',
      title: '微距生态摄影',
      description: '展现极致细节的自然微距摄影。',
      tags: ['Macro', 'Bokeh', 'Sharp'],
      prompt: "Macro photography of a dew drop on a spider web, morning sunlight refracting through the water, bokeh background of a green garden, sharp focus, national geographic style."
    },
    {
      id: 'fashion-studio',
      category: 'photography',
      title: '极简时尚大片',
      description: '高端杂志风格的棚拍效果。',
      tags: ['High Fashion', 'Minimal', 'Studio'],
      prompt: "High fashion photography, full body shot of a model wearing avant-garde white clothing, minimal grey background, soft studio lighting, crisp shadows, 4k."
    }
  ],
  '3d': [
    {
      id: 'iso-room',
      category: '3d',
      title: '等距微缩房间',
      description: '可爱的3D风格房间设计，粘土材质感。',
      tags: ['Isometric', 'Clay', 'Blender'],
      prompt: "Isometric 3D render of a cozy gamer bedroom, clay texture material, soft pastel lighting, cute furniture, pc setup, night time vibe, blender 3d, high fidelity."
    },
    {
      id: 'product-render',
      category: '3d',
      title: '高端产品渲染',
      description: '适用于广告的奢华产品展示。',
      tags: ['Product', 'Octane', 'Luxury'],
      prompt: "Luxury perfume bottle on a black marble podium, gold accents, dramatic rim lighting, water splash effect, photorealistic 3D render, octane render, 8k."
    }
  ],
  design: [
    {
      id: 'logo-vector',
      category: 'design',
      title: '极简矢量 Logo',
      description: '扁平化设计的应用图标或标志。',
      tags: ['Vector', 'Minimalist', 'Flat'],
      prompt: "Minimalist vector logo of a geometric fox head, orange and white color scheme, flat design, clean lines, white background, suitable for app icon."
    },
    {
      id: 'sticker-design',
      category: 'design',
      title: '模切贴纸',
      description: '带有白色边框的贴纸风格设计。',
      tags: ['Sticker', 'Die-cut', 'Retro'],
      prompt: "Die-cut sticker design of a retro cassette tape, synthwave colors, white border, vector art style, flat lay, high quality."
    }
  ],
  illustration: [
    {
      id: 'watercolor',
      category: 'illustration',
      title: '梦幻水彩',
      description: '传统的湿画法水彩风景。',
      tags: ['Watercolor', 'Wet-on-wet', 'Artistic'],
      prompt: "Watercolor painting of a misty mountain landscape at sunrise, soft gradients, wet-on-wet technique, artistic paper texture, serene atmosphere."
    },
    {
      id: 'anime-bg',
      category: 'illustration',
      title: '新海诚风格背景',
      description: '充满细节和云彩的日系动漫风景。',
      tags: ['Anime', 'Makoto Shinkai', 'Vibrant'],
      prompt: "Anime style background art, a train passing through a seaside town, cumulonimbus clouds, vibrant blue sky, lens flare, Makoto Shinkai style, high detail."
    }
  ],
  typography: [
    {
      id: 'text-food',
      category: 'typography',
      title: '食物文字特效',
      description: '由食物材质组成的文字。',
      tags: ['Typography', 'Food', 'Realistic'],
      prompt: "The word 'DELICIOUS' written in melting cheese on a pepperoni pizza, photorealistic, top down view, appetizing, high resolution."
    },
    {
      id: 'text-neon',
      category: 'typography',
      title: '霓虹招牌文字',
      description: '复杂的霓虹灯文字招牌。',
      tags: ['Neon Sign', 'Night', 'Cinematic'],
      prompt: "A vintage neon sign on a brick wall that says 'OPEN 24/7' in glowing red and blue tubes, night time, realistic reflections, cinematic lighting."
    }
  ]
};

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('photography');
  const [prompt, setPrompt] = useState<string>('');
  const [selectedTemplate, setSelectedTemplate] = useState<PromptTemplate | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  useEffect(() => {
    // Set initial prompt
    const initialTemplate = TEMPLATES['photography'][0];
    setPrompt(initialTemplate.prompt);
    setSelectedTemplate(initialTemplate);
  }, []);

  const handleSelectTemplate = (t: PromptTemplate) => {
    setPrompt(t.prompt);
    setSelectedTemplate(t);
    setCopyStatus('idle');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setCopyStatus('copied');
    setTimeout(() => setCopyStatus('idle'), 2000);
  };

  const activeCategoryData = CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-yellow-500/30 font-sans flex flex-col">
      <div className="flex-grow container mx-auto px-4 py-12 max-w-7xl">
        <Hero />

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Sidebar: Categories */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-3">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 px-2 pt-2">应用领域 (Categories)</h3>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200
                      ${activeCategory === cat.id 
                        ? 'bg-slate-800 text-white shadow-lg border border-slate-700/50' 
                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                      }
                    `}
                  >
                    <div className={`
                      w-8 h-8 rounded-lg flex items-center justify-center transition-colors
                      ${activeCategory === cat.id ? 'bg-yellow-500/10' : 'bg-transparent'}
                    `}>
                      <cat.icon className={`w-4 h-4 ${activeCategory === cat.id ? 'text-yellow-400' : 'text-slate-500'}`} />
                    </div>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="p-5 bg-gradient-to-br from-blue-900/10 to-purple-900/10 rounded-2xl border border-blue-800/30 backdrop-blur-sm">
               <h4 className="text-blue-200 font-semibold text-sm mb-2 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  使用指南
               </h4>
               <p className="text-xs text-blue-300/80 leading-relaxed">
                 本站为 Gemini 3 Pro (Nano Banana 2) 的提示词参考库。所有模板均已优化，支持直接复制并在 Google AI Studio 中运行。
               </p>
            </div>
          </div>

          {/* Middle: Templates & Editor */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4 px-1">
                 <h3 className="text-base font-semibold text-white flex items-center gap-2">
                    <LayoutTemplate className="w-4 h-4 text-yellow-500" />
                    推荐模板
                 </h3>
                 <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800">
                   Category: {activeCategory}
                 </span>
              </div>
              
              <div className="grid grid-cols-1 gap-3">
                {TEMPLATES[activeCategory].map((t) => (
                  <TemplateCard 
                    key={t.id} 
                    template={t} 
                    onSelect={() => handleSelectTemplate(t)}
                    isSelected={prompt === t.prompt}
                  />
                ))}
              </div>
            </div>

            <div className="bg-slate-900/80 backdrop-blur border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
               {/* Decorative elements */}
               <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:opacity-10 transition-opacity">
                  <Terminal className="w-32 h-32 text-white" />
               </div>
               
               <div className="flex justify-between items-center mb-4 relative z-10">
                 <label className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                   <PenTool className="w-4 h-4 text-yellow-500" />
                   Prompt Editor
                 </label>
                 <div className="flex items-center gap-2">
                    <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Aspect Ratio</span>
                    <div className="flex gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                        {(['1:1', '16:9', '9:16'] as const).map(ratio => (
                          <button
                            key={ratio}
                            onClick={() => setAspectRatio(ratio)}
                            className={`text-[10px] px-2 py-1 rounded transition-colors ${aspectRatio === ratio ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'}`}
                          >
                            {ratio}
                          </button>
                        ))}
                    </div>
                 </div>
               </div>
               
               <div className="relative z-10">
                 <textarea
                   value={prompt}
                   onChange={(e) => setPrompt(e.target.value)}
                   className="w-full h-48 bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-yellow-500/30 focus:border-yellow-500/50 outline-none resize-none mb-4 text-slate-200 font-mono leading-relaxed shadow-inner"
                   placeholder="Select a template or start typing..."
                   spellCheck={false}
                 />
                 
                 <button
                   onClick={handleCopy}
                   className={`
                     w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2
                     ${copyStatus === 'copied'
                       ? 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-900/20 transform scale-[1.02]' 
                       : 'bg-white hover:bg-slate-100 text-slate-900 shadow-lg shadow-white/5 hover:transform hover:scale-[1.01]'
                     }
                   `}
                 >
                   {copyStatus === 'copied' ? (
                     <>
                       <CheckCircle2 className="w-5 h-5" />
                       已复制 (Copied)
                     </>
                   ) : (
                     <>
                       <Copy className="w-5 h-5" />
                       复制提示词 (Copy Prompt)
                     </>
                   )}
                 </button>
               </div>
            </div>
          </div>

          {/* Right: Usage Guide & Analysis */}
          <div className="lg:col-span-4 space-y-6">
             {/* Anatomy Card */}
             <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden">
                <div className="bg-slate-800/80 px-5 py-4 border-b border-slate-700/50 flex items-center justify-between">
                   <span className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                      <ScanLine className="w-4 h-4 text-purple-400" />
                      结构分析 (Anatomy)
                   </span>
                </div>
                <div className="p-6 space-y-5">
                   <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Subject (主体)</span>
                      <p className="text-sm text-slate-300 pl-3 border-l-2 border-purple-500/50">
                        {selectedTemplate ? selectedTemplate.title : 'Custom Subject'}
                      </p>
                   </div>
                   <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Style (风格)</span>
                      <p className="text-sm text-slate-300 pl-3 border-l-2 border-blue-500/50">
                        {activeCategoryData?.name} / {activeCategoryData?.description}
                      </p>
                   </div>
                   <div className="space-y-1.5">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Keywords (关键词)</span>
                      <div className="flex flex-wrap gap-2 pt-1">
                         {selectedTemplate?.tags ? (
                           selectedTemplate.tags.map(tag => (
                              <span key={tag} className="text-xs bg-slate-700/50 px-2 py-1 rounded text-slate-300 border border-slate-700">{tag}</span>
                           ))
                         ) : (
                           <span className="text-xs text-slate-500 italic">No tags selected</span>
                         )}
                      </div>
                   </div>
                </div>
             </div>

             {/* How to use */}
             <div className="bg-gradient-to-b from-slate-900 to-slate-900/50 border border-slate-800 rounded-2xl p-6">
                <h3 className="text-sm font-semibold text-white mb-6 flex items-center gap-2">
                   <Quote className="w-4 h-4 text-slate-400" />
                   快速开始
                </h3>
                <ol className="relative border-l-2 border-slate-800 ml-2 space-y-8">
                  <li className="ml-8 relative">
                    <span className="absolute -left-[41px] top-0 flex items-center justify-center w-6 h-6 bg-slate-800 rounded-full border-2 border-slate-600 text-[10px] font-bold text-slate-400">1</span>
                    <h4 className="text-sm font-medium text-slate-200 mb-1">复制 Prompt</h4>
                    <p className="text-xs text-slate-500">点击中间面板的白色按钮，将完整指令复制到剪贴板。</p>
                  </li>
                  <li className="ml-8 relative">
                    <span className="absolute -left-[41px] top-0 flex items-center justify-center w-6 h-6 bg-slate-800 rounded-full border-2 border-slate-600 text-[10px] font-bold text-slate-400">2</span>
                    <h4 className="text-sm font-medium text-slate-200 mb-1">前往 AI Studio</h4>
                    <p className="text-xs text-slate-500">打开 Google AI Studio，选择模型 <code>gemini-3-pro-image-preview</code>。</p>
                  </li>
                  <li className="ml-8 relative">
                    <span className="absolute -left-[41px] top-0 flex items-center justify-center w-6 h-6 bg-yellow-900/40 rounded-full border-2 border-yellow-500 text-[10px] font-bold text-yellow-500">3</span>
                    <h4 className="text-sm font-medium text-yellow-200 mb-1">生成与微调</h4>
                    <p className="text-xs text-slate-500">粘贴内容，并确保配置中的 Aspect Ratio 设为 <code>{aspectRatio}</code>。</p>
                  </li>
                </ol>
             </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-8 mt-8">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p className="font-semibold text-slate-400 mb-1">Nano Banana 2 Prompt Guide</p>
            <p className="text-xs">Designed for Gemini 3 Pro Exploration.</p>
          </div>
          <div className="flex gap-6">
             <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5"><Globe className="w-3 h-3"/> AI Studio</a>
             <a href="#" className="hover:text-white transition-colors flex items-center gap-1.5"><Github className="w-3 h-3"/> Documentation</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;