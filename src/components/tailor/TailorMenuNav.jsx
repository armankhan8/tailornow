import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Banknote, Calendar, Crown, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

const items = [
    { label: 'Earnings & Payouts', sub: 'View payment history', icon: Banknote, color: '#1A936F', path: '/TailorEarnings' },
    { label: 'Availability Calendar', sub: 'Set your working days', icon: Calendar, color: '#784BA0', path: '/TailorAvailability' },
    { label: 'Subscription Plan', sub: 'Pro — ₹999/month', icon: Crown, color: '#FF6B35', path: '/TailorSubscription' },
    { label: 'Help & Support', sub: 'FAQs & contact', icon: HelpCircle, color: '#3B82F6', path: '/HelpSupport' },
    { label: 'Sign Out', sub: '', icon: LogOut, color: '#EF4444', path: null },
];

export default function TailorMenuNav({ onLogout }) {
    const navigate = useNavigate();
    const handleClick = (item) => {
        if (item.label === 'Sign Out') { if (onLogout) onLogout(); }
        else if (item.path) navigate(item.path);
    };

    return (
        <div className="space-y-1.5">
            {items.map(item => (
                <button
                    key={item.label}
                    onClick={() => handleClick(item)}
                    className="w-full flex items-center gap-3 bg-white border border-gray-100 rounded-2xl p-4 shadow-sm text-left"
                >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${item.color}15` }}>
                        <item.icon className="w-5 h-5" style={{ color: item.color }} />
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                        {item.sub && <p className="text-[10px] text-gray-400">{item.sub}</p>}
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300" />
                </button>
            ))}
        </div>
    );
}