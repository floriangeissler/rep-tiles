document.addEventListener('DOMContentLoaded', () => {
  const config = {
    models: {
      single: { glb: './models/rep-tile_1.glb', poster: './models/rep-tile_1.png', alt: 'A single three-dimensional rep-tile' },
      cube: { glb: './models/rep-tile_1_cube.glb', poster: './models/rep-tile_1_cube.png', alt: 'A cube assembled from eight rep-tiles' },
    },
    viewerScript: 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js'
  };

  // Cache DOM elements for performance
  const ui = {
    consentContainer: document.getElementById('consent-container'),
    loadScriptBtn: document.getElementById('load-script-btn'),
    placeholder: document.getElementById('model-placeholder'),
    modelViewer: document.getElementById('main-model-viewer'),
    thumbSingle: document.getElementById('thumb-single'),
    thumbCube: document.getElementById('thumb-cube'),
    fullscreenBtn: document.getElementById('fullscreen-btn'),
    desktopControlsInfo: document.getElementById('desktop-controls-info'),
    mobileControlsInfo: document.getElementById('mobile-controls-info'),
  };

  let selected = config.models.single;
  let timeout;
  let attempt = 0;
  let importFailures = 0;

  function selectModel(type) {
    if (selected === config.models[type]) return;
    selected = config.models[type];
    ui.placeholder.src = selected.poster;
    ui.placeholder.alt = selected.alt;
    ui.thumbSingle.setAttribute('aria-pressed', String(type === 'single'));
    ui.thumbCube.setAttribute('aria-pressed', String(type === 'cube'));
    if (!ui.modelViewer.hidden) {
      startLoading();
      showModel();
    }
  }

  function showModel() {
    ui.modelViewer.alt = selected.alt;
    ui.modelViewer.poster = selected.poster;
    ui.modelViewer.src = selected.glb;
  }

  ui.thumbSingle.addEventListener('click', () => selectModel('single'));
  ui.thumbCube.addEventListener('click', () => selectModel('cube'));

  function setLoading(loading) {
    document.body.classList.toggle('loading', loading);
    ui.thumbSingle.disabled = ui.thumbCube.disabled = loading;
    ui.loadScriptBtn.disabled = loading;
  }

  function startLoading() {
    setLoading(true);
    timeout = setTimeout(restorePreview, 30000);
  }

  function restorePreview() {
    clearTimeout(timeout);
    setLoading(false);
    document.body.classList.remove('model-active');
    ui.modelViewer.hidden = true;
    ui.modelViewer.removeAttribute('src');
    ui.consentContainer.hidden = false;
    ui.loadScriptBtn.textContent = 'Viewer unavailable. Try again';
    ui.fullscreenBtn.hidden = ui.desktopControlsInfo.hidden = ui.mobileControlsInfo.hidden = true;
  }

  const fullscreen = ui.modelViewer.requestFullscreen || ui.modelViewer.webkitRequestFullscreen ||
    ui.modelViewer.msRequestFullscreen;
  const desktop = !/Mobi|Android/i.test(navigator.userAgent);
  if (fullscreen) ui.fullscreenBtn.addEventListener('click', () => fullscreen.call(ui.modelViewer));

  ui.modelViewer.addEventListener('error', () => {
    if (!ui.modelViewer.hidden) restorePreview();
  });

  ui.modelViewer.addEventListener('load', () => {
    if (ui.modelViewer.hidden) return;
    clearTimeout(timeout);
    setLoading(false);
    document.body.classList.add('model-active');
    ui.consentContainer.hidden = true;
    ui.fullscreenBtn.hidden = !desktop || !fullscreen;
    ui.desktopControlsInfo.hidden = !desktop;
    ui.mobileControlsInfo.hidden = desktop;
  });

  // Keep the preview available until the visitor opts in and the model loads.
  ui.loadScriptBtn.addEventListener('click', async () => {
    startLoading();
    ui.loadScriptBtn.textContent = 'Loading…';
    const current = ++attempt;
    try {
      // A browser can cache a failed module request. Reuse successful imports.
      const retry = importFailures ? '?retry=' + importFailures : '';
      await import(config.viewerScript + retry);
      if (current !== attempt || !ui.loadScriptBtn.disabled) return;
      ui.modelViewer.hidden = false;
      showModel();
    } catch {
      if (current === attempt) {
        importFailures++;
        restorePreview();
      }
    }
  });
});
