
declare var chrome: any;

if (typeof chrome !== 'undefined' && chrome.runtime) {
  let overlay: HTMLElement | null = null;

  const showGatekeeper = (analysis: any) => {
    if (overlay) return;
    
    overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; background: rgba(2, 6, 23, 0.98); backdrop-filter: blur(24px);
      z-index: 2147483647; display: flex; align-items: center; justify-content: center;
      color: white; font-family: sans-serif;
    `;
    
    overlay.innerHTML = `
      <div style="text-align: center; max-width: 500px; padding: 40px; border: 2px solid #ef4444; border-radius: 40px; background: #0f172a;">
        <h1 style="color: #ef4444; font-size: 2rem; font-weight: 900; margin-bottom: 20px;">ACCESS DENIED</h1>
        <p style="color: #94a3b8; line-height: 1.6; margin-bottom: 30px;">${analysis.explanation}</p>
        <div style="display: flex; gap: 15px; justify-content: center;">
          <button id="pg-abort" style="background: #ef4444; color: white; padding: 15px 30px; border-radius: 15px; border: none; font-weight: bold; cursor: pointer;">Leave Site</button>
          <button id="pg-ignore" style="background: transparent; color: #475569; padding: 15px 30px; border-radius: 15px; border: 1px solid #334155; font-size: 0.8rem; cursor: pointer;">Ignore (Unsafe)</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(overlay);
    
    document.getElementById('pg-abort')?.addEventListener('click', () => window.history.back());
    document.getElementById('pg-ignore')?.addEventListener('click', () => {
      overlay?.remove();
      overlay = null;
    });
  };

  const sendPageContext = () => {
    if (chrome.runtime && chrome.runtime.sendMessage) {
      chrome.runtime.sendMessage({
        type: 'PAGE_LOADED',
        payload: {
          title: document.title,
          inputs: document.querySelectorAll('input').length,
          forms: document.querySelectorAll('form').length,
          snippet: document.body.innerText.slice(0, 1000)
        }
      });
    }
  };

  sendPageContext();

  if (chrome.runtime.onMessage) {
    chrome.runtime.onMessage.addListener((msg: any) => {
      if (msg.type === 'SHOW_SCAN_RESULT') {
        if (msg.analysis.threatLevel === 'HIGH' || msg.analysis.threatLevel === 'CRITICAL') {
          showGatekeeper(msg.analysis);
        }
      }
    });
  }
}
