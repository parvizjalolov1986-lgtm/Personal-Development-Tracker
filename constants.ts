import type { Category, Zikr } from './types';

export const INITIAL_CATEGORIES: Category[] = [
    {
        id: 'c1',
        name: 'Prayers',
        items: [
            { id: 'c1i1', name: 'Fajr', type: 'binary' },
            { id: 'c1i2', name: 'Dhuhr', type: 'binary' },
            { id: 'c1i3', name: 'Asr', type: 'binary' },
            { id: 'c1i4', name: 'Maghrib', type: 'binary' },
            { id: 'c1i5', name: 'Isha', type: 'binary' },
        ],
    },
    {
        id: 'c2',
        name: 'Quran',
        items: [
            { id: 'c2i1', name: 'Recitation (pages)', type: 'numeric' },
            { id: 'c2i2', name: 'Tafseer (pages)', type: 'numeric' },
            { id: 'c2i3', name: 'Translation (pages)', type: 'numeric' },
        ],
    },
    {
        id: 'c3',
        name: 'Azkar',
        items: [
            { id: 'c3i1', name: 'Morning', type: 'binary' },
            { id: 'c3i2', name: 'Evening', type: 'binary' },
        ],
    },
    {
        id: 'c4',
        name: 'Books',
        items: [
            { id: 'c4i1', name: 'Reading (pages)', type: 'numeric' },
        ],
    },
];

// FIX: Added SURAH_LIST for QuranReader component.
export const SURAH_LIST = [
    { number: 1, name: 'Al-Fatihah', verses: 7 },
    { number: 2, name: 'Al-Baqarah', verses: 286 },
    { number: 18, name: 'Al-Kahf', verses: 110 },
    { number: 67, name: 'Al-Mulk', verses: 30 },
    { number: 112, name: 'Al-Ikhlas', verses: 4 },
    { number: 113, name: 'Al-Falaq', verses: 5 },
    { number: 114, name: 'An-Nas', verses: 6 },
];

// FIX: Added RECOMMENDED_BOOKS for BooksList component.
export const RECOMMENDED_BOOKS = [
    { title: 'The Sealed Nectar', author: 'Safiur Rahman Mubarakpuri', coverUrl: 'https://i.ibb.co/5Wp3kY6/sealed-nectar.jpg' },
    { title: 'Riyad as-Salihin', author: 'Imam an-Nawawi', coverUrl: 'https://i.ibb.co/7bQyZgV/riyad-as-salihin.jpg' },
    { title: 'Don\'t Be Sad', author: 'Aaidh ibn Abdullah al-Qarni', coverUrl: 'https://i.ibb.co/z5wQz6R/dont-be-sad.jpg' },
    { title: 'The Productive Muslim', author: 'Mohammed Faris', coverUrl: 'https://i.ibb.co/PN4Hw74/productive-muslim.jpg' },
];

// FIX: Added MORNING_AZKAR for AzkarView component.
export const MORNING_AZKAR: Zikr[] = [
    {
        arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        transliteration: "Aṣbaḥnā wa aṣbaḥal-mulku lillāh, walḥamdulillāh, lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli shay'in qadīr.",
        translation: "We have reached the morning and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner, to Him belongs all sovereignty and praise and He is over all things omnipotent."
    },
];

// FIX: Added EVENING_AZKAR for AzkarView component.
export const EVENING_AZKAR: Zikr[] = [
    {
        arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
        transliteration: "Amsaynā wa amsal-mulku lillāh, walḥamdulillāh, lā ilāha illallāhu waḥdahu lā sharīka lah, lahul-mulku wa lahul-ḥamdu wa huwa 'alā kulli shay'in qadīr.",
        translation: "We have reached the evening and at this very time all sovereignty belongs to Allah, and all praise is for Allah. None has the right to be worshipped except Allah, alone, without partner, to Him belongs all sovereignty and praise and He is over all things omnipotent."
    },
];
