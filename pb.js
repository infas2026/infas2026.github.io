/* SUJET D.E PROBABLE : ouvre la page entrainement-medecine.html (application « Entraînement Médecine D.E 2026 »).
   Même accès par code que les sujets D.E BLANC : la série se fait librement, le code (access.js + acces-code.js) n'est demandé
   qu'au moment de voir les bonnes réponses, les explications, la note et le corrigé.
   Pour modifier les questions : liste DATA du fichier entrainement-medecine.html. */
(function(){
const home=document.getElementById('home'),sec=document.getElementById('pb'),fr=document.getElementById('pbFrame');
document.getElementById('goPb').onclick=()=>{home.hidden=true;sec.hidden=false;
  if(!fr.getAttribute('src'))fr.src='entrainement-medecine.html';scrollTo(0,0)};
document.getElementById('pbBack').onclick=()=>{sec.hidden=true;home.hidden=false;scrollTo(0,0)};
})();
