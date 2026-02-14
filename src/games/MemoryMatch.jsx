import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, RefreshCw, Zap, Brain, ChevronLeft, Lightbulb, Star, Diamond, Heart, Music, Ghost, Flame, Rocket } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

// Using Lucide components as icons
const ICONS = [Star, Diamond, Heart, Music, Ghost, Flame, Rocket, Zap];

export default function MemoryMatch({ onBack }) {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [solved, setSolved] = useState([]);
    const [disabled, setDisabled] = useState(false);
    const [moves, setMoves] = useState(0);
    const [gameWon, setGameWon] = useState(false);

    const shuffleCards = () => {
        const duplicatedIcons = [...ICONS, ...ICONS];
        const shuffled = duplicatedIcons
            .sort(() => Math.random() - 0.5)
            .map((Icon, index) => ({ id: index, Icon, isFlipped: false }));

        setCards(shuffled);
        setFlipped([]);
        setSolved([]);
        setMoves(0);
        setGameWon(false);
        setDisabled(false);
    };

    useEffect(() => {
        shuffleCards();
    }, []);

    useEffect(() => {
        if (solved.length === ICONS.length * 2 && cards.length > 0) {
            setGameWon(true);
        }
    }, [solved, cards]);

    const handleClick = (id) => {
        if (disabled || gameWon) return;
        if (flipped.length === 0) {
            setFlipped([id]);
            return;
        }
        if (flipped.length === 1) {
            if (id !== flipped[0]) {
                setFlipped([...flipped, id]);
                setDisabled(true);
                setMoves(prev => prev + 1);
                checkMatch(id);
            }
        }
    };

    const checkMatch = (secondId) => {
        const firstId = flipped[0];
        if (cards[firstId].Icon === cards[secondId].Icon) {
            setSolved([...solved, firstId, secondId]);
            setFlipped([]);
            setDisabled(false);
        } else {
            setTimeout(() => {
                setFlipped([]);
                setDisabled(false);
            }, 1000);
        }
    };

    const isFlipped = (id) => flipped.includes(id) || solved.includes(id);
    const isSolved = (id) => solved.includes(id);

    return (
        <div className="flex flex-col items-center justify-center max-w-2xl w-full mx-auto h-full px-4">
            <div className="w-full flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-pink-500/10 rounded-xl border border-pink-500/20">
                        <Brain size={24} className="text-pink-500" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-display font-bold text-white leading-none">MIND MATCH</h2>
                        <p className="text-xs text-zinc-500 font-medium tracking-widest mt-1">COGNITIVE TRAINING</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <div className="text-right">
                        <p className="text-xs text-zinc-500 font-bold mb-0.5">MOVES</p>
                        <p className="text-xl font-display font-bold text-white">{moves}</p>
                    </div>
                    <button onClick={onBack} className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors">
                        <ChevronLeft size={24} />
                    </button>
                </div>
            </div>

            <div className="relative w-full max-w-[500px] aspect-square">
                <div className="grid grid-cols-4 gap-3 md:gap-4 w-full h-full p-4 bg-surface/30 backdrop-blur-md rounded-2xl border border-white/5 shadow-2xl">
                    {cards.map((card) => (
                        <div
                            key={card.id}
                            className="relative w-full h-full perspective-1000"
                            onClick={() => !isFlipped(card.id) && handleClick(card.id)}
                        >
                            <motion.div
                                className="w-full h-full relative preserve-3d transition-all duration-500 cursor-pointer"
                                animate={{ rotateY: isFlipped(card.id) ? 180 : 0 }}
                            >
                                {/* Front (Hidden) */}
                                <div className="absolute inset-0 backface-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 border border-white/10 rounded-xl flex items-center justify-center group hover:border-pink-500/30 transition-colors shadow-lg">
                                    <Lightbulb size={24} className="text-zinc-700 group-hover:text-pink-500/30 transition-colors" />
                                </div>

                                {/* Back (Revealed) */}
                                <div className={cn(
                                    "absolute inset-0 backface-hidden rotate-y-180 rounded-xl flex items-center justify-center bg-gradient-to-br border shadow-xl",
                                    isSolved(card.id)
                                        ? "from-pink-500/20 to-purple-600/20 border-pink-500/50 shadow-[0_0_15px_rgba(236,72,153,0.2)]"
                                        : "from-zinc-800 to-zinc-700 border-white/20"
                                )}>
                                    <card.Icon size={32} className={cn(isSolved(card.id) ? "text-pink-400" : "text-white")} />
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>

                <AnimatePresence>
                    {gameWon && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-md rounded-2xl"
                        >
                            <div className="bg-[#09090b] border border-white/20 p-8 rounded-3xl flex flex-col items-center gap-6 shadow-2xl text-center max-w-xs">
                                <Trophy size={48} className="text-yellow-500 drop-shadow-[0_0_25px_rgba(234,179,8,0.6)]" />
                                <div>
                                    <h3 className="text-3xl font-display font-bold text-white mb-2">SEQUENCE COMPLETE</h3>
                                    <p className="text-zinc-400">Perfect recall in <span className="text-white font-bold">{moves}</span> moves.</p>
                                </div>
                                <button
                                    onClick={shuffleCards}
                                    className="w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-pink-500/25 transform hover:-translate-y-1"
                                >
                                    RESTART
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
