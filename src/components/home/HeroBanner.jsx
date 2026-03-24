import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scissors } from 'lucide-react';

export default function HeroBanner() {
    const navigate = useNavigate();
    return (
        <div
            className="rounded-2xl p-5 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #FF6B35 0%, #FF8F65 100%)' }}
        >
            <div className="relative z-10">
                <p className="text-white/80 text-xs font-medium mb-1">CUSTOM STITCHING</p>
                <h2 className="text-white text-xl font-bold mb-1">Book a Tailor Today</h2>
                <p className="text-white/70 text-sm mb-4">200+ tailors near you</p>
                <button
                    onClick={() => navigate('/BookTailor')}
                    className="bg-white text-[#FF6B35] text-sm font-semibold px-5 py-2.5 rounded-full"
                >
                    Book Now
                </button>
            </div>
            <Scissors className="absolute right-4 bottom-4 w-20 h-20 text-white/10 rotate-[-20deg]" strokeWidth={1.5} />
        </div>
    );
}