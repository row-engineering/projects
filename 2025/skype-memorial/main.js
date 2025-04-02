(function () {
	const SkypeMemorial = {
		init() {
			let version = '1'
			if (window.skype && skype.version) {
				version = skype.version
			} else {
				let attempts = 0
				const interval = setInterval(() => {
					if (window.skype && skype.version) {
						version = skype.version
						clearInterval(interval)
					} else {
						attempts++
						if (attempts > 10) {
							clearInterval(interval)
						}
					}
				}, 300)
			}

			document.body.className += ` skype-memorial skype-memorial--${version} shadow-ban`

			const contentDivider = document.querySelector('.post-content > hr, .post-content > .chapter_break')
			if (contentDivider) {
				const img = version === '1' ? 'clouds' : 'clouds-transparent'
				const cloudBanner = document.createElement('figure')
				cloudBanner.className = 'skype-memorial__banner image image--landscape image--fullwidth'
				cloudBanner.innerHTML = `<img src="${_row.fastlyCDN}/projects/2025/skype-memorial/assets/${img}.webp"/>`

				const introContainer = document.createElement('div')
				introContainer.className = 'skype-memorial__intro'

				const contentContainer = document.createElement('div')
				contentContainer.className = 'skype-memorial__content'

				const headerContent = document.querySelectorAll('.post-header, .post-subheader, .post-image-credit')
				headerContent.forEach(el => introContainer.appendChild(el))

				let introContent = true
				const articleContent = document.querySelectorAll('.post-content > *')
				for (const el of articleContent) {
					if (introContent) {
						if (el === contentDivider) {
							introContent = false
							el.parentElement.removeChild(el)
						} else {
							introContainer.appendChild(el)
						}
					} else {
						contentContainer.appendChild(el)
					}
				}

				const articleContainer = document.querySelector('.post')
				articleContainer.insertAdjacentElement('afterbegin', introContainer)
				introContainer.insertAdjacentElement('afterend', cloudBanner)
				cloudBanner.insertAdjacentElement('afterend', contentContainer)

				if (version === '2') {
					const observer = new IntersectionObserver((entries) => {
						entries.forEach((entry) => {
							if (entry.isIntersecting) {
								document.body.setAttribute('style', `--intro: ${introContainer.clientHeight}px`)
								document.body.classList.add('ascend')
							} else {
								document.body.classList.remove('ascend')
							}
						})
					}, { rootMargin: '0px', threshold: .01 })
					observer.observe(cloudBanner)
				}
			}
		}
	}

	if (document.readyState !== 'loading') {
		SkypeMemorial.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => SkypeMemorial.init())
	}
}())