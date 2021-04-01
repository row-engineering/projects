
(function(){
	console.log('russia-innopolis');
	var app = {
		run: function() {
			console.log('russia-innopolis run');
			var el = document.querySelector('.russia-innopolis') || false;
			if (el) {
				this.render( el )
			}
		},

		render: function( el ) {
			var videoId = '522575770'; // 'https://vimeo.com/522575770/51674b2a57';
			var html = [
				'<div>',
					'<iframe id="russia-innopolis-video" width="100%" height="100%" style="max-width: 100vw; max-height: 100vh;" frameborder="0" allow="autoplay; fullscreen" allowfullscreen="" data-src="https://player.vimeo.com/video/' + videoId + '?autoplay=1&amp;loop=1&amp;autopause=0&amp;background=1" style=" min-height: 220px;"></iframe>',
				'</div>'
			].join('')
			el.innerHTML = html;
			this.addObserver( el )
		},

		addObserver( el ) {
			var rootMargin = '-20% 0px -20%';
			this.observer = this.observer || new IntersectionObserver( this.loadVideo, { rootMargin: rootMargin } );
			this.observer.observe(el);
		},

		loadVideo: function( e ){
			if ( e[0] && e[0].target ) {
				var iframe = e[0].target.querySelector( 'iframe' ) || false;
				if (iframe) {
					var dataSrc = iframe.getAttribute( 'data-src' ) || false;
					if (dataSrc) {
						iframe.setAttribute( 'src', dataSrc );
						iframe.removeAttribute( 'data-src' )
					}
				}
			}
		}
	}
	app.run();
})();
