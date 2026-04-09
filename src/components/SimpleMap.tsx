'use client';

import React, { useState, useCallback } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  GeographyProps
} from 'react-simple-maps';
import { CsvTariffData, getTariffColor, formatTradeVolume } from '@/utils/fetchData';

// Define the WorldJSON URL - we'll use the same source as before
const geoUrl = '/world.geojson';

export type ViewMode = 'onUS' | 'fromUS';

interface SimpleMapProps {
  data: CsvTariffData | null;
  selectedCountry: string | null;
  setSelectedCountry: (country: string | null) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
}

// Type for tooltip state
interface TooltipContent {
  name: string;
  tariffRate: number;
  tradeVolume: string;
  x: number;
  y: number;
  show: boolean;
}

// Type for geography properties
interface GeoFeature {
  properties: {
    ISO_A3: string;
    NAME: string;
    [key: string]: any;
  };
  rsmKey: string;
  [key: string]: any;
}

const SimpleMap: React.FC<SimpleMapProps> = ({
  data,
  selectedCountry,
  setSelectedCountry,
  viewMode,
  setViewMode
}) => {
  const [tooltipContent, setTooltipContent] = useState<TooltipContent>({
    name: '',
    tariffRate: 0,
    tradeVolume: '',
    x: 0,
    y: 0,
    show: false
  });

  // Function to get country data from ISO code
  const getCountryData = useCallback((iso: string) => {
    if (!data || !data.countries[iso]) return null;
    return data.countries[iso];
  }, [data]);

  // Get tariff rate based on view mode
  const getTariffRate = useCallback((iso: string): number => {
    const countryData = getCountryData(iso);
    if (!countryData) return 0;
    
    return viewMode === 'onUS'
      ? countryData.tariffsOnUS
      : countryData.tariffsFromUS;
  }, [getCountryData, viewMode]);

  // Handle geography click
  const handleGeographyClick = useCallback((geo: GeoFeature) => {
    const iso = geo.properties.ISO_A3;
    // Toggle selection if clicking the same country
    setSelectedCountry(selectedCountry === iso ? null : iso);
  }, [selectedCountry, setSelectedCountry]);

  // Handle mouse enter for tooltips
  const handleMouseEnter = useCallback((geo: GeoFeature, evt: React.MouseEvent) => {
    const iso = geo.properties.ISO_A3;
    const countryData = getCountryData(iso);
    
    if (countryData) {
      const tariffRate = viewMode === 'onUS' 
        ? countryData.tariffsOnUS 
        : countryData.tariffsFromUS;
      
      const tradeVolumeText = countryData.tradeVolume 
        ? formatTradeVolume(countryData.tradeVolume)
        : 'N/A';
      
      setTooltipContent({
        name: countryData.name,
        tariffRate,
        tradeVolume: tradeVolumeText,
        x: evt.clientX,
        y: evt.clientY,
        show: true
      });
    }
  }, [getCountryData, viewMode]);

  // Handle mouse leave for tooltips
  const handleMouseLeave = useCallback(() => {
    setTooltipContent(prev => ({ ...prev, show: false }));
  }, []);

  // Get color for countries based on tariff rate
  const getFillColor = useCallback((geo: GeoFeature) => {
    const iso = geo.properties.ISO_A3;
    
    // Selected country
    if (selectedCountry === iso) {
      return '#1a73e8'; // Blue for selected country
    }
    
    // Get tariff rate and corresponding color
    const tariffRate = getTariffRate(iso);
    if (tariffRate > 0) {
      return getTariffColor(tariffRate, viewMode);
    }
    
    // Default color for countries without data
    return '#e5e5e5';
  }, [getTariffRate, selectedCountry, viewMode]);

  return (
    <div className="relative w-full" style={{ height: "700px" }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 150,
          center: [0, 20]
        }}
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#fff"
        }}
      >
        <ZoomableGroup>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo: GeoFeature) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={getFillColor(geo)}
                  stroke="#FFFFFF"
                  strokeWidth={0.5}
                  style={{
                    default: {
                      outline: "none",
                      transition: "all 250ms"
                    },
                    hover: {
                      fill: selectedCountry === geo.properties.ISO_A3 
                        ? '#0d47a1' // Darker blue on hover for selected country
                        : getFillColor(geo),
                      opacity: 0.9,
                      outline: "none",
                      stroke: "#FFFFFF",
                      strokeWidth: 1
                    },
                    pressed: {
                      fill: getFillColor(geo),
                      outline: "none"
                    }
                  }}
                  onClick={() => handleGeographyClick(geo)}
                  onMouseEnter={(evt) => handleMouseEnter(geo, evt)}
                  onMouseLeave={handleMouseLeave}
                />
              ))
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
      
      {/* Custom tooltip */}
      {tooltipContent.show && (
        <div
          className="absolute z-50 bg-white px-4 py-2 rounded-md shadow-md border border-gray-200"
          style={{
            left: tooltipContent.x + 10,
            top: tooltipContent.y - 40,
            pointerEvents: "none"
          }}
        >
          <p className="font-bold mb-1">{tooltipContent.name}</p>
          <p className="text-sm">
            {viewMode === 'onUS' ? 'Tariffs on US Goods' : 'US Tariffs on Imports'}: 
            <span className="font-semibold"> {tooltipContent.tariffRate}%</span>
          </p>
          <p className="text-sm">
            Trade Volume: <span className="font-semibold">{tooltipContent.tradeVolume}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default SimpleMap; 