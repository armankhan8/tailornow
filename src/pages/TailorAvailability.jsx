// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { db } from '../components/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function TailorAvailability() {
    const navigate = useNavigate();
    const { tailorProfile, refreshTailorProfile } = useFirebaseAuth();
    const [selectedDays, setSelectedDays] = useState([]);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (tailorProfile?.working_days) {
            setSelectedDays(tailorProfile.working_days.split(',').filter(Boolean));
        }
    }, [tailorProfile]);

    const toggleDay = (day) => {
        setSelectedDays(prev =>
            prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
        );
    };

    const save = async () => {
        if (!tailorProfile?.id) return;
        setSaving(true);
        await updateDoc(doc(db, 'tailors', tailorProfile.id), { working_days: selectedDays.join(',') });
        await refreshTailorProfile();
        setSaving(false);
        navigate(-1);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-white flex items-center gap-3 px-5 pt-12 pb-4">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Availability Calendar</h1>
            </div>

            <div className="px-5 mt-6">
                <p className="text-sm text-gray-500 mb-4">Select the days you are available to take bookings:</p>
                <div className="grid grid-cols-4 gap-3 mb-6">
                    {DAYS.map(day => (
                        <button
                            key={day}
                            onClick={() => toggleDay(day)}
                            className="py-3 rounded-2xl font-semibold text-sm border transition-all"
                            style={{
                                backgroundColor: selectedDays.includes(day) ? '#1A936F' : 'white',
                                borderColor: selectedDays.includes(day) ? '#1A936F' : '#E5E7EB',
                                color: selectedDays.includes(day) ? 'white' : '#6B7280',
                            }}
                        >
                            {day}
                        </button>
                    ))}
                </div>

                {selectedDays.length > 0 && (
                    <div className="bg-green-50 rounded-2xl p-3 mb-4">
                        <p className="text-xs text-[#1A936F] font-medium">Available: {selectedDays.join(', ')}</p>
                    </div>
                )}

                <Button
                    onClick={save}
                    disabled={saving}
                    className="w-full h-12 rounded-full text-white font-semibold"
                    style={{ backgroundColor: '#1A936F' }}
                >
                    {saving ? 'Saving...' : 'Save Availability'}
                </Button>
            </div>
        </div>
    );
}