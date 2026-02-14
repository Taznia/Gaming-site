import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hand, Scissors, Scroll, Trophy, Zap, RefreshCcw, ChevronLeft } from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const CHOICES = [
    { id: 'rock', label: 'Rock', icon: Hand, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
    { id: 'paper', label: 'Paper', icon: Scroll, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { id: 'scissors', label: 'Scissors', icon: Scissors, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
];

export default function RockPaperScissors({ onBack }) {
    const [playerChoice, setPlayerChoice] = useState(null);
    const [computerChoice, setComputerChoice] = useState(null);
    const [result, setResult] = useState(null); // 'win', 'lose', 'draw'
    const [score, setScore] = useState({ player: 0, computer: 0 });
    const [isAnimating, setIsAnimating] = useState(false);

    const handleChoice = (id) => {
        if (isAnimating) return;
        setIsAnimating(true);
        setPlayerChoice(id);
        setComputerChoice(null);
        setResult(null);

        // Simulate Computer Thinking
        setTimeout(() => {
            const randomChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)].id;
            setComputerChoice(randomChoice);
            determineWinner(id, randomChoice);
            setIsAnimating(false);
        }, 1500);
    };

    const determineWinner = (player, computer) => {
        if (player === computer) {
            setResult('draw');
        } else if (
            (player === 'rock' && computer === 'scissors') ||
            (player === 'paper' && computer === 'rock') ||
            (player === 'scissors' && computer === 'paper')
        ) {
            setResult('win');
            setScore(prev => ({ ...prev, player: prev.player + 1 }));
        } else {
            setResult('lose');
            setScore(prev => ({ ...prev, computer: prev.computer + 1 }));
        }
    };

    const resetGame = () => {
        setPlayerChoice(null);
        setComputerChoice(null);
        setResult(null);
    };

    return (
        <div className="flex flex-col items-center justify-center max-w-4xl w-full mx-auto h-full px-4">
            {/* Header */}
            <div className="w-full flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/20">
                        <Zap size={24} className="text-orange-500" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-display font-bold text-white leading-none">RPS</h2>
                        <span className="text-xs text-zinc-500 font-medium tracking-widest uppercase">Battle Arena</span>
                    </div>
                </div>

                <div className="flex gap-8">
                    <div className="text-center">
                        <p className="text-xs text-zinc-500 font-bold mb-1">YOU</p>
                        <p className="text-2xl font-display font-bold text-white">{score.player}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-zinc-500 font-bold mb-1">CPU</p>
                        <p className="text-2xl font-display font-bold text-white">{score.computer}</p>
                    </div>
                </div>

                <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors">
                    <ChevronLeft size={24} />
                </button>
            </div>

            {/* Main Battle Area */}
            <div className="flex-1 w-full flex flex-col items-center justify-center min-h-[400px]">
                <AnimatePresence mode="wait">
                    {!playerChoice ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-2xl"
                        >
                            {CHOICES.map((choice) => (
                                <button
                                    key={choice.id}
                                    onClick={() => handleChoice(choice.id)}
                                    className={cn(
                                        "group relative flex flex-col items-center justify-center p-8 rounded-3xl border transition-all duration-300 hover:scale-105",
                                        "bg-surface hover:bg-white/5",
                                        choice.color
                                    )}
                                >
                                    <div className={cn("absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 border-2", choice.color.replace('text-', 'border-'))} />
                                    <choice.icon size={64} className="mb-4 drop-shadow-lg" />
                                    <span className="font-display font-bold text-xl">{choice.label}</span>
                                </button>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            className="flex flex-col items-center w-full"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <div className="flex items-center justify-center gap-12 md:gap-32 w-full mb-12">
                                {/* Player Choice */}
                                <div className="flex flex-col items-center gap-4">
                                    <p className="text-sm font-bold text-zinc-500 tracking-widest">YOU</p>
                                    <motion.div
                                        initial={{ scale: 0, rotate: -45 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        className={cn(
                                            "w-32 h-32 md:w-48 md:h-48 rounded-full flex items-center justify-center bg-surface border-4 border-white/5 shadow-2xl",
                                            result === 'win' && "border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]",
                                            result === 'lose' && "border-red-500 opacity-50"
                                        )}
                                    >
                                        {(() => {
                                            const choice = CHOICES.find(c => c.id === playerChoice);
                                            return <choice.icon size={80} className={choice.color} />;
                                        })()}
                                    </motion.div>
                                </div>

                                {/* VS */}
                                <div className="text-4xl font-display font-bold text-white/10 italic">VS</div>

                                {/* Computer Choice */}
                                <div className="flex flex-col items-center gap-4">
                                    <p className="text-sm font-bold text-zinc-500 tracking-widest">CPU</p>
                                    <div className={cn(
                                        "w-32 h-32 md:w-48 md:h-48 rounded-full flex items-center justify-center bg-surface border-4 border-white/5 shadow-2xl relative overflow-hidden",
                                        result === 'lose' && "border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]",
                                        result === 'win' && "border-red-500 opacity-50"
                                    )}>
                                        {computerChoice ? (
                                            (() => {
                                                const choice = CHOICES.find(c => c.id === computerChoice);
                                                return (
                                                    <motion.div
                                                        initial={{ scale: 0, rotate: 45 }}
                                                        animate={{ scale: 1, rotate: 0 }}
                                                    >
                                                        <choice.icon size={80} className={choice.color} />
                                                    </motion.div>
                                                );
                                            })()
                                        ) : (
                                            <div className="flex items-center gap-1">
                                                <div className="w-3 h-3 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                                                <div className="w-3 h-3 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                                                <div className="w-3 h-3 bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Result */}
                            <AnimatePresence>
                                {result && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex flex-col items-center gap-6"
                                    >
                                        <h3 className={cn(
                                            "text-5xl font-display font-bold tracking-wider drop-shadow-xl",
                                            result === 'win' ? "text-green-500" : result === 'lose' ? "text-red-500" : "text-zinc-200"
                                        )}>
                                            {result === 'win' ? 'VICTORY!' : result === 'lose' ? 'DEFEATED' : 'DRAW'}
                                        </h3>

                                        <button
                                            onClick={resetGame}
                                            className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200 hover:scale-105 transition-all shadow-lg flex items-center gap-2"
                                        >
                                            <RefreshCcw size={20} /> Play Again
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
