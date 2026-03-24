// @ts-nocheck
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { auth } from '../components/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import { Scissors, ArrowLeft, Loader2, Upload, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { db, storage } from '../components/firebase';
import { collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';

function createRecaptcha() {
    const old = document.getElementById('reg-recaptcha-container');
    if (old) old.innerHTML = '';
    return new RecaptchaVerifier(auth, 'reg-recaptcha-container', {
        size: 'invisible',
        callback: () => { },
    });
}

const TAILOR_ENTITY = 'Tailor';

export default function RegisterScreen() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const { setLoginRole } = useFirebaseAuth();
    const defaultTab = searchParams.get('type') === 'tailor' ? 'tailor' : 'customer';

    const [tab, setTab] = useState(defaultTab);
    const [step, setStep] = useState('form'); // 'form' | 'otp' | 'done'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const otpRefs = useRef([]);

    // Customer fields
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');

    // Tailor extra fields
    const [experience, setExperience] = useState('');
    const [shopName, setShopName] = useState('');
    const [shopAddress, setShopAddress] = useState('');
    const [genderPref, setGenderPref] = useState('Both');
    const [aadhaarFile, setAadhaarFile] = useState(null);
    const [aadhaarPreview, setAadhaarPreview] = useState('');

    useEffect(() => {
        window._regRecaptcha = createRecaptcha();
        return () => {
            try { window._regRecaptcha?.clear(); } catch { }
            window._regRecaptcha = null;
        };
    }, []);

    const handleAadhaarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setAadhaarFile(file);
        setAadhaarPreview(URL.createObjectURL(file));
    };

    const validateForm = () => {
        if (!fullName.trim()) return 'Please enter your full name';
        if (phone.length !== 10) return 'Enter a valid 10-digit phone number';
        if (!email.trim() || !email.includes('@')) return 'Enter a valid email address';
        if (tab === 'tailor' && !aadhaarFile) return 'Please upload your Aadhaar card photo';
        if (tab === 'tailor' && !experience) return 'Please enter your years of experience';
        return null;
    };

    const sendOTP = async () => {
        const err = validateForm();
        if (err) { setError(err); return; }
        setError('');
        setLoading(true);
        try {
            if (!window._regRecaptcha) window._regRecaptcha = createRecaptcha();
            const result = await signInWithPhoneNumber(auth, '+91' + phone, window._regRecaptcha);
            setConfirmationResult(result);
            setStep('otp');
        } catch (e) {
            console.error('OTP send error:', e);
            try { window._regRecaptcha?.clear(); } catch { }
            window._regRecaptcha = null;
            // Show the real Firebase error message
            const msg = e?.message || '';
            if (msg.includes('billing')) setError('Firebase billing not enabled. Please upgrade to Blaze plan.');
            else if (msg.includes('invalid-phone') || msg.includes('invalid-argument')) setError('Invalid phone number format.');
            else if (msg.includes('too-many-requests') || msg.includes('quota')) setError('Too many attempts. Please wait and try again.');
            else if (msg.includes('app-not-authorized') || msg.includes('unauthorized-domain')) setError('Domain not authorized in Firebase. Check Firebase Console → Auth → Authorized domains.');
            else setError('Error: ' + (msg || 'Unknown error. Check console for details.'));
        }
        setLoading(false);
    };

    const verifyAndRegister = async () => {
        setError('');
        const code = otp.join('');
        if (code.length !== 6) { setError('Enter the 6-digit OTP'); return; }
        setLoading(true);
        try {
            await confirmationResult.confirm(code);

            if (tab === 'customer') {
                // Check if already registered
                const q = query(collection(db, 'customers'), where('phone', '==', phone));
                const snap = await getDocs(q);
                if (snap.empty) {
                    await addDoc(collection(db, 'customers'), {
                        phone,
                        full_name: fullName,
                        email,
                        city: '',
                        loyalty_points: 0,
                    });
                }
                setLoginRole('customer');
                setStep('done');
                setTimeout(() => navigate('/CustomerHome'), 1500);
            } else {
                // Upload aadhaar if provided
                let aadhaarUrl = '';
                if (aadhaarFile) {
                    const storageRef = ref(storage, `aadhaar/${phone}_${Date.now()}`);
                    const uploadResult = await uploadBytes(storageRef, aadhaarFile);
                    aadhaarUrl = await getDownloadURL(uploadResult.ref);
                }
                // Save to Tailor entity
                const q = query(collection(db, 'tailors'), where('phone', '==', phone));
                const snap = await getDocs(q);
                if (snap.empty) {
                    await addDoc(collection(db, 'tailors'), {
                        phone,
                        full_name: fullName,
                        email,
                        shop_name: shopName,
                        shop_address: shopAddress,
                        city: shopAddress,
                        experience_years: experience,
                        gender_preference: genderPref,
                        aadhaar_url: aadhaarUrl,
                        status: 'pending',
                        available: false,
                    });
                }
                setLoginRole('tailor');
                setStep('done');
                // Don't redirect tailor — they're pending verification
            }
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

    if (step === 'done') {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
                <div id="reg-recaptcha-container" />
                <CheckCircle className="w-20 h-20 text-[#1A936F] mb-4" />
                {tab === 'customer' ? (
                    <>
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome aboard! 🎉</h2>
                        <p className="text-gray-400 text-center text-sm">Your account is ready. Redirecting...</p>
                    </>
                ) : (
                    <>
                        <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">Registration Submitted!</h2>
                        <div className="bg-amber-50 rounded-2xl p-4 text-center mt-2 mx-4">
                            <p className="text-amber-700 font-semibold text-sm mb-1">⏳ Pending Verification</p>
                            <p className="text-amber-600 text-xs leading-relaxed">
                                Our team will verify your documents via video call or document review. You'll receive an SMS once your account is approved and ready to use.
                            </p>
                        </div>
                        <button onClick={() => navigate('/AuthScreen')} className="mt-6 text-[#FF6B35] font-semibold text-sm">
                            Back to Login
                        </button>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 pt-12 pb-8">
            <div id="reg-recaptcha-container" />

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <button onClick={() => step === 'otp' ? setStep('form') : navigate('/AuthScreen')} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <div>
                    <div className="flex items-center gap-2">
                        <Scissors className="w-6 h-6 text-[#FF6B35] -rotate-12" strokeWidth={2.5} />
                        <span className="text-2xl font-extrabold text-[#FF6B35]">StitchNow</span>
                    </div>
                    <p className="text-gray-400 text-xs mt-0.5">
                        {step === 'otp' ? 'Verify your phone number' : 'Create your account'}
                    </p>
                </div>
            </div>

            {/* Role Tabs */}
            <div className="flex bg-gray-100 rounded-full p-1 mb-6">
                {['customer', 'tailor'].map(t => (
                    <button
                        key={t}
                        onClick={() => { setTab(t); setError(''); }}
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

            {step === 'form' ? (
                <div className="space-y-3 overflow-y-auto flex-1">
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Full Name *</label>
                        <Input value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your full name" className="rounded-xl h-12" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Phone Number *</label>
                        <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden h-12">
                            <span className="px-3 text-sm text-gray-600 bg-gray-50 border-r border-gray-200 h-full flex items-center font-medium">🇮🇳 +91</span>
                            <input
                                type="tel"
                                placeholder="10-digit mobile number"
                                value={phone}
                                onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                className="flex-1 px-3 text-sm outline-none"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Email Address *</label>
                        <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" type="email" className="rounded-xl h-12" />
                    </div>

                    {tab === 'tailor' && (
                        <>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Experience (years) *</label>
                                <Input value={experience} onChange={e => setExperience(e.target.value)} placeholder="e.g. 5" type="number" className="rounded-xl h-12" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Shop Name (optional)</label>
                                <Input value={shopName} onChange={e => setShopName(e.target.value)} placeholder="Your shop name" className="rounded-xl h-12" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Shop Address</label>
                                <Input value={shopAddress} onChange={e => setShopAddress(e.target.value)} placeholder="Shop / home address" className="rounded-xl h-12" />
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Gender Preference *</label>
                                <div className="flex gap-2">
                                    {['Men', 'Women', 'Both'].map(g => (
                                        <button
                                            key={g}
                                            onClick={() => setGenderPref(g)}
                                            className="flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all"
                                            style={{
                                                backgroundColor: genderPref === g ? '#FF6B35' : 'white',
                                                borderColor: genderPref === g ? '#FF6B35' : '#E5E7EB',
                                                color: genderPref === g ? 'white' : '#6B7280',
                                            }}
                                        >
                                            {g}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-gray-500 mb-1 block">Aadhaar Card Photo *</label>
                                <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-[#FF6B35] transition-all">
                                    {aadhaarPreview ? (
                                        <img src={aadhaarPreview} alt="Aadhaar" className="h-full w-full object-cover rounded-xl" />
                                    ) : (
                                        <>
                                            <Upload className="w-6 h-6 text-gray-400 mb-1" />
                                            <p className="text-xs text-gray-400">Tap to upload Aadhaar photo</p>
                                        </>
                                    )}
                                    <input type="file" accept="image/*" onChange={handleAadhaarChange} className="hidden" />
                                </label>
                            </div>
                        </>
                    )}

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <Button
                        onClick={sendOTP}
                        disabled={loading}
                        className="w-full h-14 rounded-full text-base font-semibold text-white mt-2"
                        style={{ backgroundColor: '#FF6B35' }}
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Send OTP & Register'}
                    </Button>

                    <p className="text-center text-xs text-gray-400">
                        Already have an account?{' '}
                        <button onClick={() => navigate('/AuthScreen')} className="text-[#FF6B35] font-semibold">Sign In</button>
                    </p>
                </div>
            ) : (
                <>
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
                        onClick={verifyAndRegister}
                        disabled={loading}
                        className="w-full h-14 rounded-full text-base font-semibold text-white"
                        style={{ backgroundColor: '#FF6B35' }}
                    >
                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify & Complete Registration'}
                    </Button>

                    <button
                        onClick={() => { setStep('form'); setOtp(['', '', '', '', '', '']); setError(''); }}
                        className="w-full text-center text-sm text-[#FF6B35] font-medium mt-4"
                    >
                        Go Back
                    </button>
                </>
            )}
        </div>
    );
}