import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Trophy, ChevronLeft, Zap } from 'lucide-react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 5;

const DIRECTIONS = {
    UP: { x: 0, y: -1 },
    DOWN: { x: 0, y: 1 },
    LEFT: { x: -1, y: 0 },
    RIGHT: { x: 1, y: 0 },
};

export default function Snake({ onBack }) {
    const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
    const [food, setFood] = useState({ x: 15, y: 15 });
    const [direction, setDirection] = useState(DIRECTIONS.RIGHT);
    const [isPlaying, setIsPlaying] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const gameLoopRef = useRef();
    const directionRef = useRef(DIRECTIONS.RIGHT);

    useEffect(() => {
        const handleKeyDown = (e) => {
            const currentDir = directionRef.current;
            switch (e.key) {
                case 'ArrowUp':
                case 'w':
                    if (currentDir !== DIRECTIONS.DOWN) directionRef.current = DIRECTIONS.UP;
                    break;
                case 'ArrowDown':
                case 's':
                    if (currentDir !== DIRECTIONS.UP) directionRef.current = DIRECTIONS.DOWN;
                    break;
                case 'ArrowLeft':
                case 'a':
                    if (currentDir !== DIRECTIONS.RIGHT) directionRef.current = DIRECTIONS.LEFT;
                    break;
                case 'ArrowRight':
                case 'd':
                    if (currentDir !== DIRECTIONS.LEFT) directionRef.current = DIRECTIONS.RIGHT;
                    break;
                default: break;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    useEffect(() => {
        if (isPlaying && !gameOver) {
            gameLoopRef.current = setInterval(() => {
                setDirection(directionRef.current);
                moveSnake();
            }, Math.max(50, INITIAL_SPEED - Math.floor(score / 10) * SPEED_INCREMENT));
        } else {
            clearInterval(gameLoopRef.current);
        }
        return () => clearInterval(gameLoopRef.current);
    }, [isPlaying, gameOver, snake, score]);

    const moveSnake = () => {
        const newHead = {
            x: snake[0].x + directionRef.current.x,
            y: snake[0].y + directionRef.current.y,
        };

        if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
            endGame();
            return;
        }

        if (snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
            endGame();
            return;
        }

        const newSnake = [newHead, ...snake];

        if (newHead.x === food.x && newHead.y === food.y) {
            setScore(prev => prev + 10);
            generateFood(newSnake);
        } else {
            newSnake.pop();
        }

        setSnake(newSnake);
    };

    const generateFood = (currentSnake) => {
        let newFood;
        while (true) {
            newFood = {
                x: Math.floor(Math.random() * GRID_SIZE),
                y: Math.floor(Math.random() * GRID_SIZE),
            };
            if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
                break;
            }
        }
        setFood(newFood);
    };

    const endGame = () => {
        setGameOver(true);
        setIsPlaying(false);
        if (score > highScore) setHighScore(score);
    };

    const startGame = () => {
        setSnake([{ x: 10, y: 10 }]);
        setScore(0);
        setGameOver(false);
        setIsPlaying(true);
        directionRef.current = DIRECTIONS.RIGHT;
        setDirection(DIRECTIONS.RIGHT);
        setFood({ x: 15, y: 15 });
    };

    return (
        <div className="flex flex-col items-center justify-center max-w-2xl w-full mx-auto h-full px-4">
            <div className="w-full flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                        <Zap size={24} className="text-emerald-500" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-display font-bold text-white mb-1">CYBER SNAKE</h2>
                        <div className="flex items-center gap-4 text-xs font-medium tracking-wide">
                            <span className="text-zinc-400">SCORE <span className="text-emerald-400 text-sm ml-1">{score}</span></span>
                            <span className="text-zinc-400 flex items-center gap-1">
                                <Trophy size={12} className="text-yellow-500" /> BEST <span className="text-white text-sm ml-1">{highScore}</span>
                            </span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={onBack}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white"
                >
                    <ChevronLeft size={24} />
                </button>
            </div>

            <div className="relative p-1 bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
                <div
                    className="grid bg-[#09090b]/95 backdrop-blur-sm rounded-xl overflow-hidden relative"
                    style={{
                        gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
                        width: 'min(85vw, 500px)',
                        height: 'min(85vw, 500px)',
                    }}
                >
                    {/* Subtle Grid Lines */}
                    <div className="absolute inset-0 grid pointer-events-none opacity-20"
                        style={{
                            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
                            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
                        }}
                    >
                        {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
                            <div key={i} className="border-[0.5px] border-white/5" />
                        ))}
                    </div>

                    {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
                        const x = i % GRID_SIZE;
                        const y = Math.floor(i / GRID_SIZE);
                        // Snake Logic
                        const snakeIndex = snake.findIndex(s => s.x === x && s.y === y);
                        const isSnakeHead = snakeIndex === 0;
                        const isSnakeBody = snakeIndex > 0;
                        const isFood = food.x === x && food.y === y;

                        return (
                            <div key={i} className="w-full h-full relative z-10 flex items-center justify-center">
                                {isSnakeHead && (
                                    <motion.div
                                        layoutId="snake-head"
                                        className="w-[90%] h-[90%] bg-emerald-400 rounded-sm shadow-[0_0_15px_rgba(52,211,153,0.8)]"
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    />
                                )}
                                {isSnakeBody && (
                                    <div
                                        className="w-[85%] h-[85%] bg-emerald-500/60 rounded-sm shadow-[0_0_5px_rgba(16,185,129,0.4)]"
                                        style={{ opacity: 1 - (snakeIndex / snake.length) * 0.8 }}
                                    />
                                )}
                                {isFood && (
                                    <motion.div
                                        layoutId="food"
                                        className="w-[60%] h-[60%] bg-pink-500 rounded-full shadow-[0_0_15px_rgba(236,72,153,0.8)] animate-pulse"
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>

                {/* Overlay */}
                <AnimatePresence>
                    {(!isPlaying) && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-xl"
                        >
                            <div className="text-center p-8 bg-[#09090b] border border-white/10 rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-300">
                                {gameOver && (
                                    <h3 className="text-3xl font-display font-bold text-red-500 mb-4 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                                        CRASHED!
                                    </h3>
                                )}
                                <button
                                    onClick={startGame}
                                    className="group flex flex-col items-center gap-3"
                                >
                                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)] group-hover:scale-110 transition-transform duration-300">
                                        {gameOver ? <RotateCcw size={40} className="text-white" /> : <Play size={40} className="text-white ml-2" />}
                                    </div>
                                    <span className="text-sm font-bold text-white tracking-[0.2em] uppercase mt-2">
                                        {gameOver ? 'RETRY SYSTEM' : 'INITIATE'}
                                    </span>
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className="mt-8 flex gap-4 text-xs text-zinc-500 font-mono">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded border border-white/10 flex items-center justify-center text-[10px]">W</div>
                    <span>MOVE UP</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded border border-white/10 flex items-center justify-center text-[10px]">S</div>
                    <span>MOVE DOWN</span>
                </div>
                {/* Can add simplified controls display */}
            </div>
        </div>
    );
}
