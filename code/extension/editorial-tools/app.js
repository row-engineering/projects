/* v0.1 */

var EXT = {

	init: function() {
		console.log('RoW Editorial Tools');
		if (window.location.pathname.indexOf('/wp-admin/') === 0) {
			return;
		}
		this.insert();
	},

	insert: function() {
		var src = '/wp-content/projects/code/extension/public/main.js';
		var href = '/wp-content/projects/code/extension/public/style.css';

		if (this.debug()){
			console.log('Editor Tools: .test');
			src = '//restofworld.test' + src;
			href = '//restofworld.test' + href;
		}

		var s = document.createElement('script');
		s.setAttribute('type', 'text/javascript');
		s.setAttribute('src', src);
		document.body.appendChild(s);

		var l = document.createElement("link");
		l.type = "text/css";
		l.rel = "stylesheet";
		l.href = href;
		document.head.appendChild(l);
	},

	debug: function(){
		// localStorage.setItem('row-extension-local', '1');
		// localStorage.removeItem('row-extension-local');
		return window.localStorage.getItem('row-extension-local') ? true : false;
	}
}

EXT.init();
