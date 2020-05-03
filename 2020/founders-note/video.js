(function() {
	var FoundersVideo = {
		init: function() {
			var videoEl = document.getElementById('founder-video-frame') || false;
			if (videoEl) {
				var palette = document.documentElement.className;
				var map = {
					'palette-10' : '414540244', /* Blue */
					'palette-20' : '397234943', /* Green */
					'palette-30' : '399977967', /* Lime Green */
					'palette-40' : '399981165', /* Purple */
					'palette-50' : '399981461', /* Purple/Pink */
					'palette-60' : '399979425', /* Orange */
					'palette-70' : '399978836', /* Red */
				};
				if (map[ palette ]) {
					videoEl.setAttribute( 'data-src', 'https://player.vimeo.com/video/' + map[ palette ] + '?autoplay=1&loop=1&autopause=0&background=1' );
				}
			}
		}
	};
	window.addEventListener('DOMContentLoaded', function(event) {
		FoundersVideo.init();
	});
})();
