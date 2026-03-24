// @ts-nocheck
import React, { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';

export default function EditTailorProfileModal({ profile, onClose, onSaved }) {
    const [saving, setSaving] = useState(false);
    const [form, setForm] = useState({
        full_name: profile?.full_name || '',
        email: profile?.email || '',
        about: profile?.about || '',
        experience_years: profile?.experience_years || '',
        shop_name: profile?.shop_name || '',
        shop_address: profile?.shop_address || '',
        city: profile?.city || '',
        specialties: profile?.specialties || '',
        gender_preference: profile?.gender_preference || 'Both',
    });
    const [errorMsg, setErrorMsg] = useState(null);

    const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const save = async () => {
        if (!profile?.id) return;
        setSaving(true);
        try {
            await updateDoc(doc(db, 'tailors', profile.id), form);
            await onSaved();
            setSaving(false);
            onClose();
        } catch (e) {
            console.error(e);
            setErrorMsg(e.message?.includes('permission') ? 'Firebase Permission Denied! Update your Firestore rules to allow writes.' : 'Failed to save profile on database. Try again.');
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center">
            <div className="bg-white w-full max-w-lg rounded-t-3xl p-6 pb-10 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-gray-900">Edit Profile</h2>
                    <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
                </div>

                <div className="space-y-3">
                    {[
                        { key: 'full_name', label: 'Full Name', placeholder: 'Your full name' },
                        { key: 'email', label: 'Email', placeholder: 'you@example.com', type: 'email' },
                        { key: 'about', label: 'About Me', placeholder: 'Describe your experience...' },
                        { key: 'experience_years', label: 'Experience (years)', placeholder: 'e.g. 5', type: 'number' },
                        { key: 'shop_name', label: 'Shop Name', placeholder: 'Your shop name' },
                        { key: 'shop_address', label: 'Shop Address', placeholder: 'Full address' },
                        { key: 'city', label: 'City', placeholder: 'e.g. Bangalore' },
                        { key: 'specialties', label: 'Specialties', placeholder: 'e.g. Kurta, Sherwani, Suits (comma separated)' },
                    ].map(({ key, label, placeholder, type }) => (
                        <div key={key}>
                            <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
                            <Input
                                type={type || 'text'}
                                value={form[key]}
                                onChange={e => set(key, e.target.value)}
                                placeholder={placeholder}
                                className="rounded-xl"
                            />
                        </div>
                    ))}

                    <div>
                        <label className="text-xs font-semibold text-gray-500 mb-1 block">Specializes in</label>
                        <div className="flex gap-2">
                            {['Men', 'Women', 'Both'].map(g => (
                                <button
                                    key={g}
                                    type="button"
                                    onClick={() => set('gender_preference', g)}
                                    className="flex-1 py-2 rounded-xl text-sm font-semibold border transition-all"
                                    style={{
                                        backgroundColor: form.gender_preference === g ? '#1A936F' : 'white',
                                        borderColor: form.gender_preference === g ? '#1A936F' : '#E5E7EB',
                                        color: form.gender_preference === g ? 'white' : '#6B7280',
                                    }}
                                >
                                    {g}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {errorMsg && <p className="text-red-500 text-xs text-center mt-3 font-semibold px-2">{errorMsg}</p>}

                <Button
                    onClick={save}
                    disabled={saving}
                    className="w-full h-12 rounded-full mt-6 text-white font-semibold"
                    style={{ backgroundColor: '#1A936F' }}
                >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Profile'}
                </Button>
            </div>
        </div>
    );
}