
import React from 'react';
import { MORNING_AZKAR, EVENING_AZKAR } from '../constants';
import type { Zikr } from '../types';

const ZikrCard: React.FC<{ zikr: Zikr }> = ({ zikr }) => (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <p className="text-lg text-right font-semibold text-teal-700 dark:text-teal-400 leading-loose mb-3" dir="rtl">{zikr.arabic}</p>
        <p className="text-sm italic text-gray-500 dark:text-gray-400 mb-2">{zikr.transliteration}</p>
        <p className="text-sm text-gray-600 dark:text-gray-300">{zikr.translation}</p>
    </div>
);

export const AzkarView: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Daily Azkar</h1>
                <p className="text-md text-gray-500 dark:text-gray-400">Remembrances for morning and evening.</p>
            </div>
            <div>
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Morning Azkar</h2>
                <div className="space-y-4">
                    {MORNING_AZKAR.map((zikr, index) => <ZikrCard key={`morning-${index}`} zikr={zikr} />)}
                </div>
            </div>
            <div>
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Evening Azkar</h2>
                <div className="space-y-4">
                    {EVENING_AZKAR.map((zikr, index) => <ZikrCard key={`evening-${index}`} zikr={zikr} />)}
                </div>
            </div>
        </div>
    );
};
