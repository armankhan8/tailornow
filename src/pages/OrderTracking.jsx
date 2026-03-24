// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Package } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { db } from '../components/firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { Check } from 'lucide-react';

const DB_STATUS_ORDER = ['upcoming', 'in_progress', 'delivered'];

const TIMELINE_STEPS = [
    { title: 'Booking Confirmed', desc: 'Your tailor visit is confirmed', milestone: 'upcoming', subIndex: 0 },
    { title: 'Measurements Taken', desc: 'Tailor visited and recorded measurements', milestone: 'upcoming', subIndex: 1 },
    { title: 'Stitching In Progress', desc: 'Your garment is being crafted', milestone: 'in_progress', subIndex: 0 },
    { title: 'Quality Check', desc: 'Final inspection before delivery', milestone: 'in_progress', subIndex: 1 },
    { title: 'Out for Delivery', desc: 'On the way to your address', milestone: 'delivered', subIndex: 0 },
    { title: 'Delivered', desc: 'Enjoy your custom garment!', milestone: 'delivered', subIndex: 1 },
];

function getStepState(step, orderStatus) {
    const currentIdx = DB_STATUS_ORDER.indexOf(orderStatus || 'upcoming');
    const stepIdx = DB_STATUS_ORDER.indexOf(step.milestone);
    
    if (currentIdx > stepIdx) return 'done';
    if (currentIdx < stepIdx) return 'pending';
    
    if (step.subIndex === 0) return 'current';
    return 'pending';
}

export default function OrderTracking() {
    const navigate = useNavigate();
    const { customerProfile } = useFirebaseAuth();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const orderId = params.get('id');

        const load = async () => {
            if (orderId) {
                const snap = await getDoc(doc(db, 'bookings', orderId));
                setOrder(snap.exists() ? { id: snap.id, ...snap.data() } : null);
            } else if (customerProfile?.id) {
                const q = query(collection(db, 'bookings'), where('customer_id', '==', customerProfile.id));
                const snap = await getDocs(q);
                const allOrders = snap.docs
                    .map(d => ({ id: d.id, ...d.data() }))
                    .sort((a, b) => new Date(b.created_date) - new Date(a.created_date));
                    
                setOrder(allOrders[0] || null);
            }
            setLoading(false);
        };
        load();
    }, [customerProfile]);

    return (
        <div className="min-h-screen bg-white pb-24">
            <div className="flex items-center gap-3 px-5 pt-12 pb-4">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Track Order</h1>
            </div>

            {loading ? (
                <div className="flex items-center justify-center py-20 text-gray-400 text-sm">Loading...</div>
            ) : !order ? (
                <div className="flex flex-col items-center justify-center py-20 px-6">
                    <Package className="w-16 h-16 text-gray-200 mb-4" />
                    <p className="text-base font-semibold text-gray-400">No orders to track</p>
                    <p className="text-xs text-gray-300 mt-1 text-center">Once you place a booking, you can track it here</p>
                    <button
                        onClick={() => navigate('/BookTailor')}
                        className="mt-5 px-6 py-3 rounded-full text-sm font-semibold text-white"
                        style={{ backgroundColor: '#FF6B35' }}
                    >
                        Book a Tailor
                    </button>
                </div>
            ) : (
                <div className="px-5 space-y-6">
                    {/* Order Summary Card */}
                    <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #FF6B35 0%, #FF8F65 100%)' }}>
                        <p className="text-white/70 text-xs font-medium">ORDER #{order.id?.slice(-6).toUpperCase()}</p>
                        <h2 className="text-xl font-bold mt-1">{order.garment_type}</h2>
                        <div className="flex items-center justify-between mt-3">
                            <div>
                                <p className="text-white/70 text-xs">Tailor</p>
                                <p className="text-sm font-semibold">{order.tailor_name || 'Assigned soon'}</p>
                            </div>
                            {order.date && (
                                <div className="text-right">
                                    <p className="text-white/70 text-xs">Tailor Visit</p>
                                    <p className="text-sm font-semibold">{typeof order.date === 'string' ? order.date : (order.date?.toDate ? order.date.toDate().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Pending')}</p>
                                </div>
                            )}
                        </div>
                        <div className="mt-3 px-3 py-1.5 rounded-full bg-white/20 inline-block">
                            <span className="text-xs font-semibold capitalize">{order.status?.replace('_', ' ')}</span>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-900 mb-4">Live Progress</h3>
                        <div className="space-y-0">
                            {TIMELINE_STEPS.map((step, i) => {
                                const state = getStepState(step, order.status || 'upcoming');
                                const isLast = i === TIMELINE_STEPS.length - 1;
                                return (
                                    <div key={i} className="flex gap-3">
                                        <div className="flex flex-col items-center">
                                            <div
                                                className="w-7 h-7 rounded-full flex items-center justify-center border-2 shrink-0"
                                                style={{
                                                    borderColor: state === 'done' ? '#1A936F' : state === 'current' ? '#FF6B35' : '#E5E7EB',
                                                    backgroundColor: state === 'done' ? '#1A936F' : state === 'current' ? '#FF6B35' : 'white',
                                                }}
                                            >
                                                {state === 'done' && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                                                {state === 'current' && <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />}
                                            </div>
                                            {!isLast && (
                                                <div
                                                    className="w-0.5 flex-1 min-h-[40px]"
                                                    style={{ backgroundColor: state === 'done' ? '#1A936F' : '#E5E7EB' }}
                                                />
                                            )}
                                        </div>
                                        <div className="pb-6">
                                            <p className={`text-sm font-semibold ${state === 'current' ? 'text-[#FF6B35]' : state === 'done' ? 'text-gray-900' : 'text-gray-400'}`}>
                                                {step.title}
                                            </p>
                                            <p className="text-xs text-gray-400 mt-0.5">{step.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Order Details */}
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
                        <h3 className="text-sm font-bold text-gray-900">Order Details</h3>
                        {[
                            ['Garment', order.garment_type],
                            order.fabric && ['Fabric', order.fabric],
                            order.tailor_name && ['Tailor', order.tailor_name],
                            order.time_slot && ['Time Slot', order.time_slot],
                            order.total_price && ['Total', `₹${order.total_price}`],
                        ].filter(Boolean).map(([label, value]) => (
                            <div key={label} className="flex justify-between">
                                <span className="text-xs text-gray-400">{label}</span>
                                <span className="text-xs font-semibold text-gray-700">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <BottomNav variant="customer" />
        </div>
    );
}