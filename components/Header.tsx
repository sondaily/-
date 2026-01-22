
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-6 px-8 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-900/80 backdrop-blur-md z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
          <i className="fas fa-microphone-lines text-white text-xl"></i>
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          声影模仿 AI
        </h1>
      </div>
      <nav className="hidden md:flex items-center gap-6">
        <a href="#" className="text-slate-400 hover:text-white transition-colors">价格方案</a>
        <a href="#" className="text-slate-400 hover:text-white transition-colors">使用文档</a>
        <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-full text-sm font-medium transition-all">
          我的生成内容
        </button>
      </nav>
    </header>
  );
};

export default Header;
