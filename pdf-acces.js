/* Accès par code pour les PDF (boutons « 📄 PDF »).
   1) Le code est demandé via AccesCode (acces-code.js), même code et même mémorisation que le reste du site.
   2) Une fois le code valide, le PDF s'affiche dans une fenêtre intégrée, avec un bouton « Télécharger »
      et un lien « Ouvrir dans un onglet » (utile sur iPhone si l'aperçu ne s'affiche pas). */
(function () {
  var box = null;

  function baseName(href, fallback) {
    var n = (href || '').split('/').pop().split('?')[0];
    return n || fallback || 'sujet.pdf';
  }

  function ensureBox() {
    if (box) return box;
    box = document.createElement('div');
    box.id = 'pdfViewer';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.72);display:none;flex-direction:column;padding:env(safe-area-inset-top,0px) 8px env(safe-area-inset-bottom,0px) 8px;';
    box.innerHTML =
      '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;background:#0f766e;color:#fff;border-radius:10px 10px 0 0;padding:8px 10px;">' +
        '<b id="pdfvTitle" style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;"></b>' +
        '<a id="pdfvDl" href="#" download style="background:#fff;color:#0f766e;text-decoration:none;font-weight:700;border-radius:8px;padding:6px 10px;font-size:13px;white-space:nowrap;">⬇ Télécharger</a>' +
        '<button id="pdfvClose" type="button" aria-label="Fermer" style="background:transparent;color:#fff;border:0;font-size:24px;line-height:1;padding:0 4px;cursor:pointer;">×</button>' +
      '</div>' +
      '<iframe id="pdfvFrame" src="about:blank" title="Sujet PDF" style="flex:1;width:100%;border:0;background:#fff;border-radius:0 0 10px 10px;"></iframe>' +
      '<div style="text-align:center;padding:6px 0;"><a id="pdfvOpen" href="#" target="_blank" rel="noopener" style="color:#fff;font-size:13px;">Ouvrir dans un onglet</a></div>';
    document.body.appendChild(box);
    document.getElementById('pdfvClose').onclick = close;
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    return box;
  }

  var isPhone = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '') ||
                (window.matchMedia && window.matchMedia('(max-width: 768px)').matches);

  function show(href, title, dlName) {
    if (isPhone) { window.open(href, '_blank'); return; }   /* sur téléphone : lecteur PDF natif, page adaptée à l'écran */
    var b = ensureBox();
    document.getElementById('pdfvTitle').textContent = title || baseName(href);
    var dl = document.getElementById('pdfvDl');
    dl.setAttribute('href', href);
    dl.setAttribute('download', dlName || baseName(href));
    document.getElementById('pdfvOpen').setAttribute('href', href);
    document.getElementById('pdfvFrame').setAttribute('src', href);
    b.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function close() {
    if (!box) return;
    box.style.display = 'none';
    document.getElementById('pdfvFrame').setAttribute('src', 'about:blank');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.pdfbtn, a.sfpdf') : null;
    if (!a) return;
    e.preventDefault();
    var href = a.getAttribute('href');
    var dlName = a.getAttribute('download') || baseName(href);
    var title = (a.closest && a.closest('.deCard, .menu') && a.closest('.deCard, .menu').querySelector('h3,b')) ? a.closest('.deCard, .menu').querySelector('h3,b').textContent : dlName;
    var go = function () { show(href, title, dlName); };
    if (window.AccesCode && typeof AccesCode.require === 'function') {
      AccesCode.require(go, 'Le téléchargement des sujets PDF est réservé aux abonnés.');
    } else {
      go();
    }
  }, true);
})();
