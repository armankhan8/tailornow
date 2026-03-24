// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { db } from '../components/firebase';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import BottomNav from '../components/BottomNav';
import { BookOpen, Check, X } from 'lucide-react';

export default function TailorBookings() {
    const { tailorProfile } = useFirebaseAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadBookings = async () => {
        if (!tailorProfile?.id) { setLoading(false); return; }
        const q = query(collection(db, 'bookings'), where('tailor_id', '==', tailorProfile.id));
        const snap = await getDocs(q);
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => new Date(b.created_date) - new Date(a.created_date));
        setBookings(data.filter(b => b.status === 'upcoming'));
        setLoading(false);
    };

    useEffect(() => { loadBookings(); }, [tailorProfile]);

    const updateStatus = async (id, status) => {
        await updateDoc(doc(db, 'bookings', id), { status });
        loadBookings();
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <div className="bg-white px-5 pt-12 pb-4">
                <h1 className="text-xl font-bold text-gray-900">Booking Requests</h1>
                <p className="text-xs text-gray-400 mt-0.5">Incoming requests from customers</p>
            </div>

            <div className="px-5 mt-4 space-y-3">
                {loading ? (
                    <p className="text-center text-gray-400 text-sm py-8">Loading...</p>
                ) : bookings.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl">
                        <BookOpen className="w-12 h-12 text-gray-200 mb-3" />
                        <p className="text-sm font-semibold text-gray-400">No booking requests</p>
                        <p className="text-xs text-gray-300 mt-1">New requests will appear here</p>
                    </div>
                ) : bookings.map((b, i) => (
                    <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <p className="text-sm font-bold text-gray-900">{b.customer_name}</p>
                                <p className="text-xs text-gray-500">{b.garment_type}</p>
                                {b.date && <p className="text-xs text-gray-400 mt-0.5">📅 {typeof b.date === 'string' ? b.date : (b.date?.toDate ? b.date.toDate().toLocaleDateString('en-GB') : 'Pending')} at {b.time_slot}</p>}
                                {b.address && <p className="text-xs text-gray-400">📍 {b.address}</p>}
                            </div>
                            {b.total_price && <p className="text-sm font-bold text-[#1A936F]">₹{b.total_price}</p>}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => updateStatus(b.id, 'in_progress')}
                                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold text-white"
                                style={{ backgroundColor: '#1A936F' }}
                            >
                                <Check className="w-4 h-4" /> Accept
                            </button>
                            <button
                                onClick={() => updateStatus(b.id, 'cancelled')}
                                className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold text-red-500 border border-red-200"
                            >
                                <X className="w-4 h-4" /> Decline
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <BottomNav variant="tailor" />
        </div>
    );
}