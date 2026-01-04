
import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'recent', label: 'Recent Downloads', icon: 'fa-clock' },
    { id: 'all', label: 'All Videos', icon: 'fa-layer-group' },
  ];

  const sourceItems = [
    { id: 'youtube', label: 'YouTube', icon: 'fa-youtube' },
    { id: 'bilibili', label: 'Bilibili', icon: 'fa-tv' },
    { id: 'tiktok', label: 'TikTok', icon: 'fa-tiktok' },
  ];

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full overflow-y-auto">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <i className="fas fa-cloud-download-alt text-white"></i>
        </div>
        <h1 className="text-xl font-bold tracking-tight">Video Hub</h1>
      </div>

      <nav className="flex-1 px-4 space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Library</p>
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setView(item.id as ViewType)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    currentView === item.id ? 'bg-blue-600 text-white font-medium shadow-lg shadow-blue-900/20' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <i className={`fas ${item.icon} w-5 text-center`}></i>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">Sources</p>
          <ul className="space-y-1">
            {sourceItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setView(item.id as ViewType)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                    currentView === item.id ? 'bg-slate-800 text-white font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  <i className={`fab ${item.icon} w-5 text-center`}></i>
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800">
        <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-slate-400">Premium Subscription</span>
            <span className="text-[10px] px-1.5 py-0.5 bg-yellow-500/10 text-yellow-500 rounded font-bold uppercase">Pro</span>
          </div>
          <p className="text-sm font-medium text-slate-200">Unlimited Downloads</p>
          <div className="mt-2 w-full h-1 bg-slate-700 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-blue-500"></div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
