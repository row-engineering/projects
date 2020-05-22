const BTBT = {
	init: function() {
		this.amendImage();
		this.amendByline();
		this.amendReadingHeader();
	},
	amendImage: function(){
		const imgContainer = document.querySelector('.post-header__image');
		const img = imgContainer.querySelector('img');
		img.sizes = '(max-width: 480px) 100vw, 450px';
		imgContainer.style.display = 'block';
	},
	amendByline: function(){
		const el = document.querySelector('div.post-subheader__byline') || false;
		if (el) {
			el.innerHTML = el.innerHTML.replace('By ', 'As told to ');
		}
	},
	amendReadingHeader: function(){
		const readingHeader = document.querySelector('div.reading-header h2') || false;
		if (readingHeader) {
			
			const headerImg = document.querySelector('figure.post-header__image img') || false;
			if (headerImg) {
				
				let imgUrl = '';
				const interval = window.setInterval(function() {
					try {
						imgUrl = window.schema.NewsArticle.image.url;
						clearInterval(interval);
						BTBT.addImage(readingHeader, imgUrl)
					} catch(e) {}
				}, 300);
			}
		}
	},
	addImage: function(el, imgUrl) {
		const div = document.createElement( 'div' );
		div.id = 'btbt-image';
		div.className = 'btbt-image';
		div.innerHTML = '<img src="' + imgUrl + '"/>';

		el.parentNode.insertBefore( div, el );
	}
};

(function() {
	BTBT.init();
}())