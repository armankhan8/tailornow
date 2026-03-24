// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { Scissors, BadgeCheck, Clock, AlertCircle, WifiOff } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import BottomNav from '../components/BottomNav';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { db } from '../components/firebase';
import { doc, updateDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import LocationPrompt from '../components/ui/LocationPrompt';
import { calculateDistance } from '@/hooks/useLocation';

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
}

export default function TailorDashboard() {
    const { tailorProfile, profileError, loadingAuth, logout, refreshTailorProfile } = useFirebaseAuth();
    const [available, setAvailable] = useState(false);
    const [bookings, setBookings] = useState([]);
    const [stats, setStats] = useState({ orders: 0, earnings: 0, active: 0 });
    const [bookingsLoading, setBookingsLoading] = useState(false);
    const [showLocationPrompt, setShowLocationPrompt] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (tailorProfile) {
            setAvailable(tailorProfile.available ?? false);
            loadBookings();
            
            if (!tailorProfile.latitude && !tailorProfile.city) {
                setShowLocationPrompt(true);
            }
        }
    }, [tailorProfile]);

    const handleLocationAcquired = async (data) => {
        if (!tailorProfile?.id) return;
        
        const tailorRef = doc(db, 'tailors', tailorProfile.id);
        if (data.latitude && data.longitude) {
            await updateDoc(tailorRef, {
                latitude: data.latitude,
                longitude: data.longitude
            });
        } else if (data.city) {
            await updateDoc(tailorRef, {
                city: data.city
            });
        }
        await refreshTailorProfile();
        setShowLocationPrompt(false);
    };

    const loadBookings = async () => {
        if (!tailorProfile?.id) return;
        setBookingsLoading(true);
        try {
            const q = query(collection(db, 'bookings'), where('tailor_id', '==', tailorProfile.id));
            const snap = await getDocs(q);
            const data = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => new Date(b.created_date) - new Date(a.created_date));
            
            // Apply Haversine location filtering
            let filteredBookings = data;
            if (tailorProfile.latitude && tailorProfile.longitude) {
                const mapped = data.map(b => {
                    let distance = null;
                    if (b.latitude && b.longitude) {
                        distance = calculateDistance(
                            tailorProfile.latitude, tailorProfile.longitude,
                            b.latitude, b.longitude
                        );
                    }
                    return { ...b, distance };
                });
                // Filter out bookings incredibly far away (fallback distance limit)
                filteredBookings = mapped.filter(b => b.distance === null || b.distance <= 15);
            }

            setBookings(filteredBookings);
            const completed = filteredBookings.filter(b => b.status === 'delivered');
            const active = filteredBookings.filter(b => ['upcoming', 'in_progress'].includes(b.status));
            setStats({
                orders: completed.length,
                earnings: completed.reduce((s, b) => s + (b.total_price || 0), 0),
                active: active.length,
            });
        } catch (e) {
            console.error(e);
        }
        setBookingsLoading(false);
    };

    const toggleAvailable = async (val) => {
        setAvailable(val);
        if (tailorProfile?.id) {
            await updateDoc(doc(db, 'tailors', tailorProfile.id), { available: val });
        }
    };

    // Still loading auth
    if (loadingAuth) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center gap-3">
                <Scissors className="w-10 h-10 text-gray-300 animate-pulse" />
                <p className="text-gray-400 text-sm">Loading...</p>
            </div>
        );
    }

    // Auth error
    if (profileError) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 gap-4">
                <WifiOff className="w-12 h-12 text-gray-300" />
                <p className="text-gray-600 text-sm font-semibold text-center">{profileError}</p>
                <button onClick={() => window.location.reload()} className="text-[#1A936F] text-sm font-semibold">Try Again</button>
                <button onClick={async () => { await logout(); navigate('/AuthScreen'); }} className="text-red-400 text-xs">Sign Out</button>
            </div>
        );
    }

    // No profile yet after auth (shouldn't normally happen but handle gracefully)
    if (!tailorProfile) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center px-8 gap-4">
                <Scissors className="w-10 h-10 text-gray-200" />
                <p className="text-gray-500 text-sm font-semibold">Profile not found</p>
                <p className="text-gray-400 text-xs text-center">Please sign in again or register your tailor account.</p>
                <button
                    onClick={async () => { await logout(); navigate('/AuthScreen'); }}
                    className="mt-2 px-6 py-3 rounded-full text-sm font-semibold text-white"
                    style={{ backgroundColor: '#1A936F' }}
                >
                    Back to Login
                </button>
            </div>
        );
    }

    const firstName = tailorProfile.full_name?.split(' ')[0] || 'Tailor';
    const isVerified = tailorProfile.status === 'verified';
    const initial = (tailorProfile.full_name || 'T').charAt(0).toUpperCase();

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Top Bar */}
            <div className="bg-white flex items-center justify-between px-5 pt-12 pb-4">
                <div>
                    <p className="text-lg font-bold text-gray-900">{getGreeting()}, {firstName} ✂️</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        {isVerified ? (
                            <><BadgeCheck className="w-4 h-4 text-[#1A936F]" /><span className="text-xs text-[#1A936F] font-medium">Verified Tailor</span></>
                        ) : (
                            <><Clock className="w-4 h-4 text-amber-500" /><span className="text-xs text-amber-500 font-medium">Pending Verification</span></>
                        )}
                    </div>
                </div>
                <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-lg"
                    style={{ background: 'linear-gradient(135deg, #1A936F, #2BB892)' }}>
                    {initial}
                </div>
            </div>

            <div className="px-5 pt-4 space-y-4">
                {/* Pending banner */}
                {!isVerified && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-amber-700">Account Pending Verification</p>
                            <p className="text-xs text-amber-600 mt-0.5">Our team will verify your documents and activate your account. You'll receive an SMS once approved.</p>
                        </div>
                    </div>
                )}

                {/* Summary card */}
                <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #1A936F 0%, #2BB892 100%)' }}>
                    <p className="text-white/60 text-xs font-medium">OVERALL EARNINGS</p>
                    <p className="text-3xl font-extrabold mt-1">₹{stats.earnings.toLocaleString()}</p>
                    <div className="flex gap-6 mt-4 pt-4 border-t border-white/20">
                        <div>
                            <p className="text-lg font-bold">{stats.orders}</p>
                            <p className="text-[10px] text-white/50">Orders Done</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold">{stats.active}</p>
                            <p className="text-[10px] text-white/50">Active Orders</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold">{tailorProfile.rating || '–'}</p>
                            <p className="text-[10px] text-white/50">Avg Rating</p>
                        </div>
                    </div>
                </div>

                {/* Availability Toggle */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-sm font-semibold text-gray-900">Available for Bookings</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">Customers can see you when available</p>
                    </div>
                    <Switch checked={available} onCheckedChange={toggleAvailable} className="data-[state=checked]:bg-[#1A936F]" />
                </div>

                {/* Recent Bookings */}
                <div>
                    <h3 className="text-base font-bold text-gray-900 mb-3">Recent Bookings</h3>
                    {bookingsLoading ? (
                        <div className="bg-white rounded-2xl p-6 text-center text-sm text-gray-400">Loading bookings...</div>
                    ) : bookings.length === 0 ? (
                        <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm">
                            <p className="text-sm text-gray-400">No bookings yet</p>
                            <p className="text-xs text-gray-300 mt-1">Customers will appear here once they book you</p>
                        </div>
                    ) : bookings.slice(0, 3).map((b, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm mb-2.5">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="text-sm font-semibold text-gray-900">{b.customer_name}</p>
                                    <p className="text-xs text-gray-400">{b.garment_type}</p>
                                    {b.date && <p className="text-[10px] text-gray-300 mt-0.5">{typeof b.date === 'string' ? b.date : (b.date?.toDate ? b.date.toDate().toLocaleDateString('en-GB') : 'Pending')} {b.time_slot}</p>}
                                    {b.distance != null && (
                                        <p className="text-[10px] text-[#1A936F] font-semibold mt-1 flex items-center gap-1">
                                            {b.distance.toFixed(1)} km away
                                        </p>
                                    )}
                                </div>
                                <span className="text-[10px] font-semibold px-2 py-1 rounded-full capitalize"
                                    style={{
                                        backgroundColor: b.status === 'delivered' ? '#EDFAF5' : b.status === 'in_progress' ? '#FFF3ED' : '#EDF4FF',
                                        color: b.status === 'delivered' ? '#1A936F' : b.status === 'in_progress' ? '#FF6B35' : '#3B82F6',
                                    }}>
                                    {b.status?.replace('_', ' ')}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <BottomNav variant="tailor" />
            
            <LocationPrompt 
                isOpen={showLocationPrompt} 
                onClose={() => setShowLocationPrompt(false)} 
                onLocationAcquired={handleLocationAcquired} 
            />
        </div>
    );
}