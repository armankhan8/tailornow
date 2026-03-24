import React from 'react';
import { Star } from 'lucide-react';

const bars = [
    { stars: 5, pct: 88 },
    { stars: 4, pct: 9 },
    { stars: 3, pct: 2 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
];

export default function RatingCard() {
    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            <div className="flex gap-6">
                {/* Left */}
                <div className="flex flex-col items-center justify-center min-w-[80px]">
                    <p className="text-4xl font-extrabold text-[#FF6B35]">4.9</p>
                    <div className="flex gap-0.5 mt-1">
                        {[1, 2, 3, 4, 5].map(i => (
                            <Star key={i} className="w-3.5 h-3.5 fill-[#FF6B35] text-[#FF6B35]" />
                        ))}
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">312 reviews</p>
                </div>

                {/* Right - bars */}
                <div className="flex-1 space-y-1.5">
                    {bars.map(b => (
                        <div key={b.stars} className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-400 w-4 text-right">{b.stars}★</span>
                            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full bg-[#FF6B35] rounded-full" style={{ width: `${b.pct}%` }} />
                            </div>
                            <span className="text-[10px] text-gray-400 w-8">{b.pct}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}