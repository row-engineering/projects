var Solitaire = {

	init: function() {
		console.log('Solitaire');
		this.cards = [];
		this.buildStage();
		this.addEvents(this.canvas );

		this.isMobile = (Math.max(document.documentElement.clientWidth, window.innerWidth || 0) < 768) ? true : false
		this.is2G = false;
		var connection = navigator.connection || false;
		if (connection) {
			if (connection.effectiveType.indexOf('2g') > -1 ) {
				this.is2G = true;
			}
		}

		requestAnimationFrame( this.animate );
		this.run();
	},

	run: function() {
		var delay = 0;
		var self = this;

		var cwidth  = 320, cwidthhalf  = cwidth  / 2;
		var cheight = 640, cheighthalf = cheight / 2;

		for (var i=0; i<28; i++) {
			var t = setTimeout( function(){
				var mx = window.innerWidth  / 100 * 10;
				var my = window.innerHeight / 100 * 20;
				var x = Math.floor(Math.random() * window.innerWidth - mx) + mx - cwidthhalf;
				var y = Math.floor(Math.random() * window.innerHeight) - my - cheighthalf;
				self.throwCard( x, y );
			}, (i * 190) + delay);
			if (i > 18) {
				delay += 800;
			}
		}
	},

	animate: function () {
		var i = 0, l = Solitaire.cards.length;
		while ( i < l ) {
			Solitaire.cards[ i ].update() ? i ++ : l --;
		}
		requestAnimationFrame( Solitaire.animate );
	},

	buildStage: function() {
		this.canvas = document.createElement( 'canvas' );
		this.canvas.style.position = 'absolute';
		this.canvas.width  = window.innerWidth;
		this.canvas.height = window.innerHeight;
		this.canvas.style.width  = '100%';
		this.canvas.style.height = '100%';
		this.canvas.style.cursor = 'pointer';

		var targetEl = document.querySelector('article header div.image__container img');
		var spanEl = document.createElement('span');
		spanEl.style = [
			'position: absolute;',
			'top: 0;',
			'left: 0;',
			'background-color: green;',
			'right: 0;',
			'bottom: 0;',
		].join('');

		targetEl.parentNode.insertBefore(spanEl, targetEl.nextSibling);
		spanEl.appendChild( this.canvas );

		var creditEl = document.querySelector('div.post-image-credit span.figcaption__credit') || false;
		if (creditEl) {
			creditEl.innerHTML = '<a href="https://donohoe.dev" target="_blank" style="display: inline;">Michael Donohoe</a> for Rest of World';
		}
	},

	addEvents: function(el) {
		var el = el || document;
		var self = this;

		function onMouseMove( event ) {
			event.preventDefault();
			self.throwCard( event.clientX, event.clientY );
		}

		el.addEventListener( 'mousedown', function ( event ) {
			event.preventDefault();
			el.addEventListener( 'mousemove', onMouseMove, false );
		}, false );
		el.addEventListener( 'mouseup', function ( event ) {
			event.preventDefault();
			self.throwCard( event.clientX, event.clientY );
			el.removeEventListener( 'mousemove', onMouseMove, false );

		}, false );
		el.addEventListener( 'touchstart', function ( event ) {
			event.preventDefault();
			for ( var i = 0; i < event.changedTouches.length; i ++ ) {
				self.throwCard( event.changedTouches[ 0 ].pageX, event.changedTouches[ 0 ].pageY );
			}
		}, false );
		el.addEventListener( 'touchmove', function ( event ) {
			event.preventDefault();
			for ( var i = 0; i < event.touches.length; i ++ ) {
				self.throwCard( event.touches[ i ].pageX, event.touches[ i ].pageY );
			}
		}, false );
	},

	refreshImage: function() {
		var image = document.createElement( 'img' );
		var imgs = [
			'29-16-59-30-922',
			'07-13-01-50-49-302-musically',
			'09-01-45-01-484',
			'09-04-00-24-511',
			'09-04-00-28-665',
			'09-04-13-20-165',
			'09-04-13-25-542',
			'10-04-04-17-743',
			'10-04-05-55-788',
			'11-18_020258',
			'12-09-33-00-217',
			'13-22-58-56-662',
			'13-23-20-22-848',
			'18-01-28-18-698',
			'18-01-31-30-199',
			'18-01-35-26-617',
			'18-02-02-53-528',
			'18-02-03-27-884',
			'18-02-15-58-540',
			'20-00-06-05-297',
			'20-00-07-18-401',
			'20-00-13-41-537',
			'20-12-34-42-983',
			'24-01-58-45-771',
			'24-01-59-01-470',
			'24-02-03-18-877',
		].sort(function() {
			return .5 - Math.random();
		});

		imgs.length = 14;
		if (this.isMobile) {
			imgs.length = 8;
		}
		if (this.is2G) {
			imgs.length = 6;
		}

		image.src = '/wp-content/projects/2020/solitaire/cards/' + imgs[ Math.floor(Math.random() * imgs.length) ] + '.png';
		return image;
	},

	throwCard: function ( x, y ) {
		var card = new this.card( x, y, Math.floor( Math.random() * 6 - 3 ) * 2, - Math.random() * 16 );
		this.cards.push( card );
	},

	card: function ( x, y, sx, sy ) {

		if ( sx === 0 ) sx = 2;
		var cx = 0;
		var cy = 0;

		var image = Solitaire.refreshImage();
		var canvas = Solitaire.canvas;
	
		var self = Solitaire;

		var cwidth  = 320, cwidthhalf  = cwidth  / 2;
		var cheight = 640, cheighthalf = cheight / 2;

		this.update = function () {
			x += sx;
			y += sy;

			if ( x < ( - cwidthhalf ) || x > ( canvas.width + cwidth ) ) {
				var index = self.cards.indexOf( this );
				Solitaire.cards.splice( index, 1 );
				return false;
			}

			if ( y > canvas.height - cheight/3) {
				y = canvas.height - cheight/3;
				sy = - sy * 0.85;
			}

			sy += 0.98;
			var context = self.canvas.getContext( '2d' );
			context.drawImage( image, cx, cy, cwidth, cheight, Math.floor( x), Math.floor( y  ), cwidth/3, cheight/3 );
			return true;
		}
	}
};
Solitaire.init();
