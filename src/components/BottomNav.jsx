import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, CalendarPlus, Package, User, DollarSign, BookOpen } from 'lucide-react';

const customerTabs = [
    { path: '/CustomerHome', label: 'Home', icon: Home },
    { path: '/Collections', label: 'Explore', icon: Search },
    { path: '/BookTailor', label: 'Book', icon: CalendarPlus },
    { path: '/OrderTracking', label: 'Orders', icon: Package },
    { path: '/CustomerProfile', label: 'Profile', icon: User },
];

const tailorTabs = [
    { path: '/TailorDashboard', label: 'Home', icon: Home },
    { path: '/TailorBookings', label: 'Bookings', icon: BookOpen },
    { path: '/TailorOrders', label: 'Orders', icon: Package },
    { path: '/TailorEarnings', label: 'Earnings', icon: DollarSign },
    { path: '/TailorProfile', label: 'Profile', icon: User },
];

export default function BottomNav({ variant = 'customer' }) {
    const location = useLocation();
    const tabs = variant === 'tailor' ? tailorTabs : customerTabs;
    const activeColor = variant === 'tailor' ? '#1A936F' : '#FF6B35';

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50">
            <div className="flex items-center justify-around py-2 pb-[max(8px,env(safe-area-inset-bottom))] max-w-lg mx-auto">
                {tabs.map(tab => {
                    const isActive = location.pathname === tab.path;
                    const Icon = tab.icon;
                    return (
                        <Link key={tab.label} to={tab.path} className="flex flex-col items-center gap-0.5 min-w-[56px]">
                            <Icon className="w-5 h-5" style={{ color: isActive ? activeColor : '#9CA3AF' }} strokeWidth={isActive ? 2.5 : 1.8} />
                            <span className="text-[10px] font-medium" style={{ color: isActive ? activeColor : '#9CA3AF' }}>
                                {tab.label}
                            </span>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}