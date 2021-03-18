
(function() {

	var Video = {
		init: function() {
			// get all the phone-video elements
			this.els = Array.from(document.querySelectorAll('figure.phone-video'))

			// map each element to its video url
			// 	- 1st el => phoneVideo.url
			// 	- 2nd el => phoneVideo.url2
			// 	- etc.
			if (this.els && window.phoneVideo) {
				this.urls = {}
				this.els.forEach((el, idx) => {
					let url = false
					if (idx === 0 && phoneVideo.url) {
						url = phoneVideo.url
					} else {
						if (phoneVideo.hasOwnProperty(`url${idx + 1}`)) {
							url = phoneVideo[`url${idx + 1}`]
						}
					}
					this.urls[idx] = url

					// add an index in case we're tracking multiple videos
					el.dataset.idx = idx
				})

				// add scroll listener to load video when element is in view
				this.loadListener = () => this.throttle( this.monitor, 1000)
				window.addEventListener('scroll', this.loadListener)
			}
		},
		monitor: function() {
			this.els.forEach((el, idx) => {
				var rect = el.getBoundingClientRect()
				if (rect.top <= (window.innerHeight || document.documentElement.clientHeight)) {
					// remove from list of tracked elements
					this.els = this.els.filter(c => c !== el)
					// insert the video
					this.insert(el)
				}
			})
		},
		insert: function(el) {
			var target = el.querySelector('div.image__wrapper')
			var videoUrl = this.urls[parseInt(el.dataset.idx)]
			if (target && videoUrl) {
				target.innerHTML = `
					<video width="100%" height="100%" autoplay loop muted playsinline>
						<source src="${videoUrl}" type="video/mp4" />
					</video>
				`
				if (!this.els.length) {
					window.removeEventListener('scroll', this.loadListener)
				}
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
