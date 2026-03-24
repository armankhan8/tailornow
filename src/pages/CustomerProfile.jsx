import React, { useState } from 'react';
import BottomNav from '../components/BottomNav';
import MeasurementsCard from '../components/profile/MeasurementsCard';
import ProfileMenu from '../components/profile/ProfileMenu';
import EditProfileModal from '../components/profile/EditProfileModal';
import EditMeasurementsModal from '../components/profile/EditMeasurementsModal';
import { useFirebaseAuth } from '../components/FirebaseAuthContext';
import { Pencil } from 'lucide-react';
import { db } from '../components/firebase';
import { doc, deleteDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import DeleteAccountModal from '../components/profile/DeleteAccountModal';

export default function CustomerProfile() {
    const { customerProfile, refreshProfile, logout, loadingAuth } = useFirebaseAuth();
    const [showEditProfile, setShowEditProfile] = useState(false);
    const [showEditMeasurements, setShowEditMeasurements] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/AuthScreen');
    };

    const handleDeleteAccount = async () => {
        if (customerProfile?.id) {
            await deleteDoc(doc(db, 'customers', customerProfile.id));
        }
        await logout();
        navigate('/AuthScreen');
    };

    if (loadingAuth) {
        return <div className="min-h-screen bg-white flex items-center justify-center text-gray-400 text-sm">Loading...</div>;
    }

    const name = customerProfile?.full_name || 'Your Name';
    const phone = customerProfile?.phone || '';
    const initial = name.charAt(0).toUpperCase() || '?';

    return (
        <div className="min-h-screen bg-gray-50 pb-28">
            {/* Header */}
            <div className="bg-white px-5 pt-12 pb-6">
                <div className="flex items-center justify-between mb-5">
                    <h1 className="text-xl font-bold text-gray-900">My Profile</h1>
                    <button
                        onClick={handleLogout}
                        className="text-sm text-red-400 font-medium"
                    >
                        Sign Out
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    <div
                        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white shrink-0"
                        style={{ background: 'linear-gradient(135deg, #FF6B35, #FF8F65)' }}
                    >
                        {initial}
                    </div>
                    <div className="flex-1">
                        <p className="text-lg font-bold text-gray-900">{name}</p>
                        {phone && <p className="text-sm text-gray-400">+91 {phone}</p>}
                        {customerProfile?.city && <p className="text-xs text-gray-400">{customerProfile.city}</p>}
                    </div>
                    <button
                        onClick={() => setShowEditProfile(true)}
                        className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center"
                    >
                        <Pencil className="w-4 h-4 text-[#FF6B35]" />
                    </button>
                </div>
            </div>

            <div className="px-5 space-y-4 mt-4">
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-bold text-gray-700">My Measurements</h3>
                        <button onClick={() => setShowEditMeasurements(true)} className="text-xs text-[#FF6B35] font-semibold">
                            Edit
                        </button>
                    </div>
                    <MeasurementsCard measurements={customerProfile?.measurements} />
                </div>

                <ProfileMenu onLogout={handleLogout} />

                {/* Delete Account */}
                <button
                    onClick={() => setShowDelete(true)}
                    className="w-full text-center text-xs text-red-400 py-3 font-medium"
                >
                    Delete Account
                </button>
            </div>

            {showEditProfile && (
                <EditProfileModal
                    profile={customerProfile}
                    onClose={() => setShowEditProfile(false)}
                    onSaved={refreshProfile}
                />
            )}
            {showEditMeasurements && (
                <EditMeasurementsModal
                    measurements={customerProfile?.measurements}
                    profileId={customerProfile?.id}
                    onClose={() => setShowEditMeasurements(false)}
                    onSaved={refreshProfile}
                />
            )}
            {showDelete && (
                <DeleteAccountModal
                    onConfirm={handleDeleteAccount}
                    onCancel={() => setShowDelete(false)}
                />
            )}

            <BottomNav variant="customer" />
        </div>
    );
}