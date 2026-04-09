'use client';

import React from 'react';
import { CountryData, CountryRelation, formatTradeVolume } from '@/utils/fetchData';

interface CountryDetailProps {
  country: CountryData;
  countryCode: string;
  onClose: () => void;
}

const CountryDetail: React.FC<CountryDetailProps> = ({ country, countryCode, onClose }) => {
  // Get top 5 trading partners
  const topTradingPartners = Object.entries(country.tradeRelations)
    .sort(([, a], [, b]) => b.tradeVolume - a.tradeVolume)
    .slice(0, 5);

  // Get highest tariff partners
  const highestTariffPartners = Object.entries(country.tradeRelations)
    .sort(([, a], [, b]) => b.tariffRate - a.tariffRate)
    .slice(0, 3);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <div className="bg-blue-600 p-4 flex justify-between items-center">
        <h2 className="text-xl font-bold text-white flex items-center">
          <span className="text-2xl mr-2">{countryCode}</span>
          <span>{country.name}</span>
        </h2>
        <button 
          onClick={onClose}
          className="text-white hover:text-gray-200 focus:outline-none"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>
      
      <div className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2 text-blue-700 dark:text-blue-300">Tariff Overview</h3>
            <p className="text-gray-800 dark:text-gray-200">
              <span className="font-bold text-2xl">{country.averageTariff}%</span>
              <span className="ml-2">Average Tariff Rate</span>
            </p>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Trade Volume: {formatTradeVolume(country.tradeVolume)}
            </p>
          </div>
          
          <div className="bg-green-50 dark:bg-green-900/30 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2 text-green-700 dark:text-green-300">Highest Tariff Relations</h3>
            <ul className="space-y-2">
              {highestTariffPartners.map(([partnerCode, relation]) => (
                <li key={partnerCode} className="flex justify-between">
                  <span className="font-medium">{partnerCode}</span>
                  <span className="font-bold text-green-700 dark:text-green-300">{relation.tariffRate}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div>
          <h3 className="font-semibold text-lg mb-3 text-gray-800 dark:text-gray-200">Top Trading Partners</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-100 dark:bg-gray-700">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Country</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Tariff Rate</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Trade Volume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-600">
                {topTradingPartners.map(([partnerCode, relation]) => (
                  <tr key={partnerCode} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{partnerCode}</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{relation.tariffRate}%</td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{formatTradeVolume(relation.tradeVolume)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetail; 