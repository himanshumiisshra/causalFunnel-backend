(function() {
  const ENDPOINT = 'http://localhost:5001/api/ingest';
  
  function getSessionId() {
    let sessionId = sessionStorage.getItem('nexus_session_id');
    if (!sessionId) {
      sessionId = Math.random().toString(36).substring(2, 10);
      sessionStorage.setItem('nexus_session_id', sessionId);
    }
    return sessionId;
  }

  const sessionId = getSessionId();

  function sendEvent(eventType, additionalData = {}) {
    // If running on a local file, default to '/local-test' instead of a blank path
    const path = window.location.pathname === '/' || window.location.pathname.includes(':') 
      ? '/local-test' 
      : window.location.pathname;

    const payload = {
      sessionId: sessionId,
      eventType: eventType,
      url: path,
      timestamp: new Date().toISOString(),
      ...additionalData
    };

    console.log(`📡 Sending ${eventType}...`, payload);

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    .then(res => console.log(`✅ Server Response: ${res.status}`))
    .catch(err => console.error('❌ Nexus Tracker Error:', err));
  }

  // 1. Fire Page View immediately (bypassing window.onload)
  sendEvent('PAGE_VIEW');

  // 2. Listen for document clicks
  document.addEventListener('click', (e) => {
    sendEvent('CLICK', {
      x: Math.round(e.pageX),
      y: Math.round(e.pageY)
    });
  });

  console.log(`👁️ Nexus Analytics Tracker initialized. Session: ${sessionId}`);
})();