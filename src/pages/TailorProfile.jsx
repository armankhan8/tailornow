import React, { useState } from 'react';
import { BadgeCheck, Clock, Pencil, LogOut } from 'lucide-react';
import BottomNav from '../components/BottomNav';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { useNavigate } from 'react-router-dom';
import EditTailorProfileModal from '../components/tailor/EditTailorProfileModal';
import TailorMenuNav from '../components/tailor/TailorMenuNav';
import DeleteAccountModal from '../components/profile/DeleteAccountModal';
import { db } from '../components/firebase';
import { doc, deleteDoc } from 'firebase/firestore';

export default function TailorProfile() {
    const { tailorProfile, refreshTailorProfile, logout } = useFirebaseAuth();
    const [showEdit, setShowEdit] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/AuthScreen');
    };

    const handleDeleteAccount = async () => {
        if (tailorProfile?.id) {
            await deleteDoc(doc(db, 'tailors', tailorProfile.id));
        }
        await logout();
        navigate('/AuthScreen');
    };

    const t = tailorProfile;
    const initial = (t?.full_name || 'T').charAt(0).toUpperCase();
    const isVerified = t?.status === 'verified';
    const specialties = t?.specialties ? t.specialties.split(',').map(s => s.trim()).filter(Boolean) : [];

    return (
        <div className="min-h-screen bg-gray-50 pb-28">
            {/* Header */}
            <div className="bg-white px-5 pt-12 pb-6">
                <div className="flex items-center justify-between mb-5">
                    <h1 className="text-xl font-bold text-gray-900">My Profile</h1>
                    <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-red-400 font-medium">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>

                <div className="flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold text-white mb-3 relative"
                        style={{ background: 'linear-gradient(135deg, #1A936F, #2BB892)' }}>
                        {initial}
                        <button
                            onClick={() => setShowEdit(true)}
                            className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow border border-gray-100"
                        >
                            <Pencil className="w-3.5 h-3.5 text-[#1A936F]" />
                        </button>
                    </div>

                    {t?.full_name ? (
                        <h2 className="text-xl font-bold text-gray-900">{t.full_name}</h2>
                    ) : (
                        <p className="text-gray-400 text-sm">No name set yet</p>
                    )}

                    {t?.phone && <p className="text-sm text-gray-400 mt-0.5">+91 {t.phone}</p>}

                    <div className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full" style={{ backgroundColor: isVerified ? '#EDFAF5' : '#FFF8EC' }}>
                        {isVerified ? (
                            <><BadgeCheck className="w-4 h-4 text-[#1A936F]" /><span className="text-xs text-[#1A936F] font-semibold">Verified Tailor</span></>
                        ) : (
                            <><Clock className="w-4 h-4 text-amber-500" /><span className="text-xs text-amber-600 font-semibold">Pending Verification</span></>
                        )}
                    </div>
                </div>
            </div>

            <div className="px-5 mt-4 space-y-4">
                {/* Complete profile prompt */}
                {!t?.full_name && (
                    <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
                        <p className="text-sm font-semibold text-[#FF6B35]">Complete Your Profile</p>
                        <p className="text-xs text-orange-500 mt-1">Add your details to start receiving bookings</p>
                        <button onClick={() => setShowEdit(true)} className="mt-2 text-xs font-bold text-[#FF6B35]">Edit Profile →</button>
                    </div>
                )}

                {/* Info cards */}
                {(t?.about || t?.experience_years || t?.shop_name) && (
                    <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
                        {t?.about && (
                            <div>
                                <p className="text-xs font-bold text-gray-500 mb-1">About Me</p>
                                <p className="text-xs text-gray-600 leading-relaxed">{t.about}</p>
                            </div>
                        )}
                        {t?.experience_years && (
                            <div className="flex justify-between">
                                <span className="text-xs text-gray-400">Experience</span>
                                <span className="text-xs font-semibold text-gray-700">{t.experience_years} years</span>
                            </div>
                        )}
                        {t?.gender_preference && (
                            <div className="flex justify-between">
                                <span className="text-xs text-gray-400">Specializes in</span>
                                <span className="text-xs font-semibold text-gray-700">{t.gender_preference}</span>
                            </div>
                        )}
                        {t?.shop_name && (
                            <div className="flex justify-between">
                                <span className="text-xs text-gray-400">Shop</span>
                                <span className="text-xs font-semibold text-gray-700">{t.shop_name}</span>
                            </div>
                        )}
                        {t?.shop_address && (
                            <div className="flex justify-between">
                                <span className="text-xs text-gray-400">Address</span>
                                <span className="text-xs font-semibold text-gray-700 text-right max-w-[60%]">{t.shop_address}</span>
                            </div>
                        )}
                    </div>
                )}

                {/* Specialties */}
                {specialties.length > 0 && (
                    <div>
                        <p className="text-sm font-bold text-gray-700 mb-2">Specialties</p>
                        <div className="flex flex-wrap gap-2">
                            {specialties.map(s => (
                                <span key={s} className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600">{s}</span>
                            ))}
                        </div>
                    </div>
                )}

                <TailorMenuNav onLogout={handleLogout} />

                {/* Delete Account */}
                <button
                    onClick={() => setShowDelete(true)}
                    className="w-full text-center text-xs text-red-400 py-3 font-medium"
                >
                    Delete Account
                </button>
            </div>

            {showDelete && (
                <DeleteAccountModal onConfirm={handleDeleteAccount} onCancel={() => setShowDelete(false)} />
            )}

            {showEdit && (
                <EditTailorProfileModal
                    profile={tailorProfile}
                    onClose={() => setShowEdit(false)}
                    onSaved={refreshTailorProfile}
                />
            )}

            <BottomNav variant="tailor" />
        </div>
    );
}