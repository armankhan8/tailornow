// @ts-nocheck
import React, { useState } from 'react';
import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function EditProfileModal({ profile, onClose, onSaved }) {
    const [name, setName] = useState(profile?.full_name || '');
    const [email, setEmail] = useState(profile?.email || '');
    const [city, setCity] = useState(profile?.city || '');
    const [address, setAddress] = useState(profile?.address || '');
    const [saving, setSaving] = useState(false);
    const [errorMsg, setErrorMsg] = useState(null);

    const save = async () => {
        if (!profile?.id) return;
        setSaving(true); // Using existing 'saving' state
        try {
            await updateDoc(doc(db, 'customers', profile.id), { full_name: name, email, city, address });
            await onSaved(); // Keep await for onSaved if it's async
            setSaving(false);
            onClose();
        } catch (error) {
            console.error("Error updating profile:", error);
            setErrorMsg(error.message?.includes('permission') ? 'Database permission denied. Ask Admin to open Firestore Rules.' : 'Failed to save changes. Try again.');
            setSaving(false); // Ensure saving state is reset on error
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center">
            <div className="bg-white w-full max-w-lg rounded-t-3xl p-6 pb-10">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-gray-900">Edit Profile</h2>
                    <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
                </div>

                <div className="space-y-3">
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Full Name</label>
                        <Input value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" className="rounded-xl" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Email</label>
                        <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="email@example.com" type="email" className="rounded-xl" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">City</label>
                        <Input value={city} onChange={e => setCity(e.target.value)} placeholder="e.g. Bangalore" className="rounded-xl" />
                    </div>
                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Address</label>
                        <Input value={address} onChange={e => setAddress(e.target.value)} placeholder="Your delivery address" className="rounded-xl" />
                    </div>
                </div>

                {errorMsg && <p className="text-red-500 text-xs text-center mt-3 font-semibold px-2">{errorMsg}</p>}

                <Button
                    onClick={save}
                    disabled={saving}
                    className="w-full h-12 rounded-full mt-6 text-white font-semibold"
                    style={{ backgroundColor: '#FF6B35' }}
                >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Changes'}
                </Button>
            </div>
        </div>
    );
}