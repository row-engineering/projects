var Takeover = {

	init: function() {
		if (!window._row ) {
			return;
		}

		if (   window._row.pageType === 'static'
			|| window._row.pageType === '404'
			|| window._row.pageType === 'search'
			|| window._row.pageType === 'author'
			|| window._row.pageType === 'collection'
			|| window._row.pageType === 'collection-index' ) {
			return;
		}

		if ( window._row.template === 'blue-sky' ) {
			return;
		}

		/* Already exists... */
		if (document.getElementById('anniversary-global')) {
			return false;
		}

		/* Perpetual confetti */
		if (location.hash === '#first-time') {
			localStorage.removeItem('_anniversary_first');
		}

		this.pauseEffect();

		var self = this;
		this.insertCSS( '/wp-content/projects/2021/anniversary/takeover.css', function(){
			self.run();
		});
	},

	run: function() {
		var self = this;
		var t = setTimeout(function(){
			self.insertCalloutLink();
		}, 222);

		if (this.isSensitive()) {
			return;
		}

		this.insertJS( '/wp-content/projects/2021/anniversary/confetti.js', false );

		this.insertTakeover( );
		this.triggerEffect();
		this.insertEmojiButton();
	},

	triggerEffect: function() {
		var isFirstTimer = this.checkIfFirstTimer();
		if (isFirstTimer) {
			this.startEffect();
			setTimeout(function(){
				document.body.className += ' pauseConfetti';
			}, 4000);
		}
	},

	insertTakeover: function() {
		var link = '/one-year/';
		var div = document.createElement( 'DIV' );
		div.id = 'anniversary-global';
		div.innerHTML = [
			'<div class="anniversary-wrapper">',
				'<p><a href="' + link + '">Happy Birthday to Us! <span>Don\'t miss our anniversary special</a>&nbsp;&raquo;</span></p>',
			'</div>',
		].join('');

		div.addEventListener( 'click' , function(){
			location.href = location.origin + link;
		});

		if (document.body.classList.contains('.masthead-state-2')) {
			// if the masthead is fixed, then remove the takeover class when scrolling downpage so the masthead can resume its usual position
			window.addEventListener( 'scroll' , function() { Takeover.throttle(Takeover.onScroll, 100) });
		}

		document.body.className += ' takeover';
		document.body.insertBefore( div, document.body.firstChild );

		var x = setTimeout(function(){
			document.getElementById('anniversary-global').style.height = '60px';
			if (location.hash === '') {
				window.scrollTo(0, 0);
			}
		}, 123);
	},

	onScroll: function() {
		window.scrollY >= 60 ? document.body.classList.remove('takeover'): document.body.classList.add('takeover')
	},

	isSensitive: function() {
		const el = document.querySelector('script.schema') || false
		if (el && el.innerText.length > 0) {
			if (el.innerText.toLowerCase().indexOf( 'sensitive' ) > -1) {
				return true;
			}
		}
		return false;
	},

	insertJS: function( src, callback ) {
		var s = document.createElement( 'SCRIPT' );
		s.src = src;
		if (callback) {
			s.onload = callback();
		};
		document.getElementsByTagName('head')[0].appendChild(s);
	},

	insertCSS: function( href, callback ) {
		var head = document.getElementsByTagName('head')[0];
		var s = document.createElement('link');
		s.type  = 'text/css';
		s.href  = href;
		s.media = 'all';
		s.rel   = 'stylesheet';
		if (callback) {
			s.onload = callback();
		};
		head.appendChild(s);
	},

	throttle: function(cb, limit) {
		var wait = false
		if (!wait) {
			cb.bind(this).call()
			wait = true
			setTimeout(function () { wait = false }, limit)
		}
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
			var div = document.createElement('DIV');
			div.id = 'anniversary-button';
			div.innerHTML = [
				'<button>' + symbol + '</button>'
			].join('');
			el.insertBefore( div, el.firstChild );

			var self = this;
			div.addEventListener('mouseover', function(e) {
				self.startEffect();
			});

			div.addEventListener('mouseout', function(e) {
				self.pauseEffect();
			});

			var link = '/one-year/';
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

		var textBlocks = document.querySelectorAll('.post-content > p');
		var div = document.createElement( 'div' );
		div.className = '';
		div.id = 'anniversary-explainer';

		div.innerHTML = `
			<div class="">
				<a href="/one-year/">
					<svg id="anniversary-explainer-arrow" width="26" height="15" viewBox="0 0 26 15" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M1 1L13 13L25 1" stroke="white" stroke-width="2"/>
					</svg>
					<h3><span class="lead">One Year at Rest of World</span> <span>Don't miss our anniversary special.<span></h3>
				</a>
			</div>`

		if (textBlocks[2]) {
			textBlocks[2].parentNode.insertBefore( div, textBlocks[1].nextSibling );
		}
	}

};

document.addEventListener('DOMContentLoaded', function(){
	Takeover.init();
});
