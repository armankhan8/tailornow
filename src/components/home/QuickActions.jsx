import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarPlus, ShirtIcon, Package, Ruler } from 'lucide-react';

const actions = [
    { label: 'Book Visit', icon: CalendarPlus, color: '#FF6B35', bg: '#FFF3ED', path: '/BookTailor' },
    { label: 'Collections', icon: ShirtIcon, color: '#784BA0', bg: '#F3EDFF', path: '/Collections' },
    { label: 'My Orders', icon: Package, color: '#1A936F', bg: '#EDFAF5', path: '/OrderTracking' },
    { label: 'Measures', icon: Ruler, color: '#3B82F6', bg: '#EDF4FF', path: '/CustomerProfile' },
];

export default function QuickActions() {
    const navigate = useNavigate();
    return (
        <div className="grid grid-cols-4 gap-3">
            {actions.map(a => (
                <button key={a.label} onClick={() => navigate(a.path)} className="flex flex-col items-center gap-2">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: a.bg }}>
                        <a.icon className="w-6 h-6" style={{ color: a.color }} />
                    </div>
                    <span className="text-xs font-medium text-gray-600">{a.label}</span>
                </button>
            ))}
        </div>
    );
}