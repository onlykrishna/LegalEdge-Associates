import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  MessageSquare, 
  ShieldCheck, 
  LogOut, 
  ChevronRight, 
  User, 
  Search,
  Settings
} from 'lucide-react';
import logoWhite from '../assets/logo-white.png';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard className="h-4 w-4" /> },
    { name: 'Case Ledger', path: '/admin/cases', icon: <Database className="h-4 w-4" /> },
    { name: 'Secure Inquiries', path: '/admin/inquiries', icon: <MessageSquare className="h-4 w-4" /> },
    { name: 'Security Audit', path: '/admin/security', icon: <ShieldCheck className="h-4 w-4" /> },
    { name: 'System Settings', path: '/admin/settings', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-legal-gray-50 font-sans flex text-legal-gray-800">
      <aside className="w-64 bg-legal-gray-900 text-white flex flex-col fixed h-full z-20 shadow-2xl overflow-y-auto border-r border-legal-gray-800">
        <div className="p-8 border-b border-legal-gray-800">
          <Link to="/" className="flex items-center space-x-3 group">
            <img src={logoWhite} alt="Logo" className="h-9 w-auto mix-blend-screen" />
            <div className="flex flex-col">
              <span className="text-lg font-serif font-bold text-white tracking-tight">LegalEdge</span>
              <span className="text-[8px] font-sans font-bold uppercase tracking-[0.4em] text-legal-gray-400">Admin Command</span>
            </div>
          </Link>
        </div>

        <nav className="flex-grow p-4 mt-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-4 px-4 py-3.5 rounded-sm transition-all duration-300 text-xs font-bold uppercase tracking-widest group ${
                location.pathname === item.path 
                ? 'bg-legal-navy text-white shadow-lg' 
                : 'text-legal-gray-400 hover:text-white hover:bg-legal-gray-800'
              }`}
            >
              <span className={`transition-all ${location.pathname === item.path ? 'scale-110' : 'group-hover:scale-110'}`}>
                {item.icon}
              </span>
              <span className="flex-grow">{item.name}</span>
              {location.pathname === item.path && <ChevronRight className="h-3 w-3" />}
            </Link>
          ))}
        </nav>

        <div className="p-6 border-t border-legal-gray-800">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-4 px-4 py-3.5 w-full text-xs font-bold uppercase tracking-widest text-red-400 hover:text-red-300 hover:bg-red-900/10 rounded-sm transition-all"
          >
            <LogOut className="h-4 w-4 rotate-180" />
            <span>Terminate Session</span>
          </button>
        </div>
      </aside>

      <main className="flex-grow ml-64 min-h-screen flex flex-col">
        <header className="h-20 bg-white border-b border-legal-gray-100 flex items-center justify-between px-10 sticky top-0 z-10 shadow-sm">
          <div className="flex items-center max-w-lg w-full relative group">
            <Search className="h-4 w-4 absolute left-4 text-legal-gray-400 group-focus-within:text-legal-navy transition-colors" />
            <input 
              type="text" 
              placeholder="Query secure registers..." 
              className="pl-12 pr-6 py-2.5 w-full bg-legal-gray-50 border-none rounded-full text-xs focus:ring-1 focus:ring-legal-navy/20 outline-none placeholder:text-legal-gray-300 transition-all font-sans tracking-wide"
            />
          </div>

          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="text-right">
                <div className="text-xs font-bold text-legal-gray-900 uppercase tracking-tighter">Jonathan Sterling</div>
                <div className="text-[9px] font-bold text-legal-navy uppercase tracking-widest">Master Intake Principal</div>
              </div>
              <div className="h-10 w-10 bg-legal-navy flex items-center justify-center rounded-full text-white text-xs font-bold border-2 border-legal-gray-100 shadow-xl group-hover:scale-110 transition-transform">
                JS
              </div>
            </div>
          </div>
        </header>

        <div className="p-10 flex-grow">
          {children}
        </div>

        <footer className="py-6 px-10 bg-white border-t border-legal-gray-100 flex justify-between items-center text-[10px] font-bold text-legal-gray-400 uppercase tracking-widest">
          <div>© {new Date().getFullYear()} LegalEdge associates | internal command ledger</div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-green-500 font-mono"><div className="h-1.5 w-1.5 bg-green-500 rounded-full mr-2 animate-pulse"></div> Secure encrypted tunnel active</span>
            <span>Version 4.2.1-SEC</span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default AdminLayout;
