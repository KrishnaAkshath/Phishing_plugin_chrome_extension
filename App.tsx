
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Scanner from './components/Scanner';
import Dashboard from './components/Dashboard';
import History from './components/History';
import AnalysisResult from './components/AnalysisResult';
import { PhishingAnalysis, ScanHistory } from './types';

declare var chrome: any;

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'scanner' | 'dashboard' | 'history'>('scanner');
  const [history, setHistory] = useState<ScanHistory[]>([]);
  const [currentAnalysis, setCurrentAnalysis] = useState<PhishingAnalysis | null>(null);
  const [shieldActive, setShieldActive] = useState(true);
  const [selectedResult, setSelectedResult] = useState<PhishingAnalysis | null>(null);

  useEffect(() => {
    const loadData = async () => {
      // Check if we are in an extension environment
      if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) {
        console.warn("PhishGuard: Not running in extension context. API access disabled.");
        return;
      }

      try {
        // Load Shield State
        const settings = await chrome.storage.local.get('shieldActive');
        setShieldActive(settings.shieldActive !== false);

        // Load History
        const storage = await chrome.storage.local.get('history');
        setHistory(storage.history || []);

        // Load Current Tab Analysis
        if (chrome.tabs && chrome.tabs.query) {
          chrome.tabs.query({ active: true, currentWindow: true }, async (tabs: any) => {
            if (tabs && tabs[0]) {
              const tabData = await chrome.storage.local.get(`analysis_${tabs[0].id}`);
              if (tabData[`analysis_${tabs[0].id}`]) {
                setCurrentAnalysis(tabData[`analysis_${tabs[0].id}`]);
              }
            }
          });
        }
      } catch (err) {
        console.error("Failed to load extension data:", err);
      }
    };

    loadData();

    // Listen for storage changes to update UI in real-time
    const hasOnChanged = typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged;
    
    const listener = (changes: any) => {
      if (changes.history) setHistory(changes.history.newValue);
      if (changes.shieldActive) setShieldActive(changes.shieldActive.newValue);
    };

    if (hasOnChanged) {
      chrome.storage.onChanged.addListener(listener);
      return () => chrome.storage.onChanged.removeListener(listener);
    }
  }, []);

  const toggleShield = async () => {
    const newState = !shieldActive;
    setShieldActive(newState);
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      await chrome.storage.local.set({ shieldActive: newState });
    }
  };

  const handleSelectHistoryItem = (item: ScanHistory) => {
    setSelectedResult(item.analysis);
  };

  return (
    <Layout 
      activeTab={activeTab} 
      onTabChange={setActiveTab} 
      isShieldActive={shieldActive}
      onToggleShield={toggleShield}
    >
      {selectedResult ? (
        <AnalysisResult 
          analysis={selectedResult} 
          onReset={() => setSelectedResult(null)} 
        />
      ) : (
        <>
          {activeTab === 'scanner' && <Scanner />}
          {activeTab === 'dashboard' && <Dashboard history={history} />}
          {activeTab === 'history' && (
            <History 
              history={history} 
              onSelect={handleSelectHistoryItem} 
            />
          )}
        </>
      )}
    </Layout>
  );
};

export default App;
