import React from 'react';
import { Bell, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import HeroBanner from '../components/home/HeroBanner';
import QuickActions from '../components/home/QuickActions';
import ServiceCards from '../components/home/ServiceCards';
import RecentOrders from '../components/home/RecentOrders';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import LocationPrompt from '../components/ui/LocationPrompt';
import { db } from '../components/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { useState, useEffect } from 'react';

function getGreeting() {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
}

export default function CustomerHome() {
    const { customerProfile, refreshProfile } = useFirebaseAuth();
    const navigate = useNavigate();
    const [showLocationPrompt, setShowLocationPrompt] = useState(false);
    
    useEffect(() => {
        // Show prompt if the user does NOT have latitude AND does not have a city
        if (customerProfile && !customerProfile.latitude && !customerProfile.city) {
            setShowLocationPrompt(true);
        }
    }, [customerProfile]);

    const handleLocationAcquired = async (data) => {
        if (!customerProfile?.id) return;
        
        const customerRef = doc(db, 'customers', customerProfile.id);
        
        if (data.latitude && data.longitude) {
            await updateDoc(customerRef, {
                latitude: data.latitude,
                longitude: data.longitude
            });
        } else if (data.city) {
            await updateDoc(customerRef, {
                city: data.city
            });
        }
        await refreshProfile();
        setShowLocationPrompt(false);
    };

    const firstName = customerProfile?.full_name?.split(' ')[0] || 'there';

    return (
        <div className="min-h-screen bg-white pb-24">
            {/* Top Bar */}
            <div className="flex items-center justify-between px-5 pt-12 pb-4">
                <div>
                    <p className="text-lg font-bold text-gray-900">{getGreeting()}, {firstName} 👋</p>
                    <button className="flex items-center gap-1 text-sm text-gray-400 mt-0.5">
                        {customerProfile?.city || 'Select City'} <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                </div>
                <button onClick={() => navigate('/Notifications')} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center relative">
                    <Bell className="w-5 h-5 text-gray-600" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-[#FF6B35] rounded-full" />
                </button>
            </div>

            <div className="px-5 space-y-6">
                <HeroBanner />
                <QuickActions />

                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-base font-bold text-gray-900">Our Services</h3>
                        <button className="text-[#FF6B35] text-xs font-semibold">View All</button>
                    </div>
                    <ServiceCards />
                </div>

                <div>
                    <h3 className="text-base font-bold text-gray-900 mb-3">Recent Orders</h3>
                    <RecentOrders />
                </div>
            </div>

            <BottomNav variant="customer" />

            <LocationPrompt 
                isOpen={showLocationPrompt} 
                onClose={() => setShowLocationPrompt(false)} 
                onLocationAcquired={handleLocationAcquired} 
            />
        </div>
    );
}