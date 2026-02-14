import React from 'react';
import { motion } from 'framer-motion';
import { Sword, Users, Coins } from 'lucide-react';
import { cn } from '../utils/cn';

export default function GameCard({ title, description, preview: PreviewComponent, players, entryFee, prizePool, onClick }) {
    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="group relative bg-[#121214] border border-white/5 rounded-2xl overflow-hidden cursor-pointer flex flex-col h-full hover:border-purple-500/50 transition-colors"
            onClick={onClick}
        >
            {/* Header / Stats Overlay */}
            <div className="absolute top-3 left-3 right-3 z-20 flex justify-between items-start pointer-events-none">
                <div className="px-2 py-1 rounded-md bg-black/80 backdrop-blur-sm border border-white/10 flex items-center gap-1.5">
                    <Users size={12} className="text-zinc-400" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase">{players}</span>
                </div>
                <div className="px-2 py-1 rounded-md bg-purple-600/90 backdrop-blur-sm border border-purple-400/30 flex items-center gap-1 shadow-[0_0_10px_rgba(147,51,234,0.4)]">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">LIVE</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                </div>
            </div>

            {/* Preview Area */}
            <div className="aspect-[4/3] relative overflow-hidden bg-zinc-900">
                {/* Dynamic Code Preview */}
                <div className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
                    {PreviewComponent && <PreviewComponent />}
                </div>

                {/* Gradient Overlay for Text Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-transparent to-transparent z-10" />
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col relative z-20 -mt-10">
                <h3 className="text-xl font-black italic transform -skew-x-6 text-white mb-1 tracking-wide group-hover:text-purple-400 transition-colors">{title}</h3>
                <p className="text-xs text-zinc-500 mb-4 line-clamp-2">{description}</p>

                <div className="mt-auto bg-white/5 rounded-xl p-3 border border-white/5 flex items-center justify-between group-hover:bg-white/10 transition-colors">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-zinc-500 font-bold uppercase">Prize Pool</span>
                        <div className="flex items-center gap-1 text-yellow-500 font-bold">
                            <Coins size={14} className="fill-yellow-500" />
                            <span>{prizePool}</span>
                        </div>
                    </div>

                    <div className="h-8 w-px bg-white/10" />

                    <button className="px-4 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold rounded-lg uppercase tracking-wider flex items-center gap-2 transition-transform transform active:scale-95 shadow-[0_0_15px_rgba(147,51,234,0.4)]">
                        {entryFee === 'FREE' ? 'PLAY' : <>{entryFee} <Coins size={10} /></>}
                    </button>
                </div>
            </div>
        </motion.div>
    );
}
