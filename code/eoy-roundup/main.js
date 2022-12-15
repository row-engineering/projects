(function() {
	const EOYRoundup = {
		init() {
			document.body.classList.add('eoy-roundup')
			document.body.classList.add('dark-mode')

			this.switchRubric()
		},

		run() {
			if (document.readyState !== 'loading') {
				this.setFallbackImg()
				this.insertFeaturedVideo()
				this.insertMediaCredit()
			} else {
				window.addEventListener('DOMContentLoaded', () => {
					this.setFallbackImg()
					this.insertFeaturedVideo()
					this.insertMediaCredit()
				})
			}
		},

		switchRubric() {
			const rubric = document.querySelector('.archive-header .section')
			if (rubric) {
				rubric.innerHTML = '<span>Year in Review</span>'
			}
		},

		setFallbackImg() {
			if (window.eoy && eoy.mobileFallbackImg) {
				const ftImgTag = document.querySelector('.archive-header__figure picture')
				if (ftImgTag) {
					ftImgTag.insertAdjacentHTML('afterbegin', `<source media="(orientation: portrait)" srcset="${eoy.mobileFallbackImg} 1x">`)
				}
			}
			const img = document.querySelector('.archive-header__figure img')
			img.style.display = 'block'
		},

		insertFeaturedVideo() {
			if (!window.eoy || !eoy.videoId) {
				console.warn('Featured video: Skipping because no video ID')
				return
			}

			const videoID = this.getVideoID()
			if (!videoID) {
				console.warn('Featured video: Skipping because no video ID')
				return
			}

			const connection = navigator.connection || false
			if (connection) {
				if (connection.effectiveType.indexOf('2g') > -1 ) {
					console.warn('Featured video: Skipping due to bandwidth concern', connection.effectiveType)
					return
				}
			}

			const headerImg = document.querySelector('.archive-header .image__container')
			if (!headerImg) {
				console.warn('Featured video: Skipping because unable to find header image')
				return
			}

			const iframeSrc = `https://player.vimeo.com/video/${videoID}?autoplay=1&loop=1&autopause=0&background=1`
			const ftVideoHTML = `
				<div id="featured-video-player">
					<iframe src="${iframeSrc}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen>
				</div>
			`

			headerImg.insertAdjacentHTML('afterend', ftVideoHTML)
		},

		getVideoID() {
			console.log('ok')
			let videoID
			if (typeof eoy.videoId === 'number') {
				videoID = eoy.videoId
			} else if (typeof eoy.videoId === 'object') {
				if (eoy.videoId.mobile && typeof eoy.videoId.mobile === 'number' && r.isMobile()) {
					videoID = eoy.videoId.mobile
				} else if (eoy.videoId.desktop && typeof eoy.videoId.desktop === 'number' && !r.isMobile()) {
					videoID = eoy.videoId.desktop
				}
			}
			return videoID
		},

		insertMediaCredit() {
			if (window.eoy && eoy.mediaCredit && eoy.mediaCredit.text) {
				const shareTools = document.querySelector('.archive-content__share')
				if (shareTools) {
					let creditText = eoy.mediaCredit.text
					creditText = eoy.mediaCredit.url ? `<a href="${eoy.mediaCredit.url}" target="_blank">${creditText}</a>` : creditText
					creditText = `<div class="header-credit">Animation by <span itemprop="copyrightHolder">${creditText}</span></div>`
					shareTools.insertAdjacentHTML('afterend', creditText)
				}
			}
		}
	}

	EOYRoundup.init()

	window.addEventListener('DOMContentLoaded', () => {
		EOYRoundup.run()
	})

}())