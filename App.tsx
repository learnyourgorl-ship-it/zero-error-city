import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { List, Plus, User, Map as MapIcon, Menu, X, Bell, LogOut, Shield, Lock } from 'lucide-react';

// Pages
import IssuesMapPage from './pages/IssuesMapPage';
import DashboardPage from './pages/DashboardPage';
import ComplaintDetailsPage from './pages/ComplaintDetailsPage';
import NewReportPage from './pages/NewReportPage';
import LoginPage from './pages/LoginPage';

// Data
import { MOCK_ISSUES } from './constants';
import { Issue, User as UserType } from './types';

const NavLink: React.FC<{ to: string; icon: React.ReactNode; label: string; mobile?: boolean; onClick?: () => void }> = ({ to, icon, label, mobile, onClick }) => {
    const location = useLocation();
    const isActive = location.pathname === to;
    
    if (mobile) {
        return (
             <Link 
                to={to} 
                onClick={onClick}
                className={`flex items-center p-4 text-sm font-bold transition-colors ${isActive ? 'text-primary bg-blue-50 border-l-4 border-primary' : 'text-gray-600 hover:text-primary'}`}
            >
                <span className="mr-3">{icon}</span>
                {label}
            </Link>
        )
    }

    return (
        <Link 
            to={to} 
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-primary font-bold' : 'text-gray-400 hover:text-primary'}`}
        >
            {icon}
            <span className="text-[10px] font-medium">{label}</span>
        </Link>
    );
};

const App: React.FC = () => {
  // Global State for simplicity in this demo
  const [issues, setIssues] = useState<Issue[]>(MOCK_ISSUES);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);

  const addIssue = (newIssue: Issue) => {
    setIssues(prev => [newIssue, ...prev]);
  };

  const updateIssue = (updatedIssue: Issue) => {
    setIssues(prev => prev.map(i => i.id === updatedIssue.id ? updatedIssue : i));
  }

  const handleLogin = (loggedInUser: UserType) => {
      setUser(loggedInUser);
  };

  const handleLogout = () => {
      setUser(null);
      setIsMobileMenuOpen(false);
  };

  return (
    <HashRouter>
      <div className="flex flex-col h-screen bg-background text-slate-800 overflow-hidden font-sans">
        
        {/* Top Navbar (White Header) */}
        <header className="h-16 bg-white shadow-md z-50 flex items-center justify-between px-4 lg:px-8 border-b border-gray-200">
            <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-lg shadow-lg shadow-blue-900/20 flex items-center justify-center relative overflow-hidden group">
                    <span className="font-black text-white text-xl relative z-10">C</span>
                    {/* Secret/ Subtle Admin click area if needed, but we have the top left text now */}
                </div>
                <div className="flex flex-col justify-center">
                    {/* TOP LEFT ADMIN ID / LOGIN OPTION */}
                    <div className="h-4 flex items-center">
                        {user?.role === 'admin' ? (
                            <div className="flex items-center space-x-1 animate-fade-in">
                                <Shield size={10} className="text-red-500" />
                                <span className="text-[10px] font-bold text-red-600 uppercase tracking-tight truncate max-w-[150px]" title={user.email}>
                                    {user.email}
                                </span>
                            </div>
                        ) : (
                            <Link to="/login" className="flex items-center text-[10px] text-gray-400 hover:text-primary transition-colors font-semibold uppercase tracking-wider">
                                <Lock size={8} className="mr-1" /> Admin Login
                            </Link>
                        )}
                    </div>
                    <h1 className="font-bold text-xl tracking-tight text-primary leading-none -mt-0.5">Zero Error City</h1>
                </div>
            </div>
            
            <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center space-x-8">
                <Link to="/" className="text-sm font-bold text-gray-600 hover:text-primary transition-colors uppercase tracking-wide">Issue Map</Link>
                <Link to="/dashboard" className="text-sm font-bold text-gray-600 hover:text-primary transition-colors uppercase tracking-wide">
                    {user?.role === 'admin' ? 'Cloud Dashboard' : 'My Complaints'}
                </Link>
                <Link to="/report" className="bg-primary hover:bg-blue-800 text-white px-6 py-2.5 rounded shadow-lg shadow-blue-900/20 text-sm font-bold transition-all transform hover:-translate-y-0.5">
                    Report Issue
                </Link>
                {user && (
                    <button onClick={handleLogout} className="text-gray-400 hover:text-danger ml-4" title="Logout">
                        <LogOut size={20} />
                    </button>
                )}
            </nav>
        </header>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
            <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-sm pt-20 md:hidden animate-fade-in">
                <div className="flex flex-col px-4">
                    {user && (
                        <div className="mb-6 px-4 py-3 bg-gray-50 rounded-lg flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase">Logged in as</p>
                                <p className="font-bold text-primary truncate max-w-[200px] text-xs">{user.email}</p>
                            </div>
                            {user.role === 'admin' && <Shield className="text-red-500" size={20} />}
                        </div>
                    )}
                    <NavLink mobile to="/" icon={<MapIcon />} label="Issues Map" onClick={() => setIsMobileMenuOpen(false)}/>
                    <NavLink mobile to="/dashboard" icon={<List />} label={user?.role === 'admin' ? "Cloud Dashboard" : "My Complaints"} onClick={() => setIsMobileMenuOpen(false)}/>
                    <NavLink mobile to="/report" icon={<Plus />} label="Report New Issue" onClick={() => setIsMobileMenuOpen(false)}/>
                    
                    {user ? (
                        <button 
                            onClick={handleLogout}
                            className="flex items-center p-4 text-sm font-bold text-danger hover:bg-red-50 rounded mt-2 transition-colors"
                        >
                            <LogOut className="mr-3" size={20} /> Logout
                        </button>
                    ) : (
                        <Link 
                            to="/login"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center p-4 text-sm font-bold text-primary hover:bg-blue-50 rounded mt-2 transition-colors"
                        >
                            <User className="mr-3" size={20} /> Admin Login
                        </Link>
                    )}
                    
                    <div className="mt-8 pt-8 border-t border-gray-200">
                         <p className="text-center text-xs text-gray-400">Zero Error City &copy; 2024</p>
                    </div>
                </div>
            </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 relative overflow-hidden bg-[#F4F7F6]">
            <Routes>
                <Route path="/" element={<IssuesMapPage issues={issues} />} />
                <Route path="/dashboard" element={<DashboardPage issues={issues} user={user} />} />
                <Route path="/report" element={<NewReportPage onAddIssue={addIssue} />} />
                <Route 
                    path="/complaint/:id" 
                    element={<ComplaintDetailsPage issues={issues} onUpdateIssue={updateIssue} user={user} />} 
                />
                <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </main>

        {/* Bottom Tab Bar (Mobile Only) - White bg */}
        {/* z-[1000] ensures it sits above Leaflet maps */}
        <nav className="md:hidden h-16 bg-white border-t border-gray-200 px-2 pb-safe z-[1000] shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] relative">
            <div className="flex justify-between items-center w-full h-full px-2">
                {/* Left Group */}
                <div className="flex-1 flex justify-around">
                    <NavLink to="/" icon={<MapIcon size={24} />} label="Map" />
                    <NavLink to="/dashboard" icon={<List size={24} />} label="Track" />
                </div>
                
                {/* Center Spacer for FAB */}
                <div className="w-16"></div>

                {/* Right Group */}
                <div className="flex-1 flex justify-around">
                    <NavLink to="/report" icon={<Bell size={24} />} label="Alerts" />
                    {user ? (
                         <button onClick={handleLogout} className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-400 hover:text-danger">
                            <LogOut size={24} />
                            <span className="text-[10px] font-medium">Exit</span>
                        </button>
                    ) : (
                         <NavLink to="/login" icon={<User size={24} />} label="Admin" />
                    )}
                </div>
            </div>

            {/* Absolute Center Floating Button */}
            <div className="absolute left-1/2 -top-6 transform -translate-x-1/2">
                <Link 
                    to="/report" 
                    className="flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-accent to-yellow-400 text-primary border-4 border-white rounded-full shadow-lg shadow-yellow-500/30 transition-transform active:scale-95"
                >
                    <Plus size={32} strokeWidth={3} />
                </Link>
            </div>
        </nav>

      </div>
    </HashRouter>
  );
};

export default App;