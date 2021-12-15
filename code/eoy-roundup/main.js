(function() {
	const EOYRoundup = {
		init() {
			document.body.classList.add('eoy-roundup')
			document.body.classList.add('dark-mode')
			this.insertFeaturedVideo()
		},

		insertFeaturedVideo() {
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

			const videoId = 656682369
			const iframeSrc = `https://player.vimeo.com/video/${videoId}?autoplay=1&loop=1&autopause=0&background=1`
			const ftVideoHTML = `
				<div id="featured-video-player">
					<iframe src="${iframeSrc}" frameborder="0" allow="autoplay; fullscreen" allowfullscreen>
				</div>
			`

			headerImg.insertAdjacentHTML('afterend', ftVideoHTML)
		}
	}

	EOYRoundup.init()
}())