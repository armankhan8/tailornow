import React from 'react';
import { Crown, Star } from 'lucide-react';

export default function LoyaltyCard({ points = 0 }) {
    if (points === 0) {
        return (
            <div className="rounded-2xl p-5 bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-5 h-5 text-gray-300" />
                    <span className="text-sm font-semibold text-gray-400">Loyalty Points</span>
                </div>
                <p className="text-2xl font-extrabold text-gray-300">0 pts</p>
                <p className="text-gray-400 text-xs mt-1">Place your first order to start earning points!</p>
            </div>
        );
    }

    const discount = Math.floor(points / 10);
    const tier = points >= 5000 ? 'Gold' : points >= 2000 ? 'Silver' : 'Bronze';
    const nextTierPoints = tier === 'Bronze' ? 2000 : tier === 'Silver' ? 5000 : 10000;
    const progress = Math.min((points / nextTierPoints) * 100, 100);
    const nextTier = tier === 'Bronze' ? 'Silver' : tier === 'Silver' ? 'Gold' : 'Platinum';

    return (
        <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #784BA0 0%, #9B6FC0 100%)' }}>
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5" />
                    <span className="text-sm font-semibold">Loyalty Points</span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/20 font-medium">{tier}</span>
            </div>
            <p className="text-3xl font-extrabold">{points.toLocaleString()}</p>
            <p className="text-white/60 text-xs mt-0.5">= ₹{discount} discount on next order</p>
            <div className="mt-3">
                <div className="flex justify-between text-[10px] text-white/50 mb-1">
                    <span>{tier}</span><span>{nextTier}</span>
                </div>
                <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full transition-all" style={{ width: `${progress}%` }} />
                </div>
            </div>
        </div>
    );
}