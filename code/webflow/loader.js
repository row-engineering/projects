var WF_Loader = {
	init: function() {


		if (location.hash === '#/original') {
			console.log('Displaying original post');
			return;
		}

		if (!window.WF_Config) {
			console.warn('No config file found');
			return;
		}

		this.baseDir = '/wp-content/projects/code/webflow/';

		this.scripts = [
			this.baseDir + '../../vendor/jquery-ugh/jquery.3.5.1.min.js',
			this.baseDir + 'js/webflow.js'
		];

		this.styles = [
			this.baseDir + 'css/webflow.css',
			this.baseDir + 'css/overrides.css'
		];

		this.log = [];
		this.stylesLoadedCounter = 0;
		this.hide();

		if (WF_Config.baseDir) {
			if (WF_Config.styles) {
				for (var i = 0, l = WF_Config.styles.length; i < l; i++) {
					var href =  WF_Config.styles[i];
					this.styles.push( WF_Config.baseDir + href );
				}
			}
			if (WF_Config.scripts) {
				for (var i = 0, l = WF_Config.scripts.length; i < l; i++) {
					var src =  WF_Config.scripts[i];
					this.scripts.push( WF_Config.baseDir + src );
				}
			}
			this.markup = WF_Config.baseDir + WF_Config.html;
		}

		this.loadMarkup();
	},

	loadMarkup: function( ) {

		var request = new XMLHttpRequest();
		var self = this;

		request.onload = function(e) {
			var html = request.responseText;
			self.handleMarkup( html );
			self.loadStyles();
			self.loadScripts();
			if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
      }
		}

		request.open( 'GET', this.markup );
		request.send();
	},

	handleMarkup: function( html ) {

		var parser = new DOMParser();
		var sandbox = parser.parseFromString( html, "text/html")

		var sandboxHTML = sandbox.querySelector('html');
		dataWFPage = sandboxHTML.getAttribute('data-wf-page') || '';
		dataWFSite = sandboxHTML.getAttribute('data-wf-site') || '';
		if (dataWFPage || dataWFSite) {
			var currentHTML = document.querySelector('html');
			currentHTML.setAttribute( 'data-wf-page', dataWFPage );
			currentHTML.setAttribute( 'data-wf-site', dataWFSite );
		}

		// Catch BODY class
		var currentClass = document.body.className.replace('masthead-state-1', '');
		document.body.className = currentClass + ' ' + sandbox.querySelector('body').className;

		// Disable SCRIPTS
		var scripts = sandbox.querySelectorAll('script');
		for (var i = 0, l = scripts.length; i < l; i++) {
			scripts[i].setAttribute( 'old-src', scripts[i].src );
			scripts[i].removeAttribute( 'src' );
		}

		// Rewrite IMAGE srcs imageDir
		var images = sandbox.querySelectorAll('img');
		var imageDir = WF_Config.imageDir + '/';
		var imageDirLen = imageDir.length;

		for (var i = 0, l = images.length; i < l; i++) {
			var imageSrc = images[i].getAttribute('src');
			if (imageSrc.substring(0, imageDirLen) === imageDir) {
				images[i].setAttribute( 'src', WF_Config.baseDir + imageSrc );
			//	Update SRCSET too
				var imageSrcset = images[i].getAttribute('srcset');
				if (imageSrcset) {
					imageSrcset = imageSrcset.replace( new RegExp(imageDir, 'g'), WF_Config.baseDir +  imageDir);
					images[i].setAttribute( 'srcset', imageSrcset );
				}
			}
		}

	/*  From original WP post... */
		var headline = document.querySelector('h1').innerText || false;
		var dek = document.querySelector('.post-header__text__dek').innerText || false;
		var byline = document.querySelector('.post-subheader__byline').innerHTML || false;
		var pubishDate = document.querySelector('.post-subheader__meta-date').innerHTML || false;
		var elContributors = document.querySelector('.post-footer__contributors') || false;

		if (elContributors) {
			var sbContributors = sandbox.querySelector('div.contributors') || false;
			if (sbContributors) {
				var el = this.getDeepestElement( sbContributors );
				if (el) {
					el.innerHTML = elContributors.innerHTML;
				}
			}
		}

		if (headline) {
			var sbHeadline = sandbox.querySelector('h1') || false;
			if (sbHeadline) {
				var el = this.getDeepestElement( sbHeadline );
				if (el) {
					el.innerHTML = headline;
				}
			}
		}

		if (dek) {
			var sbDek = sandbox.querySelector('div.dek') || false;
			if (sbDek) {
				sbDek.innerHTML = dek;
			}
		}

		if (byline) {
			var sbByline = sandbox.querySelector('div.author') || false;
			if (sbByline) {
				sbByline.innerHTML = byline;
			}
		}

		if (pubishDate) {
			var sbPubishDate = sandbox.querySelector('div.publish-date') || false;
			if (sbPubishDate) {
				sbPubishDate.innerHTML = pubishDate;
			}
		}
		
		// Update BODY classNames
		document.querySelector('article').innerHTML = sandbox.querySelector('body').innerHTML;
	},


	loadScripts: function() {
		this.log.push('Loading JS');
		for (var i = 0, l = this.scripts.length; i < l; i++) {
			var src = this.scripts[i];
			var el = document.createElement('script');
			el.src = src;
			el.async = false;
			el.onload = function(e){};
			document.body.insertAdjacentElement( 'beforeend', el );
		}
	},

	loadStyles: function() {
		this.log.push('Loading CSS');
		var self = this;
		var l = this.styles.length;
		for (var i = 0, l = this.styles.length; i < l; i++) {
			var href = this.styles[i];
			var el = document.createElement('link');
			el.setAttribute( 'rel', 'stylesheet' );
			el.setAttribute( 'type', 'text/css' );
			el.href = href;
			el.onload = function(e){
				self.stylesLoadedCounter++;
				self.log.push('Loading CSS: ' + self.stylesLoadedCounter + ' of ' + l );
				if (self.stylesLoadedCounter === l) {
					self.log.push('CSS complete, show page');
					self.show();
				}
			};
			document.head.appendChild( el );
		}
	},

	getDeepestElement: function( el ) {
		if (el.firstChild === null) {
			return el.parentNode;
		}
		return this.getDeepestElement( el.firstChild );
	},

	hide: function() {
		var el = document.getElementById('content') || false;
		if (el) {
			el.style.visibility = 'hidden';
		}
	},

	show: function() {
		var el = document.getElementById('content') || false;
		if (el) {
			el.style.visibility = 'visible';
		}
	}
};
WF_Loader.init();
