(function () {
	const SkypeMemorial = {
		init() {
			this.getVersion().then(version => {
				this.version = version
				document.body.className += ` skype-memorial skype-memorial--${this.version} shadow-ban`

				this.groupContent()
				this.saveSelectors()
				this.addObservers()
			})
		},

		getVersion() {
			return new Promise(resolve => {
				if (window.skype && skype.version) {
					resolve(skype.version)
					return
				}

				let attempts = 0
				const maxAttempts = 10
				const interval = setInterval(() => {
					if (window.skype && skype.version) {
						clearInterval(interval)
						resolve(skype.version)
					} else {
						attempts++
						if (attempts >= maxAttempts) {
							clearInterval(interval)
							resolve('1') // default version
						}
					}
				}, 300)
			})
		},

		groupContent() {
			const contentDivider = document.querySelector('.post-content > hr, .post-content > .chapter_break')
			if (contentDivider) {

				// stairway to heaven image

				const stairwayImgPath = `${_row.fastlyCDN}/projects/2025/skype-memorial/assets/stairway-to-heaven-bg.webp`
				const stairwayToHeaven = document.createElement('figure')
				stairwayToHeaven.className = 'skype-memorial__heaven image'
				stairwayToHeaven.innerHTML = `<img srcset="${stairwayImgPath}?width=1400&dpr=1 2800w, ${stairwayImgPath}?width=900&dpr=1 1800w, ${stairwayImgPath}?width=400&dpr=1 800w" src="${stairwayImgPath}?width=400&dpr=1" sizes="100vw" alt=""/>`

				// cloud image

				const img = this.version === '1' ? 'cloud-border' : 'cloud-border-transparent'
				const cloudImgPath = `${_row.fastlyCDN}/projects/2025/skype-memorial/assets/${img}.webp`
				const cloudTransition = document.createElement('figure')
				cloudTransition.className = 'skype-memorial__cloud image image--landscape image--fullwidth'
				cloudTransition.innerHTML = `<img srcset="${cloudImgPath}?width=1400&dpr=2 2800w, ${cloudImgPath}?width=900&dpr=2 1800w, ${cloudImgPath}?width=400&dpr=2 800w" src="${cloudImgPath}?width=400&dpr=2" sizes="100vw" alt=""/>`

				// create containers for intro & content

				const introContainer = document.createElement('div')
				introContainer.className = 'skype-memorial__intro'

				const contentContainer = document.createElement('div')
				contentContainer.className = 'skype-memorial__content'

				// move elements into intro/content containers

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

				// insert containers & images into DOM

				const articleContainer = document.querySelector('.post')
				articleContainer.insertAdjacentElement('afterbegin', introContainer)
				introContainer.insertAdjacentElement('afterbegin', stairwayToHeaven)
				introContainer.insertAdjacentElement('afterend', cloudTransition)
				cloudTransition.insertAdjacentElement('afterend', contentContainer)
			}
		},

		saveSelectors() {
			this.cloud = document.querySelector('.skype-memorial__cloud')
			this.intro = document.querySelector('.skype-memorial__intro')
			this.videos = document.querySelectorAll('.video-candy')
		},

		addObservers() {
			this.addStickyIntroObserver()
			this.addPopInVideoObserver()
		},

		addStickyIntroObserver() {
			if (this.version === '2') {
				const stickIntro = (entries) => {
					entries.forEach((entry) => {
						if (entry.isIntersecting) {
							document.body.setAttribute('style', `--intro: ${this.intro.clientHeight}px`)
							document.body.classList.add('ascend')
						} else {
							document.body.classList.remove('ascend')
						}
					})
				}
				const observer = new IntersectionObserver(entries => stickIntro(entries), { rootMargin: '0px', threshold: .01 })
				observer.observe(this.cloud)
			}
		},

		addPopInVideoObserver() {
			const popin = (entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const el = entry.target
						el.classList.add('pop-in')
						observer.unobserve(el)
					}
				})
			}
			const observer = new IntersectionObserver(entries => popin(entries), { threshold: 1, rootMargin: '0px 50%' })
			this.videos.forEach(v => observer.observe(v))
		},
	}

	if (document.readyState !== 'loading') {
		SkypeMemorial.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => SkypeMemorial.init())
	}
}())