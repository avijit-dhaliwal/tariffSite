import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// This is a simulated API for refreshing tariff data
export async function GET(req: Request) {
  try {
    // In a real implementation, we would:
    // 1. Call external APIs (WTO, World Bank, etc.)
    // 2. Process and normalize the data
    // 3. Save to database or file system
    
    // For this demo, we'll just update the timestamp and make small adjustments to the data
    const dataPath = path.join(process.cwd(), 'public', 'data', 'tariffData.json');
    
    // Check if the file exists
    if (!fs.existsSync(dataPath)) {
      return NextResponse.json({
        success: false,
        message: 'Tariff data file not found'
      }, { status: 404 });
    }
    
    // Read existing data
    const dataBuffer = fs.readFileSync(dataPath, 'utf8');
    const tariffData = JSON.parse(dataBuffer);
    
    // Update timestamp
    tariffData.lastUpdated = new Date().toISOString();
    
    // Make small random adjustments to tariff rates to simulate updates
    Object.keys(tariffData.countries).forEach(countryCode => {
      const country = tariffData.countries[countryCode];
      
      // Small adjustment to average tariff
      const adjustment = (Math.random() * 0.4 - 0.2).toFixed(1);
      country.averageTariff = +(parseFloat(country.averageTariff.toString()) + parseFloat(adjustment)).toFixed(1);
      
      // Update relations
      Object.keys(country.relations).forEach(partnerCode => {
        const relation = country.relations[partnerCode];
        
        // Small adjustments to import/export tariffs
        const importAdjustment = (Math.random() * 0.6 - 0.3).toFixed(1);
        relation.importTariff = +(parseFloat(relation.importTariff.toString()) + parseFloat(importAdjustment)).toFixed(1);
        
        const exportAdjustment = (Math.random() * 0.6 - 0.3).toFixed(1);
        relation.exportTariff = +(parseFloat(relation.exportTariff.toString()) + parseFloat(exportAdjustment)).toFixed(1);
      });
    });
    
    // Write updated data back to file
    fs.writeFileSync(dataPath, JSON.stringify(tariffData, null, 2));
    
    return NextResponse.json({
      success: true,
      message: 'Tariff data refreshed successfully',
      lastUpdated: tariffData.lastUpdated
    });
  } catch (error) {
    console.error('Error refreshing tariff data:', error);
    return NextResponse.json({
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
} 