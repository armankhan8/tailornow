import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Ruler, Palette, Package } from 'lucide-react';

const slides = [
    {
        icon: Ruler,
        color: '#FF6B35',
        bg: 'bg-orange-50',
        heading: 'Book a Tailor at Home',
        subtext: 'A certified tailor visits you, takes precise measurements and shows fabric options',
        emoji: '🏠✂️'
    },
    {
        icon: Palette,
        color: '#784BA0',
        bg: 'bg-purple-50',
        heading: 'Choose Your Style & Fabric',
        subtext: 'Pick from 100+ fabrics, patterns, and garment styles that suit your taste',
        emoji: '🎨👗'
    },
    {
        icon: Package,
        color: '#1A936F',
        bg: 'bg-green-50',
        heading: 'Delivered to Your Door',
        subtext: 'Your custom-fit garment is stitched and delivered in 3 to 5 days',
        emoji: '📦🚪'
    }
];

export default function Onboarding() {
    const [current, setCurrent] = useState(0);
    const navigate = useNavigate();

    const goNext = () => {
        if (current === slides.length - 1) {
            navigate('/AuthScreen');
        } else {
            setCurrent(current + 1);
        }
    };

    const slide = slides[current];

    return (
        <div className="min-h-screen bg-white flex flex-col px-6 pt-12 pb-8">
            <div className="flex justify-end">
                <button onClick={() => navigate('/AuthScreen')} className="text-gray-400 font-medium text-sm">
                    Skip
                </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
                <div className={`w-64 h-64 rounded-3xl ${slide.bg} flex items-center justify-center mb-10`}>
                    <span className="text-8xl">{slide.emoji}</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 text-center mb-3">
                    {slide.heading}
                </h2>
                <p className="text-gray-400 text-center text-base leading-relaxed max-w-xs">
                    {slide.subtext}
                </p>
            </div>

            <div className="flex items-center justify-center gap-2 mb-8">
                {slides.map((_, i) => (
                    <div
                        key={i}
                        className="h-2 rounded-full transition-all duration-300"
                        style={{
                            width: i === current ? 24 : 8,
                            backgroundColor: i === current ? '#FF6B35' : '#E5E7EB'
                        }}
                    />
                ))}
            </div>

            <Button
                onClick={goNext}
                className="w-full h-14 rounded-full text-base font-semibold text-white"
                style={{ backgroundColor: '#FF6B35' }}
            >
                {current === slides.length - 1 ? 'Get Started' : 'Next'}
            </Button>
        </div>
    );
}