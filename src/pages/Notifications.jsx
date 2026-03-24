import React from 'react';
import { ArrowLeft, Bell, BellOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Notifications() {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex items-center gap-3 px-5 pt-12 pb-4 bg-white">
                <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                    <ArrowLeft className="w-5 h-5 text-gray-600" />
                </button>
                <h1 className="text-lg font-bold text-gray-900">Notifications</h1>
            </div>
            <div className="flex flex-col items-center justify-center py-20">
                <BellOff className="w-14 h-14 text-gray-200 mb-3" />
                <p className="text-base font-semibold text-gray-400">No notifications yet</p>
                <p className="text-xs text-gray-300 mt-1">You'll be notified about your orders here</p>
            </div>
        </div>
    );
}