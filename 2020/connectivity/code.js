/* 
	One country, two internets
	https://restofworld.org/2020/lockdown-kashmir-internet/
*/
(function() {
	var app = {
		init: function() {
			console.log('Connectivity');
			var self = this;
			[ 'mousedown', 'scroll' ].forEach(function (e) {
				window.addEventListener(e, self.onFirstInteraction, false);
			});
		},
		onFirstInteraction: function () {
			var self = app;
			[ 'mousedown', 'scroll' ].forEach(function (e) {
				window.removeEventListener(e, self.onFirstInteraction, false);
			});
			self.run();
		},
		run: function(){
			var paragraphs = document.querySelectorAll('.post-content p');
			var paragraphEl = paragraphs[6] || false;
			if (paragraphEl) {
				this.div = document.createElement( 'div' );
				this.div.id = 'row-connectivity';
				this.div.innerHTML = [
					this.getPlayerHTML( 'player-asma.gif', 'Asma' ),
					this.getPlayerHTML( 'player-rekha.gif', 'Rekha' ),
					'<div id="row-connectivity-caption">',
						'<span>&nbsp;</span>',
						'<button>',
							'<svg height="300px" width="300px" fill="#000000" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" x="0px" y="0px"><path d="M31,16A15,15,0,0,1,1,16a1,1,0,0,1,2,0,13,13,0,1,0,3.8-9.17L9.94,10a1,1,0,0,1-.7,1.71H2a1,1,0,0,1-.71-.29A1,1,0,0,1,1,10.67V3.46a1,1,0,0,1,1.7-.71L5.39,5.41A15,15,0,0,1,31,16Z"></path></svg>',
						'</button>',
					'</div>'
				].join('');
				paragraphEl.parentNode.insertBefore( this.div, paragraphEl.nextSibling );
				this.startTime();
			};
		},
		updateText: function( seconds ){
	
			var durationA = 59;
			var durationR = 5;
			var textA = 0;
			var textR = 0;
		
			if ( seconds < durationA ) {
				textA = Math.floor( seconds / durationA * 100) + '%';
			} else {
				textA = parseInt( seconds / durationA, 10 );
			}
	
			if ( seconds < durationR ) {
				textR = Math.floor( seconds / durationR * 100) + '%';
			} else {
				textR = parseInt( seconds / durationR, 10 );
				if (textR === 1) {
					textR = '1 time';
				} else {
					textR = textR + ' times';
				}
			}
	
			var captonEl = this.div.querySelector( '#row-connectivity-caption span' );
			captonEl.innerHTML = 'In <b>' + seconds + ' seconds</b>, Asma has loaded the document <b>' + textA + '</b> and Rekha <b>' + textR + '</b>.';
	
			var spansEl = this.div.querySelectorAll( 'figcaption span' );
			if (spansEl) {
				spansEl[0].innerHTML = textA;
				spansEl[1].innerHTML = textR;
			}
		},
	
		getPlayerHTML: function ( gifUrl, displayName ) {
			var html = [
				'<figure class="image--screenshot-android unloaded image image--portrait">',
					'<div class="image__container">',
						'<div class="image__wrapper">',
							'<img src="/wp-content/projects/2020/connectivity/' + gifUrl + '"/>',
						'</div>',
					'</div>',
					'<figcaption class="figcaption">',
						displayName,
						'<br><span>&nbsp;</span>',
					'</figcaption>',
				'</figure>',
			].join('');
			return html;
		},
	
		startTime: function() {
			var countDownDate = new Date().getTime();
			var self = this;
			this.x = setInterval(function() {
				var now = new Date().getTime();
				var distance = now - countDownDate;
				var seconds = Math.floor((distance % (1000 * 60)) / 1000);
				self.updateText( seconds );
			}, 1000);
			var buttonEl = this.div.querySelector( '#row-connectivity-caption button' ) || false;
			if (buttonEl) {
				buttonEl.addEventListener( 'click', function(){
					clearInterval( self.x );
					var imgs = self.div.querySelectorAll( '.image__wrapper img' );
					for (var i=0; i<imgs.length; i++) {
						var src = imgs[i].src;
						imgs[i].src = '';
						imgs[i].src = src;
					}
					self.startTime();
				})
			}
		}
	};
	app.init();
}());
