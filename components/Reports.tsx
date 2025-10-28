import React, { useState, useMemo } from 'react';
import type { LogData, Category } from '../types';

interface ReportsProps {
    logData: LogData;
    categories: Category[];
}

type ViewType = 'table' | 'graph' | 'line';

const ViewToggle: React.FC<{ view: ViewType; setView: (view: ViewType) => void }> = ({ view, setView }) => {
    const views: ViewType[] = ['table', 'graph', 'line'];
    const labels = { table: 'Table', graph: 'Bar Chart', line: 'Line Chart' };
    return (
        <div className="flex bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
            {views.map(v => (
                 <button
                    key={v}
                    onClick={() => setView(v)}
                    className={`w-full px-3 py-2 text-sm font-semibold rounded-md transition-colors ${
                        view === v ? 'bg-white dark:bg-gray-800 text-teal-600 shadow' : 'text-gray-600 dark:text-gray-300'
                    }`}
                >
                    {labels[v]}
                </button>
            ))}
        </div>
    );
};

export const Reports: React.FC<ReportsProps> = ({ logData, categories }) => {
    const allDates = Object.keys(logData).sort();
    
    const getInitialStartDate = () => {
       if (allDates.length > 0) return allDates[0];
       return new Date().toISOString().split('T')[0];
    };
    
    const getInitialEndDate = () => {
        return new Date().toISOString().split('T')[0];
    };

    const [startDate, setStartDate] = useState(getInitialStartDate);
    const [endDate, setEndDate] = useState(getInitialEndDate);
    const [view, setView] = useState<ViewType>('table');

    const { filteredData, stats, timeSeriesData } = useMemo(() => {
        const filtered: LogData = {};
        const datesInRange: string[] = [];
        
        for (const date in logData) {
            if (date >= startDate && date <= endDate) {
                filtered[date] = logData[date];
                datesInRange.push(date);
            }
        }
        datesInRange.sort();

        const calculatedStats: { [catId: string]: { [itemId: string]: { total: number } } } = {};
        const timeSeries: { [catId: string]: { [itemId: string]: number[] } } = {};

        for (const category of categories) {
            calculatedStats[category.id] = {};
            timeSeries[category.id] = {};
            for (const item of category.items) {
                calculatedStats[category.id][item.id] = { total: 0 };
                timeSeries[category.id][item.id] = Array(datesInRange.length).fill(0);
            }
        }
        
        datesInRange.forEach((date, dateIndex) => {
            for (const categoryId in filtered[date]) {
                if (calculatedStats[categoryId]) {
                    for (const itemId in filtered[date][categoryId]) {
                         if (calculatedStats[categoryId][itemId]) {
                            const value = filtered[date][categoryId][itemId];
                            calculatedStats[categoryId][itemId].total += value;
                            timeSeries[categoryId][itemId][dateIndex] = value;
                        }
                    }
                }
            }
        });

        return { 
            filteredData: filtered, 
            stats: calculatedStats, 
            timeSeriesData: {
                labels: datesInRange,
                data: timeSeries
            } 
        };
    }, [logData, categories, startDate, endDate]);

    const hasData = Object.keys(filteredData).length > 0;

    const renderTableView = () => (
        <div className="space-y-6">
            {categories.map(category => {
                const categoryStats = stats[category.id];
                // FIX: Cast item to the correct type to access 'total' property.
                if (!categoryStats || !Object.values(categoryStats).some(item => (item as { total: number }).total > 0)) return null;

                return (
                    <div key={category.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">{category.name}</h3>
                        <div className="space-y-3">
                            {category.items.map(item => {
                                const itemStat = categoryStats[item.id];
                                if (!itemStat || itemStat.total === 0) return null;

                                return (
                                    <div key={item.id} className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-md">
                                        <div className="flex justify-between items-center">
                                            <p className="text-md text-gray-600 dark:text-gray-300">{item.name}</p>
                                            <p className="text-lg font-bold text-teal-600 dark:text-teal-400">{itemStat.total} {item.type === 'binary' ? 'day(s)' : ''}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
    
    const renderGraphView = () => (
        <div className="space-y-8">
            {categories.map(category => {
                 const categoryStats = stats[category.id];
                 // FIX: Cast item to the correct type to access 'total' property.
                 if (!categoryStats || !Object.values(categoryStats).some(item => (item as { total: number }).total > 0)) return null;
                 
                 const categoryMax = Math.max(...category.items.map(item => categoryStats[item.id]?.total || 0));
                 if (categoryMax === 0) return null;

                return (
                    <div key={category.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                        <h3 className="text-lg font-semibold mb-6 text-gray-700 dark:text-gray-200">{category.name}</h3>
                        <div className="space-y-6">
                            {category.items.map(item => {
                                const itemStat = categoryStats[item.id];
                                if (!itemStat || itemStat.total === 0) return null;
                                const barWidth = categoryMax > 0 ? (itemStat.total / categoryMax) * 100 : 0;
                                return (
                                     <div key={item.id}>
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{item.name}</span>
                                            <span className="text-sm font-bold text-teal-600 dark:text-teal-400">{itemStat.total}</span>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                                            <div 
                                                className="bg-teal-500 h-4 rounded-full transition-all duration-500 ease-out" 
                                                style={{ width: `${barWidth}%` }}
                                            ></div>
                                        </div>
                                     </div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );

    const renderLineChartView = () => {
        const colors = ['#14b8a6', '#f97316', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444'];
        return (
            <div className="space-y-8">
                {categories.map(category => {
                    const categoryData = timeSeriesData.data[category.id];
                    // FIX: Cast item 'd' to number[] to use the 'some' method.
                    if (!categoryData || !Object.values(categoryData).some(d => (d as number[]).some(v => v > 0))) return null;

                    // FIX: Cast Object.values to number[][] to correctly type allValues as number[] for Math.max.
                    const allValues = (Object.values(categoryData) as number[][]).flat();
                    const maxVal = Math.max(...allValues, 1); // Avoid division by zero
                    
                    const width = 500, height = 250, padding = 40;
                    const points = timeSeriesData.labels.length - 1 || 1;
                    
                    return (
                        <div key={category.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
                            <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">{category.name}</h3>
                            <div className="overflow-x-auto">
                                <svg viewBox={`0 0 ${width} ${height}`} className="min-w-[500px]">
                                    {/* Y-Axis */}
                                    <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="currentColor" className="text-gray-300 dark:text-gray-600" />
                                    {Array.from({length: 5}).map((_, i) => (
                                        <text key={i} x={padding - 8} y={(height - 2 * padding) * (1 - i / 4) + padding} textAnchor="end" alignmentBaseline="middle" className="text-xs fill-current text-gray-500">
                                            {Math.round(maxVal * i / 4)}
                                        </text>
                                    ))}

                                    {/* X-Axis */}
                                    <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="currentColor" className="text-gray-300 dark:text-gray-600" />
                                    {timeSeriesData.labels.length > 1 && (
                                        <>
                                            <text x={padding} y={height - padding + 15} textAnchor="start" className="text-xs fill-current text-gray-500">{new Date(timeSeriesData.labels[0]).toLocaleDateString('en-CA')}</text>
                                            <text x={width - padding} y={height - padding + 15} textAnchor="end" className="text-xs fill-current text-gray-500">{new Date(timeSeriesData.labels[timeSeriesData.labels.length - 1]).toLocaleDateString('en-CA')}</text>
                                        </>
                                    )}

                                    {/* Lines */}
                                    {category.items.map((item, index) => {
                                        const itemData = categoryData[item.id];
                                        if (!itemData || itemData.every(v => v === 0)) return null;

                                        const path = itemData.map((val, i) => {
                                            const x = (width - 2 * padding) / points * i + padding;
                                            const y = (height - 2 * padding) * (1 - val / maxVal) + padding;
                                            return `${i === 0 ? 'M' : 'L'}${x},${y}`;
                                        }).join(' ');

                                        return <path key={item.id} d={path} fill="none" stroke={colors[index % colors.length]} strokeWidth="2" />;
                                    })}
                                </svg>
                            </div>
                             {/* Legend */}
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-4">
                                {category.items.map((item, index) => {
                                     const itemData = categoryData[item.id];
                                     if (!itemData || itemData.every(v => v === 0)) return null;
                                     return (
                                        <div key={item.id} className="flex items-center">
                                            <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: colors[index % colors.length] }}></div>
                                            <span className="text-xs text-gray-600 dark:text-gray-300">{item.name}</span>
                                        </div>
                                     );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Reports</h1>
                <p className="text-md text-gray-500 dark:text-gray-400">Analyze your progress</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div>
                        <label htmlFor="start-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Start Date</label>
                        <input
                            id="start-date"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                        />
                     </div>
                     <div>
                        <label htmlFor="end-date" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">End Date</label>
                         <input
                            id="end-date"
                            type="date"
                            value={endDate}
                            min={startDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-teal-500 focus:border-teal-500"
                        />
                     </div>
                </div>
                 <ViewToggle view={view} setView={setView} />
            </div>

            {!hasData ? (
                <div className="text-center py-10 px-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                    <h3 className="text-lg font-semibold">No Data for this Period</h3>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">Try adjusting the date range or add some new entries in the tracker!</p>
                </div>
            ) : (
                view === 'table' ? renderTableView() : view === 'graph' ? renderGraphView() : renderLineChartView()
            )}
        </div>
    );
};