var Authoritarian = {
	init: function(){
		this.insertPlayer();
	},
	insertPlayer: function(){
		var el = document.querySelector('.image-authoritarian-placeholder');
		if (!el) {
			var els = document.querySelectorAll('.image--wide');
			if (els[1]) {
				el = els[1];
			}
		}
		if (el) {
			var wrapperEl = el.querySelector('.image__wrapper');
			if (wrapperEl) {

				wrapperEl.style = [
					'position: relative;',
					'width: 100%;',
					'height: 0;',
					'padding-bottom: 58%;'
				].join('');
	
				var iframeStyle = [
					'position: absolute;',
					'width: 100%;',
					'height: 100%;',
					'left: 0;',
					'top: 0;',
					'max-width: unset;'
				].join('');

				wrapperEl.innerHTML = '<iframe style="' + iframeStyle + '" frameborder="0" allow="autoplay; fullscreen" allowfullscreen="" data-src="https://player.vimeo.com/video/468245519?autoplay=1&amp;loop=1&amp;autopause=0&amp;background=1"></iframe>';
			}
		}
	}
};
Authoritarian.init();