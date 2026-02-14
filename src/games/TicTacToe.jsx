import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw, Trophy, User, Cpu, ChevronLeft, X, Circle } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

export default function TicTacToe({ onBack }) {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const [gameMode, setGameMode] = useState(null); // 'pvp', 'pvc', or null (selection screen)
    const [winner, setWinner] = useState(null); // 'X', 'O', 'Draw', or null
    const [winningLine, setWinningLine] = useState([]);

    const checkWinner = (squares) => {
        for (let combo of WINNING_COMBINATIONS) {
            const [a, b, c] = combo;
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return { winner: squares[a], line: combo };
            }
        }
        if (!squares.includes(null)) return { winner: 'Draw', line: [] };
        return null;
    };

    const handleClick = (index) => {
        if (board[index] || winner || !gameMode) return;
        // Prevent player from moving during AI turn
        if (gameMode === 'pvc' && !isXNext) return;

        const newBoard = [...board];
        newBoard[index] = isXNext ? 'X' : 'O';
        setBoard(newBoard);

        const result = checkWinner(newBoard);
        if (result) {
            setWinner(result.winner);
            setWinningLine(result.line);
        } else {
            setIsXNext(!isXNext);
        }
    };

    // AI Logic for PvC
    useEffect(() => {
        if (gameMode === 'pvc' && !isXNext && !winner) {
            const timer = setTimeout(() => {
                const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null);

                let moveIndex;

                // 1. Check for winning move
                const winningMove = findBestMove('O');
                if (winningMove !== -1) {
                    moveIndex = winningMove;
                } else {
                    // 2. Block player winning move
                    const blockingMove = findBestMove('X');
                    if (blockingMove !== -1) {
                        moveIndex = blockingMove;
                    } else {
                        // 3. Take center if available
                        if (board[4] === null) {
                            moveIndex = 4;
                        } else {
                            // 4. Random available
                            moveIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
                        }
                    }
                }

                if (moveIndex !== undefined) {
                    const newBoard = [...board];
                    newBoard[moveIndex] = 'O';
                    setBoard(newBoard);
                    const result = checkWinner(newBoard);
                    if (result) {
                        setWinner(result.winner);
                        setWinningLine(result.line);
                    } else {
                        setIsXNext(true);
                    }
                }
            }, 700);
            return () => clearTimeout(timer);
        }
    }, [isXNext, gameMode, winner, board]);

    const findBestMove = (player) => {
        // Simple lookahead
        const emptyIndices = board.map((val, idx) => val === null ? idx : null).filter(val => val !== null);
        for (let index of emptyIndices) {
            const tempBoard = [...board];
            tempBoard[index] = player;
            if (checkWinner(tempBoard)) return index;
        }
        return -1;
    };

    const resetGame = () => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
        setWinner(null);
        setWinningLine([]);
    };

    const fullReset = () => {
        resetGame();
        setGameMode(null);
    };

    if (!gameMode) {
        return (
            <div className="flex flex-col items-center justify-center h-full w-full max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-8 tracking-wider drop-shadow-lg">
                    TIC TAC TOE
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl px-4">
                    <button
                        onClick={() => setGameMode('pvp')}
                        className="group relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-blue-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] text-left"
                    >
                        <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <User size={48} className="text-blue-400 mb-4 group-hover:scale-110 transition-transform duration-500" />
                        <h3 className="text-2xl font-bold text-white mb-2">Player vs Player</h3>
                        <p className="text-zinc-400">Challenge a friend on the same device.</p>
                    </button>

                    <button
                        onClick={() => setGameMode('pvc')}
                        className="group relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-purple-500/50 transition-all duration-500 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] text-left"
                    >
                        <div className="absolute inset-0 bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <Cpu size={48} className="text-purple-400 mb-4 group-hover:scale-110 transition-transform duration-500" />
                        <h3 className="text-2xl font-bold text-white mb-2">Player vs Computer</h3>
                        <p className="text-zinc-400">Test your skills against our AI.</p>
                    </button>
                </div>
                <button onClick={onBack} className="mt-12 text-zinc-500 hover:text-white transition-colors flex items-center gap-2">
                    <ChevronLeft size={20} /> Back to Library
                </button>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center max-w-md w-full mx-auto h-full relative">
            <div className="absolute top-0 left-0 w-full flex items-center justify-between px-4 py-4">
                <button onClick={fullReset} className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors">
                    <ChevronLeft size={24} />
                </button>
                <div className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-zinc-300">
                    {gameMode === 'pvp' ? 'Player vs Player' : 'Player vs Computer'}
                </div>
                <div className="w-10" /> {/* Spacer */}
            </div>

            <div className="mb-12 text-center">
                <h2 className="text-4xl font-display font-bold text-white mb-2 tracking-widest drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                    TIC TAC TOE
                </h2>
                <div className="flex justify-center gap-8 mt-6">
                    <div className={cn("px-4 py-2 rounded-xl border transition-all duration-300", isXNext && !winner ? "bg-blue-500/20 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.3)]" : "border-transparent opacity-50")}>
                        <span className="text-blue-400 font-bold text-xl">X</span>
                    </div>
                    <div className={cn("px-4 py-2 rounded-xl border transition-all duration-300", !isXNext && !winner ? "bg-purple-500/20 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.3)]" : "border-transparent opacity-50")}>
                        <span className="text-purple-400 font-bold text-xl">O</span>
                    </div>
                </div>
            </div>

            <div className="relative">
                {/* Glass Board */}
                <div className="grid grid-cols-3 gap-0 bg-white/5 backdrop-blur-xl rounded-xl custom-shadow overflow-hidden border border-white/10 w-80 h-80 sm:w-96 sm:h-96">
                    {board.map((cell, idx) => (
                        <button
                            key={idx}
                            disabled={!!cell || !!winner}
                            onClick={() => handleClick(idx)}
                            className={cn(
                                "flex items-center justify-center border border-white/5 transition-all duration-200 hover:bg-white/5 relative group",
                                (idx === 0 || idx === 1 || idx === 3 || idx === 4) && "border-r border-b", // Simple inner borders
                                (idx === 2 || idx === 5) && "border-b",
                                (idx === 6 || idx === 7) && "border-r"
                            )}
                        >
                            {/* Winning Line Highlight */}
                            {winningLine.includes(idx) && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className={cn("absolute inset-0 z-0", cell === 'X' ? "bg-blue-500/20" : "bg-purple-500/20")}
                                />
                            )}

                            <AnimatePresence>
                                {cell === 'X' && (
                                    <motion.div
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0.5, opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="relative z-10"
                                    >
                                        <X size={64} className="text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]" strokeWidth={2.5} />
                                    </motion.div>
                                )}
                                {cell === 'O' && (
                                    <motion.div
                                        initial={{ scale: 0.5, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        exit={{ scale: 0.5, opacity: 0 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="relative z-10"
                                    >
                                        <Circle size={56} className="text-purple-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.6)]" strokeWidth={3} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    ))}
                </div>

                {/* Winner Overlay */}
                <AnimatePresence>
                    {winner && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
                        >
                            <div className="bg-zinc-900/90 backdrop-blur-md border border-white/20 p-8 rounded-3xl flex flex-col items-center gap-6 shadow-xl w-64 mx-auto">
                                <h3 className="text-3xl font-display font-bold text-white text-center leading-none">
                                    {winner === 'Draw' ? 'DRAW!' : (
                                        <>
                                            <span className={winner === 'X' ? "text-blue-400" : "text-purple-400"}>
                                                {winner}
                                            </span>
                                            <br />WINS!
                                        </>
                                    )}
                                </h3>
                                <button
                                    onClick={resetGame}
                                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all transform hover:-translate-y-0.5"
                                >
                                    PLAY AGAIN
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
