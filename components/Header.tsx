import React from 'react';
import { HomeIcon, ChartBarIcon, CogIcon } from './icons/Icons';

interface HeaderProps {
    currentView: string;
    setView: (view: string) => void;
}

interface NavItemProps {
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col md:flex-row items-center justify-center w-full md:w-auto px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
            isActive
                ? 'text-teal-500 bg-teal-50 dark:bg-gray-800'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
    >
        {icon}
        <span className="mt-1 md:mt-0 md:ml-2">{label}</span>
    </button>
);

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
    const navItems = [
        { id: 'tracker', label: 'Tracker', icon: <HomeIcon /> },
        { id: 'reports', label: 'Reports', icon: <ChartBarIcon /> },
        { id: 'settings', label: 'Settings', icon: <CogIcon /> },
    ];

    return (
        <>
            {/* Top Navbar for md and up */}
            <header className="hidden md:flex fixed top-0 left-0 right-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-sm z-50 h-16 items-center justify-center">
                <div className="max-w-4xl w-full px-8 flex justify-between items-center">
                    <h1 className="text-xl font-bold text-teal-600 dark:text-teal-400">Deen Tracker</h1>
                    <nav className="flex items-center space-x-2">
                        {navItems.map(item => (
                            <NavItem
                                key={item.id}
                                label={item.label}
                                icon={item.icon}
                                isActive={currentView === item.id}
                                onClick={() => setView(item.id)}
                            />
                        ))}
                    </nav>
                </div>
            </header>

            {/* Bottom Navbar for mobile */}
            <header className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-t border-gray-200 dark:border-gray-700 z-50">
                <nav className="grid grid-cols-3">
                    {navItems.map(item => (
                         <NavItem
                            key={item.id}
                            label={item.label}
                            icon={item.icon}
                            isActive={currentView === item.id}
                            onClick={() => setView(item.id)}
                        />
                    ))}
                </nav>
            </header>
        </>
    );
};
