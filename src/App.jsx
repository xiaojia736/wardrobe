import React, { useState } from 'react';
import { Home, Grid, Settings, User } from 'lucide-react';

const App = () => {
  const [activeTab, setActiveTab] = useState('home');

  // 模拟内容数据
  const contentItems = Array.from({ length: 10 }, (_, i) => ({
    id: i,
    title: `推荐搭配 ${i + 1}`,
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=400&q=80' // 示例占位图
  }));

  return (
    <div className="flex flex-col h-screen bg-[#F9FAFB] text-gray-800 font-sans">
      
      {/* 顶部 Header */}
      <header className="flex-none px-6 py-5 bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Logo 占位 */}
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-sm">
              W
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">早上好</p>
              <h1 className="text-lg font-bold text-gray-900 leading-tight">探索你的衣橱</h1>
            </div>
          </div>
          <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
            <User size={24} className="text-gray-600" />
          </button>
        </div>
      </header>

      {/* 中间可滚动内容区域 */}
      <main className="flex-1 overflow-y-auto p-6 pb-24 scrollbar-hide">
        
        {/* 示例：Hero Banner */}
        <div className="bg-indigo-600 rounded-3xl p-6 mb-8 text-white shadow-lg shadow-indigo-200">
          <h2 className="text-2xl font-bold mb-2">今日穿搭灵感</h2>
          <p className="text-indigo-100 mb-4 text-sm">根据天气为您推荐的简约风格。</p>
          <button className="bg-white text-indigo-600 px-5 py-2 rounded-full text-sm font-semibold shadow-sm active:scale-95 transition-transform">
            查看详情
          </button>
        </div>

        {/* 示例：分类标签 */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {['全部', '上装', '下装', '鞋履', '配饰'].map((category, index) => (
            <button 
              key={category}
              className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                index === 0 
                  ? 'bg-gray-900 text-white shadow-md' 
                  : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 示例：网格内容 */}
        <div className="grid grid-cols-2 gap-4">
          {contentItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-3 shadow-sm border border-gray-50 hover:shadow-md transition-shadow">
              <div className="aspect-[3/4] rounded-xl bg-gray-100 mb-3 overflow-hidden relative">
                 {/* 实际项目中可以使用 img 标签 */}
                 <div className="absolute inset-0 bg-gray-200 animate-pulse flex items-center justify-center text-gray-400 text-xs">
                    图片
                 </div>
              </div>
              <h3 className="font-semibold text-gray-800 text-sm truncate">{item.title}</h3>
              <p className="text-xs text-gray-400 mt-1">2 小时前</p>
            </div>
          ))}
        </div>
      </main>

      {/* 底部固定导航栏 */}
      <nav className="flex-none bg-white border-t border-gray-100 pb-safe pt-2 px-6 fixed bottom-0 w-full z-20 pb-6"> 
        {/* pb-safe 是为了适配 iOS 底部安全区，通常在 tailwind 配置中添加或手动 padding */}
        <div className="flex justify-between items-center max-w-md mx-auto">
          <NavItem 
            icon={<Home size={24} />} 
            label="首页" 
            isActive={activeTab === 'home'} 
            onClick={() => setActiveTab('home')}
          />
          <NavItem 
            icon={<Grid size={24} />} 
            label="分类" 
            isActive={activeTab === 'categories'} 
            onClick={() => setActiveTab('categories')}
          />
          <NavItem 
            icon={<Settings size={24} />} 
            label="设置" 
            isActive={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
          />
        </div>
      </nav>

    </div>
  );
};

const NavItem = ({ icon, label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 p-2 w-16 rounded-2xl transition-all duration-300 ${
      isActive ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
    }`}
  >
    <div className={`transition-transform duration-300 ${isActive ? '-translate-y-1' : ''}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-medium transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
      {label}
    </span>
    {isActive && (
      <div className="w-1 h-1 bg-indigo-600 rounded-full mt-1 absolute bottom-2" />
    )}
  </button>
);

export default App;

