import React from 'react';
import { Package, Banknote, CheckCircle, Star } from 'lucide-react';

const stats = [
    { label: 'Total Orders', value: '312', icon: Package, color: '#FF6B35', bg: '#FFF3ED' },
    { label: 'Total Earned', value: '₹3.2L', icon: Banknote, color: '#1A936F', bg: '#EDFAF5' },
    { label: 'Completion', value: '98%', icon: CheckCircle, color: '#784BA0', bg: '#F3EDFF' },
    { label: 'Avg Rating', value: '4.9★', icon: Star, color: '#3B82F6', bg: '#EDF4FF' },
];

export default function QuickStats() {
    return (
        <div className="grid grid-cols-2 gap-3">
            {stats.map(s => (
                <div key={s.label} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ backgroundColor: s.bg }}>
                        <s.icon className="w-4 h-4" style={{ color: s.color }} />
                    </div>
                    <p className="text-xl font-bold text-gray-900">{s.value}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{s.label}</p>
                </div>
            ))}
        </div>
    );
}