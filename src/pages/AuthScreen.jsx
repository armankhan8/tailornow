// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../components/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { Scissors, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';

function createRecaptcha() {
    // Remove old container and recreate it
    const old = document.getElementById('recaptcha-container');
    if (old) old.innerHTML = '';
    const verifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => { },
    });
    return verifier;
}

export default function AuthScreen() {
    const navigate = useNavigate();
    const { setLoginRole } = useFirebaseAuth();
    const [step, setStep] = useState('phone');
    const [tab, setTab] = useState('customer');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [confirmationResult, setConfirmationResult] = useState(null);
    const otpRefs = useRef([]);

    useEffect(() => {
        // Init recaptcha on mount
        window._recaptchaVerifier = createRecaptcha();
        return () => {
            try { window._recaptchaVerifier?.clear(); } catch { }
            window._recaptchaVerifier = null;
        };
    }, []);

    const sendOTP = async () => {
        setError('');
        const cleaned = phone.replace(/\s/g, '');
        if (cleaned.length !== 10) {
            setError('Enter a valid 10-digit mobile number');
            return;
        }
        setLoading(true);
        try {
            // Ensure verifier is fresh
            if (!window._recaptchaVerifier) {
                window._recaptchaVerifier = createRecaptcha();
            }
            const fullPhone = '+91' + cleaned;
            const result = await signInWithPhoneNumber(auth, fullPhone, window._recaptchaVerifier);
            setConfirmationResult(result);
            setStep('otp');
        } catch (e) {
            // Reset verifier on any error
            try { window._recaptchaVerifier?.clear(); } catch { }
            window._recaptchaVerifier = null;
            setError(e.message?.includes('invalid-phone') ? 'Invalid phone number.' : 'Failed to send OTP. Try again.');
        }
        setLoading(false);
    };

    const verifyOTP = async () => {
        setError('');
        const code = otp.join('');
        if (code.length !== 6) { setError('Enter the 6-digit OTP'); return; }
        setLoading(true);
        try {
            // Save the chosen role BEFORE confirming so context knows which profile to load
            setLoginRole(tab);
            await confirmationResult.confirm(code);
            if (tab === 'customer') navigate('/CustomerHome');
            else navigate('/TailorDashboard');
        } catch (e) {
            setError('Invalid OTP. Please try again.');
        }
        setLoading(false);
    };

    const handleOtpChange = (val, idx) => {
        if (!/^\d*$/.test(val)) return;
        const newOtp = [...otp];
        newOtp[idx] = val.slice(-1);
        setOtp(newOtp);
        if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
    };

    const handleOtpKeyDown = (e, idx) => {
        if (e.key === 'Backspace' && !otp[idx] && idx > 0) otpRefs.current[idx - 1]?.focus();
    };

    const goBackToPhone = () => {
        setStep('phone');
        setOtp(['', '', '', '', '', '']);
        setError('');
        // Recreate recaptcha for resend
        try { window._recaptchaVerifier?.clear(); } catch { }
        window._recaptchaVerifier = createRecaptcha();
    };

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 pt-12 pb-8">
            <div id="recaptcha-container" />

            <div className="flex flex-col items-center mb-8">
                <div className="flex items-center gap-2 mb-1">
                    <Scissors className="w-7 h-7 text-[#FF6B35] -rotate-12" strokeWidth={2.5} />
                    <span className="text-3xl font-extrabold text-[#FF6B35]">StitchNow</span>
                </div>
                <p className="text-gray-400 text-sm">
                    {step === 'phone' ? 'Sign in to your account' : 'Verify your number'}
                </p>
            </div>

            <div className="flex bg-gray-100 rounded-full p-1 mb-8">
                {['customer', 'tailor'].map(t => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className="flex-1 py-2.5 rounded-full text-sm font-semibold transition-all"
                        style={{
                            backgroundColor: tab === t ? '#FF6B35' : 'transparent',
                            color: tab === t ? 'white' : '#9CA3AF'
                        }}
                    >
                        {t === 'customer' ? '👤 Customer' : '✂️ Tailor'}
                    </button>
                ))}
            </div>

            {step === 'phone' ? (
                <>
                    <p className="text-gray-700 font-semibold text-base mb-1">Enter Mobile Number</p>
                    <p className="text-gray-400 text-sm mb-5">New users will be registered automatically</p>

                    <div className="flex items-center border border-gray-200 rounded-2xl overflow-hidden mb-3 h-14">
                        <span className="px-4 text-sm text-gray-600 bg-gray-50 border-r border-gray-200 h-full flex items-center font-medium whitespace-nowrap">
                            🇮🇳 +91
                        </span>
                        <Input
                            type="tel"
                            placeholder="10-digit mobile number"
                            value={phone}
                            onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            className="border-0 focus-visible:ring-0 shadow-none text-base h-full"
                            onKeyDown={e => e.key === 'Enter' && sendOTP()}
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

                    <Button
                        onClick={sendOTP}
                        disabled={loading}
                        className="w-full h-14 rounded-full text-base font-semibold text-white mt-2"
                        style={{ backgroundColor: '#FF6B35' }}
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send OTP'}
                    </Button>

                    <div className="mt-4 text-center">
                        <p className="text-xs text-gray-400">
                            New user?{' '}
                            <button
                                onClick={() => navigate(`/RegisterScreen?type=${tab}`)}
                                className="text-[#FF6B35] font-semibold"
                            >
                                Register here
                            </button>
                        </p>
                    </div>
                </>
            ) : (
                <>
                    <button onClick={goBackToPhone} className="flex items-center gap-1 text-gray-400 text-sm mb-6">
                        <ArrowLeft className="w-4 h-4" /> +91 {phone}
                    </button>

                    <p className="text-gray-700 font-semibold text-base mb-2">Enter OTP</p>
                    <p className="text-gray-400 text-sm mb-6">Sent to +91 {phone}</p>

                    <div className="flex gap-3 justify-center mb-4">
                        {otp.map((digit, idx) => (
                            <input
                                key={idx}
                                ref={el => otpRefs.current[idx] = el}
                                type="tel"
                                maxLength={1}
                                value={digit}
                                onChange={e => handleOtpChange(e.target.value, idx)}
                                onKeyDown={e => handleOtpKeyDown(e, idx)}
                                className="w-12 h-14 text-center text-xl font-bold border-2 rounded-2xl outline-none transition-all"
                                style={{ borderColor: digit ? '#FF6B35' : '#E5E7EB', color: '#1F2937' }}
                            />
                        ))}
                    </div>

                    {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}

                    <Button
                        onClick={verifyOTP}
                        disabled={loading}
                        className="w-full h-14 rounded-full text-base font-semibold text-white mt-2"
                        style={{ backgroundColor: '#FF6B35' }}
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Continue'}
                    </Button>

                    <button onClick={goBackToPhone} className="w-full text-center text-sm text-[#FF6B35] font-medium mt-4">
                        Resend OTP
                    </button>
                </>
            )}
        </div>
    );
}