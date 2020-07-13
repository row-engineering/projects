var BlockMyFamily = {

	init: function() {
		console.log('BlockMyFamily v0.2');
		this.images = [			
			'profile-1.png',
			'profile-2.png',
			'profile-3.png',
			'profile-4.png'
		].sort(function() { return .5 - Math.random(); });

		this.isMobile = (Math.max(document.documentElement.clientWidth, window.innerWidth || 0) < 768) ? true : false;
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
		this.buildStage();
		this.updateImage();
		this.addEvents();
	},

	addEvents: function(){
		var self = this;
		window.addEventListener('scroll', function() {
			self.watchPositionToUpdateImage();
		});
	},

	watchPositionToUpdateImage: function() {

		this.contentEl = this.contentEl || document.querySelector('.post-content');

		var numImages = this.images.length;
		var bounds = this.contentEl.getBoundingClientRect();
		var y = this.contentEl.offsetTop - parseInt(bounds.top, 10);
		var size = parseInt(this.contentEl.offsetHeight / numImages, 10);

		var position = (Math.ceil(y / size) * size ) / size;
		if (position > numImages) {
			position = numImages;
		}

		var lastPosition = this.lastPosition || null;

		if (lastPosition !== position) {
			this.lastPosition = position;
			this.updateImage( this.images[ position - 1 ] );
		}

	},

	updateImage: function( image ) {
		if (!image) {
			image = this.images[ 0 ];
		}
		if (this.isMobile || this.is2G) {
			image = image.replace('.png', '-160.png');
		}
		document.querySelector('#custom-header img').src = '/wp-content/projects/2020/block-my-family/' + image;
	},

	buildStage: function() {

		var contentEl = document.getElementById('blue-sky');
		if (contentEl) {

			var title = 'I had to block my family online because&hellip;'
			var titleEl = document.querySelector('.post-content h2') || '';
			if (titleEl) {
				title = titleEl.innerText;
			}

			contentEl.innerHTML = [
				'<div id="custom-header">',
					'<h1>' + title + '</h1>',
					'<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAoMBgDTD2qgAAAAASUVORK5CYII="/>',
				'</div>',
			].join('');

			this.insertAdditionalContributors();
		}
	},

	insertAdditionalContributors() {
		var contributorsText = '';

		var contributorsEl = document.querySelector('.post-footer__contributors') || false;
		if (contributorsEl) {
			contributorsText = contributorsEl.innerHTML;
		}

		document.querySelector('.post-content').innerHTML += [
			'<p id="custom-additional-contributors">',
				contributorsText,
			'</p>'
		].join('');
	}
};
BlockMyFamily.init();
