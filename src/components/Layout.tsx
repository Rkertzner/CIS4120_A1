import { Outlet, useNavigate, useLocation } from 'react-router';
import { Search, Heart, Calendar, ShoppingCart } from 'lucide-react';
import pennLogo from 'figma:asset/8b5fafac3fc084cd1c551309a3d13de94101374a.png';

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Search, label: 'Search', path: '/' },
    { icon: Heart, label: 'Saved', path: '/saved' },
    { icon: ShoppingCart, label: 'Cart', path: '/cart' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col" style={{ maxWidth: '460px', margin: '0 auto' }}>
      {/* Penn Header */}
      <header className="bg-[#01256E] text-white px-4 py-3 flex items-center justify-between">
        <img src={pennLogo} alt="Penn" className="h-7" />
        <span className="text-sm">Welcome, Ryan</span>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-white border-t border-gray-300 flex">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex-1 flex flex-col items-center py-2 ${
                isActive ? 'text-[#990000]' : 'text-gray-600'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs mt-1">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}