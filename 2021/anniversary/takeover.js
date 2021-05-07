var Takeover = {

	init: function() {
		console.log( 'Takeover' );

		if (!window._row ) {
			return;
		}

		/* Do not run on production (yet) */
		if (window._row.env === 'prod' || window._row.env === '') {
			return;
		}

		if (location.pathname === '/one-year/') {
			return;
		}

		if (this.isSensitive()) {
			return;
		}

		/* already exists....? */
		if (document.getElementById('anniversary-global')) {
			return false;
		}

		if (location.hash === '#first-time') {
			localStorage.removeItem('_anniversary_first');
		}

		this.pauseEffect();

		this.insertCSS( '/wp-content/projects/2021/anniversary/takeover.css' );
		this.insertJS( '/wp-content/projects/2021/anniversary/confetti.js' );

		this.insertTakeover( );

		this.insertEmojiButton();
		this.insertCalloutLink();

		this.run();
	},

	run: function() {
		var isFirstTimer = this.checkIfFirstTimer();
		if (isFirstTimer) {
			this.startEffect();
			setTimeout(function(){
				document.body.className += ' pauseConfetti';
			}, 3000);
		}
	},

	insertTakeover: function() {
		var link = '/year-one/';
		var div = document.createElement( 'DIV' );
		div.id = 'anniversary-global';
		div.innerHTML = [
			'<div class="anniversary-wrapper">',
				'<p><a href="' + link + '">Happy Birthday to Us! <span>Don\'t miss our anniverary special</a>&nbsp;&raquo;</span></p>',
			'</div>',
		].join('');

		div.addEventListener( 'click' , function(){
			location.href = location.origin + link;
		});

		document.body.className += ' takeover';
		document.body.insertBefore( div, document.body.firstChild );

		var x = setTimeout(function(){
			document.getElementById('anniversary-global').style.height = '60px';
			if (location.hash === '') {
				window.scrollTo(0, 0);
			}
		}, 123);
	},

	isSensitive: function() {
		if (window.schema && window.schema.NewsArticle) {
			var keywords = window.schema.NewsArticle.keywords || '';
			if (keywords.indexOf( 'sensitive' ) > -1) {
				return true;
			}
		}
		return false;
	},

	insertJS: function( src ) {
		var s = document.createElement( 'SCRIPT' );
		s.src = src;
		document.getElementsByTagName("head")[0].appendChild(s);
	},

	insertCSS: function( href ) {
		var head = document.getElementsByTagName('head')[0];
		var s = document.createElement('link');
		s.type  = 'text/css';
		s.href  = href;
		s.media = 'all';
		s.rel   = 'stylesheet';
		head.appendChild(s);
	},

	checkIfFirstTimer: function() {
		var isFirstTimer = false;
		var key = '_anniversary_first';
		var now = parseInt( (new Date()).getTime() / 1000, 10);

		var hasPriorVisit = localStorage.getItem(key);
		if (hasPriorVisit) {
			var timestamp = parseInt( new Date(hasPriorVisit).getTime() / 1000, 10);
			if (now > (timestamp + (60 * 24))) {
				localStorage.removeItem(key);
				isFirstTimer = true;
			}
		} else {
			isFirstTimer = true;
			localStorage.setItem(key, now);
		}
		return isFirstTimer;
	},

	gift: function(){
		const ff = (Math.random() >= 0.5) ? 'Pap' + 'yr' + 'us' : 'SM snaS cimoC'.split('').reverse().join('');
		document.querySelectorAll('h1, h2, h3, .post-content > p').forEach(el => {
			el.style.fontFamily = ff
		})
	},

	insertEmojiButton: function() {

		var el = document.querySelector('div.masthead-navigation') || false;
		if (el) {
			var symbol = '🎉';
			var div = document.createElement("DIV");
			div.id = "anniversary-button";
			div.innerHTML = [
				'<button>' + symbol + '</button>'
			].join('');
			div.id = 'anniversary-button';

			el.insertBefore( div, el.firstChild );

			var self = this;
			div.addEventListener('mouseover', function(e) {
				self.startEffect();
			});
	
			div.addEventListener('mouseout', function(e) {
				self.pauseEffect();
			});

			var link = '/year-one/';
			div.addEventListener('click', function(e) {
				location.href = location.origin + link;
			});
		}
	},

	startEffect: function() {
		document.body.className = document.body.className.replace('pauseConfetti', '').trim();
	},

	pauseEffect: function() {
		if (document.body.className.indexOf('pauseConfetti') === -1) {
			document.body.className = (document.body.className + ' pauseConfetti').trim();
		}
	},

	insertCalloutLink: function() {

		if (window._row.pageType !== 'article') {
			return;
		}

		if (window.schema && window.schema.NewsArticle) {
			var keywords = window.schema.NewsArticle.keywords || '';
			if (keywords.indexOf( 'one-year-anniversary' ) > -1) {
				return;
			}
		}

		var textBlocks = document.querySelectorAll('.post-content > p');
		var div = document.createElement( 'div' );

		div.className = '';
		div.id = 'anniversary-explainer';
		div.innerHTML = `
			<div class="">
				<a href="/year-one/">
					<svg id="anniversary-explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M1 1L13 13L25 1" stroke="white" stroke-width="2"/>
					</svg>
					<h3><span class="lead">One Year at Rest of World</span> <span>Don't miss our anniversary special.<span></h3>
				</a>
			</div>`

		if (textBlocks[1]) {
			textBlocks[1].parentNode.insertBefore( div, textBlocks[1].nextSibling );
		}
	}

};

document.addEventListener('DOMContentLoaded', function(){
	Takeover.init();
});
