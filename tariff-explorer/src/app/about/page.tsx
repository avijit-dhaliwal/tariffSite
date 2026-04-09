import Navbar from '@/components/Navbar';

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">About Global Tariffs Explorer</h1>
          
          <div className="prose dark:prose-invert">
            <p>
              The Global Tariffs Explorer is an interactive visualization tool designed to provide transparent, 
              accurate, and up-to-date information about international trade tariffs and relationships.
            </p>
            
            <h2>Our Mission</h2>
            <p>
              Our mission is to make complex trade data accessible and understandable to everyone, from policy makers 
              to business owners, researchers, and the general public. By visualizing tariff information, we aim to 
              promote informed discussions about global trade policies.
            </p>
            
            <h2>Data Sources</h2>
            <p>
              We compile and normalize data from multiple authoritative sources, including:
            </p>
            <ul>
              <li>World Trade Organization (WTO) tariff databases</li>
              <li>World Bank World Integrated Trade Solution (WITS)</li>
              <li>UN Comtrade Database</li>
              <li>National customs and trade departments</li>
            </ul>
            
            <h2>Update Schedule</h2>
            <p>
              Our tariff data is updated monthly to reflect the most recent changes in global trade policies. 
              Major policy shifts or new tariff announcements may trigger more immediate updates.
            </p>
            
            <h2>Accuracy & Neutrality</h2>
            <p>
              We are committed to presenting factual, unbiased information. Our data is presented as reported by 
              official sources without political interpretation or commentary. We welcome feedback and corrections 
              to maintain the highest standards of accuracy.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
} 