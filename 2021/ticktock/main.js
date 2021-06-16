var TickTock = {
	config: {
		'base' : '/wp-content/projects/2021/ticktock/',
		'videos': [
			'video-7565897.mp4',
			'video-7565898.mp4',
			'video-7572842.mp4',
			'video-7579572.mp4',
			'video-7610996.mp4'
		]
	},

	init: function() {
		this.loadScript( 'rellax/rellax.min.js', this.run );
	},

	run: function() {
		console.log('Run TickTock', this);
		var el = document.querySelector('article') || false;
		if (el) {
			this.addVideos( el );
		}
	},

	addVideos: function( targetEl ) {
		console.log('config', this.config.videos);
		var html = '';
		var videos = this.config.videos;
		for (var i=0; l=videos.length; i<l; i++) {
			var v = videos[i];
			var src = this.config.base + 'video/' + v;
			var id = v.replace('.', '-');
			/* this should not just be nagtiv enumbners, but can be positive too) */
			var speed = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
			html += [
				'<div class="rellax" data-rellax-speed="-' + speed + '">',
					'<video id="' + id + '" autoplay disablepictureinpicture muted loop width="250">',
						'<source src="' + src + '" type="video/mp4">',
					'</video>',
				'</div>'
			].join('');
		}
		var div = document.createElement('DIV');
		div.id = 'ticktock-header';
		div.innerHTML = html;

		console.log('html', div);

		targetEl.insertBefore(div, targetEl.firstChild);

		setTimeout(function(){
			var rellax = new Rellax('.rellax');
		}, 123);
	},

	loadScript: function(script, callback) {
		var el = document.createElement('script');
		var self = this;
		el.src = '/wp-content/projects/vendor/' + script;
		el.onload = function(){
			callback.bind(self).call();
		};
		document.body.insertAdjacentElement('beforeend', el);
	}

};
TickTock.init();