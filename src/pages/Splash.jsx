import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scissors } from 'lucide-react';

export default function Splash() {
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => navigate('/Onboarding'), 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 40);
        return () => clearInterval(interval);
    }, [navigate]);

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center relative overflow-hidden">
            {/* Stitch pattern background */}
            <div className="absolute inset-0 opacity-[0.03]" style={{
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, #999 10px, #999 11px),
                          repeating-linear-gradient(-45deg, transparent, transparent 10px, #999 10px, #999 11px)`
            }} />

            <div className="relative z-10 flex flex-col items-center">
                <div className="flex items-center gap-3 mb-4">
                    <Scissors className="w-10 h-10 text-[#FF6B35] rotate-[-30deg]" strokeWidth={2.5} />
                    <h1 className="text-5xl font-extrabold tracking-tight text-[#FF6B35]">
                        StitchNow
                    </h1>
                </div>
                <p className="text-gray-400 text-lg font-medium tracking-wide">
                    Custom Clothes, Delivered Home.
                </p>
            </div>

            <div className="absolute bottom-20 w-48">
                <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-[#FF6B35] rounded-full transition-all duration-100 ease-linear"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
}