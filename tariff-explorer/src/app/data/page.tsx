import Navbar from '@/components/Navbar';

export default function DataSources() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Data Sources & Methodology</h1>
          
          <div className="prose dark:prose-invert">
            <p>
              The Global Tariffs Explorer uses data from several authoritative sources to provide a 
              comprehensive and accurate picture of international trade tariffs.
            </p>
            
            <h2>Primary Data Sources</h2>
            <ul>
              <li>
                <strong>World Trade Organization (WTO)</strong> - Tariff Download Facility provides 
                official bound and applied tariff rates for all WTO members.
              </li>
              <li>
                <strong>World Bank</strong> - World Integrated Trade Solution (WITS) database includes detailed 
                import and export statistics.
              </li>
              <li>
                <strong>National Government Trade Portals</strong> - Including data from the US Trade Representative, 
                European Commission Trade portal, and other national customs databases.
              </li>
              <li>
                <strong>UN Comtrade Database</strong> - For international merchandise trade statistics by product and partner.
              </li>
            </ul>
            
            <h2>Data Processing</h2>
            <p>
              Our data processing pipeline involves several steps:
            </p>
            <ol>
              <li>Collection of raw data from primary sources</li>
              <li>Normalization of country codes and product classifications</li>
              <li>Calculation of weighted average tariffs by country and relationship</li>
              <li>Verification against multiple sources to ensure accuracy</li>
              <li>Formatting for optimal visualization</li>
            </ol>
            
            <h2>Update Frequency</h2>
            <p>
              The data is refreshed through the following schedule:
            </p>
            <ul>
              <li><strong>Base tariff rates</strong>: Monthly updates</li>
              <li><strong>Trade volumes</strong>: Quarterly updates</li>
              <li><strong>Special tariffs and duty exemptions</strong>: As announced</li>
              <li><strong>Trade agreements</strong>: As ratified</li>
            </ul>
            
            <h2>Data Limitations</h2>
            <p>
              While we strive for comprehensive coverage, users should be aware of these limitations:
            </p>
            <ul>
              <li>Some countries may not report all tariff changes in a timely manner</li>
              <li>Non-tariff barriers (quotas, regulations, etc.) are not fully represented</li>
              <li>Special economic zones may have different tariff regulations not captured in country-level data</li>
              <li>Temporary tariff suspensions may not be immediately reflected</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
} 