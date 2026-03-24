// @ts-nocheck
import React, { useEffect, useState } from 'react';
import { Star, MapPin, Users } from 'lucide-react';
import { db } from '../../components/firebase';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';
import { useFirebaseAuth } from '@/components/FirebaseAuthContext';
import { calculateDistance } from '@/hooks/useLocation';

export default function TailorList({ selected, onSelect }) {
    const [tailors, setTailors] = useState([]);
    const [loading, setLoading] = useState(true);
    const { customerProfile } = useFirebaseAuth();

    useEffect(() => {
        if (!customerProfile) return;
        
        const fetchTailors = async () => {
            try {
                // Fetch tailors that are available
                const q = query(
                    collection(db, 'tailors'),
                    where('available', '==', true),
                    limit(50)
                );
                
                const snap = await getDocs(q);
                let availableTailors = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

                // 1. Haversine location filtering
                if (customerProfile.latitude && customerProfile.longitude) {
                    const mapped = availableTailors.map(t => {
                        let distance = null;
                        if (t.latitude && t.longitude) {
                            distance = calculateDistance(
                                customerProfile.latitude, customerProfile.longitude,
                                t.latitude, t.longitude
                            );
                        }
                        return { ...t, distance };
                    });

                    // Keep tailors within 10km and sort by closest
                    availableTailors = mapped
                        .filter(t => t.distance !== null && t.distance <= 10)
                        .sort((a, b) => a.distance - b.distance);
                } else if (customerProfile.city) {
                    // 2. Fallback to City matching
                    availableTailors = availableTailors.filter(
                        t => t.city?.toLowerCase() === customerProfile.city.toLowerCase()
                    );
                }

                setTailors(availableTailors.slice(0, 5));
                setLoading(false);
            } catch (error) {
                console.error("Error fetching tailors:", error);
                setLoading(false);
            }
        };

        fetchTailors();
    }, [customerProfile]);

    if (loading) return <div className="text-center py-4 text-sm text-gray-400">Finding tailors near you...</div>;

    if (tailors.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-8 bg-gray-50 rounded-2xl">
                <Users className="w-10 h-10 text-gray-300 mb-2" />
                <p className="text-sm font-semibold text-gray-400">No tailors available yet</p>
                <p className="text-xs text-gray-300 mt-1">Check back soon as tailors join your area</p>
            </div>
        );
    }

    return (
        <div className="space-y-2.5">
            {tailors.map(t => {
                const isActive = selected === t.id;
                return (
                    <button
                        key={t.id}
                        onClick={() => onSelect(t.id)}
                        className="w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left"
                        style={{
                            borderColor: isActive ? '#FF6B35' : '#E5E7EB',
                            borderLeftWidth: isActive ? 4 : 1,
                            backgroundColor: isActive ? '#FFFAF8' : 'white',
                        }}
                    >
                        <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-white" style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8F65)' }}>
                            {t.full_name?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900">{t.full_name}</p>
                            <div className="flex items-center gap-2 mt-0.5">
                                <Star className="w-3.5 h-3.5 text-[#FF6B35] fill-[#FF6B35]" />
                                <span className="text-xs text-gray-600">{t.rating || 'New'}</span>
                            </div>
                            <p className="text-[10px] text-gray-400 mt-0.5">{t.shop_name || 'Independent Tailor'}</p>
                        </div>
                        <span className="text-[10px] font-semibold px-2 py-1 rounded-full text-[#1A936F] bg-[#EDFAF5] flex items-center gap-0.5 whitespace-nowrap">
                            <MapPin className="w-3 h-3" /> {t.distance ? `${t.distance.toFixed(1)} km away` : 'Nearby'}
                        </span>
                    </button>
                );
            })}
        </div>
    );
}