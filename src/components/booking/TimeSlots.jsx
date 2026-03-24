import React from 'react';

const slots = [
    '9:00 AM', '10:00 AM', '11:00 AM',
    '12:00 PM', '1:00 PM', '2:00 PM',
    '3:00 PM', '4:00 PM', '5:00 PM',
    '6:00 PM',
];

export default function TimeSlots({ selected, onSelect, unavailableSlots = [] }) {
    return (
        <div className="grid grid-cols-3 gap-2.5">
            {slots.map(slot => {
                const isUnavail = unavailableSlots.includes(slot);
                const isActive = selected === slot;
                return (
                    <button
                        key={slot}
                        disabled={isUnavail}
                        onClick={() => !isUnavail && onSelect(slot)}
                        className="py-3 rounded-xl border text-sm font-medium transition-all relative"
                        style={{
                            backgroundColor: isActive ? '#FF6B35' : isUnavail ? '#F9FAFB' : 'white',
                            borderColor: isActive ? '#FF6B35' : '#E5E7EB',
                            color: isActive ? 'white' : isUnavail ? '#D1D5DB' : '#374151',
                        }}
                    >
                        {slot}
                        {isUnavail && (
                            <span className="absolute bottom-1 left-0 right-0 text-center text-[8px] text-gray-300">Booked</span>
                        )}
                    </button>
                );
            })}
        </div>
    );
}