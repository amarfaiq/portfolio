// Project cards and the case-study pop-up, shared by the homepage and the Work page.
  // Draws the projects from the CONTENT block. If one project has a problem, the rest still load.
  (function(){
    var data = {};
    data = window.SITE_CONTENT || {};
    var base = window.SITE_BASE || '';
    var images = data.images || {}, projects = data.projects || [];
    function esc(t){ return String(t == null ? '' : t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    function img(key, alt, style, lazy){ return '<img decoding="async"' + (lazy ? ' loading="lazy"' : '') + ' data-logo="' + esc(key) + '" alt="' + esc(alt) + '"' + (style ? ' style="' + esc(style) + '"' : '') + '>'; }
    // Sample tiles get a "Passion project" label. EDIT: remove a name here to drop its label.
    var SAMPLES = ['Oba Studio', 'Lumen Books'];
    function tile(p, idx){
      var c = p.case || {}, art = '';
      var note = SAMPLES.indexOf(p.title) > -1 ? ' · Passion project' : '';
      if (c.images && c.images.length) {
        art = '<div class="art">' + c.images.map(function(i){
          return '<div class="pane ' + esc(i.type) + '"' + (i.wide ? ' data-wide="1"' : '') + '>' + img(i.key, i.alt, i.style, true) + '</div>';
        }).join('') + '</div>';
      }
      var secs = (c.sections || []).map(function(s){ return '<h4>' + esc(s.title) + '</h4><p>' + esc(s.text) + '</p>'; }).join('');
      return '<figure class="tile" data-cat="' + esc(p.category || '') + '" tabindex="0" role="button" aria-haspopup="dialog" aria-label="' + esc(p.name + ', ' + p.tag + note + '. View case study: ' + p.title) + '">' +
        '<div class="stage ' + esc(p.stage) + '">' + (p.image ? img(p.image, p.imageAlt) : (p.svg || '')) + '</div>' +
        '<figcaption>' + esc(p.name) + ' <span data-num="' + ('0' + ((idx || 0) + 1)).slice(-2) + '">' + esc(p.tag) + note + '</span><span class="view" aria-hidden="true">View <b><svg class="arr" viewBox="0 0 14 14" width="12" height="12" aria-hidden="true"><path d="M2 7h9M7.5 3.5 11 7l-3.5 3.5"/></svg></b></span></figcaption>' +
        '<div class="case" hidden>' + art + '<h3>' + esc(c.title || p.title) + '</h3><p class="meta">' + esc(c.meta) + note + '</p>' + secs + '</div></figure>';
    }
    var html = '', ok = 0;
    projects.forEach(function(p, idx){ try { html += tile(p, idx); ok++; } catch (e) { console.warn('Skipped a project that could not be drawn:', p && p.title, e); } });
    var strip = document.getElementById('track');
    strip.innerHTML = html || '<p style="padding:24px">Projects could not be loaded. Please refresh the page.</p>';
    Array.prototype.forEach.call(strip.querySelectorAll('img[data-logo]'), function(el){
      var src = images[el.getAttribute('data-logo')];
      if (src) el.src = base + src; else console.warn('Missing image:', el.getAttribute('data-logo'));
    });
    console.info('Portfolio: ' + ok + ' of ' + projects.length + ' projects loaded.');
  })();

  // Case studies: clicking a logo (or pressing Enter) opens its case study.
  var dlg = document.getElementById('caseDialog'), cbody = dlg.querySelector('.case-body');
  var panes = [], gi = 0;
  function showPane(i){
    gi = (i + panes.length) % panes.length;
    panes.forEach(function(p, n){ p.classList.toggle('active', n === gi); });
    dlg.classList.toggle('wide', panes[gi].hasAttribute('data-wide'));   // wide slides get a wider pop-up
    var cnt = cbody.querySelector('.g-count'); if (cnt) cnt.textContent = (gi + 1) + ' / ' + panes.length;
  }
  function openCase(tile){
    var c = tile.querySelector('.case'), st = tile.querySelector('.stage');
    var tc = c.cloneNode(true), art = tc.querySelector('.art'), left;
    dlg.classList.remove('wide');
    if (art) {
      left = '<div class="case-art gallery">' + art.innerHTML +
        '<button type="button" class="g-btn prev" aria-label="Previous image">&lsaquo;</button>' +
        '<button type="button" class="g-btn next" aria-label="Next image">&rsaquo;</button>' +
        '<span class="g-count"></span></div>';
      art.remove();
    } else {
      var logo = st.querySelector('svg') || st.querySelector('img');
      left = '<div class="case-art ' + st.className.replace('stage','').trim() + '">' + logo.outerHTML + '</div>';
    }
    cbody.innerHTML = left + '<div class="case-text">' + tc.innerHTML + '</div>';
    panes = Array.prototype.slice.call(cbody.querySelectorAll('.pane'));
    if (panes.length > 1) {
      cbody.querySelector('.prev').onclick = function(){ showPane(gi - 1); };
      cbody.querySelector('.next').onclick = function(){ showPane(gi + 1); };
      showPane(0);
    } else {   // only one image: no arrows needed
      panes.forEach(function(p){ p.classList.add('active'); });
      Array.prototype.forEach.call(cbody.querySelectorAll('.g-btn,.g-count'), function(el){ el.remove(); });
    }
    dlg.showModal();
  }
  dlg.addEventListener('keydown', function(e){
    if (panes.length > 1 && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) showPane(gi + (e.key === 'ArrowRight' ? 1 : -1));
  });
  dlg.querySelector('.x').onclick = function(){ dlg.close(); };
  dlg.addEventListener('click', function(e){ if (e.target === dlg) dlg.close(); });

