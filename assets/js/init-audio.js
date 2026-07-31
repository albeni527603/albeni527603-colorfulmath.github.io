// name=assets/js/init-audio.js
// 初始化音效并把交互点与音效关联
(function(){
  const soundFiles = {
    click: 'https://actions.google.com/sounds/v1/alarms/beep_short.ogg',
    correct: 'https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg',
    incorrect: 'https://actions.google.com/sounds/v1/cartoon/slide_whistle_to_drum_hit.ogg',
    success: 'https://actions.google.com/sounds/v1/cartoon/large_bell.ogg'
  };

  // 延迟加载：用户首次交互时加载音效以避免自动播放限制
  let loaded = false;
  function ensureLoaded(){
    if (loaded) return Promise.resolve();
    return AudioManager.load(soundFiles).then(()=>{ loaded = true; });
  }

  // 绑定声音切换按钮
  const soundToggle = document.getElementById('sound-toggle');
  if(soundToggle){
    function updateIcon(){
      if (AudioManager.getMuted()) soundToggle.innerHTML = '<i class="fa fa-volume-xmark"></i>';
      else soundToggle.innerHTML = '<i class="fa fa-volume-high"></i>';
    }
    updateIcon();
    soundToggle.addEventListener('click', ()=>{
      const muted = AudioManager.toggleMuted();
      updateIcon();
    });
  }

  // 通用交互声音：点击按钮时播放 click
  document.addEventListener('click', function(e){
    const btn = e.target.closest('button, .option-btn');
    if (!btn) return;
    ensureLoaded().then(()=>{
      AudioManager.play('click', { volume: 0.6 });
      // 在短延迟后判断答案状态（如果其他脚本会添加 correct/incorrect 类）
      setTimeout(()=>{
        // 如果被标记为正确/错误则播放相应声音
        if (btn.classList.contains('correct')) AudioManager.play('correct', { volume: 0.9 });
        else if (btn.classList.contains('incorrect')) AudioManager.play('incorrect', { volume: 0.9 });
      }, 80);
    });
  }, { passive: true });

  // 页面进入结果区时播放 success（如果有 .result-container 变为可见的逻辑）
  // 这里使用一个简单的 MutationObserver 去检测 .result-container 的 display
  const rc = document.querySelector('.result-container');
  if (rc){
    const obs = new MutationObserver(muts=>{
      muts.forEach(m=>{
        if (m.attributeName === 'style' || m.attributeName === 'class'){
          const visible = window.getComputedStyle(rc).display !== 'none';
          if (visible) {
            ensureLoaded().then(()=> AudioManager.play('success', { volume: 0.9 }));
          }
        }
      });
    });
    obs.observe(rc, { attributes: true, attributeFilter: ['style','class'] });
  }

  // 首次用户交互（任意点击）时预加载音效（提高体验，同时避开浏览器自动播放限制）
  function firstInteraction(){
    ensureLoaded();
    window.removeEventListener('pointerdown', firstInteraction);
    window.removeEventListener('keydown', firstInteraction);
  }
  window.addEventListener('pointerdown', firstInteraction, { once: true });
  window.addEventListener('keydown', firstInteraction, { once: true });

})();
