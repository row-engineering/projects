/*

TODO

- Disable/Enable video autoplay when #ticktock-header is in view (or not) on Desktop

*/

var TickTock = {

	config: {
		'base' : '/wp-content/projects/2021/ticktock/',
		'videos': [
			'video-7565897.mp4',
			'video-7565898.mp4',
			'video-7572842.mp4',
			'video-7579572.mp4',
			'video-7610996.mp4'
		],
		'speed': {
			'min': 16,
			'max': 40,			
		},
		'newline_trigger_words': [
			'content', 'behind'
		]
	},

	init: function() {
		this.isMobile = (Math.max(document.documentElement.clientWidth, window.innerWidth || 0) < 768) ? true : false
		this.is2G = false;
		var connection = navigator.connection || false;
		if (connection) {
			if (connection.effectiveType.indexOf('2g') > -1 ) {
				this.is2G = true;
			}
		}
		this.run();
	},

	run: function() {
		console.log('Run TickTock', this);
		this.convertHeadline();
		if (this.isMobile) {
			this.experienceForMobile();
		} else {
			this.loadScript( 'rellax/rellax.min.js', this.experienceForDesktop );
		}
	},

	getSpeed: function() {
		var s = this.config.speed;
		return Math.floor(Math.random() * (s.max - s.min + 1)) + s.min;
	},

	experienceForDesktop: function() {
		var el = document.querySelector('header.post-header') || false;
		if (!el) {
			return;
		}

		var html = '';
		var videos = this.shuffle( this.config.videos );
		var l = videos.length;

		for (var i=0; i<l; i++) {
			var v = videos[i];
			var id = v.replace('.', '-');
			var src = this.config.base + 'video/' + v;

			html += [
				'<div class="rellax" data-rellax-speed="' + this.getSpeed() + '">',
					'<video id="' + id + '" autoplay disablepictureinpicture muted loop width="250">',
						'<source src="' + src + '" type="video/mp4">',
					'</video>',
				'</div>'
			].join('');
		}

		var div = document.createElement('DIV');
		div.id = 'ticktock-header';
		div.innerHTML = html;

		el.parentNode.insertBefore(div, el.nextSibling);

		setTimeout(function(){
			var rellax = new Rellax('.rellax');
		}, 12);
	},

	experienceForMobile: function() {
		console.log('Mobile experience');
	},

	loadScript: function(script, callback) {
		var el = document.createElement('script');
		var self = this;
		el.src = '/wp-content/projects/vendor/' + script;
		el.onload = function(){
			callback.bind(self).call();
		};
		document.body.insertAdjacentElement('beforeend', el);
	},

	shuffle: function( array ) {
		var i = array.length, t, r;
		while (0 !== i) {
			r = Math.floor( Math.random() * i );
			i -= 1;
			t = array[i];
			array[i] = array[r];
			array[r] = t;
		}
		return array;
	},

	convertHeadline: function(){
		var el = document.querySelector('article h1') || false;
		if (el) {

			var text = el.innerText;
			var html = '';

			var l = this.config.newline_trigger_words.length;
			for (var i=0; i<l; i++) {
				var word = ' ' + this.config.newline_trigger_words[i];
				console.log('word', word);
				text = text.replace( word + ' ', word + '_' );
			}

			var l = text.length;
			for (var i=0; i<l; i++) {
				var c = text[i];
				if (c == '_') {
					html += '<br>';
				} else {
					html += '<span data-char="' + c + '">' + c + '</span>';
				}
			}
			el.innerHTML = html;
		}
	}
};
TickTock.init();