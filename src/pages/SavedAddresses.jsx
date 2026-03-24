// @ts-nocheck
import React, { useState } from 'react';
import { ArrowLeft, MapPin, Plus, Home, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { db } from '../components/firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function SavedAddresses() {
    const navigate = useNavigate();
    const { customerProfile, refreshProfile } = useFirebaseAuth();
    const [adding, setAdding] = useState(false);
    const [newAddr, setNewAddr] = useState('');
    const [saving, setSaving] = useState(false);

    const address = customerProfile?.address;

    const save = async () => {
        if (!newAddr.trim() || !customerProfile?.id) return;
        setSaving(true);
        await updateDoc(doc(db, 'customers', customerProfile.id), { address: newAddr.trim() });
        await refreshProfile();
        setSaving(false);
        setAdding(false);
        setNewAddr('');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex items-center gap-3 px-5 pt-12 pb-4 bg-white">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Saved Addresses</h1>
            </div>

            <div className="px-5 mt-4 space-y-3">
                {address ? (
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center shrink-0">
                            <Home className="w-5 h-5 text-[#FF6B35]" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900">Home</p>
                            <p className="text-xs text-gray-400 mt-0.5">{address}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-8 bg-white rounded-2xl">
                        <MapPin className="w-10 h-10 text-gray-200 mx-auto mb-2" />
                        <p className="text-sm text-gray-400">No saved addresses</p>
                    </div>
                )}

                {adding ? (
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
                        <Input value={newAddr} onChange={e => setNewAddr(e.target.value)} placeholder="Enter full address..." className="rounded-xl" />
                        <div className="flex gap-2">
                            <Button variant="outline" onClick={() => setAdding(false)} className="flex-1 rounded-full">Cancel</Button>
                            <Button onClick={save} disabled={saving} className="flex-1 rounded-full text-white" style={{ backgroundColor: '#FF6B35' }}>
                                {saving ? 'Saving...' : 'Save'}
                            </Button>
                        </div>
                    </div>
                ) : (
                    <button onClick={() => setAdding(true)} className="w-full flex items-center gap-3 bg-white border border-dashed border-gray-300 rounded-2xl p-4">
                        <Plus className="w-5 h-5 text-[#FF6B35]" />
                        <span className="text-sm text-[#FF6B35] font-semibold">Add New Address</span>
                    </button>
                )}
            </div>
        </div>
    );
}