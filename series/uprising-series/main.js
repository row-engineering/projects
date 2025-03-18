(function () {
	const VimeoFullscreen = {
		init() {
			document.body.classList.add('uprising-video')
			this.loadScript(this.run)
			this.data = [{
				title: 'Were all fighting the giant: Gig workers around the world are finally organizing Video 1',
				videoId: '712164428',
				thumbnailSrc: 'https://fastly.restofworld.org/uploads/2024/07/2024-P0067-Merino-16.jpg?width=400&dpr=2&crop=16:9',
				releaseMonth: 'September'
			},
			{
				title: 'Video 2: Were all fighting the giant: Gig workers around the world are finally organizing',
				videoId: '712164428',
				thumbnailSrc: 'https://fastly.restofworld.org/uploads/2024/07/2024-P0067-Merino-16.jpg?width=400&dpr=2&crop=16:9',
				releaseMonth: 'October'
			}, {
				title: 'Video 3: Were all fighting the giant: Gig workers around the world are finally organizing',
				videoId: '712164428',
				thumbnailSrc: 'https://fastly.restofworld.org/uploads/2024/07/2024-P0067-Merino-16.jpg?width=400&dpr=2&crop=16:9',
				releaseMonth: 'October'
			}, {
				title: 'Video 4: Were all fighting the giant: Gig workers around the world are finally organizing',
				videoId: '712164428',
				thumbnailSrc: 'https://fastly.restofworld.org/uploads/2024/07/2024-P0067-Merino-16.jpg?width=400&dpr=2&crop=16:9',
				releaseMonth: 'October'
			},
			]
		},

		loadScript(callback) {
			const el = document.createElement('script')
			const self = this
			el.src = 'https://player.vimeo.com/api/player.js'
			el.onload = function () {
				callback.bind(self).call()
			}
			document.body.insertAdjacentElement('beforeend', el)
		},

		run() {
			let iframe = document.querySelector('.post-content .embed--vimeo iframe');
			let lazyLoadLink = iframe.getAttribute('data-src');
			if (lazyLoadLink) {
				iframe.src = lazyLoadLink
			}
			this.player = new Vimeo.Player(iframe);

			if (this.player) {
				// fix header on tall screens (make header take up 100vw)
				let sources = document.querySelectorAll('.post-header__image source')
				sources.forEach((source, idx) => {
					if (idx === 0) {
						source.setAttribute('media', '(orientation: landscape)')
					} else {
						source.setAttribute('media', '(orientation: portrait)')
					}
				})

				if (window.matchMedia('(orientation: portrait)').matches) {
					let fallbackVideo = document.querySelector('#featured-video-player iframe')
					let portraitVideo = document.querySelector('figure.post-header__image').getAttribute('data-video-portrait')
					if (fallbackVideo && portraitVideo) {
						fallbackVideo.setAttribute('data-src', portraitVideo)
						fallbackVideo.setAttribute('src', portraitVideo)
					}
				}

				// check resizing
				window.addEventListener('debouncedresize', () => {
					let fallbackVideo = document.querySelector('#featured-video-player iframe')
					let src = fallbackVideo.getAttribute('src')

					if (window.matchMedia('(orientation: portrait)').matches) {
						let portraitVideo = document.querySelector('figure.post-header__image').getAttribute('data-video-portrait')
						if (fallbackVideo && portraitVideo && portraitVideo !== src) {
							fallbackVideo.setAttribute('data-src', portraitVideo)
							fallbackVideo.setAttribute('src', portraitVideo)
						}
					}

					if (window.matchMedia('(orientation: landscape)').matches) {
						let landscapeVideo = document.querySelector('figure.post-header__image').getAttribute('data-video-landscape')
						if (fallbackVideo && landscapeVideo && landscapeVideo !== src) {
							fallbackVideo.setAttribute('data-src', landscapeVideo)
							fallbackVideo.setAttribute('src', landscapeVideo)
						}
					}
				})
				this.insertPlayButton()
				this.insertPlaylist()
				this.replaceSeriesCallout()
			}
		},

		insertPlayButton() {
			// add play button
			let headerText = document.querySelector('.post-header__text')
			headerText.insertAdjacentHTML('beforeend', '<div class="play_button"><svg xmlns="http://www.w3.org/2000/svg" width="63" height="79" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg><span>Play video</span></div>')
			let playBtn = headerText.querySelector('.play_button')
			//add x button
			let closeBtn = document.createElement('div')
			closeBtn.classList.add('closeBtn')
			closeBtn.innerHTML = '<svg aria-label="Close"><use xlink:href="#X"></use></svg>'
			let embed = document.querySelector('.embed--vimeo')
			embed.insertAdjacentElement('afterbegin', closeBtn)

			playBtn.addEventListener('click', function () {
				this.player.play().then(function () {
					document.body.classList.add('playing')
					document.body.style.overflow = 'hidden'
					gtag('event', 'video_play_vimeo')
				})
			})

			closeBtn.addEventListener('click', function () {
				this.player.pause().then(function () {
					document.body.classList.remove('playing')
					document.body.style.removeProperty('overflow')
				})
			})
		},

		insertPlaylist() {
			let container = document.querySelector('.post-container')
			if (container) {
				let playlistHTML = `
					<div class="video-player__container">
						<div class="video-player__wrapper">
							<div class="video-player__block title">
								<h3>Gig Workers Rising</h3>
								<p>Short description of the series go here over two or three lines.</p>
							</div>
				`
				this.data.forEach((video, index) => {
					playlistHTML += `
					<div class="video-player__block">
						<p class="meta video-idx" data-video-id=${video.videoId}>0${index + 1}</p>
						<div class="video-player__block--main">
							<div class="image unloaded"><img alt="Thumbnail for ${video.title}" src="${video.thumbnailSrc} loading="lazy"></div>
							<h3>${video.title}</h3>
						</div>
					</div>`
				})
				playlistHTML += '</div></div>'
				container.insertAdjacentHTML('afterbegin', playlistHTML)
			}
		},
		replaceSeriesCallout() {
			let seriesFooterText = document.querySelector('.series-footer p')
			let seriesCalloutText = document.querySelector('.post-container > .series-callout h3 span')
			let seriesCallout = document.querySelector('.post-container > .series-callout h3')
			if (seriesCallout && seriesFooterText) {
				seriesCallout.innerHTML = ''
				seriesCallout.appendChild(seriesCalloutText)
				seriesCallout.insertAdjacentHTML('beforeend', seriesFooterText.innerHTML)
				seriesFooterText.innerHTML = ''
			}
		}
	}
	VimeoFullscreen.init()
}())