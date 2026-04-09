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

export default function WorldMap({ data, selectedCountry: externalSelectedCountry, setSelectedCountry: setExternalSelectedCountry }: WorldMapProps) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [internalSelectedCountry, setInternalSelectedCountry] = useState<string | null>(externalSelectedCountry);
  const [viewMode, setViewMode] = useState<ViewMode>('fromUS');

  // Keep internal and external state in sync
  useEffect(() => {
    if (internalSelectedCountry !== externalSelectedCountry) {
      setInternalSelectedCountry(externalSelectedCountry);
    }
  }, [externalSelectedCountry, internalSelectedCountry]);

  useEffect(() => {
    if (internalSelectedCountry !== externalSelectedCountry) {
      setExternalSelectedCountry(internalSelectedCountry);
    }
  }, [internalSelectedCountry, externalSelectedCountry, setExternalSelectedCountry]);

  // Reset loading state after initial render
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[700px] bg-white">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500 mb-2"></div>
          <p className="text-sm text-gray-600">Loading map data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-[700px] bg-white">
        <div className="text-center text-red-500">
          <p className="mb-2">⚠️</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Map Container */}
      <div className="map-container">
        <SimpleMap 
          data={data}
          selectedCountry={internalSelectedCountry}
          setSelectedCountry={setInternalSelectedCountry}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      </div>
      
      {/* View Mode Selector as a Tab Control - centered below map */}
      <div className="flex justify-center -mt-4 mb-8">
        <div className="view-mode-tabs">
          <div className="inline-flex rounded-md shadow-sm" role="group">
            <button
              type="button"
              onClick={() => setViewMode('fromUS')}
              className={`px-4 py-2 text-sm font-medium border ${
                viewMode === 'fromUS'
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              } rounded-l-lg focus:z-10 focus:outline-none`}
            >
              US Tariffs on Imports
            </button>
            <button
              type="button"
              onClick={() => setViewMode('onUS')}
              className={`px-4 py-2 text-sm font-medium border ${
                viewMode === 'onUS'
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              } rounded-r-lg focus:z-10 focus:outline-none`}
            >
              Foreign Tariffs on US
            </button>
          </div>
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex justify-center mb-6">
        <div className="bg-white shadow-sm rounded-md p-4 max-w-md">
          <h3 className="text-sm font-medium mb-2">
            {viewMode === 'fromUS' ? 'US Tariffs on Imports' : 'Foreign Tariffs on US Goods'}
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {viewMode === 'fromUS' ? (
              <>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-blue-50"></div>
                  <span className="text-xs">0-5%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-blue-200"></div>
                  <span className="text-xs">5-10%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-blue-300"></div>
                  <span className="text-xs">10-15%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-blue-400"></div>
                  <span className="text-xs">15-20%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-blue-600"></div>
                  <span className="text-xs">20%+</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-red-50"></div>
                  <span className="text-xs">0-10%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-red-200"></div>
                  <span className="text-xs">10-30%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-red-300"></div>
                  <span className="text-xs">30-50%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-red-400"></div>
                  <span className="text-xs">50-70%</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 mr-1 bg-red-600"></div>
                  <span className="text-xs">70%+</span>
                </div>
              </>
            )}
          </div>
          <div className="mt-2 text-xs text-gray-500">
            <span className="flex items-center">
              <div className="w-4 h-4 mr-1 bg-gray-200"></div>
              No data available
            </span>
          </div>
        </div>
      </div>
    </div>
  );
} 