// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { db } from '../components/firebase';
import { collection, query, where, getDocs, doc, updateDoc } from 'firebase/firestore';
import BottomNav from '../components/BottomNav';
import { Package } from 'lucide-react';

const statusConfig = {
    in_progress: { label: 'In Progress', color: '#FF6B35', bg: '#FFF3ED' },
    delivered: { label: 'Delivered', color: '#1A936F', bg: '#EDFAF5' },
    upcoming: { label: 'Upcoming', color: '#3B82F6', bg: '#EDF4FF' },
    cancelled: { label: 'Cancelled', color: '#EF4444', bg: '#FEF2F2' },
};

export default function TailorOrders() {
    const { tailorProfile } = useFirebaseAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState('active');

    useEffect(() => {
        if (!tailorProfile?.id) { setLoading(false); return; }
        const q = query(collection(db, 'bookings'), where('tailor_id', '==', tailorProfile.id));
        getDocs(q).then(snap => {
            const data = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => new Date(b.created_date) - new Date(a.created_date));
            setOrders(data);
            setLoading(false);
        });
    }, [tailorProfile]);

    const updateStatus = async (id, status) => {
        await updateDoc(doc(db, 'bookings', id), { status });
        const updated = orders.map(o => o.id === id ? { ...o, status } : o);
        setOrders(updated);
    };

    const filtered = orders.filter(o =>
        tab === 'active'
            ? ['upcoming', 'in_progress'].includes(o.status)
            : o.status === 'delivered'
    );

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <div className="bg-white px-5 pt-12 pb-4">
                <h1 className="text-xl font-bold text-gray-900">My Orders</h1>
                <div className="flex bg-gray-100 rounded-full p-1 mt-3">
                    {['active', 'completed'].map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className="flex-1 py-2 rounded-full text-xs font-semibold transition-all capitalize"
                            style={{ backgroundColor: tab === t ? '#1A936F' : 'transparent', color: tab === t ? 'white' : '#9CA3AF' }}>
                            {t === 'active' ? 'Active' : 'Completed'}
                        </button>
                    ))}
                </div>
            </div>

            <div className="px-5 mt-4 space-y-3">
                {loading ? (
                    <p className="text-center text-gray-400 text-sm py-8">Loading...</p>
                ) : filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl">
                        <Package className="w-12 h-12 text-gray-200 mb-3" />
                        <p className="text-sm font-semibold text-gray-400">No {tab} orders</p>
                    </div>
                ) : filtered.map((o, i) => {
                    const s = statusConfig[o.status] || statusConfig.upcoming;
                    return (
                        <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <div>
                                    <p className="text-sm font-bold text-gray-900">{o.customer_name}</p>
                                    <p className="text-xs text-gray-500">{o.garment_type}</p>
                                    {o.date && <p className="text-xs text-gray-400 mt-0.5">{typeof o.date === 'string' ? o.date : (o.date?.toDate ? o.date.toDate().toLocaleDateString('en-GB') : 'Pending')}</p>}
                                </div>
                                <span className="text-[10px] font-semibold px-2 py-1 rounded-full" style={{ color: s.color, backgroundColor: s.bg }}>
                                    {s.label}
                                </span>
                            </div>
                            {o.total_price && <p className="text-sm font-bold text-gray-800">₹{o.total_price}</p>}
                            {o.status === 'in_progress' && (
                                <button
                                    onClick={() => updateStatus(o.id, 'delivered')}
                                    className="mt-2 w-full py-2 rounded-xl text-xs font-semibold text-white"
                                    style={{ backgroundColor: '#1A936F' }}
                                >
                                    Mark as Delivered
                                </button>
                            )}
                        </div>
                    );
                })}
            </div>

            <BottomNav variant="tailor" />
        </div>
    );
}