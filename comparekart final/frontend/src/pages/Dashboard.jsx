import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { WishlistContext } from '../context/WishlistContext';
import { PRODUCTS } from '../data/products';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const { wishlist } = useContext(WishlistContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { id: 'overview', icon: '📊', label: 'Overview' },
    { id: 'wishlist', icon: '❤️', label: 'Wishlist' },
    { id: 'alerts', icon: '🔔', label: 'Price Alerts' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];



  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#f0eeff] font-sans selection:bg-purple-500/30">
      {/* Sidebar Layout */}
      <div className="flex h-screen overflow-hidden">

        {/* Sidebar */}
        <aside className="w-64 bg-[#111118] border-r border-white/5 flex flex-col transition-all hidden md:flex">
          <div className="p-6 border-b border-white/5">
            <h1 className="text-2xl font-black bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent cursor-pointer" onClick={() => navigate('/main')}>
              CompareKart
            </h1>
          </div>

          <nav className="flex-1 py-6 px-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'wishlist') {
                    navigate('/wishlist');
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${activeTab === item.id
                    ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.1)]'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-white/5">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500/20 transition-all font-bold"
            >
              <span>🚪</span> Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col h-full overflow-y-auto relative">
          {/* Subtle Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>

          {/* Topbar */}
          <header className="sticky top-0 z-10 bg-[#0a0a0f]/80 backdrop-blur-xl border-b border-white/5 p-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold tracking-tight capitalize">
              {activeTab.replace('-', ' ')}
            </h2>
            <div className="flex items-center gap-5">
              <button className="relative p-2 text-gray-400 hover:text-white transition">
                🔔
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-pink-500 rounded-full border-2 border-[#0a0a0f]"></span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-bold text-white leading-tight">{user?.name}</p>
                  <p className="text-xs text-gray-400">{user?.email}</p>
                </div>
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="p-6 md:p-8 max-w-7xl mx-auto w-full z-10 space-y-8">

            {/* Welcome Banner */}
            <div className="bg-gradient-to-r from-purple-600/20 to-pink-500/20 border border-purple-500/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-purple-500/30 blur-[80px] rounded-full"></div>
              <div>
                <h3 className="text-3xl font-black mb-2">Welcome back, {user?.name.split(' ')[0]}! 👋</h3>
                <p className="text-purple-200/70 max-w-lg">
                  You've saved ₹14,500 this month using CompareKart. Your tracked products have seen a 12% average price drop today.
                </p>
              </div>
              <button
                onClick={() => navigate('/main')}
                className="whitespace-nowrap bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-3.5 px-8 rounded-full hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] hover:scale-105 transition-all duration-300"
              >
                🔍 Explore Deals
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#15151e] border border-white/5 p-6 rounded-2xl hover:border-purple-500/30 transition-colors group">
                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">💰</div>
                <p className="text-gray-400 text-sm font-medium mb-1">Total Savings</p>
                <h4 className="text-3xl font-black text-white">₹24,850</h4>
                <p className="text-green-400 text-xs mt-2 font-bold flex items-center gap-1">
                  <span>↗</span> +12% from last month
                </p>
              </div>
              <div className="bg-[#15151e] border border-white/5 p-6 rounded-2xl hover:border-pink-500/30 transition-colors group">
                <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">🎯</div>
                <p className="text-gray-400 text-sm font-medium mb-1">Active Alerts</p>
                <h4 className="text-3xl font-black text-white">14</h4>
                <p className="text-purple-400 text-xs mt-2 font-bold flex items-center gap-1">
                  <span>✨</span> 3 alerts triggered today
                </p>
              </div>
              <div className="bg-[#15151e] border border-white/5 p-6 rounded-2xl hover:border-blue-500/30 transition-colors group">
                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">❤️</div>
                <p className="text-gray-400 text-sm font-medium mb-1">Wishlist Items</p>
                <h4 className="text-3xl font-black text-white">{wishlist.length}</h4>
                <p className="text-gray-400 text-xs mt-2 font-medium">
                  Products saved
                </p>
              </div>
            </div>

            {/* Conditional Content Based on activeTab */}


            {activeTab === 'alerts' && (
              <div className="bg-[#15151e] border border-white/5 rounded-2xl p-8 text-center text-gray-400">
                <span className="text-4xl block mb-4">🔔</span>
                <h3 className="text-xl font-bold text-white mb-2">No Active Alerts</h3>
                <p>You haven't set any price drop alerts yet. Go to a product and click "Set Alert".</p>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="bg-[#15151e] border border-white/5 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-6">Account Settings</h3>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Name</label>
                    <input type="text" disabled value={user?.name || ''} className="w-full bg-[#0a0a0f] border border-white/10 rounded p-3 text-white opacity-70" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Email</label>
                    <input type="email" disabled value={user?.email || ''} className="w-full bg-[#0a0a0f] border border-white/10 rounded p-3 text-white opacity-70" />
                  </div>
                  <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded mt-4 transition">Save Changes</button>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
