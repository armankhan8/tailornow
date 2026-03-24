// @ts-nocheck
import React, { useState } from 'react';
import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const fields = [
    { key: 'chest', label: 'Chest' },
    { key: 'waist', label: 'Waist' },
    { key: 'hip', label: 'Hip' },
    { key: 'shoulder', label: 'Shoulder' },
    { key: 'sleeve', label: 'Sleeve' },
    { key: 'inseam', label: 'Inseam' },
];

export default function EditMeasurementsModal({ measurements, profileId, onClose, onSaved }) {
    const [values, setValues] = useState({
        chest: measurements?.chest || '',
        waist: measurements?.waist || '',
        hip: measurements?.hip || '',
        shoulder: measurements?.shoulder || '',
        sleeve: measurements?.sleeve || '',
        inseam: measurements?.inseam || '',
    });
    const [saving, setSaving] = useState(false);
    const [errorMsg, setErrorMsg] = useState(null);

    const save = async () => {
        if (!profileId) return;
        setSaving(true);
        try {
            await updateDoc(doc(db, 'customers', profileId), { measurements: values });
            onSaved();
            setSaving(false);
            onClose();
        } catch (error) {
            console.error("Error updating measurements:", error);
            setErrorMsg(error.message?.includes('permission') ? 'Database permission denied. Ask Admin to open Firestore Rules.' : 'Failed to save measurements. Try again.');
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-center">
            <div className="bg-white w-full max-w-lg rounded-t-3xl p-6 pb-10">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-gray-900">Edit Measurements</h2>
                    <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {fields.map(f => (
                        <div key={f.key}>
                            <label className="text-xs font-semibold text-gray-500 mb-1 block">{f.label} (cm)</label>
                            <Input
                                type="number"
                                value={values[f.key]}
                                onChange={e => setValues({ ...values, [f.key]: e.target.value })}
                                placeholder="0"
                                className="rounded-xl"
                            />
                        </div>
                    ))}
                </div>

                {errorMsg && <p className="text-red-500 text-xs text-center mt-3 font-semibold px-2">{errorMsg}</p>}

                <Button
                    onClick={save}
                    disabled={saving}
                    className="w-full h-12 rounded-full mt-6 text-white font-semibold"
                    style={{ backgroundColor: '#FF6B35' }}
                >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Measurements'}
                </Button>
            </div>
        </div>
    );
}