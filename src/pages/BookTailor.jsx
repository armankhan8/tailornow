// @ts-nocheck
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Home as HomeIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BottomNav from '../components/BottomNav';
import DateSelector from '../components/booking/DateSelector';
import TimeSlots from '../components/booking/TimeSlots';
import TailorList from '../components/booking/TailorList';
import { useFirebaseAuth } from '@/components/FirebaseAuthContext';
import { db } from '../components/firebase';
import { doc, getDoc, collection, addDoc } from 'firebase/firestore';

export default function BookTailor() {
    const navigate = useNavigate();
    const [date, setDate] = useState(null);
    const [time, setTime] = useState(null);
    const [tailor, setTailor] = useState(null);
    const { customerProfile } = useFirebaseAuth();
    const [loading, setLoading] = useState(false);
    const [deliveryAddress, setDeliveryAddress] = useState('');

    const params = new URLSearchParams(window.location.search);
    const serviceName = params.get('service') || 'Custom Stitching';
    const servicePrice = params.get('price') || '₹499 – ₹2,999';

    React.useEffect(() => {
        if (customerProfile?.city && !deliveryAddress) {
            setDeliveryAddress(customerProfile.city);
        }
    }, [customerProfile]);

    const step = !date ? 1 : !time ? 2 : 3;

    const handleChangeAddress = () => {
        const newAddress = window.prompt("Enter exact delivery address:", deliveryAddress);
        if (newAddress && newAddress.trim().length > 0) {
            setDeliveryAddress(newAddress.trim());
        }
    };

    const handleConfirmBooking = async () => {
        if (!date || !time || !tailor || !customerProfile) return;
        setLoading(true);
        try {
            // Find tailor name from the entity id
            const tailorSnap = await getDoc(doc(db, 'tailors', tailor));
            const tailorData = tailorSnap.exists() ? tailorSnap.data() : null;
            
            await addDoc(collection(db, 'bookings'), {
                customer_id: customerProfile.id,
                tailor_id: tailor,
                customer_name: customerProfile.full_name || 'Guest',
                tailor_name: tailorData?.full_name || 'Selected Tailor',
                garment_type: serviceName,
                status: 'upcoming',
                date: date ? date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : null,
                time_slot: time,
                address: deliveryAddress || 'Home Address',
                total_price: parseInt(servicePrice.replace(/\D/g, '')) || 499,
                latitude: customerProfile.latitude || null,
                longitude: customerProfile.longitude || null,
                created_date: new Date().toISOString()
            });
            navigate('/OrderTracking');
        } catch (e) {
            console.error('Failed to create booking', e);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-white pb-24">
            {/* Header */}
            <div className="flex items-center gap-3 px-5 pt-12 pb-4">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Book a Tailor</h1>
            </div>

            {/* Progress */}
            <div className="px-5 mb-6">
                <div className="flex gap-2">
                    {[1, 2, 3].map(s => (
                        <div key={s} className="flex-1 h-1.5 rounded-full" style={{ backgroundColor: s <= step ? '#FF6B35' : '#E5E7EB' }} />
                    ))}
                </div>
            </div>

            <div className="px-5 space-y-6">
                <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3">Select Date</h3>
                    <DateSelector selected={date} onSelect={setDate} />
                </div>

                <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3">Select Time Slot</h3>
                    <TimeSlots selected={time} onSelect={setTime} />
                </div>

                <div>
                    <h3 className="text-sm font-bold text-gray-900 mb-3">Tailors Near You</h3>
                    <TailorList selected={tailor} onSelect={setTailor} />
                </div>

                {/* Address */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                    <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                            <HomeIcon className="w-5 h-5 text-[#FF6B35] mt-0.5" />
                            <div>
                                <p className="text-sm font-semibold text-gray-900">Delivery Address</p>
                                <p className="text-xs text-gray-400 mt-0.5">
                                    {deliveryAddress || 'No Address Provided'}
                                </p>
                            </div>
                        </div>
                        <button onClick={handleChangeAddress} className="text-xs text-[#FF6B35] font-semibold">Change</button>
                    </div>
                </div>

                {/* Price Summary */}
                <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-2">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Service Category</span>
                        <span className="text-[#1A936F] font-semibold">{serviceName}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-500">Stitching (estimate)</span>
                        <span className="text-gray-700 font-medium">{servicePrice}</span>
                    </div>
                    <div className="border-t border-gray-100 pt-2 flex justify-between text-xs text-gray-400">
                        <span>Pay directly to the tailor</span>
                    </div>
                </div>

                <Button
                    onClick={handleConfirmBooking}
                    disabled={loading || !date || !time || !tailor}
                    className="w-full h-14 rounded-full text-base font-semibold text-white flex justify-center items-center gap-2"
                    style={{ backgroundColor: (loading || !date || !time || !tailor) ? '#E5E7EB' : '#FF6B35' }}
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Confirm Booking'}
                </Button>
            </div>

            <BottomNav variant="customer" />
        </div>
    );
}