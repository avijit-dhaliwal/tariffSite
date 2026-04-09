'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { fetchTariffData, TariffData } from '@/utils/fetchData';

export default function AdminDashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [refreshResult, setRefreshResult] = useState<string | null>(null);
  const [tariffData, setTariffData] = useState<TariffData | null>(null);

  useEffect(() => {
    // Fetch current tariff data
    async function fetchCurrentData() {
      try {
        const data = await fetchTariffData();
        setTariffData(data);
        setLastUpdated(data.lastUpdated);
      } catch (error) {
        console.error('Error fetching current data:', error);
      }
    }
    
    fetchCurrentData();
  }, []);

  // Function to manually refresh data
  const handleRefreshData = async () => {
    setIsRefreshing(true);
    setRefreshResult(null);
    
    try {
      const response = await fetch('/api/refresh-data');
      const result = await response.json();
      
      if (result.success) {
        setRefreshResult(`Data refreshed successfully at ${new Date().toLocaleString()}`);
        setLastUpdated(result.lastUpdated);
        
        // Reload the tariff data
        const data = await fetchTariffData();
        setTariffData(data);
      } else {
        setRefreshResult(`Error: ${result.message}`);
      }
    } catch (error) {
      setRefreshResult(`Error refreshing data: ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">Tariff Data Dashboard</h1>
            <button
              onClick={handleRefreshData}
              disabled={isRefreshing}
              className={`px-4 py-2 rounded-md font-medium text-white ${
                isRefreshing ? 'bg-gray-400' : 'bg-primary-light dark:bg-primary-dark hover:bg-blue-600 dark:hover:bg-blue-800'
              }`}
            >
              {isRefreshing ? 'Refreshing...' : 'Refresh Data Now'}
            </button>
          </div>
          
          {refreshResult && (
            <div className={`p-4 mb-6 rounded-md ${refreshResult.includes('Error') ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200' : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'}`}>
              {refreshResult}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Current Data Status</h2>
              <div className="space-y-2">
                <p><span className="font-medium">Last Updated:</span> {lastUpdated ? new Date(lastUpdated).toLocaleString() : 'Unknown'}</p>
                <p><span className="font-medium">Countries with Data:</span> {tariffData ? Object.keys(tariffData.countries).length : 0}</p>
                <p><span className="font-medium">Categories:</span> {tariffData ? tariffData.categories.length : 0}</p>
                <p><span className="font-medium">Update Schedule:</span> Daily at midnight</p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Data Source Status</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-start border-b dark:border-gray-700 pb-2">
                  <div>
                    <p className="font-medium">World Trade Organization</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Tariff rates for WTO members</p>
                  </div>
                  <div className="text-right">
                    <p>Updates: <span className="font-medium">Monthly</span></p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Last: {lastUpdated ? new Date(lastUpdated).toLocaleDateString() : 'Unknown'}</p>
                  </div>
                </div>
                <div className="flex justify-between items-start border-b dark:border-gray-700 pb-2">
                  <div>
                    <p className="font-medium">World Bank WITS</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Trade statistics</p>
                  </div>
                  <div className="text-right">
                    <p>Updates: <span className="font-medium">Quarterly</span></p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Last: {lastUpdated ? new Date(lastUpdated).toLocaleDateString() : 'Unknown'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Country Data Overview</h2>
            {tariffData && (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Country</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Average Tariff</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Trade Volume</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Trading Partners</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                    {Object.entries(tariffData.countries).map(([code, country], index) => (
                      <tr key={code} className={index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-700' : ''}>
                        <td className="px-6 py-4 whitespace-nowrap">{country.name} ({code})</td>
                        <td className="px-6 py-4 whitespace-nowrap">{country.averageTariff}%</td>
                        <td className="px-6 py-4 whitespace-nowrap">${(country.tradeVolume / 1000000000000).toFixed(1)}T</td>
                        <td className="px-6 py-4 whitespace-nowrap">{Object.keys(country.relations).length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
} 