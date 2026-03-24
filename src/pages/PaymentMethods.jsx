import React from 'react';
import { ArrowLeft, CreditCard, Smartphone, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const methods = [
    { icon: Smartphone, label: 'UPI', sub: 'Pay via any UPI app', color: '#1A936F', bg: '#EDFAF5' },
    { icon: CreditCard, label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay', color: '#3B82F6', bg: '#EDF4FF' },
    { icon: Building2, label: 'Net Banking', sub: 'All major banks supported', color: '#784BA0', bg: '#F3EDFF' },
];

export default function PaymentMethods() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex items-center gap-3 px-5 pt-12 pb-4 bg-white">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Payment Methods</h1>
            </div>

            <div className="px-5 mt-4 space-y-3">
                <p className="text-xs text-gray-400 mb-2">All payments are collected after delivery. Choose your preferred method:</p>
                {methods.map(m => (
                    <div key={m.label} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: m.bg }}>
                            <m.icon className="w-5 h-5" style={{ color: m.color }} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900">{m.label}</p>
                            <p className="text-xs text-gray-400">{m.sub}</p>
                        </div>
                    </div>
                ))}
                <div className="bg-orange-50 rounded-2xl p-4 text-center">
                    <p className="text-xs text-[#FF6B35] font-medium">💡 Pay only after your garment is delivered and you're satisfied!</p>
                </div>
            </div>
        </div>
    );
}