(function () {
  // scatter destination [dx, dy] in px for each rect at progress=1
  var SCATTER = [
    [-240, -180],  // green-1: up-left
    [-180,  220],  // green-2: down-left
    [ 210, -200],  // red:     up-right
    [ 250,  130],  // yellow:  right-down
  ];

  function initRects() {
    console.log('initRects');
    var wrapper = document.querySelector(
      'article#post-48425 > header .image__wrapper'
    );
    if (!wrapper) return;

    wrapper.style.position = 'relative';

    ['green-1', 'green-2', 'red', 'yellow'].forEach(function (name) {
      var div = document.createElement('div');
      div.className = 'row-header-rect row-header-rect--' + name;
      wrapper.appendChild(div);
    });

    var player = document.createElement('img');
    player.src = '/wp-content/projects/2026/fifa-world-cup/assets/player-4.png';
    player.className = 'row-header-player';
    player.alt = '';
    wrapper.appendChild(player);

    var rects = wrapper.querySelectorAll('.row-header-rect');

    function onScroll() {
      var r = wrapper.getBoundingClientRect();
      // start scatter when image top is still 30% of image height above viewport top
      var progress = Math.max(0, Math.min(1, (-r.top + r.height * 0.8) / (r.height * 0.7)));

      rects.forEach(function (el, i) {
        var s = SCATTER[i] || [0, 0];
        el.style.translate = (s[0] * progress) + 'px ' + (s[1] * progress) + 'px';
        el.style.opacity = (0.85 * (1 - progress)).toString();
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRects);
  } else {
    initRects();
  }
})();
