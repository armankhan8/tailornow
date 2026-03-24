import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, MessageCircle, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const faqs = [
    { q: 'How does StitchNow work?', a: 'Book a certified tailor to visit your home, take measurements, and stitch your custom garment. Delivered in 3-5 days.' },
    { q: 'How much does it cost?', a: 'Prices start from ₹199 for alterations. Custom stitching varies by garment type. The tailor visit is FREE.' },
    { q: 'What if I am not satisfied?', a: 'We offer free alterations if the fit is not perfect. Contact support within 7 days of delivery.' },
    { q: 'How do I pay?', a: 'You pay only after your garment is delivered and you are happy with it. We accept UPI, cards, and net banking.' },
    { q: 'Can I cancel my booking?', a: 'Yes, you can cancel up to 2 hours before the scheduled visit without any charge.' },
];

export default function HelpSupport() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(null);

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex items-center gap-3 px-5 pt-12 pb-4 bg-white">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Help & Support</h1>
            </div>

            <div className="px-5 mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2">
                        <MessageCircle className="w-8 h-8 text-[#FF6B35]" />
                        <p className="text-sm font-semibold text-gray-800">Chat with Us</p>
                        <p className="text-xs text-gray-400 text-center">Avg response in 5 mins</p>
                    </div>
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-col items-center gap-2">
                        <Phone className="w-8 h-8 text-[#1A936F]" />
                        <p className="text-sm font-semibold text-gray-800">Call Support</p>
                        <p className="text-xs text-gray-400 text-center">9 AM – 9 PM daily</p>
                    </div>
                </div>

                <div>
                    <h3 className="text-sm font-bold text-gray-700 mb-2">Frequently Asked Questions</h3>
                    <div className="space-y-2">
                        {faqs.map((f, i) => (
                            <div key={i} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                                <button
                                    onClick={() => setOpen(open === i ? null : i)}
                                    className="w-full flex items-center justify-between p-4 text-left"
                                >
                                    <p className="text-sm font-semibold text-gray-800 pr-4">{f.q}</p>
                                    {open === i ? <ChevronUp className="w-4 h-4 text-gray-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />}
                                </button>
                                {open === i && <p className="text-xs text-gray-500 px-4 pb-4 leading-relaxed">{f.a}</p>}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}