
(function() {

	var Video = {
		init: function() {
			this.el = document.querySelector('figure.phone-video')
			this.videoUrl = window.phoneVideo && phoneVideo.url ? phoneVideo.url : false
			if (this.el && this.videoUrl) {
				this.loadListener = () => this.throttle( this.monitor, 1000)
				window.addEventListener('scroll', this.loadListener)
			}
		},
		monitor: function() {
			var rect = this.el.getBoundingClientRect()
			if (rect.top <= (window.innerHeight || document.documentElement.clientHeight)) {
				Video.insert()
				this.el.className = this.el.className.replace('india-whatsapp', '').trim()
			}
		},
		insert: function() {
			var target = this.el.querySelector('div.image__wrapper')
			if (target) {
				target.innerHTML = `
					<video width="100%" height="100%" autoplay loop muted playsinline>
						<source src="${this.videoUrl}" type="video/mp4" />
					</video>
				`
				window.removeEventListener('scroll', this.loadListener)
			}
		},
		throttle: function (cb, limit) {
			var wait = false
			if (!wait) {
				cb.bind(this).call()
				wait = true
				setTimeout(function () { wait = false }, limit)
			}
		}
	}

	Video.init()

})()
