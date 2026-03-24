// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { ArrowLeft, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { db } from '../components/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import BottomNav from '../components/BottomNav';

const statusConfig = {
    in_progress: { label: 'In Progress', color: '#FF6B35', bg: '#FFF3ED' },
    delivered: { label: 'Delivered', color: '#1A936F', bg: '#EDFAF5' },
    upcoming: { label: 'Upcoming', color: '#3B82F6', bg: '#EDF4FF' },
    cancelled: { label: 'Cancelled', color: '#EF4444', bg: '#FEF2F2' },
};

export default function MyOrders() {
    const navigate = useNavigate();
    const { customerProfile } = useFirebaseAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!customerProfile?.id) { setLoading(false); return; }
        
        const fetchOrders = async () => {
            try {
                const q = query(collection(db, 'bookings'), where('customer_id', '==', customerProfile.id));
                const snap = await getDocs(q);
                const allOrders = snap.docs
                    .map(d => ({ id: d.id, ...d.data() }))
                    .sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
                setOrders(allOrders);
            } catch (error) {
                console.error("Error fetching orders:", error);
            }
            setLoading(false);
        };
        fetchOrders();
    }, [customerProfile]);

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <div className="flex items-center gap-3 px-5 pt-12 pb-4 bg-white">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">My Orders</h1>
            </div>

            <div className="px-5 mt-4 space-y-3">
                {loading ? (
                    <p className="text-center text-gray-400 text-sm py-8">Loading...</p>
                ) : orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl">
                        <Package className="w-14 h-14 text-gray-200 mb-3" />
                        <p className="text-base font-semibold text-gray-400">No orders yet</p>
                        <p className="text-xs text-gray-300 mt-1">Book a tailor to create your first order</p>
                        <button onClick={() => navigate('/BookTailor')} className="mt-4 px-6 py-2.5 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: '#FF6B35' }}>
                            Book Now
                        </button>
                    </div>
                ) : orders.map((o, i) => {
                    const s = statusConfig[o.status] || statusConfig.upcoming;
                    return (
                        <div 
                            key={i} 
                            onClick={() => navigate(`/OrderTracking?id=${o.id}`)}
                            className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm cursor-pointer hover:border-[#FF6B35] transition-colors"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <p className="text-sm font-bold text-gray-900">{o.garment_type}</p>
                                <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full" style={{ color: s.color, backgroundColor: s.bg }}>{s.label}</span>
                            </div>
                            <p className="text-xs text-gray-400">Tailor: {o.tailor_name || '–'}</p>
                            {o.date && <p className="text-xs text-gray-400 mt-0.5">Date: {typeof o.date === 'string' ? o.date : (o.date?.toDate ? o.date.toDate().toLocaleDateString('en-GB') : 'Pending')}</p>}
                            {o.total_price && <p className="text-sm font-bold text-gray-800 mt-2">₹{o.total_price}</p>}
                        </div>
                    );
                })}
            </div>
            <BottomNav variant="customer" />
        </div>
    );
}