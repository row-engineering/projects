var DatingApps = {

	init: function() {
		console.log('DatingApps v1');

		this.buildStage();

		this.isMobile = (Math.max(document.documentElement.clientWidth, window.innerWidth || 0) < 768) ? true : false
		this.is2G = false;
		var connection = navigator.connection || false;
		if (connection) {
			if (connection.effectiveType.indexOf('2g') > -1 ) {
				this.is2G = true;
			}
		}

		this.run();
		this.addEvents();
	},

	run: function() {

		var targetEl = document.getElementById( 'dating-apps' ) || false;
		if (targetEl) {

			var limit = 18;
			var perRow = 6;

			var screenWidth = Math.max(document.documentElement.clientWidth, window.innerWidth);
			var isMobile = ((screenWidth || 0) > 768) ? 0 : 1;
			if (isMobile) {
				perRow = 3;
				if (screenWidth >= 420) {
					perRow = 4;
					limit = 16;
				}
			}

			var c = [ '', 'slow', 'speedy', 'speedier' ];
			var html = '<div class="dating-apps-row">';
			var mix = this.getRandomList( limit );

			for (var i=0; i<limit; i++) {
				if (i>0 && i%perRow===0) {
					html += '</div><div class="dating-apps-row">';
				}
				var k = c[ Math.floor(Math.random() * c.length) ];
				if (mix[i] === 'm') {
					k += ' odd';
				}
				html += [
					'<div class="dating-apps-frame-wrapper">',
						'<div class="dating-apps-frame"></div>',
						'<div class="dating-apps-screen">',
							'<div class="dating-apps-screen-list dating-apps-slide ' + k + '"></div>',
						'</div>',
					'</div>',
				].join('');

			}
			html += '</div>';
			targetEl.innerHTML = html;
		}
	},

	getRandomList: function( limit ) {
		var list = [];
		for (var i=0; i<limit; i++) {
			var x = (i%2 === 0) ? 'm' : 'f';
			list.push( x );
		}
		return list.sort(function() {
			return .5 - Math.random();
		});
	},

	addEvents: function(){
		var delay = 250;
		var timeout;
		var self = this;
		window.addEventListener('resize', function() {
			clearTimeout(timeout);
			timeout = setTimeout( function() {
				self.run();
			}, delay);
		});
	},
	animate: function () {

	},

	buildStage: function() {

		var targetEl = document.querySelector('article header div.image__container img');
		var divEl = document.createElement('DIV');
		divEl.id = 'dating-apps-wrapper';
		divEl.style = [
			'position: absolute;',
			'top: 0;',
			'left: 0;',
			'right: 0;',
			'bottom: 0;',
		].join('');
		divEl.innerHTML = '<div id="dating-apps"></div>';

		targetEl.parentNode.insertBefore( divEl, targetEl.nextSibling );
		var creditEl = document.querySelector('div.post-image-credit span.figcaption__credit') || false;
		if (creditEl) {
			creditEl.innerHTML = 'Jody Mak and Michael Donohoe for Rest of World';
		}
	}
};
DatingApps.init();
