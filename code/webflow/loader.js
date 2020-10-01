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

		if (window.LazyLoad) {
			LazyLoad.observe();
		}

	},

	loadMarkup: function( ) {

		var request = new XMLHttpRequest();
		var self =this;

		request.onload = function(e) {
			var html = request.responseText;
			self.handleMarkup( html );
			self.loadStyles();
			self.loadScripts();
		}

		request.open( 'GET', this.markup );
		request.send();
	},

	handleMarkup: function( html ) {

		console.log( 'handleMarkup')
		var sandbox = document.createElement('HTML');
		sandbox.innerHTML = html;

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

		console.log('WF_Config', WF_Config);

		var len = 7;

		for (var i = 0, l = images.length; i < l; i++) {
			var imageSrc = images[i].getAttribute('src');

			console.log('imageSrc', imageSrc.substring(0, len), imageDir, imageSrc);
			if (imageSrc.substring(0, len) === imageDir) {
				console.log('update image...');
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

		console.log('headline', headline);
		if (headline) {
			var sbHeadline = sandbox.querySelector('h1') || false;
			console.log('sbHeadline', sbHeadline);
			if (sbHeadline) {
				var el = this.getDeepestElement( sbHeadline );
				if (el) {
					el.innerHTML = headline;
				}
			}
		}

		if (dek) {
			var sbDek = sandbox.querySelector('div.dek') || false;
			console.log('sbDek', sbDek);
			if (sbDek) {
				sbDek.innerHTML = dek;
			}
		}

		if (byline) {
			var sbByline = sandbox.querySelector('div.author') || false;
			console.log('sbByline', sbByline);
			if (sbByline) {
				sbByline.innerHTML = byline;
			}
		}

		if (pubishDate) {
			var sbPubishDate = sandbox.querySelector('div.publish-date') || false;
			console.log('sbByline', sbByline);
			if (sbPubishDate) {
				sbPubishDate.innerHTML = pubishDate;
			}
		}
		
		// Update BODY classNames
		document.querySelector('article').innerHTML = sandbox.querySelector('body').innerHTML;

		console.log('sandbox', sandbox );
	},


	loadScripts: function() {
		console.log('loadScripts');
		for (var i = 0, l = this.scripts.length; i < l; i++) {
			var src = this.scripts[i];
			var el = document.createElement('script');
			el.src = src;
			el.async = false;
			el.onload = function(e){
				console.log('JSe', this.src );
			};
			document.body.insertAdjacentElement( 'beforeend', el );
		}
	},

	loadStyles: function() {
		console.log('loadStyles');
		for (var i = 0, l = this.styles.length; i < l; i++) {
			var href = this.styles[i];
			var el = document.createElement('link');
			el.setAttribute( 'rel', 'stylesheet' );
			el.setAttribute( 'type', 'text/css' );
			el.href = href;
			el.onload = function(e){
				console.log('CSS', this.href );
			};
			document.head.appendChild( el );
		}
	},

	getDeepestElement: function( el ) {
		if (el.firstChild === null) {
			return el.parentNode;
		}
		return this.getDeepestElement( el.firstChild );
	}
};
WF_Loader.init();
