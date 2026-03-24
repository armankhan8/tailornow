import React from 'react';
import { format, addDays } from 'date-fns';

export default function DateSelector({ selected, onSelect }) {
    // Show next 30 days
    const dates = Array.from({ length: 30 }, (_, i) => addDays(new Date(), i));

    return (
        <div className="flex gap-2.5 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
            {dates.map(d => {
                const isActive = selected && format(selected, 'yyyy-MM-dd') === format(d, 'yyyy-MM-dd');
                return (
                    <button
                        key={d.toISOString()}
                        onClick={() => onSelect(d)}
                        className="flex flex-col items-center min-w-[52px] py-3 px-2 rounded-2xl border transition-all"
                        style={{
                            backgroundColor: isActive ? '#FF6B35' : 'white',
                            borderColor: isActive ? '#FF6B35' : '#E5E7EB',
                        }}
                    >
                        <span className="text-[10px] font-medium" style={{ color: isActive ? 'rgba(255,255,255,0.7)' : '#9CA3AF' }}>
                            {format(d, 'EEE')}
                        </span>
                        <span className="text-lg font-bold mt-0.5" style={{ color: isActive ? 'white' : '#1F2937' }}>
                            {format(d, 'd')}
                        </span>
                        <span className="text-[9px] mt-0.5" style={{ color: isActive ? 'rgba(255,255,255,0.6)' : '#9CA3AF' }}>
                            {format(d, 'MMM')}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}