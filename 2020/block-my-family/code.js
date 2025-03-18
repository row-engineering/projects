// https://restofworld.org/2020/why-i-had-to-block-my-family-online/

var BlockMyFamily = {

	init: function() {
		this.images = [			
			'profile-1.png',
			'profile-2.png',
			'profile-3.png',
			'profile-4.png'
		].sort(function() { return .5 - Math.random(); });

		this.isMobile = r.isMobile()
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

		if (window.LazyLoad) {
			LazyLoad.observe()
		} else {
			window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
		}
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
		document.querySelector('#custom-header img').src = `${_row.fastlyCDN}/projects/2020/block-my-family/${image}`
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
					'<div id="ibmf-wrapper">',
						'<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAoMBgDTD2qgAAAAASUVORK5CYII="/>',
						'<div id="ibmf-share-tools">',
							'<h4>Share This</h4>',
							this.getShareTools(),
						'</div>',
					'</div>',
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
	},

	getShareTools: function() {
		var html = '';
		var shareTools = {
			"twitter":  "https://twitter.com/intent/tweet?text=_HEAD_&url=_ENCODEDLINK_&via=_TWITTERHANDLE_",
			"facebook": "https://www.facebook.com/sharer/sharer.php?u=_LINK_&t=_HEAD_",
			"linkedin": "https://www.linkedin.com/shareArticle?mini=true&url=_LINK_&title=_HEAD_&summary=&source=",
			"email":    "mailto:?body=_HEAD_\n%20\n_ENCODEDLINK_&subject=Rest of World: _HEAD_",
			"message":  "sms:?&body=_ENCODEDLINK_",
			"whatsapp": "https://wa.me/?text=_HEAD_%20_ENCODEDLINK_",
			"weibo":    "https://service.weibo.com/share/share.php?url=_ENCODEDLINK_&appkey=&title=_HEAD_%20_ENCODEDLINK_&pic=&ralateUid=",
			"line":     "https://lineit.line.me/share/ui?url=_ENCODEDLINK_&text=_HEAD_%20_ENCODEDLINK",
			"telegram": "https://telegram.me/share/url?url=_ENCODEDLINK_&text=_HEAD_&to=",
			"reddit":   "http://www.reddit.com/submit?url=_ENCODEDLINK_&title=_HEAD_",
		};
		var shortList = [ 'twitter', 'linkedin', 'email' ];
		for (var i=0; i<shortList.length; i++) {
			var id = shortList[i];
			var url = shareTools[ id ];
			if (url) {

				var data = window.schema || {};
				var headline = '';
				if (data.NewsArticle) {
					headline = data.NewsArticle.headline;
				}

				url = url.replace( /_ENCODEDLINK_/gi, location.href.split('?')[0] );
				url = url.replace( /_TWITTERHANDLE_/gi, 'restofworld' );
				url = url.replace( /_LINK_/gi, location.href.split('?')[0] );
				url = url.replace( /_HEAD_/gi, encodeURI( headline ) );

				var link = [
					'<a href="_url_" title="Share" data-platform="_id_" target="_blank" rel="noopener noreferrer" class="sharing-btns__btn share-icon share-icon--_id_">',
						'<svg><use xlink:href=\"#_id_\"></use></svg>',
					'</a>'
				].join('');

				link = link.replace(/_id_/gi, id);
				link = link.replace(/_url_/gi, url);

				html += link;
			}
		}
		return html;
	},
};
BlockMyFamily.init();
