/* Visualizador de páginas do portfólio: botão de tela cheia para a moldura com o print. */
(function () {
  document.querySelectorAll('[data-tela-cheia]').forEach(function (btn) {
    var alvo = document.getElementById(btn.getAttribute('data-tela-cheia'));
    if (!alvo || !alvo.requestFullscreen) { btn.hidden = true; return; }
    btn.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else alvo.requestFullscreen().catch(function () {});
    });
    document.addEventListener('fullscreenchange', function () {
      btn.textContent = document.fullscreenElement ? 'Sair da tela cheia' : 'Ver em tela cheia';
    });
  });
})();
