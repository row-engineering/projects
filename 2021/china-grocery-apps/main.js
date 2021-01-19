
(function() {

	var Video = {
		init: function() {
			this.el = document.querySelector('figure.group-buying-app') ;
			if (this.el) {
				window.addEventListener('scroll', this.throttle( this.monitor, 1000) );
			}
		},
		monitor: function() {
			var el = document.querySelector('figure.group-buying-app');
			if (el) {
				var rect = el.getBoundingClientRect();
				if (rect.top <= (window.innerHeight || document.documentElement.clientHeight)) {
					Video.insert();
					el.className = el.className.replace('group-buying-app', '').trim();
				}
			}
		},
	
		insert: function() {
			var target = this.el.querySelector('div.image__wrapper');
			if (target) {
				target.innerHTML = [
					'<video width="100%" height="100%" autoplay loop muted>',
						  '<source src="https://149346090.v2.pressablecdn.com/wp-content/uploads/2021/01/group-buying-video-1k.mp4" type="video/mp4" />',
					'</video>'
				].join('');
			}
		},
	
		throttle: function (cb, limit) {
			var wait = false;
			return function () {
				if (!wait) {
					cb.call();
					wait = true;
					setTimeout(function () { wait = false; }, limit);
				}
			}
		}
	};
	Video.init();
	
})();
	