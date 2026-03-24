// @ts-nocheck
import React, { useState } from 'react';
import { MapPin, Loader2, X } from 'lucide-react';
import { useLocation } from '@/hooks/useLocation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function LocationPrompt({ isOpen, onClose, onLocationAcquired }) {
    const { requestLocation, loading, error } = useLocation();
    const [manualCity, setManualCity] = useState('');
    const [showManual, setShowManual] = useState(false);

    if (!isOpen) return null;

    const handleAutoLocation = async () => {
        const coords = await requestLocation();
        if (coords) {
            onLocationAcquired(coords);
        } else {
            setShowManual(true);
        }
    };

    const handleManualSubmit = () => {
        if (!manualCity.trim()) return;
        onLocationAcquired({ city: manualCity.trim() });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6 backdrop-blur-sm">
            <div className="bg-white rounded-3xl w-full max-w-sm p-6 shadow-xl relative overflow-hidden">
                {!showManual ? (
                    <div className="flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-[#FFF3ED] rounded-full flex items-center justify-center mb-4">
                            <MapPin className="w-8 h-8 text-[#FF6B35]" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Find Nearby Services</h3>
                        <p className="text-sm text-gray-500 mb-6">
                            Allow location access to show nearby tailors and accurate service delivery options.
                        </p>
                        
                        <div className="w-full space-y-3">
                            <Button 
                                onClick={handleAutoLocation} 
                                disabled={loading}
                                className="w-full h-12 rounded-xl bg-[#FF6B35] hover:bg-[#E85D2A] text-white font-semibold flex items-center justify-center gap-2"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Allow Location Access'}
                            </Button>
                            
                            <button 
                                onClick={() => setShowManual(true)}
                                className="w-full h-12 rounded-xl text-gray-500 font-medium text-sm hover:bg-gray-50 transition-colors"
                            >
                                Enter location manually
                            </button>
                        </div>
                        {error && <p className="text-xs text-red-500 mt-4">{error}</p>}
                    </div>
                ) : (
                    <div className="flex flex-col">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-gray-900">Enter Your Location</h3>
                            <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
                                <X className="w-5 h-5 text-gray-400" />
                            </button>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">
                            Enter your City, Area, or Pincode to search for services nearby.
                        </p>
                        <Input 
                            value={manualCity}
                            onChange={(e) => setManualCity(e.target.value)}
                            placeholder="e.g. New Delhi, 110001" 
                            className="h-12 rounded-xl mb-4"
                            autoFocus
                            onKeyDown={e => e.key === 'Enter' && handleManualSubmit()}
                        />
                        <Button 
                            onClick={handleManualSubmit}
                            disabled={!manualCity.trim()}
                            className="w-full h-12 rounded-xl bg-[#FF6B35] hover:bg-[#E85D2A] text-white font-semibold"
                        >
                            Confirm Location
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
