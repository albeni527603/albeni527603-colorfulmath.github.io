// name=assets/js/audio-manager.js
const AudioManager = (() => {
  const sounds = {};
  let muted = false;
  let volume = 0.8; // 0.0 - 1.0

  function _safeCreateAudio(src){
    try{
      const a = new Audio(src);
      a.preload = 'auto';
      a.volume = volume;
      return a;
    }catch(e){
      return null;
    }
  }

  // files: { key: url }
  function load(files = {}) {
    const promises = Object.keys(files).map(key => {
      return new Promise(resolve => {
        const url = files[key];
        const audio = _safeCreateAudio(url);
        if (!audio) { sounds[key] = null; return resolve(); }
        const onLoaded = () => { sounds[key] = audio; resolve(); };
        const onError = () => { sounds[key] = null; resolve(); };
        audio.addEventListener('canplaythrough', onLoaded, { once: true });
        audio.addEventListener('error', onError, { once: true });
        // Kick off load
        audio.load();
      });
    });
    return Promise.all(promises);
  }

  function play(key, opts = {}) {
    if (muted) return;
    const s = sounds[key];
    if (!s) return;
    try {
      const clone = s.cloneNode();
      clone.volume = ('volume' in opts) ? opts.volume : volume;
      clone.play().catch(() => {});
    } catch (e) {
      // fallback
      s.currentTime = 0;
      s.volume = ('volume' in opts) ? opts.volume : volume;
      s.play().catch(() => {});
    }
  }

  function setMuted(v) {
    muted = !!v;
    // persist to localStorage
    try{ localStorage.setItem('colorfulmath_muted', muted ? '1' : '0'); }catch(e){}
  }

  function toggleMuted() {
    muted = !muted;
    try{ localStorage.setItem('colorfulmath_muted', muted ? '1' : '0'); }catch(e){}
    return muted;
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, v));
    try{ localStorage.setItem('colorfulmath_volume', String(volume)); }catch(e){}
  }

  function getMuted(){ return muted; }
  function getVolume(){ return volume; }

  // try to load persisted state
  try{
    const m = localStorage.getItem('colorfulmath_muted');
    if (m !== null) muted = m === '1';
    const vv = localStorage.getItem('colorfulmath_volume');
    if (vv !== null) volume = parseFloat(vv) || volume;
  } catch(e){}

  return { load, play, setMuted, toggleMuted, setVolume, getMuted, getVolume };
})();
