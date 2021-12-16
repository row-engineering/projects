(function() {
	const EOYRoundup = {
		init() {
			document.body.classList.add('eoy-roundup')
			document.body.classList.add('dark-mode')

			this.switchRubric()

			if (document.readyState !== 'loading') {
				this.insertFeaturedVideo()
				this.insertMediaCredit()
			} else {
				window.addEventListener('DOMContentLoaded', () => {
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

		insertFeaturedVideo() {
			if (!window.eoy || !eoy.videoId) {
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

			const iframeSrc = `https://player.vimeo.com/video/${eoy.videoId}?autoplay=1&loop=1&autopause=0&background=1`
			const ftVideoHTML = `
				<div id="featured-video-player">
					<iframe src="${iframeSrc}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen>
				</div>
			`

			headerImg.insertAdjacentHTML('afterend', ftVideoHTML)
		},

		insertMediaCredit() {
			if (window.eoy && eoy.mediaCredit && eoy.mediaCredit.text) {
				const mediaCaption = document.querySelector('.archive-header__figure figcaption')
				if (mediaCaption) {
					let creditText = eoy.mediaCredit.text
					creditText = eoy.mediaCredit.url ? `<a href="${eoy.mediaCredit.url}" target="_blank">${creditText}</a>` : creditText
					creditText = `<span class="figcaption__credit" itemprop="copyrightHolder">${creditText}</span>`
					mediaCaption.innerHTML = creditText
				}
			}
		}
	}

	EOYRoundup.init()
}())