import React from 'react';
import { Ruler } from 'lucide-react';

const fields = [
    { key: 'chest', label: 'Chest' },
    { key: 'waist', label: 'Waist' },
    { key: 'hip', label: 'Hip' },
    { key: 'shoulder', label: 'Shoulder' },
    { key: 'sleeve', label: 'Sleeve' },
    { key: 'inseam', label: 'Inseam' },
];

export default function MeasurementsCard({ measurements }) {
    const hasData = measurements && Object.values(measurements).some(v => v);

    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <Ruler className="w-4 h-4 text-[#FF6B35]" />
                <h3 className="text-sm font-bold text-gray-900">My Measurements</h3>
            </div>
            {hasData ? (
                <div className="grid grid-cols-3 gap-3">
                    {fields.map(f => (
                        <div key={f.key} className="text-center">
                            <p className="text-lg font-bold text-[#FF6B35]">{measurements[f.key] || '–'}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">{f.label}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-4">
                    <p className="text-sm text-gray-400">No measurements saved yet</p>
                    <p className="text-xs text-gray-300 mt-1">Tap Edit to add your measurements</p>
                </div>
            )}
        </div>
    );
}