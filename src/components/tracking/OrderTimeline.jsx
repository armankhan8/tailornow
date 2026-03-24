import React from 'react';
import { Check } from 'lucide-react';

const steps = [
    { title: 'Booking Confirmed', desc: 'Your tailor visit is confirmed', time: 'Mar 12, 10:00 AM', done: true },
    { title: 'Measurements Taken', desc: 'Tailor visited and recorded measurements', time: 'Mar 12, 11:30 AM', done: true },
    { title: 'Stitching In Progress', desc: 'Your garment is being crafted', time: 'Mar 13, 9:00 AM', current: true },
    { title: 'Quality Check', desc: 'Final inspection before delivery', time: '', done: false },
    { title: 'Out for Delivery', desc: 'On the way to your address', time: '', done: false },
    { title: 'Delivered', desc: 'Enjoy your custom garment!', time: '', done: false },
];

export default function OrderTimeline() {
    return (
        <div className="space-y-0">
            {steps.map((step, i) => {
                const isLast = i === steps.length - 1;
                return (
                    <div key={i} className="flex gap-3">
                        {/* Line + Circle */}
                        <div className="flex flex-col items-center">
                            <div
                                className="w-7 h-7 rounded-full flex items-center justify-center border-2 shrink-0"
                                style={{
                                    borderColor: step.done ? '#1A936F' : step.current ? '#FF6B35' : '#E5E7EB',
                                    backgroundColor: step.done ? '#1A936F' : step.current ? '#FF6B35' : 'white',
                                }}
                            >
                                {step.done && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                                {step.current && <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />}
                            </div>
                            {!isLast && (
                                <div
                                    className="w-0.5 flex-1 min-h-[40px]"
                                    style={{ backgroundColor: step.done ? '#1A936F' : '#E5E7EB' }}
                                />
                            )}
                        </div>

                        {/* Content */}
                        <div className="pb-6">
                            <p className={`text-sm font-semibold ${step.current ? 'text-[#FF6B35]' : step.done ? 'text-gray-900' : 'text-gray-400'}`}>
                                {step.title}
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
                            {step.time && <p className="text-[10px] text-gray-300 mt-1">{step.time}</p>}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}