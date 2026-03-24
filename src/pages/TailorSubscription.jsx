import React from 'react';
import { ArrowLeft, Crown, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const features = [
    'Unlimited booking requests',
    'Priority listing in search',
    'Verified badge on profile',
    'Earnings analytics & reports',
    'Customer support priority',
    'Bulk order management',
];

export default function TailorSubscription() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white flex items-center gap-3 px-5 pt-12 pb-4">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Subscription Plan</h1>
            </div>

            <div className="px-5 mt-6 space-y-4">
                <div className="rounded-2xl p-6 text-white" style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8F65)' }}>
                    <div className="flex items-center gap-2 mb-1">
                        <Crown className="w-5 h-5" />
                        <span className="text-lg font-bold">Pro Plan</span>
                    </div>
                    <p className="text-3xl font-extrabold mt-2">₹999<span className="text-base font-normal text-white/70">/month</span></p>
                    <p className="text-white/70 text-xs mt-1">Current Plan</p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
                    <p className="text-sm font-bold text-gray-900">What's included:</p>
                    {features.map(f => (
                        <div key={f} className="flex items-center gap-2.5">
                            <div className="w-5 h-5 rounded-full bg-[#EDFAF5] flex items-center justify-center shrink-0">
                                <Check className="w-3 h-3 text-[#1A936F]" strokeWidth={3} />
                            </div>
                            <p className="text-sm text-gray-600">{f}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-gray-50 rounded-2xl p-4 text-center">
                    <p className="text-xs text-gray-400">For subscription changes, contact support at support@stitchnow.in</p>
                </div>
            </div>
        </div>
    );
}