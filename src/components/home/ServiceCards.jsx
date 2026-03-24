import React from 'react';
import { useNavigate } from 'react-router-dom';

const services = [
    { name: "Men's Wear", emoji: '👔', price: '₹499' },
    { name: "Women's Wear", emoji: '👗', price: '₹599' },
    { name: 'Wedding Special', emoji: '💍', price: '₹2,999' },
    { name: 'Kids Wear', emoji: '👶', price: '₹349' },
    { name: 'Corporate', emoji: '💼', price: '₹799' },
    { name: 'Alterations', emoji: '✂️', price: '₹199' },
];

export default function ServiceCards() {
    const navigate = useNavigate();
    return (
        <div className="flex gap-3 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
            {services.map(s => (
                <button 
                    key={s.name} 
                    onClick={() => navigate(`/BookTailor?service=${encodeURIComponent(s.name)}&price=${encodeURIComponent(s.price)}`)}
                    className="min-w-[120px] bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2 hover:border-[#FF6B35] transition-colors"
                >
                    <span className="text-3xl">{s.emoji}</span>
                    <p className="text-xs font-semibold text-gray-800 text-center">{s.name}</p>
                    <p className="text-[10px] text-gray-400">from {s.price}</p>
                </button>
            ))}
        </div>
    );
}