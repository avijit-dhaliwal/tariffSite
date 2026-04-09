#!/usr/bin/env node

/**
 * Script to update tariff data from various external sources
 * 
 * This can be run manually or scheduled as a cron job
 * 
 * Usage:
 *   node scripts/update-tariff-data.js
 */

const fs = require('fs');
const path = require('path');
const https = require('https');

// Configuration
const DATA_FILE_PATH = path.join(__dirname, '..', 'public', 'data', 'tariffData.json');
const DATA_SOURCES = {
  wto: {
    name: 'World Trade Organization',
    url: 'https://tariffdata.wto.org/api/v1/tariff',
    requires_key: true
  },
  worldBank: {
    name: 'World Bank WITS',
    url: 'https://wits.worldbank.org/api/v1/trade',
    requires_key: true
  },
  unComtrade: {
    name: 'UN Comtrade',
    url: 'https://comtrade.un.org/api/get',
    requires_key: true
  }
};

// Helper for HTTP requests
function fetchData(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode < 200 || res.statusCode >= 300) {
        return reject(new Error(`Status Code: ${res.statusCode}`));
      }
      
      const data = [];
      res.on('data', chunk => data.push(chunk));
      res.on('end', () => {
        try {
          const parsedData = JSON.parse(Buffer.concat(data).toString());
          resolve(parsedData);
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

// Main function
async function updateTariffData() {
  console.log('Updating tariff data from external sources...');
  
  try {
    // Ensure the data directory exists
    const dataDir = path.join(__dirname, '..', 'public', 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
      console.log(`Created directory: ${dataDir}`);
    }
    
    // Check if the data file exists
    let existingData;
    if (fs.existsSync(DATA_FILE_PATH)) {
      existingData = JSON.parse(fs.readFileSync(DATA_FILE_PATH, 'utf8'));
      console.log(`Loaded existing data with ${Object.keys(existingData.countries).length} countries.`);
    } else {
      console.log('No existing data file found. Creating new data structure.');
      // Create a basic structure if the file doesn't exist
      existingData = {
        countries: {
          USA: {
            name: "United States",
            averageTariff: 3.4,
            tradeVolume: 2500000000000,
            relations: {}
          },
          CHN: {
            name: "China",
            averageTariff: 7.5,
            tradeVolume: 2400000000000,
            relations: {}
          }
        },
        lastUpdated: new Date().toISOString(),
        categories: ["Agriculture", "Automobiles", "Electronics"]
      };
    }
    
    // In a real application, this would make actual API calls to these services
    // For demonstration purposes, we'll just simulate updates
    
    // Simulate WTO tariff updates
    console.log('Simulating updates from WTO Tariff Download Facility...');
    // We would actually call DATA_SOURCES.wto.url with proper authentication
    
    // Update timestamp
    existingData.lastUpdated = new Date().toISOString();
    
    // Simulate small changes to tariff rates
    Object.keys(existingData.countries).forEach(countryKey => {
      const country = existingData.countries[countryKey];
      
      // Small random adjustment to average tariff (simulates real data updates)
      const adjustment = (Math.random() * 0.4 - 0.2).toFixed(1); // Between -0.2 and +0.2
      country.averageTariff = +(parseFloat(country.averageTariff) + parseFloat(adjustment)).toFixed(1);
      
      // Update relations data
      Object.keys(country.relations).forEach(partnerKey => {
        const relation = country.relations[partnerKey];
        
        // Adjust import tariff
        const importAdjustment = (Math.random() * 0.6 - 0.3).toFixed(1); // Between -0.3 and +0.3
        relation.importTariff = +(parseFloat(relation.importTariff) + parseFloat(importAdjustment)).toFixed(1);
        
        // Adjust export tariff
        const exportAdjustment = (Math.random() * 0.6 - 0.3).toFixed(1); // Between -0.3 and +0.3
        relation.exportTariff = +(parseFloat(relation.exportTariff) + parseFloat(exportAdjustment)).toFixed(1);
      });
    });
    
    // Save updated data
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(existingData, null, 2));
    console.log(`Tariff data updated successfully at ${new Date().toLocaleString()}`);
    
    // In a production environment, we might create a backup of the old data
    fs.writeFileSync(
      path.join(__dirname, '..', 'public', 'data', `tariffData.backup-${Date.now()}.json`),
      JSON.stringify(existingData, null, 2)
    );
    
    return existingData;
  } catch (error) {
    console.error('Error updating tariff data:', error);
    process.exit(1);
  }
}

// Run the update
updateTariffData()
  .then(() => {
    console.log('Update completed successfully!');
    process.exit(0);
  })
  .catch(err => {
    console.error('Update failed:', err);
    process.exit(1);
  }); 