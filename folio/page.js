/* Folio reads until somebody reaches for the button, and then looks up. */
(function () {
  'use strict';
  var bird = window.PenroseHost, talk = document.getElementById('talk');
  if (!bird || !talk) return;
  function up() { bird.set(false, true, false); bird.mood('glad'); }
  function down() { bird.set(false, false, false); bird.mood(null); }
  ['pointerenter', 'focus'].forEach(function (e) { talk.addEventListener(e, up); });
  ['pointerleave', 'blur'].forEach(function (e) { talk.addEventListener(e, down); });
  talk.addEventListener('click', function () { bird.bell(); });
})();
