
import { analyzeUrlWithContext } from './services/geminiService';
import { ThreatLevel, ScanHistory } from './types';

declare var chrome: any;

if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
  const updateBadge = (tabId: number, level: ThreatLevel) => {
    if (!chrome.action) return;
    const colors = {
      [ThreatLevel.SAFE]: '#10b981',
      [ThreatLevel.LOW]: '#3b82f6',
      [ThreatLevel.MEDIUM]: '#f59e0b',
      [ThreatLevel.HIGH]: '#ef4444',
      [ThreatLevel.CRITICAL]: '#991b1b'
    };
    const text = level === ThreatLevel.SAFE ? 'OK' : level === ThreatLevel.CRITICAL ? '!!!' : '!!';
    
    chrome.action.setBadgeBackgroundColor({ color: colors[level], tabId });
    chrome.action.setBadgeText({ text, tabId });
  };

  chrome.runtime.onMessage.addListener(async (message: any, sender: any) => {
    if (message.type === 'PAGE_LOADED' && sender.tab) {
      const tabId = sender.tab.id;
      const tabUrl = sender.tab.url;

      // Check if shield is active
      const { shieldActive } = await chrome.storage.local.get('shieldActive');
      if (shieldActive === false) {
        if (chrome.action) chrome.action.setBadgeText({ text: 'OFF', tabId });
        return;
      }

      try {
        if (chrome.action) chrome.action.setBadgeText({ text: '...', tabId });
        const analysis = await analyzeUrlWithContext(tabUrl, message.payload);
        
        // Save current analysis for popup
        await chrome.storage.local.set({ [`analysis_${tabId}`]: analysis });
        updateBadge(tabId, analysis.threatLevel);

        // Save to History Log
        const { history = [] } = await chrome.storage.local.get('history');
        const newEntry: ScanHistory = {
          id: `LOG-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
          analysis
        };
        
        const updatedHistory = [newEntry, ...history].slice(0, 50); // Keep last 50
        await chrome.storage.local.set({ history: updatedHistory });

        // Notify content script to block if high threat
        chrome.tabs.sendMessage(tabId, { type: 'SHOW_SCAN_RESULT', analysis });

        if (analysis.threatLevel === ThreatLevel.HIGH || analysis.threatLevel === ThreatLevel.CRITICAL) {
          chrome.notifications.create({
            type: 'basic',
            iconUrl: 'icon128.png',
            title: 'PHISHGUARD: Threat Detected',
            message: `Deep scan identified ${analysis.threatLevel} risk on ${new URL(tabUrl).hostname}.`,
            priority: 2
          });
        }
      } catch (err) {
        console.error('Background Scan Error:', err);
        if (chrome.action) chrome.action.setBadgeText({ text: 'ERR', tabId });
      }
    }
  });
}
