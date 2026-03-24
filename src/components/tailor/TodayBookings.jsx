import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const bookings = [
    { time: '10:00 AM', customer: 'Rahul Verma', garment: 'Silk Kurta', address: 'Koramangala, 4th Block', distance: '1.2 km' },
    { time: '11:30 AM', customer: 'Priya Singh', garment: 'Salwar Suit', address: 'HSR Layout, Sector 3', distance: '2.5 km' },
    { time: '2:00 PM', customer: 'Amit Patel', garment: 'Formal Shirt', address: 'Indiranagar, 12th Main', distance: '3.0 km' },
    { time: '4:30 PM', customer: 'Neha Gupta', garment: 'Lehenga Blouse', address: 'Whitefield, Main Road', distance: '5.2 km' },
];

export default function TodayBookings() {
    return (
        <div className="space-y-2.5">
            {bookings.map((b, i) => (
                <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center gap-3">
                    <div className="bg-[#FFF3ED] text-[#FF6B35] rounded-xl px-2.5 py-2 text-center min-w-[64px]">
                        <p className="text-[10px] font-medium">{b.time.split(' ')[1]}</p>
                        <p className="text-sm font-bold">{b.time.split(' ')[0]}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900">{b.customer}</p>
                        <p className="text-xs text-gray-400">{b.garment}</p>
                        <div className="flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3 text-gray-300" />
                            <p className="text-[10px] text-gray-400 truncate">{b.address} · {b.distance}</p>
                        </div>
                    </div>
                    <button className="bg-[#EDFAF5] text-[#1A936F] text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1 shrink-0">
                        <Navigation className="w-3.5 h-3.5" /> Go
                    </button>
                </div>
            ))}
        </div>
    );
}