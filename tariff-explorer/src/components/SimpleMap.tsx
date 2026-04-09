'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup
} from 'react-simple-maps';
import { CsvTariffData, getTariffColor, formatTradeVolume } from '@/utils/fetchData';

// Define the WorldJSON URL
const geoUrl = '/data/world.geojson';

export type ViewMode = 'onUS' | 'fromUS';

interface SimpleMapProps {
  data: CsvTariffData | null;
  selectedCountry: string | null;
  setSelectedCountry: (country: string | null) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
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
  const [tooltipInfo, setTooltipInfo] = useState({
    country: '',
    rate: 0,
    x: 0,
    y: 0,
    show: false
  });
  
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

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
    setSelectedCountry(selectedCountry === iso ? null : iso);
  }, [selectedCountry, setSelectedCountry]);

  // Handle mouse enter - show tooltip
  const handleMouseEnter = useCallback((geo: GeoFeature, evt: React.MouseEvent) => {
    const iso = geo.properties.ISO_A3;
    setHoveredCountry(iso);
    
    const countryData = getCountryData(iso);
    if (countryData) {
      const tariffRate = viewMode === 'onUS' 
        ? countryData.tariffsOnUS 
        : countryData.tariffsFromUS;
      
      setTooltipInfo({
        country: countryData.name,
        rate: tariffRate,
        x: evt.clientX,
        y: evt.clientY,
        show: true
      });
    }
  }, [getCountryData, viewMode]);

  // Global mouse move handler for accurate tooltip positioning
  useEffect(() => {
    const handleMouseMove = (evt: MouseEvent) => {
      if (tooltipInfo.show) {
        setTooltipInfo(prev => ({
          ...prev,
          x: evt.clientX,
          y: evt.clientY
        }));
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [tooltipInfo.show]);

  // Handle mouse leave - hide tooltip
  const handleMouseLeave = useCallback(() => {
    setHoveredCountry(null);
    setTooltipInfo(prev => ({ ...prev, show: false }));
  }, []);

  // Get color for countries based on tariff rate
  const getFillColor = useCallback((geo: GeoFeature) => {
    const iso = geo.properties.ISO_A3;
    
    // Selected country
    if (selectedCountry === iso) {
      return '#1a73e8'; // Blue for selected country
    }
    
    // Hovered country
    if (hoveredCountry === iso) {
      return '#64b5f6'; // Lighter blue for hovered country
    }
    
    // Get tariff rate and corresponding color
    const tariffRate = getTariffRate(iso);
    if (tariffRate > 0) {
      return getTariffColor(tariffRate, viewMode);
    }
    
    // Default color for countries without data
    return '#e5e5e5';
  }, [getTariffRate, selectedCountry, hoveredCountry, viewMode]);

  return (
    <div 
      className="relative w-full" 
      style={{ height: "700px" }} 
      ref={mapContainerRef}
    >
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 150
        }}
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#fff"
        }}
      >
        <ZoomableGroup
          center={[0, 20]}
          zoom={1}
          minZoom={1}
          maxZoom={3}
          translateExtent={[
            [-180, -90],
            [180, 90]
          ]}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={getFillColor(geo)}
                  stroke="#FFFFFF"
                  strokeWidth={0.5}
                  style={{
                    default: {
                      outline: "none"
                    },
                    hover: {
                      fill: getFillColor(geo),
                      opacity: 0.8,
                      cursor: 'pointer',
                      stroke: "#333",
                      strokeWidth: 0.5,
                      outline: "none"
                    },
                    pressed: {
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

      {/* Fixed positioned tooltip that follows the cursor */}
      {tooltipInfo.show && (
        <div
          className="fixed z-50 bg-white px-4 py-3 rounded-md shadow-md border border-gray-200"
          style={{
            left: tooltipInfo.x + 15,
            top: tooltipInfo.y - 60,
            pointerEvents: "none",
            minWidth: "200px"
          }}
        >
          <div className="font-bold mb-2 text-gray-800">{tooltipInfo.country}</div>
          <div className="text-sm text-gray-700 font-medium">
            {viewMode === 'onUS' ? 'Tariffs on US Goods: ' : 'US Tariffs on Imports: '}
            <span className="font-bold text-blue-600">{tooltipInfo.rate}%</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SimpleMap; 