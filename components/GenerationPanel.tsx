
import React from 'react';
import { AudioGenerationState } from '../types';

interface GenerationPanelProps {
  script: string;
  setScript: (s: string) => void;
  onGenerate: (voice: string) => void; // 保留接口兼容性，但内部不再使用
  state: AudioGenerationState;
}

const GenerationPanel: React.FC<GenerationPanelProps> = ({ script, setScript, onGenerate, state }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <i className="fas fa-keyboard text-indigo-400"></i>
        第 2 步：输入配音文案
      </h3>
      
      <div className="mb-6 p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
        <p className="text-xs text-indigo-300/80 leading-relaxed">
          <i className="fas fa-info-circle mr-1"></i>
          系统已启用<b>原生音色提取</b>模式。无需选择预设音色，AI 将自动识别并使用您上传文件中的真实声音进行朗读。
        </p>
      </div>

      <textarea
        value={script}
        onChange={(e) => setScript(e.target.value)}
        placeholder="在这里输入想要朗读的文字内容..."
        className="w-full h-52 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none transition-all placeholder:text-slate-600"
      />
      
      <div className="mt-6 flex flex-col gap-4">
        <button
          onClick={() => onGenerate('native')}
          disabled={state.isGenerating || !script.trim()}
          className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all ${
            state.isGenerating 
              ? 'bg-slate-700 cursor-not-allowed text-slate-400' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-[0.98]'
          }`}
        >
          {state.isGenerating ? (
            <>
              <div className="animate-spin h-5 w-5 border-2 border-slate-400 border-t-white rounded-full"></div>
              正在深度复刻音色...
            </>
          ) : (
            <>
              <i className="fas fa-dna"></i>
              一键提取并朗读
            </>
          )}
        </button>
        
        {state.error && (
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm flex items-center gap-2">
            <i className="fas fa-exclamation-circle"></i>
            <span className="flex-1">{state.error}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerationPanel;
