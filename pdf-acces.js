/* Accès par code pour le téléchargement des PDF (boutons « 📄 PDF »).
   Utilise AccesCode (acces-code.js) : même code et même mémorisation (localStorage « infas_acces ») que le reste du site.
   Une fois le code saisi, le PDF s'ouvre. */
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a.pdfbtn, a.sfpdf') : null;
    if (!a) return;
    e.preventDefault();
    var href = a.getAttribute('href');
    var open = function () { window.open(href, '_blank', 'noopener'); };
    if (window.AccesCode && typeof AccesCode.require === 'function') {
      AccesCode.require(open, 'Le téléchargement des sujets PDF est réservé aux abonnés.');
    } else {
      open();
    }
  }, true);
})();
