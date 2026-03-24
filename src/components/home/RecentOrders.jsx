// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useFirebaseAuth } from '../FirebaseAuthContext';
import { Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const statusConfig = {
    in_progress: { label: 'In Progress', color: '#FF6B35', bg: '#FFF3ED' },
    delivered: { label: 'Delivered', color: '#1A936F', bg: '#EDFAF5' },
    upcoming: { label: 'Upcoming', color: '#3B82F6', bg: '#EDF4FF' },
    cancelled: { label: 'Cancelled', color: '#EF4444', bg: '#FEF2F2' },
};

export default function RecentOrders() {
    const { customerProfile } = useFirebaseAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!customerProfile?.full_name) { setLoading(false); return; }
        const q = query(collection(db, 'bookings'), where('customer_id', '==', customerProfile.id));
        getDocs(q).then(snap => {
            const data = snap.docs.map(d => ({ id: d.id, ...d.data() })).sort((a,b) => new Date(b.created_date) - new Date(a.created_date));
            setOrders(data.slice(0, 5));
            setLoading(false);
        }).catch(() => setLoading(false));
    }, [customerProfile]);

    if (loading) return <div className="text-center py-4 text-sm text-gray-400">Loading...</div>;

    if (orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-8 bg-gray-50 rounded-2xl">
                <Package className="w-10 h-10 text-gray-300 mb-2" />
                <p className="text-sm font-semibold text-gray-400">No orders yet</p>
                <p className="text-xs text-gray-300 mt-1">Book a tailor to get started</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {orders.map((o, i) => {
                const s = statusConfig[o.status] || statusConfig.upcoming;
                return (
                    <div 
                        key={i} 
                        onClick={() => navigate(`/OrderTracking?id=${o.id}`)}
                        className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center justify-between cursor-pointer hover:border-[#FF6B35] transition-colors"
                    >
                        <div>
                            <p className="text-sm font-semibold text-gray-900">{o.garment_type}</p>
                            <p className="text-xs text-gray-400 mt-0.5">by {o.tailor_name || 'Tailor'}</p>
                            <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-semibold" style={{ color: s.color, backgroundColor: s.bg }}>
                                {s.label}
                            </span>
                        </div>
                        <p className="text-sm font-bold text-gray-900">{o.total_price ? `₹${o.total_price}` : '–'}</p>
                    </div>
                );
            })}
        </div>
    );
}