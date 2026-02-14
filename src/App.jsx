import React, { useState } from 'react';
import Layout from './components/Layout';
import GameCard from './components/GameCard';
import TicTacToe from './games/TicTacToe';
import Snake from './games/Snake';
import MemoryMatch from './games/MemoryMatch';
import RockPaperScissors from './games/RockPaperScissors';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, TrendingUp, Flame, Sword } from 'lucide-react';

// --- Mini Previews (kept same as previous step for stability) ---
const TicTacToePreview = () => (
    <div className="w-full h-full flex items-center justify-center bg-zinc-900/50">
        <div className="grid grid-cols-3 gap-2 opacity-80 transform rotate-12 scale-110">
            <div className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-blue-500 font-bold text-xl">X</div>
            <div className="w-8 h-8 rounded border border-white/10 bg-white/5"></div>
            <div className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-purple-500 font-bold text-xl">O</div>
            <div className="w-8 h-8 rounded border border-white/10 bg-white/5"></div>
            <div className="w-8 h-8 rounded border border-blue-500/50 bg-blue-500/10 flex items-center justify-center text-blue-500 font-bold text-xl">X</div>
            <div className="w-8 h-8 rounded border border-white/10 bg-white/5"></div>
            <div className="w-8 h-8 rounded border border-white/10 bg-white/5"></div>
            <div className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-purple-500 font-bold text-xl">O</div>
            <div className="w-8 h-8 rounded border border-white/10 flex items-center justify-center text-blue-500 font-bold text-xl">X</div>
        </div>
    </div>
);

const SnakePreview = () => (
    <div className="w-full h-full flex items-center justify-center bg-zinc-900/50 overflow-hidden relative">
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 opacity-10">
            {Array.from({ length: 24 }).map((_, i) => <div key={i} className="border border-white/20"></div>)}
        </div>
        <div className="flex gap-1 transform -rotate-12 scale-125">
            <div className="w-6 h-6 bg-emerald-500/60 rounded-sm"></div>
            <div className="w-6 h-6 bg-emerald-500/80 rounded-sm"></div>
            <div className="w-6 h-6 bg-emerald-400 rounded-sm shadow-[0_0_15px_rgba(16,185,129,0.8)]"></div>
        </div>
        <div className="absolute top-1/3 right-1/3 w-4 h-4 rounded-full bg-pink-500 animate-pulse shadow-[0_0_10px_pink]"></div>
    </div>
);

const MemoryPreview = () => (
    <div className="w-full h-full flex items-center justify-center bg-zinc-900/50 relative">
        <div className="flex gap-4 transform rotate-6">
            <div className="w-16 h-20 bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 rounded-lg flex items-center justify-center shadow-xl">
                <div className="text-2xl opacity-20">?</div>
            </div>
            <div className="w-16 h-20 bg-gradient-to-br from-pink-500/20 to-purple-600/20 border border-pink-500/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                <div className="text-2xl text-pink-400">⚡</div>
            </div>
        </div>
    </div>
);

const RPSPreview = () => (
    <div className="w-full h-full flex items-center justify-center bg-zinc-900/50 gap-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-transparent"></div>
        <div className="text-4xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transform -rotate-12">✊</div>
        <div className="text-2xl font-black italic text-white/10">VS</div>
        <div className="text-4xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transform rotate-12">✌️</div>
    </div>
);


const CHALLENGES = [
    {
        id: 'rps',
        title: 'RPS ARENA',
        description: '1v1 Battle. Predict, Counter, Win.',
        players: '1v1',
        entryFee: 50,
        prizePool: 100,
        preview: RPSPreview,
        component: RockPaperScissors,
        featured: true
    },
    {
        id: 'tictactoe',
        title: 'XO LEAGUE',
        description: 'Strategic domination. Be the first to connect 3.',
        players: '1v1',
        entryFee: 25,
        prizePool: 50,
        preview: TicTacToePreview,
        component: TicTacToe
    },
    {
        id: 'snake',
        title: 'SERPENT RUN',
        description: 'Survival challenge. How long can you last?',
        players: 'SOLO',
        entryFee: 'FREE',
        prizePool: 500, // Weekly prize
        preview: SnakePreview,
        component: Snake
    },
    {
        id: 'memory',
        title: 'MIND MATRIX',
        description: 'Speed recall test. Beat the clock.',
        players: 'SOLO',
        entryFee: 10,
        prizePool: 300,
        preview: MemoryPreview,
        component: MemoryMatch
    },
];

function App() {
    const [currentView, setCurrentView] = useState('home');
    const [activeGameId, setActiveGameId] = useState(null);

    const handleNavigate = (view) => {
        setActiveGameId(null);
        setCurrentView(view);
    };

    const activeGame = CHALLENGES.find(g => g.id === activeGameId);

    return (
        <Layout currentView={activeGameId ? 'Battle: ' + activeGame?.title : currentView} onNavigate={handleNavigate}>
            <AnimatePresence mode="wait">
                {activeGameId ? (
                    <motion.div
                        key="game-container"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="h-full flex flex-col pt-4"
                    >
                        <div className="flex-1 w-full rounded-3xl overflow-hidden glass-panel border border-white/10 flex flex-col items-center justify-center p-4 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                            {activeGame && React.createElement(activeGame.component, { onBack: () => setActiveGameId(null) })}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="arena"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="pt-6"
                    >
                        {currentView === 'home' && (
                            <>
                                {/* FEATURED HERO BATTLE */}
                                <div className="relative w-full rounded-3xl overflow-hidden mb-12 border border-white/10 group cursor-pointer" onClick={() => setActiveGameId('rps')}>
                                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-purple-800 opacity-90 transition-transform duration-700 group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 mix-blend-overlay" />

                                    <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                                        <div className="text-center md:text-left">
                                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-4">
                                                <Flame size={14} className="text-orange-400 fill-orange-400" />
                                                <span className="text-xs font-bold text-white uppercase tracking-wider">Trending Now</span>
                                            </div>
                                            <h1 className="text-5xl md:text-7xl font-black italic transform -skew-x-6 text-white leading-none mb-2 drop-shadow-xl">
                                                RPS<span className="text-outline-white text-transparent">ARENA</span>
                                            </h1>
                                            <p className="text-zinc-200 text-lg max-w-md hidden md:block">
                                                Enter the tactical battlefield. 1v1 automated matchmaking. Double your wager instantly.
                                            </p>
                                        </div>

                                        <div className="flex flex-col items-center gap-3">
                                            <div className="text-center">
                                                <span className="text-xs font-bold text-orange-200 uppercase tracking-widest">Grand Prize</span>
                                                <p className="text-4xl font-black text-white drop-shadow-[0_0_15px_rgba(251,146,60,0.6)]">10,000</p>
                                            </div>
                                            <button className="px-8 py-3 bg-white text-black font-black text-lg skew-x-[-10deg] hover:scale-105 transition-transform shadow-xl">
                                                <span className="block transform skew-x-[10deg]">JOIN BATTLE</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* SUB HEADER */}
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-2">
                                        <Sword size={20} className="text-purple-500" />
                                        <h2 className="text-xl font-bold text-white uppercase tracking-wider">Live Challenges</h2>
                                    </div>
                                    <div className="flex gap-2">
                                        <button className="px-3 py-1 text-xs font-bold bg-white/10 rounded-lg text-white">ALL</button>
                                        <button className="px-3 py-1 text-xs font-bold hover:bg-white/5 rounded-lg text-zinc-500 hover:text-white transition-colors">SOLO</button>
                                        <button className="px-3 py-1 text-xs font-bold hover:bg-white/5 rounded-lg text-zinc-500 hover:text-white transition-colors">1v1</button>
                                    </div>
                                </div>

                                {/* GRID */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {CHALLENGES.map(game => (
                                        <GameCard
                                            key={game.id}
                                            {...game}
                                            onClick={() => setActiveGameId(game.id)}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                        {currentView === 'leaderboard' && (
                            <div className="flex flex-col items-center justify-center py-32 glass-panel rounded-3xl">
                                <Trophy size={64} className="text-yellow-500 mb-6" />
                                <h2 className="text-3xl font-display font-bold text-white mb-2">GLOBAL RANKING</h2>
                                <p className="text-zinc-500">Season 1 begins in 2 days.</p>
                            </div>
                        )}
                        {currentView === 'settings' && (
                            <div className="flex flex-col items-center justify-center py-32 glass-panel rounded-3xl">
                                <div className="text-purple-500 text-6xl mb-4 font-black">⚙️</div>
                                <h2 className="text-3xl font-display font-bold text-white mb-2">Battle Settings</h2>
                                <p className="text-zinc-500">Audio, Graphics, and Account config.</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </Layout>
    );
}

export default App;
