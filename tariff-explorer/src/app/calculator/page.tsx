'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { fetchTariffData, TariffData } from '@/utils/fetchData';

export default function TariffCalculator() {
  const [data, setData] = useState<TariffData | null>(null);
  const [loading, setLoading] = useState(true);
  const [originCountry, setOriginCountry] = useState<string>('');
  const [destinationCountry, setDestinationCountry] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const [productPrice, setProductPrice] = useState<number>(0);
  const [result, setResult] = useState<{ original: number; withTariff: number; increase: number } | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const tariffData = await fetchTariffData();
        setData(tariffData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading tariff data:', error);
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCalculate = () => {
    if (!data || !originCountry || !destinationCountry || productPrice <= 0) return;

    const destCountryData = data.countries[destinationCountry];
    if (!destCountryData || !destCountryData.relations[originCountry]) {
      // If no specific relation data, use average tariff
      const avgTariff = destCountryData?.averageTariff || 0;
      const tariffAmount = productPrice * (avgTariff / 100);
      setResult({
        original: productPrice,
        withTariff: productPrice + tariffAmount,
        increase: tariffAmount
      });
      return;
    }

    // Use specific import tariff for this country relationship
    const tariffRate = destCountryData.relations[originCountry].importTariff;
    const tariffAmount = productPrice * (tariffRate / 100);
    
    setResult({
      original: productPrice,
      withTariff: productPrice + tariffAmount,
      increase: tariffAmount
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-600 dark:from-blue-400 dark:to-teal-400">
            Tariff Calculator
          </h1>
          <p className="text-lg mb-8 text-gray-700 dark:text-gray-300">
            Calculate how tariffs affect the price of imported goods based on their origin and destination countries.
          </p>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 mb-8">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                      Origin Country (Exporter)
                    </label>
                    <select
                      value={originCountry}
                      onChange={(e) => setOriginCountry(e.target.value)}
                      className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="">Select country</option>
                      {data && Object.entries(data.countries).map(([code, country]) => (
                        <option key={code} value={code}>
                          {country.name} ({code})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                      Destination Country (Importer)
                    </label>
                    <select
                      value={destinationCountry}
                      onChange={(e) => setDestinationCountry(e.target.value)}
                      className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="">Select country</option>
                      {data && Object.entries(data.countries).map(([code, country]) => (
                        <option key={code} value={code}>
                          {country.name} ({code})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Product Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  >
                    <option value="">Select category (optional)</option>
                    {data && data.categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Product Price (USD)
                  </label>
                  <div className="relative mt-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-gray-500 dark:text-gray-400">$</span>
                    </div>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={productPrice || ''}
                      onChange={(e) => setProductPrice(parseFloat(e.target.value) || 0)}
                      className="w-full pl-7 p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleCalculate}
                    disabled={!originCountry || !destinationCountry || productPrice <= 0}
                    className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium rounded-md transition-colors"
                  >
                    Calculate Tariff Impact
                  </button>
                </div>
              </div>
            )}
          </div>

          {result && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold mb-4">Calculation Results</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm text-gray-500 dark:text-gray-400">Original Price</h3>
                  <p className="text-2xl font-bold">${result.original.toFixed(2)}</p>
                </div>
                
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <h3 className="text-sm text-gray-500 dark:text-gray-400">Price with Tariff</h3>
                  <p className="text-2xl font-bold">${result.withTariff.toFixed(2)}</p>
                </div>
                
                <div className="bg-blue-50 dark:bg-blue-900/30 p-4 rounded-lg">
                  <h3 className="text-sm text-blue-600 dark:text-blue-400">Tariff Amount</h3>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    +${result.increase.toFixed(2)}
                  </p>
                </div>
              </div>
              
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                <h3 className="text-sm font-medium mb-2">Applied Tariff Rate</h3>
                <p className="text-gray-700 dark:text-gray-300">
                  {data && destinationCountry && originCountry && data.countries[destinationCountry]?.relations[originCountry] ? (
                    <>
                      <span className="font-semibold">{data.countries[destinationCountry].relations[originCountry].importTariff}%</span> tariff 
                      rate applied to goods imported from {data.countries[originCountry]?.name} to {data.countries[destinationCountry]?.name}.
                    </>
                  ) : data && destinationCountry && data.countries[destinationCountry] ? (
                    <>
                      <span className="font-semibold">{data.countries[destinationCountry].averageTariff}%</span> average 
                      tariff rate applied (specific relationship data not available).
                    </>
                  ) : (
                    'Tariff data not available for the selected countries.'
                  )}
                </p>
              </div>
            </div>
          )}
          
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">About Tariff Calculations</h2>
            <div className="prose dark:prose-invert max-w-none">
              <p>
                Tariffs are taxes imposed on imported goods and services. This calculator helps you estimate 
                how much extra you might pay for products due to these tariffs.
              </p>
              <p>
                <strong>How it works:</strong> When you select an origin country (where the product is made) 
                and a destination country (where you're buying it), we apply the appropriate tariff rate. 
                The calculator adds this percentage to your product price.
              </p>
              <p>
                <strong>Note:</strong> This is a simplified calculation. Actual import costs may include additional 
                fees such as customs processing fees, value-added tax (VAT), and other charges depending on the 
                countries involved and the specific product.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
} 