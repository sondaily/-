
import React, { useRef } from 'react';
import { ReferenceMedia } from '../types';
import { fileToBase64 } from '../utils/audioUtils';

interface AudioUploaderProps {
  onUpload: (media: ReferenceMedia | null) => void;
  currentMedia: ReferenceMedia | null;
}

const AudioUploader: React.FC<AudioUploaderProps> = ({ onUpload, currentMedia }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const base64 = await fileToBase64(file);
      const isVideo = file.type.startsWith('video/');
      onUpload({
        file,
        base64,
        previewUrl: URL.createObjectURL(file),
        type: isVideo ? 'video' : 'audio'
      });
    }
  };

  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 hover:border-indigo-500/30 transition-all group">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <i className={`fas ${currentMedia?.type === 'video' ? 'fa-video' : 'fa-file-audio'} text-indigo-400`}></i>
        {currentMedia?.type === 'video' ? '参考视频' : '参考音频'}
      </h3>
      
      {!currentMedia ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-700/30 transition-colors"
        >
          <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <i className="fas fa-clapperboard text-slate-400"></i>
          </div>
          <p className="text-slate-400 text-sm mb-1 text-center">点击上传参考素材</p>
          <p className="text-slate-500 text-xs">支持音频或视频 (MP4, WAV, MP3 等)</p>
          <input 
            type="file" 
            className="hidden" 
            ref={fileInputRef} 
            accept="audio/*,video/*"
            onChange={handleFileChange} 
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-500/20 rounded flex items-center justify-center">
                <i className={`fas ${currentMedia.type === 'video' ? 'fa-video' : 'fa-music'} text-indigo-400`}></i>
              </div>
              <div className="max-w-[200px]">
                <p className="text-sm font-medium truncate">{currentMedia.file.name}</p>
                <p className="text-xs text-slate-500">{(currentMedia.file.size / (1024 * 1024)).toFixed(2)} MB</p>
              </div>
            </div>
            <button 
              onClick={() => onUpload(null)}
              className="text-slate-500 hover:text-red-400 transition-colors p-2"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
          
          {currentMedia.type === 'video' ? (
            <video 
              src={currentMedia.previewUrl} 
              controls 
              className="w-full rounded-lg border border-slate-700 bg-black aspect-video max-h-48"
            />
          ) : (
            <audio controls src={currentMedia.previewUrl} className="w-full h-10 brightness-90 contrast-125" />
          )}
        </div>
      )}
    </div>
  );
};

export default AudioUploader;
