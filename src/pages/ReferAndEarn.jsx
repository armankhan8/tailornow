import React, { useState } from 'react';
import { ArrowLeft, Gift, Copy, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';

export default function ReferAndEarn() {
    const navigate = useNavigate();
    const { customerProfile } = useFirebaseAuth();
    const [copied, setCopied] = useState(false);

    const code = `STITCH${(customerProfile?.phone || '0000').slice(-4).toUpperCase()}`;

    const copy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex items-center gap-3 px-5 pt-12 pb-4 bg-white">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Refer & Earn</h1>
            </div>

            <div className="px-5 mt-6 space-y-4">
                <div className="rounded-2xl p-6 text-white text-center" style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8F65)' }}>
                    <Gift className="w-12 h-12 mx-auto mb-3" />
                    <h2 className="text-xl font-bold mb-1">Invite Friends & Earn</h2>
                    <p className="text-white/70 text-sm">Get ₹100 for every friend who places their first order</p>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                    <p className="text-xs text-gray-400 mb-2 text-center">Your Referral Code</p>
                    <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                        <span className="text-lg font-bold text-gray-900 tracking-widest">{code}</span>
                        <button onClick={copy} className="flex items-center gap-1 text-[#FF6B35] text-sm font-semibold">
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                            {copied ? 'Copied!' : 'Copy'}
                        </button>
                    </div>
                </div>

                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
                    <h3 className="text-sm font-bold text-gray-900">How it works</h3>
                    {[
                        ['1', 'Share your code with friends'],
                        ['2', 'Friend signs up & places first order'],
                        ['3', 'You both get ₹100 loyalty points'],
                    ].map(([n, t]) => (
                        <div key={n} className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-full bg-orange-50 text-[#FF6B35] text-xs font-bold flex items-center justify-center shrink-0">{n}</span>
                            <p className="text-sm text-gray-600">{t}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}