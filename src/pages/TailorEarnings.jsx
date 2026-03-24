// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { db } from '../components/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import BottomNav from '../components/BottomNav';
import { ArrowLeft, Banknote, TrendingUp, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TailorEarnings() {
    const { tailorProfile } = useFirebaseAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!tailorProfile?.id) { setLoading(false); return; }
        const q = query(collection(db, 'bookings'), where('tailor_id', '==', tailorProfile.id));
        getDocs(q).then(snap => {
            const data = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => new Date(b.created_date) - new Date(a.created_date));
            setOrders(data);
            setLoading(false);
        });
    }, [tailorProfile]);

    const completed = orders.filter(o => o.status === 'delivered');
    const pending = orders.filter(o => o.status === 'in_progress');
    const totalEarned = completed.reduce((s, o) => s + (o.total_price || 0), 0);
    const pendingAmt = pending.reduce((s, o) => s + (o.total_price || 0), 0);

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <div className="bg-white flex items-center gap-3 px-5 pt-12 pb-4">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Earnings & Payouts</h1>
            </div>

            <div className="px-5 mt-4 space-y-4">
                {/* Summary cards */}
                <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #1A936F 0%, #2BB892 100%)' }}>
                    <p className="text-white/60 text-xs">TOTAL EARNED</p>
                    <p className="text-3xl font-extrabold mt-1">₹{totalEarned.toLocaleString()}</p>
                    <div className="flex gap-6 mt-4 pt-4 border-t border-white/20">
                        <div>
                            <p className="text-lg font-bold">{completed.length}</p>
                            <p className="text-[10px] text-white/50">Completed Orders</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold">₹{pendingAmt.toLocaleString()}</p>
                            <p className="text-[10px] text-white/50">Pending</p>
                        </div>
                    </div>
                </div>

                {/* Transaction list */}
                <div>
                    <h3 className="text-sm font-bold text-gray-700 mb-2">Payment History</h3>
                    {loading ? (
                        <p className="text-center text-gray-400 text-sm py-6">Loading...</p>
                    ) : completed.length === 0 ? (
                        <div className="bg-white rounded-2xl p-8 text-center">
                            <Banknote className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                            <p className="text-sm text-gray-400">No payments yet</p>
                            <p className="text-xs text-gray-300 mt-1">Earnings appear after orders are delivered</p>
                        </div>
                    ) : completed.map((o, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm mb-2 flex justify-between items-center">
                            <div>
                                <p className="text-sm font-semibold text-gray-900">{o.customer_name}</p>
                                <p className="text-xs text-gray-400">{o.garment_type}</p>
                                {o.date && <p className="text-[10px] text-gray-300 mt-0.5">{typeof o.date === 'string' ? o.date : (o.date?.toDate ? o.date.toDate().toLocaleDateString('en-GB') : 'Pending')}</p>}
                            </div>
                            <p className="text-sm font-bold text-[#1A936F]">+₹{o.total_price || 0}</p>
                        </div>
                    ))}
                </div>
            </div>

            <BottomNav variant="tailor" />
        </div>
    );
}