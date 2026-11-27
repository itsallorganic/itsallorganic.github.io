(() => {
  const overlay = document.getElementById('dim-overlay');
  if (document.body.classList.contains('home-page') && overlay) {
    const dim = () => { overlay.style.opacity = Math.min(window.scrollY / 500, 0.7); };
    dim(); window.addEventListener('scroll', dim, { passive: true });
  }
  const button = document.getElementById('speakBtn');
  const article = document.getElementById('articleText');
  const status = document.getElementById('audio-status');
  if (!button || !article) return;
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    status.textContent = 'Article audio is not supported by this browser.'; return;
  }
  button.hidden = false;
  const synth = window.speechSynthesis;
  let playing = false, generation = 0;
  const stop = () => { generation++; playing = false; synth.cancel(); button.textContent = '▶ Listen to Article'; };
  button.addEventListener('click', () => {
    if (playing) { stop(); status.textContent = ''; return; }
    const words = article.innerText.trim().split(/\s+/);
    const chunks = []; let chunk = '';
    // Short utterances improve reliability for long articles.
    for (const word of words) {
      if (chunk.length + word.length > 220 && chunk) { chunks.push(chunk); chunk = ''; }
      chunk += (chunk ? ' ' : '') + word;
    }
    if (chunk) chunks.push(chunk);
    if (!chunks.length) return;
    synth.cancel(); playing = true; const run = ++generation;
    button.textContent = '⏹ Stop Listening'; status.textContent = '';
    let index = 0;
    const next = () => {
      if (!playing || run !== generation) return;
      if (index >= chunks.length) { stop(); return; }
      const speech = new SpeechSynthesisUtterance(chunks[index++]);
      speech.lang = 'en-US'; speech.rate = 1;
      speech.onend = next;
      speech.onerror = () => { if (run === generation) { stop(); status.textContent = 'Audio could not play. Please try again.'; } };
      synth.speak(speech);
    };
    next();
  });
  window.addEventListener('pagehide', stop);
})();
