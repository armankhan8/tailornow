import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

const categories = ['All', "Men's", "Women's", 'Wedding', 'Kids', 'Corporate', 'Alterations'];

const collections = [
    // Men's
    { name: 'Kurta & Kurta Set', category: "Men's", price: '₹799', emoji: '🥻', gradient: 'from-orange-100 to-amber-50' },
    { name: 'Sherwani', category: "Men's", price: '₹4,999', emoji: '👑', gradient: 'from-yellow-100 to-amber-50' },
    { name: 'Formal Suit & Blazer', category: "Men's", price: '₹3,499', emoji: '🤵', gradient: 'from-slate-100 to-gray-50' },
    { name: 'Casual Shirt', category: "Men's", price: '₹499', emoji: '👕', gradient: 'from-blue-100 to-sky-50' },
    { name: 'Trousers & Pants', category: "Men's", price: '₹799', emoji: '👖', gradient: 'from-gray-100 to-slate-50' },
    { name: 'Nehru Jacket', category: "Men's", price: '₹1,299', emoji: '🧥', gradient: 'from-green-100 to-emerald-50' },
    { name: 'Pathani Suit', category: "Men's", price: '₹1,499', emoji: '🕌', gradient: 'from-teal-100 to-cyan-50' },

    // Women's
    { name: 'Salwar Kameez', category: "Women's", price: '₹1,299', emoji: '👘', gradient: 'from-pink-100 to-rose-50' },
    { name: 'Saree Blouse', category: "Women's", price: '₹599', emoji: '✨', gradient: 'from-red-100 to-rose-50' },
    { name: 'Lehenga Blouse', category: "Women's", price: '₹899', emoji: '💃', gradient: 'from-purple-100 to-violet-50' },
    { name: 'Kurti', category: "Women's", price: '₹499', emoji: '👗', gradient: 'from-fuchsia-100 to-pink-50' },
    { name: 'Anarkali Suit', category: "Women's", price: '₹1,899', emoji: '🌸', gradient: 'from-rose-100 to-pink-50' },
    { name: 'Palazzo Set', category: "Women's", price: '₹1,499', emoji: '🎀', gradient: 'from-violet-100 to-purple-50' },
    { name: 'Western Dress & Skirt', category: "Women's", price: '₹1,199', emoji: '👠', gradient: 'from-indigo-100 to-blue-50' },

    // Wedding
    { name: 'Bridal Lehenga', category: 'Wedding', price: '₹12,999', emoji: '👰', gradient: 'from-red-100 to-rose-50' },
    { name: 'Sherwani (Groom)', category: 'Wedding', price: '₹8,999', emoji: '🤵', gradient: 'from-yellow-100 to-amber-50' },
    { name: 'Bridal Blouse', category: 'Wedding', price: '₹1,999', emoji: '💍', gradient: 'from-pink-100 to-fuchsia-50' },
    { name: 'Sangeet Outfit', category: 'Wedding', price: '₹4,999', emoji: '🎶', gradient: 'from-purple-100 to-violet-50' },
    { name: 'Mehendi Outfit', category: 'Wedding', price: '₹3,499', emoji: '🌿', gradient: 'from-green-100 to-emerald-50' },
    { name: 'Dulhan Salwar', category: 'Wedding', price: '₹5,999', emoji: '🌹', gradient: 'from-rose-100 to-red-50' },
    { name: 'Kids Wedding Wear', category: 'Wedding', price: '₹1,299', emoji: '👶', gradient: 'from-amber-100 to-yellow-50' },

    // Kids
    { name: 'School Uniform', category: 'Kids', price: '₹499', emoji: '🎒', gradient: 'from-blue-100 to-sky-50' },
    { name: 'Kids Kurta Set', category: 'Kids', price: '₹599', emoji: '👦', gradient: 'from-orange-100 to-amber-50' },
    { name: 'Kids Frock & Dress', category: 'Kids', price: '₹399', emoji: '👧', gradient: 'from-pink-100 to-rose-50' },
    { name: 'Kids Ethnic Wear', category: 'Kids', price: '₹699', emoji: '🌟', gradient: 'from-yellow-100 to-lime-50' },
    { name: 'Kids Casual Wear', category: 'Kids', price: '₹349', emoji: '🧸', gradient: 'from-green-100 to-teal-50' },

    // Corporate
    { name: 'Office Uniform', category: 'Corporate', price: '₹899', emoji: '💼', gradient: 'from-indigo-100 to-blue-50' },
    { name: 'Hotel & Restaurant Uniform', category: 'Corporate', price: '₹1,199', emoji: '🍽️', gradient: 'from-amber-100 to-yellow-50' },
    { name: 'School & College Uniform', category: 'Corporate', price: '₹599', emoji: '🏫', gradient: 'from-sky-100 to-blue-50' },
    { name: 'Security Guard Uniform', category: 'Corporate', price: '₹1,499', emoji: '🛡️', gradient: 'from-gray-100 to-slate-50' },
    { name: 'Bulk Team Wear', category: 'Corporate', price: '₹499/pc', emoji: '👔', gradient: 'from-teal-100 to-cyan-50' },

    // Alterations
    { name: 'Fitting Adjustment', category: 'Alterations', price: '₹199', emoji: '📐', gradient: 'from-orange-100 to-amber-50' },
    { name: 'Hemming', category: 'Alterations', price: '₹99', emoji: '✂️', gradient: 'from-gray-100 to-slate-50' },
    { name: 'Zipper Repair', category: 'Alterations', price: '₹149', emoji: '🔧', gradient: 'from-blue-100 to-sky-50' },
    { name: 'Sleeve Shortening', category: 'Alterations', price: '₹149', emoji: '📏', gradient: 'from-green-100 to-emerald-50' },
    { name: 'Size Reduction/Expansion', category: 'Alterations', price: '₹299', emoji: '↔️', gradient: 'from-purple-100 to-violet-50' },
];

export default function Collections() {
    const [active, setActive] = useState('All');
    const [search, setSearch] = useState('');
    const navigate = useNavigate();

    const filtered = collections.filter(c => {
        const matchCat = active === 'All' || c.category === active;
        const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    });

    const handleBook = (item) => {
        navigate(`/BookTailor?service=${encodeURIComponent(item.name)}&price=${encodeURIComponent(item.price)}`);
    };

    return (
        <div className="min-h-screen bg-white pb-24">
            <div className="px-5 pt-12 pb-4">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Explore Collections</h1>

                <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 mb-4">
                    <Search className="w-4 h-4 text-gray-400" />
                    <input
                        placeholder="Search garments, services..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="bg-transparent text-sm flex-1 outline-none placeholder-gray-400"
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
                    {categories.map(c => (
                        <button
                            key={c}
                            onClick={() => setActive(c)}
                            className="px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all"
                            style={{
                                backgroundColor: active === c ? '#FF6B35' : 'white',
                                color: active === c ? 'white' : '#6B7280',
                                border: `1px solid ${active === c ? '#FF6B35' : '#E5E7EB'}`,
                            }}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-5 grid grid-cols-2 gap-3">
                {filtered.length === 0 ? (
                    <div className="col-span-2 text-center py-12 text-gray-400 text-sm">No items found</div>
                ) : filtered.map(c => (
                    <div
                        key={c.name}
                        className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm cursor-pointer active:scale-95 transition-transform"
                        onClick={() => handleBook(c)}
                    >
                        <div className={`h-28 bg-gradient-to-br ${c.gradient} flex items-center justify-center`}>
                            <span className="text-5xl">{c.emoji}</span>
                        </div>
                        <div className="p-3">
                            <p className="text-sm font-bold text-gray-900 leading-tight">{c.name}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{c.category}</p>
                            <div className="flex items-center justify-between mt-1.5">
                                <p className="text-sm font-bold text-[#FF6B35]">{c.price}</p>
                                <div className="w-6 h-6 rounded-full bg-[#FF6B35] flex items-center justify-center">
                                    <ArrowRight className="w-3 h-3 text-white" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <BottomNav variant="customer" />
        </div>
    );
}