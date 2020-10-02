WF_Config = {
	baseDir: '/wp-content/projects/2020/homescreens/',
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
		window.addEventListener('click', this.click, false);
	},
	click: function() {
		document.body.scrollTop = 0;
		document.documentElement.scrollTop = 0;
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
