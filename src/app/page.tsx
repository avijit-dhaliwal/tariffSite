'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import WorldMap from '@/components/WorldMap';
import Link from 'next/link';
import { CsvTariffData, fetchTariffData } from '@/utils/fetchData';

export default function Home() {
  // State for selected country (ISO code)
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [tariffData, setTariffData] = useState<CsvTariffData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchTariffData();
        setTariffData(data);
      } catch (error) {
        console.error('Failed to load tariff data:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero section with title and description */}
        <section className="bg-white py-6">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Global Tariff Explorer
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl">
              Explore tariff rates between countries and analyze global trade relationships. 
              Select a country on the map to view detailed information.
            </p>
          </div>
        </section>
        
        {/* Map section - Full width with no padding */}
        <section className="w-full px-0">
          <WorldMap 
            data={tariffData}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
          />
        </section>
      </main>
      
      <div className="container mx-auto px-4 pb-8">
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <h2 className="bg-gray-50 p-3 text-xl font-semibold border-b border-gray-200">Understanding Tariffs</h2>
            <div className="p-4">
              <p className="text-gray-700 mb-3 leading-relaxed">
                Tariffs are taxes imposed by governments on imported goods. They serve various purposes:
              </p>
              <ul className="space-y-2 text-gray-700 list-disc pl-5">
                <li>Protecting domestic industries from foreign competition</li>
                <li>Generating revenue for the government</li>
                <li>Addressing trade imbalances between countries</li>
                <li>Responding to unfair trade practices by other nations</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <h2 className="bg-gray-50 p-3 text-xl font-semibold border-b border-gray-200">How to Use This Tool</h2>
            <div className="p-4">
              <ul className="space-y-2 text-gray-700 list-disc pl-5 mb-4">
                <li><span className="font-medium">Explore the map</span> - Countries are color-coded by tariff rates</li>
                <li><span className="font-medium">Toggle views</span> - Switch between US tariffs on imports and foreign tariffs on US goods</li>
                <li><span className="font-medium">Click on a country</span> - View detailed tariff information</li>
              </ul>
              <Link
                href="/calculator"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 transition-colors"
              >
                Try the Tariff Calculator
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 