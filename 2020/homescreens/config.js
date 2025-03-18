WF_Config = {
	baseDir: `${_row.fastlyCDN}/projects/2020/homescreens/`,
	imageDir: 'images',
	scripts: [
		// noop
	],
	styles: [
		'homescreen-8309ba.webflow.css'
	],
	html: 'index.html'
};

var BackToTop = {
	run: function() {
		window.addEventListener('scroll', this.watchScrolling, false);
		this.watchButton();

		var contributorEl = document.querySelector('div.contributors') || false;
		if (contributorEl) {
			contributorEl.style.fontFamily = "Input Mono";
		}

		document.body.scrollTop = 0;
		document.documentElement.scrollTop = 0;
	},

	watchButton: function(){
		var x = setTimeout(function(){
			var backToTop = document.getElementById('back-to-top') || false;
			if (backToTop) {
				backToTop.addEventListener('click', function(){
					document.body.scrollTop = 0;
					document.documentElement.scrollTop = 0;
				}, false);
			}
		}, 3000);
	},

	watchScrolling: function() {
		var st = window.pageYOffset || (document.documentElement || document.body.parentNode || document.body).scrollTop
		var vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
		var dh = Math.max( document.body.scrollHeight || 0, document.body.offsetHeight ||0 );
		var className = 'below-the-fold';
		var threshold = vh * 1.5;
		if (st > threshold && st < dh - threshold) {
			if (document.body.className.indexOf(className) <= 0) {
				document.body.className += ' ' + className;
			}
		} else {
			if (document.body.className.indexOf(className) > -1) {
				document.body.className = document.body.className.replace( ' ' + className, '' );
			}
		}
	}
};

BackToTop.run();


