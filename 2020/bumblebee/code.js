/* Bumblebee */
// &#128029;
var Bumblebee = {
	init: function() {
		console.log('Bumblebee');
		this.addCSS();
		this.updateHeaders();
		this.insertIllustrations();
	},

	addCSS: function() {
		var link = document.createElement( 'link' );
		link.rel = 'stylesheet';
		link.type = 'text/css';
		link.media = 'all';
		link.href = '/wp-content/projects/vendor/csshake/shake.css';
		document.getElementsByTagName('head')[0].appendChild( link );
	},

	insertIllustrations: function() {
		var els = document.querySelectorAll('article h4');
		for (var i=0; i<els.length; i++) {
			var illustration = this.illustrations[i] || false;
			if (illustration) {
				var el = els[i];
				var svg = illustration.svg;
				var title = el.innerText; // illustration.title
				var pathsMarkup = '';
				var className = (illustration.class) ? illustration.class + ' shake-constant' : '';
				for (var j=0; j<svg.paths.length; j++) {
					pathsMarkup += '<path d="' + svg.paths[j] + '" stroke="#B21BA8" stroke-width="3"/>';
				}

				var imgStyle = '';
				var imgClassName = '';
				var bee = illustration.bee || false;
				if (bee) {
					imgStyle = 'top: ' + bee.top + '; left: ' + bee.left + ';';
					imgClassName = (bee.class) ? bee.class + ' shake-constant' : '';
				}
				el.innerHTML = [
					'<svg class="' + className + '" width="' + svg.width + '" height="' + svg.height + '" viewBox="0 0 ' + svg.width + ' ' + svg.height + '" fill="none" xmlns="http://www.w3.org/2000/svg">',
					pathsMarkup,
					'</svg>',
					'<img class="' + imgClassName + '" style="' + imgStyle + '" src="/wp-content/projects/2020/bumblebee/bee.gif"/>',
					'<span class="timeline">' + title + '</span>'
				].join('');
			}
		}
	},

	updateHeaders: function() {
		var elms = document.querySelectorAll('article h3');
		for (var i=0; i<elms.length; i++) {
			var h3 = elms[i];
			var text = h3.innerText;
			var pieces = text.split( String.fromCharCode(8211) );
			if (pieces.length === 1) {
				pieces = text.split( String.fromCharCode(45) );
			}

			if (pieces[1]) {
				h3.innerHTML = pieces[0] + ' <span>' + pieces[1] + '</span>';
			}
		}
	},

	illustrations: [
		{
			'title': 'X days later #1',
			'class': 'shake-little',
			'svg': {
				'width': 175,
				'height': 349,
				'paths': [
					'M173.5 1C167.167 36.6667 144.6 116.8 105 152M58 242.5C40.3333 258.667 4.4 302.5 2 348.5'
				],
			},
			'bee': { 'top': '46%', 'left' : '10%' }
		},
		{
			'title': 'X days later #2',
			'class': 'shake',
			'svg': {
				'width': 261,
				'height': 348,
				'paths': [
					'M198.499 1.5C240.499 13.1667 299.299 41.9 198.499 63.5C93.4996 87.5 -89.5005 100.5 55.9991 160.5L182.5 211M250.499 270.5C268.499 290.667 268.999 318.9 126.999 270.5C70.5 249.5 -12.0472 254.052 36.9994 277C91.5 302.5 148 323 120 346'
				],
			},
			'bee': { 'top': '58%', 'left' : '34%' }
		},
		{
			'title': 'X days later #3',
			'class': 'shake-slow',
			'svg': {
				'width': 256,
				'height': 354,
				'paths': [
					'M38 228L4.5 265L251.5 237.5L135.5 352',
					'M193.064 2C245.006 18.8167 300.132 63.433 105.097 107.365C43.3812 118.229 19.1061 85.4216 91.3659 64.3913C173.441 40.5043 162.577 87.241 91.3659 151.383'
				],
			},
			'bee': { 'top': '43%', 'left' : '8%', 'class': 'shake-vertical' }
		},
		{
			'title': 'X days later #4',
			'class': 'shake',
			'svg': {
				'width': 268,
				'height': 356,
				'paths': [
					'M59.7593 2C24.6925 35.441 -30.8827 109.559 27.3515 138.505C45.7991 147.002 83.1998 152.485 112.609 107.257C124.907 88.3436 140.529 49.9413 104.632 47.6388C83.1927 46.2637 59.7593 62.4405 48.292 107.257C44.1372 130.419 54.7736 176.743 112.609 176.743C136.541 176.743 194.875 169.342 228.778 90.3994C262.682 11.4567 191.778 49.6946 177.923 90.3994C169.946 113.836 168.948 161.448 228.778 164.408C258.194 165.864 255.502 178.634 220.801 202.646M159.5 235.6L16 274.8L267.5 290L59.7593 316.5L177.923 354'
				],
			},
			'bee': { 'top': '51%', 'left' : '29%' }
		},
		{
			'title': 'X days later #5',
			'class': 'shake-hard',
			'svg': {
				'width': 268,
				'height': 357,
				'paths': [
					'M172.835 2C230.408 20.908 317.587 59.6897 205.713 63.5517C65.8704 68.3793 12.8267 41.2241 61.0482 40.0172C109.27 38.8103 214.042 75.6207 148.723 89.5C83.4052 103.379 -24.8741 103.379 28.1696 89.5C81.2133 75.6207 203.083 86.4828 137.765 113.034C85.51 134.276 132.942 148.839 163.191 153.466C212.727 156.282 299.877 157.69 252.181 140.793C192.562 119.672 62.8021 149.241 125.49 166.741C175.64 180.741 177.5 191.5 163.191 197',
					'M70 243L1 256.5L234 290H16.5L262 314.5L80.5 319L132 355'
				],
			},
			'bee': { 'top': '52%', 'left' : '15%' }
		},
		{
			'title': 'X days later #6',
			'class': 'shake-hard',
			'svg': {
				'width': 256,
				'height': 352,
				'paths': [
					'M172.218 2L228 22.9732L39.636 75.0179H215.469L17 113.08L163.73 120.071L122.096 176',
					'M54 222.5L1.5 256L255 189L54 296L255 273L138 350'
				],
			},
			'bee': { 'top': '46%', 'left' : '11%', 'class': 'shake-hard' }
		},
		{
			'title': 'X days later #7',
			'class': 'shake-rotate',
			'svg': {
				'width': 272,
				'height': 353,
				'paths': [
					'M196.862 234.217L271 263.783H3L37.0636 215L254.469 309.609L9.01122 283L225.916 325.87L70.1252 351',
					'M81.8566 2L9 51.314L263 13.7414L55.4086 95.9314L249.527 127.398L9 153.699L107.806 180'
				],
			},
			'bee': { 'top': '47%', 'left' : '23%', 'class': 'shake' }
		},
		{
			'title': 'X days later #8',
			'class': 'shake-crazy',
			'svg': {
				'width': 289,
				'height': 353,
				'paths': [
					'M131.645 1L39.7851 136.299L248 34.5743L1 43.5942L219.83 136.299L168.388 23.5499L98.5752 173.882L248 97.714L217.788 168.871L39.7851 194.428L150 127L68.7719 227H116.131',
					'M207 233.5H286L266 195L183.5 290.5L276 277L36.5 246.5L258.5 331L24 290.5L163.5 277L70 351.5'
				],
			},
			'bee': { 'top': '53%', 'left' : '23%', 'class': 'shake-slow' }
		}
	]
};
Bumblebee.init()