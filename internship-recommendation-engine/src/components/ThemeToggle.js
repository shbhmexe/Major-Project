'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    // useEffect only runs on the client, so now we can safely show the UI
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="w-10 h-10 rounded-full bg-slate-800/20 animate-pulse border border-slate-700/30"></div>
        );
    }

    const toggleTheme = () => {
        // Determine the next theme
        const newTheme = theme === 'dark' ? 'light' : 'dark';

        // Create a temporary circle element for the ripple effect
        const button = document.getElementById('theme-toggle-btn');
        if (button) {
            const rect = button.getBoundingClientRect();
            const circle = document.createElement('div');

            // Calculate diameter to cover the screen
            const diameter = Math.max(window.innerWidth, window.innerHeight) * 2.5;

            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${rect.left + rect.width / 2 - diameter / 2}px`;
            circle.style.top = `${rect.top + rect.height / 2 - diameter / 2}px`;
            circle.style.position = 'fixed';
            circle.style.borderRadius = '50%';
            circle.style.zIndex = '9999';
            circle.style.pointerEvents = 'none';

            // Set color based on the NEW theme we are switching TO
            // If switching to light, the ripple should be light (white/slate-100)
            // If switching to dark, the ripple should be dark (slate-900)
            circle.style.backgroundColor = newTheme === 'light' ? '#f8fafc' : '#0f172a';

            circle.style.transition = 'transform 0.5s ease-in-out';
            circle.style.transform = 'scale(0)';

            document.body.appendChild(circle);

            // Trigger animation
            requestAnimationFrame(() => {
                circle.style.transform = 'scale(1)';
            });

            // Change theme halfway through animation
            setTimeout(() => {
                setTheme(newTheme);
            }, 250);

            // Cleanup
            setTimeout(() => {
                document.body.removeChild(circle);
            }, 500);
        } else {
            // Fallback if button not found or for simple toggle
            setTheme(newTheme);
        }
    };

    return (
        <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className={`relative p-2 rounded-full transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-offset-2 ${theme === 'dark'
                    ? 'bg-slate-800 text-yellow-400 border-slate-700 hover:bg-slate-700 focus:ring-slate-600'
                    : 'bg-white text-indigo-600 border-slate-200 hover:bg-slate-50 focus:ring-indigo-500 shadow-sm'
                }`}
            aria-label="Toggle Theme"
        >
            <div className="relative w-5 h-5">
                <Sun
                    className={`absolute inset-0 w-full h-full transition-all duration-300 ${theme === 'dark' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                        }`}
                />
                <Moon
                    className={`absolute inset-0 w-full h-full transition-all duration-300 ${theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                        }`}
                />
            </div>
        </button>
    );
}
