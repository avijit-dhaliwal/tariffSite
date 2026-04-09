// Types for our tariff data
export interface TariffGood {
  category: string;
  tariffRate: number;
}

export interface CountryRelation {
  tariffRate: number;
  tradeVolume: number;
}

export interface CountryRelations {
  [countryCode: string]: CountryRelation;
}

// Updated interface for the new CSV-based data structure
export interface CountryTariffData {
  name: string;
  region: string;
  tariffsOnUS: number;  // Tariffs charged to USA
  tariffsFromUS: number; // Reciprocal Tariffs
  tradeVolume?: number;  // Optional for now since it's not in the CSV
}

export interface CountryData {
  name: string;
  averageTariff: number;
  tradeVolume: number;  
  tradeRelations: Record<string, CountryRelation>;
}

export interface TariffData {
  lastUpdated: string;
  countries: Record<string, CountryData>;
}

// New interface for the CSV-based tariff data
export interface CsvTariffData {
  lastUpdated: string;
  countries: Record<string, CountryTariffData>;
}

// Maps a country name to its ISO A3 code (used in GeoJSON)
const countryNameToISO: Record<string, string> = {
  "China": "CHN",
  "European Union": "EUE", // Special code for EU
  "Vietnam": "VNM",
  "Taiwan": "TWN",
  "Japan": "JPN",
  "India": "IND",
  "South Korea": "KOR",
  "Thailand": "THA",
  "Switzerland": "CHE",
  "Indonesia": "IDN",
  "Malaysia": "MYS",
  "Cambodia": "KHM",
  "United Kingdom": "GBR",
  "South Africa": "ZAF",
  "Brazil": "BRA",
  "Bangladesh": "BGD",
  "Singapore": "SGP",
  "Israel": "ISR",
  "Philippines": "PHL",
  "Chile": "CHL",
  "Australia": "AUS",
  "Pakistan": "PAK",
  "Turkey": "TUR",
  "Sri Lanka": "LKA",
  "Colombia": "COL",
  "Peru": "PER",
  "Nicaragua": "NIC",
  "Norway": "NOR",
  "Costa Rica": "CRI",
  "Jordan": "JOR",
  "Dominican Republic": "DOM",
  "United Arab Emirates": "ARE",
  "New Zealand": "NZL",
  "Argentina": "ARG",
  "Ecuador": "ECU",
  "Guatemala": "GTM",
  "Honduras": "HND",
  "Madagascar": "MDG",
  "Myanmar (Burma)": "MMR",
  "Tunisia": "TUN",
  "Kazakhstan": "KAZ",
  "Serbia": "SRB",
  "Egypt": "EGY",
  "Saudi Arabia": "SAU",
  "El Salvador": "SLV",
  "Côte d'Ivoire": "CIV",
  "Laos": "LAO",
  "Botswana": "BWA",
  "Trinidad and Tobago": "TTO",
  "Morocco": "MAR",
  "Algeria": "DZA",
  "Oman": "OMN",
  "Uruguay": "URY",
  "Bahamas": "BHS",
  "Lesotho": "LSO",
  "Ukraine": "UKR",
  "Bahrain": "BHR",
  "Qatar": "QAT",
  "Mauritius": "MUS",
  "Fiji": "FJI",
  "Iceland": "ISL",
  "Kenya": "KEN",
  "Liechtenstein": "LIE",
  "Guyana": "GUY",
  "Haiti": "HTI",
  "Bosnia and Herzegovina": "BIH",
  "Nigeria": "NGA",
  "Namibia": "NAM",
  "Brunei": "BRN",
  "Bolivia": "BOL",
  "Panama": "PAN",
  "Venezuela": "VEN",
  "North Macedonia": "MKD",
  "Ethiopia": "ETH",
  "Ghana": "GHA",
  "Moldova": "MDA",
  "Angola": "AGO",
  "Democratic Republic of the Congo": "COD",
  "Jamaica": "JAM",
  "Mozambique": "MOZ",
  "Paraguay": "PRY",
  "Zambia": "ZMB",
  "Lebanon": "LBN",
  "Tanzania": "TZA",
  "Iraq": "IRQ",
  "Georgia": "GEO",
  "Senegal": "SEN",
  "Azerbaijan": "AZE",
  "Cameroon": "CMR",
  "Uganda": "UGA",
  "Albania": "ALB",
  "Armenia": "ARM",
  "Nepal": "NPL",
  "United States": "USA",
  "Canada": "CAN",
  "Mexico": "MEX",
  // Adding more country mappings to ensure comprehensive coverage
  "Sint Maarten": "SXM",
  "Falkland Islands": "FLK",
  "Gabon": "GAB",
  "Kuwait": "KWT",
  "Togo": "TGO",
  "Suriname": "SUR",
  "Belize": "BLZ",
  "Papua New Guinea": "PNG",
  "Malawi": "MWI",
  "Liberia": "LBR",
  "British Virgin Islands": "VGB",
  "Afghanistan": "AFG",
  "Zimbabwe": "ZWE",
  "Benin": "BEN",
  "Barbados": "BRB",
  "Monaco": "MCO",
  "Syria": "SYR",
  "Uzbekistan": "UZB",
  "Republic of the Congo": "COG",
  "Djibouti": "DJI",
  "French Polynesia": "PYF",
  "Cayman Islands": "CYM",
  "Kosovo": "XKX", // Not officially ISO but commonly used
  "Curaçao": "CUW",
  "Vanuatu": "VUT",
  "Rwanda": "RWA",
  "Sierra Leone": "SLE",
  "Mongolia": "MNG",
  "San Marino": "SMR",
  "Antigua and Barbuda": "ATG",
  "Bermuda": "BMU",
  "Eswatini (Swaziland)": "SWZ",
  "Marshall Islands": "MHL",
  "Saint Pierre and Miquelon": "SPM",
  "Saint Kitts and Nevis": "KNA",
  "Turkmenistan": "TKM",
  "Grenada": "GRD",
  "Sudan": "SDN",
  "Turks and Caicos Islands": "TCA",
  "Aruba": "ABW",
  "Montenegro": "MNE",
  "Saint Helena": "SHN",
  "Kyrgyzstan": "KGZ",
  "Yemen": "YEM",
  "Saint Vincent and the Grenadines": "VCT",
  "Niger": "NER",
  "Saint Lucia": "LCA",
  "Nauru": "NRU",
  "Equatorial Guinea": "GNQ",
  "Iran": "IRN",
  "Libya": "LBY",
  "Samoa": "WSM",
  "Guinea": "GIN",
  "Timor-Leste": "TLS",
  "Montserrat": "MSR",
  "Chad": "TCD",
  "Mali": "MLI",
  "Maldives": "MDV",
  "Tajikistan": "TJK",
  "Cabo Verde": "CPV",
  "Burundi": "BDI",
  "Guadeloupe": "GLP",
  "Bhutan": "BTN",
  "Martinique": "MTQ",
  "Tonga": "TON",
  "Mauritania": "MRT",
  "Dominica": "DMA",
  "Micronesia": "FSM",
  "Gambia": "GMB",
  "French Guiana": "GUF",
  "Christmas Island": "CXR",
  "Andorra": "AND",
  "Central African Republic": "CAF",
  "Solomon Islands": "SLB",
  "Mayotte": "MYT",
  "Anguilla": "AIA",
  "Cocos (Keeling) Islands": "CCK",
  "Eritrea": "ERI",
  "Cook Islands": "COK",
  "South Sudan": "SSD",
  "Comoros": "COM",
  "Kiribati": "KIR",
  "São Tomé and Príncipe": "STP",
  "Norfolk Island": "NFK",
  "Gibraltar": "GIB",
  "Tuvalu": "TUV",
  "British Indian Ocean Territory": "IOT",
  "Tokelau": "TKL",
  "Guinea-Bissau": "GNB",
  "Svalbard and Jan Mayen": "SJM",
  "Heard and McDonald Islands": "HMD",
  "Reunion": "REU"
};

// Add additional ISO code lookups to handle variations in country names
const normalizeCountryName = (name: string): string => {
  // Create a mapping for names that might appear differently
  const nameNormalizations: Record<string, string> = {
    "Swaziland": "Eswatini (Swaziland)",
    "Eswatini": "Eswatini (Swaziland)",
    "Burma": "Myanmar (Burma)",
    "Russia": "Russian Federation",
    "United States of America": "United States",
    "USA": "United States",
    "UK": "United Kingdom",
    "Ivory Coast": "Côte d'Ivoire",
    "East Timor": "Timor-Leste",
    "Cape Verde": "Cabo Verde",
    "Congo": "Republic of the Congo",
    "DR Congo": "Democratic Republic of the Congo",
    "Sao Tome and Principe": "São Tomé and Príncipe",
    "Macedonia": "North Macedonia"
  };

  return nameNormalizations[name] || name;
};

// Convert GeoJSON ISO code to our CSV country code
const getCountryCodeFromGeoJSON = (geoJSONCode: string): string | null => {
  // Map from GeoJSON ISO codes to our country codes
  // This is for any special cases where our coding differs from the GeoJSON
  const specialCases: Record<string, string> = {
    "USA": "USA",
    "GBR": "GBR",
    "FRA": "FRA",
    "DEU": "DEU",
    // Add others as needed
  };

  return specialCases[geoJSONCode] || geoJSONCode;
};

/**
 * Parses CSV data into a structured format with improved debugging to identify missing countries
 */
async function parseCSV(csvText: string): Promise<CsvTariffData> {
  const lines = csvText.split('\n');
  const headers = lines[0].split(',');
  
  const countries: Record<string, CountryTariffData> = {};
  const missingMappings: string[] = [];
  let totalCountries = 0;
  let mappedCountries = 0;
  
  // Start from line 1 to skip headers
  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    
    totalCountries++;
    const values = lines[i].split(',');
    const countryName = values[0];
    const normalizedName = normalizeCountryName(countryName);
    let isoCode = countryNameToISO[normalizedName];
    
    // Try alternate lookup for GeoJSON codes
    if (!isoCode) {
      // Try to find by looking at GeoJSON standard country codes
      // Some country names might be different between our CSV and GeoJSON
      const possibleMatch = findPossibleISOMatch(countryName);
      if (possibleMatch) {
        isoCode = possibleMatch;
        console.log(`Found alternative match for ${countryName} -> ${possibleMatch}`);
      } else {
        missingMappings.push(countryName);
        console.warn(`No ISO code mapping found for country: ${countryName}`);
        continue;
      }
    }
    
    mappedCountries++;
    countries[isoCode] = {
      name: countryName,
      region: values[1],
      tariffsOnUS: parseFloat(values[2]),
      tariffsFromUS: parseFloat(values[3]),
      tradeVolume: 100000000, // Placeholder value
    };
  }
  
  // Log mapping statistics for debugging
  console.log(`Successfully mapped ${mappedCountries} out of ${totalCountries} countries`);
  if (missingMappings.length > 0) {
    console.warn('Missing country mappings:', missingMappings.join(', '));
  }
  
  return {
    lastUpdated: new Date().toISOString(),
    countries
  };
}

/**
 * Try to find a possible ISO match for countries not in our direct mapping
 */
function findPossibleISOMatch(countryName: string): string | null {
  // Common variations in country names that might cause mismatches
  const countryVariations: Record<string, string[]> = {
    'Russia': ['Russian Federation', 'RUS'],
    'Czech Republic': ['Czechia', 'CZE'],
    'US': ['USA', 'United States', 'United States of America'],
    'UK': ['United Kingdom', 'Great Britain', 'GBR'],
    'South Korea': ['Korea, Republic of', 'Republic of Korea', 'KOR'],
    'North Korea': ['Korea, Democratic People\'s Republic of', 'DPRK', 'PRK'],
    'Syria': ['Syrian Arab Republic', 'SYR'],
    'Iran': ['Islamic Republic of Iran', 'IRN'],
    'Vatican City': ['Holy See', 'VAT'],
    'Macedonia': ['North Macedonia', 'MKD', 'Former Yugoslav Republic of Macedonia'],
    'Taiwan': ['Chinese Taipei', 'TWN'],
    'Palestine': ['State of Palestine', 'PSE'],
    'Brunei': ['Brunei Darussalam', 'BRN'],
    'Venezuela': ['Venezuela, Bolivarian Republic of', 'VEN'],
    'Vietnam': ['Viet Nam', 'VNM'],
    'Bolivia': ['Bolivia, Plurinational State of', 'BOL'],
    'Tanzania': ['Tanzania, United Republic of', 'TZA'],
    'Laos': ['Lao People\'s Democratic Republic', 'LAO'],
    'Moldova': ['Moldova, Republic of', 'MDA'],
    'Congo': ['Congo, Republic of the', 'COG'],
    'DR Congo': ['Congo, Democratic Republic of the', 'COD'],
    'Ivory Coast': ['Côte d\'Ivoire', 'CIV'],
    'Bosnia': ['Bosnia and Herzegovina', 'BIH'],
    'Turkey': ['Türkiye', 'TUR']
  };
  
  // Check for variations of this country name
  for (const [standardName, variations] of Object.entries(countryVariations)) {
    if (variations.some(v => countryName.toLowerCase().includes(v.toLowerCase())) || 
        standardName.toLowerCase() === countryName.toLowerCase()) {
      const standardCode = countryNameToISO[standardName];
      if (standardCode) return standardCode;
      
      // If we have the ISO code directly in the variations, use it
      const isoCode = variations.find(v => v.length === 3 && v === v.toUpperCase());
      if (isoCode) return isoCode;
    }
  }
  
  // Try a fuzzy search against our known country names
  for (const [knownCountry, isoCode] of Object.entries(countryNameToISO)) {
    // Simple fuzzy matching - check if the known country contains this country name
    // or vice versa. This is simple but can catch many cases
    if (knownCountry.toLowerCase().includes(countryName.toLowerCase()) || 
        countryName.toLowerCase().includes(knownCountry.toLowerCase())) {
      return isoCode;
    }
  }
  
  return null;
}

/**
 * Function to check if a GeoJSON feature should display data from our CSV
 * This ensures we handle any special cases between GeoJSON and our data
 */
export function shouldDisplayDataForFeature(feature: any, data: CsvTariffData): boolean {
  if (!feature || !feature.properties) return false;
  
  const isoCode = feature.properties.ISO_A3;
  if (!isoCode) return false;
  
  // Check if we have direct data for this country
  if (data.countries[isoCode]) return true;
  
  // Handle special cases (e.g., European Union members)
  if (isEuropeanUnionMember(isoCode) && data.countries['EUE']) {
    return true;
  }
  
  return false;
}

/**
 * Check if a country is part of the European Union for special handling
 */
function isEuropeanUnionMember(isoCode: string): boolean {
  const euMembers = [
    'AUT', 'BEL', 'BGR', 'HRV', 'CYP', 'CZE', 'DNK', 'EST', 'FIN', 'FRA', 
    'DEU', 'GRC', 'HUN', 'IRL', 'ITA', 'LVA', 'LTU', 'LUX', 'MLT', 'NLD', 
    'POL', 'PRT', 'ROU', 'SVK', 'SVN', 'ESP', 'SWE'
  ];
  
  return euMembers.includes(isoCode);
}

/**
 * Get tariff data for a GeoJSON feature, handling special cases
 */
export function getTariffDataForFeature(feature: any, data: CsvTariffData): CountryTariffData | null {
  if (!feature || !feature.properties) return null;
  
  const isoCode = feature.properties.ISO_A3;
  if (!isoCode) return null;
  
  // Direct data match
  if (data.countries[isoCode]) return data.countries[isoCode];
  
  // Handle European Union as a special case
  if (isEuropeanUnionMember(isoCode) && data.countries['EUE']) {
    return {
      ...data.countries['EUE'],
      name: feature.properties.NAME || feature.properties.ADMIN || 'Unknown Country'
    };
  }
  
  return null;
}

/**
 * Fetches tariff data from the CSV file
 */
export async function fetchTariffData(): Promise<CsvTariffData> {
  try {
    const response = await fetch('/data/tariff_data.csv');
    if (!response.ok) {
      throw new Error(`Failed to fetch tariff data: ${response.status}`);
    }
    const csvText = await response.text();
    return await parseCSV(csvText);
  } catch (error) {
    console.error('Error fetching tariff data:', error);
    throw error;
  }
}

/**
 * Formats trade volume for display
 */
export function formatTradeVolume(volume: number): string {
  if (volume >= 1e12) {
    return `$${(volume / 1e12).toFixed(1)}T`;
  } else if (volume >= 1e9) {
    return `$${(volume / 1e9).toFixed(1)}B`;
  } else if (volume >= 1e6) {
    return `$${(volume / 1e6).toFixed(1)}M`;
  } else if (volume >= 1e3) {
    return `$${(volume / 1e3).toFixed(1)}K`;
  }
  return `$${volume}`;
}

/**
 * Converts tariff rate to CSS color for tariffs on US goods
 */
export function getTariffOnUSColor(tariffRate: number): string {
  // Red scale from light to dark based on tariff percentage
  if (tariffRate <= 10) return 'rgb(253, 233, 233)';
  if (tariffRate <= 30) return 'rgb(249, 192, 192)';
  if (tariffRate <= 50) return 'rgb(240, 128, 128)';
  if (tariffRate <= 70) return 'rgb(220, 76, 76)';
  return 'rgb(187, 37, 37)';
}

/**
 * Converts tariff rate to CSS color for tariffs from US on other countries
 */
export function getTariffFromUSColor(tariffRate: number): string {
  // Blue scale from light to dark based on tariff percentage
  if (tariffRate <= 10) return 'rgb(225, 236, 250)';
  if (tariffRate <= 20) return 'rgb(183, 212, 244)';
  if (tariffRate <= 30) return 'rgb(122, 177, 237)';
  if (tariffRate <= 40) return 'rgb(64, 144, 230)';
  return 'rgb(26, 115, 232)';
}

/**
 * Gets appropriate color for tariff based on view mode
 */
export function getTariffColor(tariffRate: number, viewMode: 'onUS' | 'fromUS'): string {
  return viewMode === 'onUS' 
    ? getTariffOnUSColor(tariffRate)
    : getTariffFromUSColor(tariffRate);
}

/**
 * Finds the top trading partners for a country
 */
export function getTopPartners(country: CountryData, limit: number = 5): [string, CountryRelation][] {
  return Object.entries(country.tradeRelations)
    .sort(([, a], [, b]) => b.tradeVolume - a.tradeVolume)
    .slice(0, limit);
}

/**
 * Gets country with highest import tariff
 */
export function getHighestImportTariff(relations: CountryRelations): [string, number] {
  if (Object.keys(relations).length === 0) return ['N/A', 0];
  
  const [countryCode, relation] = Object.entries(relations)
    .sort(([, a], [, b]) => b.tariffRate - a.tariffRate)[0];
  
  return [countryCode, relation.tariffRate];
}

/**
 * Gets country with highest export tariff
 */
export function getHighestExportTariff(relations: CountryRelations): [string, number] {
  if (Object.keys(relations).length === 0) return ['N/A', 0];
  
  const [countryCode, relation] = Object.entries(relations)
    .sort(([, a], [, b]) => b.tariffRate - a.tariffRate)[0];
  
  return [countryCode, relation.tariffRate];
}

// Function to calculate estimated import cost with tariffs
export function calculateImportCost(
  basePrice: number,
  quantity: number,
  tariffRate: number,
  shippingCost: number
): { 
  subtotal: number;
  tariffAmount: number;
  totalWithTariff: number;
  effectiveRate: number;
} {
  const subtotal = basePrice * quantity;
  const tariffAmount = subtotal * (tariffRate / 100);
  const totalWithTariff = subtotal + tariffAmount + shippingCost;
  const effectiveRate = (tariffAmount / subtotal) * 100;

  return {
    subtotal,
    tariffAmount,
    totalWithTariff,
    effectiveRate
  };
} 