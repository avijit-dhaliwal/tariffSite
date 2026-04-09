'use client';

import React, { useState, useEffect, Dispatch, SetStateAction } from 'react';
import dynamic from 'next/dynamic';
import { CsvTariffData, fetchTariffData } from '@/utils/fetchData';
import { ViewMode } from '@/components/SimpleMap';

// Define WorldMap component props
interface WorldMapProps {
  data: CsvTariffData | null;
  selectedCountry: string | null;
  setSelectedCountry: Dispatch<SetStateAction<string | null>>;
}

// Dynamically import the SimpleMap component with no SSR
const SimpleMap = dynamic(() => import('@/components/SimpleMap'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-[700px] bg-white">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-2"></div>
        <p className="text-sm text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
});

const WorldMap: React.FC<WorldMapProps> = ({ 
  data, 
  selectedCountry: externalSelectedCountry, 
  setSelectedCountry: setExternalSelectedCountry 
}) => {
  const [internalSelectedCountry, setInternalSelectedCountry] = useState<string | null>(externalSelectedCountry);
  const [viewMode, setViewMode] = useState<ViewMode>('fromUS');

  // Single useEffect to keep internal and external state in sync
  useEffect(() => {
    if (internalSelectedCountry !== externalSelectedCountry) {
      setInternalSelectedCountry(externalSelectedCountry);
    }
  }, [externalSelectedCountry]);

  // Handle internal state changes and propagate to parent
  const handleCountrySelect = (country: string | null) => {
    setInternalSelectedCountry(country);
    setExternalSelectedCountry(country);
  };

  // Define the tab options similar to the example site
  const tabOptions = [
    { id: 'fromUS', label: 'US Tariffs on Imports' },
    { id: 'onUS', label: 'Foreign Tariffs on US' }
  ];

  return (
    <div className="w-full">
      {/* Map Container */}
      <div className="map-container">
        <SimpleMap 
          data={data}
          selectedCountry={internalSelectedCountry}
          setSelectedCountry={handleCountrySelect}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      </div>
      
      {/* View Mode Selector - exactly like the example site */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-xs mx-auto my-8">
          <div className="bg-gray-100 p-1 rounded-lg flex">
            {tabOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setViewMode(option.id as ViewMode)}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  viewMode === option.id
                    ? 'bg-white shadow-sm text-primary-500'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="container mx-auto px-4 md:px-6 mb-8">
        <div className="max-w-2xl mx-auto bg-white shadow-sm rounded-xl p-6">
          <h3 className="text-lg font-medium mb-4 text-gray-800">
            {viewMode === 'fromUS' ? 'US Tariffs on Imports' : 'Foreign Tariffs on US Goods'}
          </h3>
          <div className="grid grid-cols-5 gap-4">
            {viewMode === 'fromUS' ? (
              <>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-blue-50 rounded"></div>
                  <span className="text-sm text-gray-600">0-5%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-blue-200 rounded"></div>
                  <span className="text-sm text-gray-600">5-10%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-blue-300 rounded"></div>
                  <span className="text-sm text-gray-600">10-15%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-blue-400 rounded"></div>
                  <span className="text-sm text-gray-600">15-20%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-blue-600 rounded"></div>
                  <span className="text-sm text-gray-600">20%+</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-red-50 rounded"></div>
                  <span className="text-sm text-gray-600">0-10%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-red-200 rounded"></div>
                  <span className="text-sm text-gray-600">10-30%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-red-300 rounded"></div>
                  <span className="text-sm text-gray-600">30-50%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-red-400 rounded"></div>
                  <span className="text-sm text-gray-600">50-70%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-2 bg-red-600 rounded"></div>
                  <span className="text-sm text-gray-600">70%+</span>
                </div>
              </>
            )}
          </div>
          <div className="mt-4 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-4 h-4 mr-2 bg-gray-200 rounded"></div>
              <span>No data available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorldMap; 