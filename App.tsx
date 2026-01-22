
import React, { useState } from 'react';
import Header from './components/Header';
import AudioUploader from './components/AudioUploader';
import GenerationPanel from './components/GenerationPanel';
import { ReferenceMedia, AudioGenerationState } from './types';
import { generateClonedVoice } from './services/geminiService';

const App: React.FC = () => {
  const [refMedia, setRefMedia] = useState<ReferenceMedia | null>(null);
  const [script, setScript] = useState('');
  const [analysisReport, setAnalysisReport] = useState<string | null>(null);
  const [genState, setGenState] = useState<AudioGenerationState>({
    isGenerating: false,
    error: null,
    generatedAudioUrl: null,
    progressMessage: ''
  });

  const handleGenerate = async () => {
    if (!refMedia || !script.trim()) return;

    setGenState(prev => ({ 
      ...prev, 
      isGenerating: true, 
      error: null, 
      generatedAudioUrl: null,
      progressMessage: '正在提取物理声纹特征...'
    }));
    setAnalysisReport(null);

    try {
      const result = await generateClonedVoice(
        refMedia.base64,
        script,
        refMedia.file.type
      );
      
      setAnalysisReport(result.analysis);
      setGenState(prev => ({
        ...prev,
        isGenerating: false,
        generatedAudioUrl: result.audioUrl,
        progressMessage: ''
      }));
    } catch (err: any) {
      setGenState(prev => ({
        ...prev,
        isGenerating: false,
        error: err.message || "克隆流程中断。",
        progressMessage: ''
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
      <Header />
      
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
            大师级 <span className="text-indigo-500">声纹重构</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            利用法医级声学分析技术，提取声音 DNA 并进行跨模型精准合成。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-8">
            <AudioUploader 
              onUpload={setRefMedia} 
              currentMedia={refMedia} 
            />
            
            {analysisReport && (
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl animate-in fade-in zoom-in duration-500">
                <h4 className="text-indigo-400 font-bold mb-4 flex items-center gap-2">
                  <i className="fas fa-file-waveform"></i>
                  声纹分析报告
                </h4>
                <div className="text-slate-400 text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto scrollbar-hide">
                  {analysisReport}
                </div>
              </div>
            )}

            {!analysisReport && (
              <div className="bg-indigo-900/10 border border-indigo-500/20 p-6 rounded-2xl">
                <h4 className="text-indigo-300 font-semibold mb-2 flex items-center gap-2">
                  <i className="fas fa-microchip"></i>
                  智能克隆协议
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  系统采用 <b>Gemini 3 Pro + 2.5 TTS</b> 双机协作协议。
                  Pro 模型负责拆解原始音色特征，TTS 模型负责以这些特征为蓝本进行重构。
                </p>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <GenerationPanel 
              script={script}
              setScript={setScript}
              onGenerate={handleGenerate}
              state={genState}
            />

            {genState.isGenerating && (
              <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center gap-3">
                <div className="animate-spin h-4 w-4 border-2 border-indigo-400 border-t-transparent rounded-full"></div>
                <span className="text-indigo-300 text-sm font-medium">{genState.progressMessage}</span>
              </div>
            )}

            {genState.generatedAudioUrl && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-6 rounded-2xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-emerald-400 flex items-center gap-2">
                    <i className="fas fa-check-circle"></i>
                    复刻完成
                  </h3>
                  <a 
                    href={genState.generatedAudioUrl} 
                    download="大师级配音结果.wav"
                    className="flex items-center gap-2 text-xs bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded-full font-bold transition-colors text-white"
                  >
                    <i className="fas fa-download"></i>
                    保存音频
                  </a>
                </div>
                <audio 
                  src={genState.generatedAudioUrl} 
                  controls 
                  autoPlay
                  className="w-full h-12"
                />
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="py-8 border-t border-slate-900 text-center text-slate-600 text-sm">
        <p>&copy; 2024 声影模仿 AI (MimicVoice AI)。深度复刻每一丝声线细节。</p>
      </footer>
    </div>
  );
};

export default App;
