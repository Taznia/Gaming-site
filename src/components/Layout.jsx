import React from 'react';
import { Gamepad2, Trophy, Settings, Sparkles, Menu, X, Coins, Plus, Zap, User } from 'lucide-react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={cn(
            "flex items-center gap-3 px-4 py-3.5 w-full rounded-xl transition-all duration-300 group relative overflow-hidden",
            active
                ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(147,51,234,0.3)]"
                : "text-zinc-400 hover:bg-white/5 hover:text-white"
        )}
    >
        <Icon size={20} className={cn("transition-transform duration-300 group-hover:scale-110", active ? "text-white" : "group-hover:text-white")} />
        <span className="font-bold tracking-wide uppercase text-sm">{label}</span>
    </button>
);

export default function Layout({ children, onNavigate, currentView }) {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    return (
        <div className="flex min-h-screen text-zinc-100 font-sans selection:bg-purple-500/30 bg-[#050505]">

            {/* Mobile Menu Backdrop */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={() => setMobileMenuOpen(false)}
                        className="fixed inset-0 z-40 bg-black/90 backdrop-blur-sm md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar */}
            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 w-20 md:w-64 glass-panel border-r border-white/5 flex flex-col p-4 transition-transform duration-300 ease-in-out md:translate-x-0",
                mobileMenuOpen ? "translate-x-0 w-64" : "-translate-x-full"
            )}>
                <div className="flex items-center justify-between mb-10 px-2">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-600 rounded-lg shadow-[0_0_15px_rgba(147,51,234,0.5)]">
                            <Zap className="w-6 h-6 text-white fill-white" />
                        </div>
                        <div className={cn("hidden md:block", mobileMenuOpen && "block")}>
                            <h1 className="text-xl font-black font-display tracking-tighter text-white italic transform -skew-x-6">ONMO<span className="text-purple-500">CLONE</span></h1>
                        </div>
                    </div>
                    <button onClick={() => setMobileMenuOpen(false)} className="md:hidden text-zinc-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>

                <nav className="flex-1 space-y-3">
                    <SidebarItem
                        icon={Gamepad2}
                        label="Arena"
                        active={currentView === 'home'}
                        onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
                    />
                    <SidebarItem
                        icon={Trophy}
                        label="Rankings"
                        active={currentView === 'leaderboard'}
                        onClick={() => { onNavigate('leaderboard'); setMobileMenuOpen(false); }}
                    />
                    <SidebarItem
                        icon={Settings}
                        label="Settings"
                        active={currentView === 'settings'}
                        onClick={() => { onNavigate('settings'); setMobileMenuOpen(false); }}
                    />
                </nav>

                <div className={cn("mt-auto hidden md:block", mobileMenuOpen && "block")}>
                    <div className="rounded-2xl bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border border-purple-500/20 p-4">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold text-purple-300 uppercase">Daily Task</span>
                            <span className="text-xs font-bold text-white">1/3</span>
                        </div>
                        <p className="text-sm font-medium text-white mb-2">Win 3 Battles</p>
                        <div className="h-1.5 w-full bg-black/50 rounded-full overflow-hidden">
                            <div className="h-full w-1/3 bg-purple-500 rounded-full" />
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64 relative min-h-screen flex flex-col">
                {/* Header */}
                <header className="h-20 sticky top-0 z-30 flex items-center justify-between px-6 border-b border-white/5 bg-[#050505]/80 backdrop-blur-md">
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="p-2 -ml-2 text-zinc-400 hover:text-white"
                        >
                            <Menu size={24} />
                        </button>
                    </div>

                    <div className="flex-1" />

                    <div className="flex items-center gap-4 md:gap-6">
                        {/* Currency Display */}
                        <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-zinc-900 border border-white/10">
                            <div className="flex items-center gap-1.5">
                                <Coins size={16} className="text-yellow-500 fill-yellow-500" />
                                <span className="font-bold text-white tabular-nums">2,450</span>
                            </div>
                            <div className="w-px h-4 bg-white/10" />
                            <button className="p-0.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white transition-colors">
                                <Plus size={14} />
                            </button>
                        </div>

                        {/* User Profile */}
                        <button className="flex items-center gap-3 pl-2 pr-1 rounded-full hover:bg-white/5 transition-colors group">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-white leading-none">CyberPunt</p>
                                <p className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">Level 12</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 p-0.5">
                                <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full rounded-full bg-black" />
                            </div>
                        </button>
                    </div>
                </header>

                <div className="flex-1 px-4 md:px-8 pb-10 overflow-x-hidden">
                    {children}
                </div>
            </main>
        </div>
    );
}
