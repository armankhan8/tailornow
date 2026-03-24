import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { FirebaseAuthProvider } from './components/FirebaseAuthContext';

import Splash from './pages/Splash';
import Onboarding from './pages/Onboarding';
import AuthScreen from './pages/AuthScreen';
import CustomerHome from './pages/CustomerHome';
import BookTailor from './pages/BookTailor';
import OrderTracking from './pages/OrderTracking';
import Collections from './pages/Collections';
import CustomerProfile from './pages/CustomerProfile';
import TailorDashboard from './pages/TailorDashboard';
import TailorProfile from './pages/TailorProfile';
import MyOrders from './pages/MyOrders';
import SavedAddresses from './pages/SavedAddresses';
import PaymentMethods from './pages/PaymentMethods';
import Notifications from './pages/Notifications';
import ReferAndEarn from './pages/ReferAndEarn';
import HelpSupport from './pages/HelpSupport';
import RegisterScreen from './pages/RegisterScreen';
import TailorBookings from './pages/TailorBookings';
import TailorOrders from './pages/TailorOrders';
import TailorEarnings from './pages/TailorEarnings';
import TailorAvailability from './pages/TailorAvailability';
import TailorSubscription from './pages/TailorSubscription';

function App() {
    return (
        <FirebaseAuthProvider>
            <QueryClientProvider client={queryClientInstance}>
                <Router>
                    <Routes>
                        <Route path="/" element={<Navigate to="/Splash" replace />} />
                        <Route path="/Splash" element={<Splash />} />
                        <Route path="/Onboarding" element={<Onboarding />} />
                        <Route path="/AuthScreen" element={<AuthScreen />} />
                        <Route path="/CustomerHome" element={<CustomerHome />} />
                        <Route path="/BookTailor" element={<BookTailor />} />
                        <Route path="/OrderTracking" element={<OrderTracking />} />
                        <Route path="/Collections" element={<Collections />} />
                        <Route path="/CustomerProfile" element={<CustomerProfile />} />
                        <Route path="/TailorDashboard" element={<TailorDashboard />} />
                        <Route path="/TailorProfile" element={<TailorProfile />} />
                        <Route path="/MyOrders" element={<MyOrders />} />
                        <Route path="/SavedAddresses" element={<SavedAddresses />} />
                        <Route path="/PaymentMethods" element={<PaymentMethods />} />
                        <Route path="/Notifications" element={<Notifications />} />
                        <Route path="/ReferAndEarn" element={<ReferAndEarn />} />
                        <Route path="/HelpSupport" element={<HelpSupport />} />
                        <Route path="/RegisterScreen" element={<RegisterScreen />} />
                        <Route path="/TailorBookings" element={<TailorBookings />} />
                        <Route path="/TailorOrders" element={<TailorOrders />} />
                        <Route path="/TailorEarnings" element={<TailorEarnings />} />
                        <Route path="/TailorAvailability" element={<TailorAvailability />} />
                        <Route path="/TailorSubscription" element={<TailorSubscription />} />
                        <Route path="*" element={<PageNotFound />} />
                    </Routes>
                </Router>
                <Toaster />
            </QueryClientProvider>
        </FirebaseAuthProvider>
    )
}

export default App