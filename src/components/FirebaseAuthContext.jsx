import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { db } from './firebase';
import { collection, query, where, getDocs, doc, setDoc } from 'firebase/firestore';

const FirebaseAuthContext = createContext(null);

export function FirebaseAuthProvider({ children }) {
    const [firebaseUser, setFirebaseUser] = useState(null);
    const [customerProfile, setCustomerProfile] = useState(null);
    const [tailorProfile, setTailorProfile] = useState(null);
    const [userRole, setUserRole] = useState(null); // 'customer' | 'tailor' | null
    const [loadingAuth, setLoadingAuth] = useState(true);
    const [profileError, setProfileError] = useState(null);

    useEffect(() => {
        const unsub = onAuthStateChanged(auth, async (fbUser) => {
            if (fbUser) {
                setFirebaseUser(fbUser);
                await loadProfile(fbUser);
            } else {
                setFirebaseUser(null);
                setCustomerProfile(null);
                setTailorProfile(null);
                setUserRole(null);
            }
            setLoadingAuth(false);
        });
        return unsub;
    }, []);

    const getPhone = (fbUser) =>
        (fbUser.phoneNumber || '').replace(/^\+91/, '').replace(/\s/g, '');

    const loadProfile = async (fbUser, roleHint) => {
        setProfileError(null);
        const rawPhone = getPhone(fbUser);
        if (!rawPhone) {
            setProfileError('Could not read phone number from auth.');
            return;
        }

        // roleHint from login button click takes priority, then sessionStorage, then check both
        const role = roleHint || sessionStorage.getItem('sn_role');

        try {
            // Always check Tailor first if role hint says tailor
            if (role === 'tailor') {
                const q = query(collection(db, 'tailors'), where('phone', '==', rawPhone));
                const snap = await getDocs(q);
                if (!snap.empty) {
                    setTailorProfile({ id: snap.docs[0].id, ...snap.docs[0].data() });
                    setCustomerProfile(null);
                    setUserRole('tailor');
                    sessionStorage.setItem('sn_role', 'tailor');
                    return;
                }
                // No tailor record yet (first login after registration) — create minimal
                const newRef = doc(collection(db, 'tailors'));
                const newTailor = {
                    phone: rawPhone,
                    status: 'pending',
                    available: false,
                };
                await setDoc(newRef, newTailor);
                setTailorProfile({ id: newRef.id, ...newTailor });
                setCustomerProfile(null);
                setUserRole('tailor');
                sessionStorage.setItem('sn_role', 'tailor');
                return;
            }

            if (role === 'customer') {
                const q = query(collection(db, 'customers'), where('phone', '==', rawPhone));
                const snap = await getDocs(q);
                if (!snap.empty) {
                    setCustomerProfile({ id: snap.docs[0].id, ...snap.docs[0].data() });
                    setTailorProfile(null);
                    setUserRole('customer');
                    sessionStorage.setItem('sn_role', 'customer');
                    return;
                }
                // Auto-create customer profile
                const newRef = doc(collection(db, 'customers'));
                const newCustomer = {
                    phone: rawPhone,
                    full_name: '',
                    city: '',
                    loyalty_points: 0,
                };
                await setDoc(newRef, newCustomer);
                setCustomerProfile({ id: newRef.id, ...newCustomer });
                setTailorProfile(null);
                setUserRole('customer');
                sessionStorage.setItem('sn_role', 'customer');
                return;
            }

            // No role hint — check tailor first, then customer (for session restores / page refresh)
            const qTailors = query(collection(db, 'tailors'), where('phone', '==', rawPhone));
            const qCustomers = query(collection(db, 'customers'), where('phone', '==', rawPhone));
            
            const [snapT, snapC] = await Promise.all([getDocs(qTailors), getDocs(qCustomers)]);

            if (!snapT.empty) {
                setTailorProfile({ id: snapT.docs[0].id, ...snapT.docs[0].data() });
                setCustomerProfile(null);
                setUserRole('tailor');
                sessionStorage.setItem('sn_role', 'tailor');
            } else if (!snapC.empty) {
                setCustomerProfile({ id: snapC.docs[0].id, ...snapC.docs[0].data() });
                setTailorProfile(null);
                setUserRole('customer');
                sessionStorage.setItem('sn_role', 'customer');
            } else {
                // Completely new user with no profile yet (edge case)
                setUserRole(null);
            }
        } catch (e) {
            console.error('Profile load error:', e);
            setProfileError('Failed to load profile. Please check your connection.');
        }
    };

    // Called by AuthScreen right before OTP confirm
    const setLoginRole = (role) => {
        sessionStorage.setItem('sn_role', role);
    };

    const refreshProfile = async () => {
        if (!firebaseUser) return;
        await loadProfile(firebaseUser, sessionStorage.getItem('sn_role'));
    };

    const refreshTailorProfile = async () => {
        if (!firebaseUser) return;
        const rawPhone = getPhone(firebaseUser);
        const snap = await getDocs(query(collection(db, 'tailors'), where('phone', '==', rawPhone)));
        if (!snap.empty) setTailorProfile({ id: snap.docs[0].id, ...snap.docs[0].data() });
    };

    const logout = async () => {
        await signOut(auth);
        sessionStorage.removeItem('sn_role');
        setCustomerProfile(null);
        setTailorProfile(null);
        setUserRole(null);
        setFirebaseUser(null);
    };

    return (
        <FirebaseAuthContext.Provider value={{
            firebaseUser,
            customerProfile,
            tailorProfile,
            userRole,
            loadingAuth,
            profileError,
            setLoginRole,
            refreshProfile,
            refreshTailorProfile,
            logout,
        }}>
            {children}
        </FirebaseAuthContext.Provider>
    );
}

export function useFirebaseAuth() {
    const ctx = useContext(FirebaseAuthContext);
    if (!ctx) throw new Error('useFirebaseAuth must be used inside FirebaseAuthProvider');
    return ctx;
}