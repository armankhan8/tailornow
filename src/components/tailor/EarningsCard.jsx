import React from 'react';
import { TrendingUp, Star, ListChecks } from 'lucide-react';

export default function EarningsCard() {
    return (
        <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #1A936F 0%, #2BB892 100%)' }}>
            <p className="text-white/60 text-xs font-medium">THIS MONTH</p>
            <p className="text-3xl font-extrabold mt-1">₹42,800</p>
            <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3.5 h-3.5 text-white/60" />
                <span className="text-xs text-white/60">+12% from last month</span>
            </div>

            <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/20">
                <div className="text-center">
                    <p className="text-lg font-bold">24</p>
                    <p className="text-[10px] text-white/50">Orders Done</p>
                </div>
                <div className="text-center">
                    <div className="flex items-center justify-center gap-1">
                        <p className="text-lg font-bold">4.9</p>
                        <Star className="w-3.5 h-3.5 fill-white text-white" />
                    </div>
                    <p className="text-[10px] text-white/50">Avg Rating</p>
                </div>
                <div className="text-center">
                    <p className="text-lg font-bold">3</p>
                    <p className="text-[10px] text-white/50">Today's Left</p>
                </div>
            </div>
        </div>
    );
}