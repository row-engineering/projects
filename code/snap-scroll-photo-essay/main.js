import Lightbox from '../../code/lightbox/main'

(function() {
	const PhotoEssay = {
		init() {
			document.body.classList.add('dark-mode')
			// cheat the reading state, don't show the downpage masthead version
			document.body.classList.add('show-progress')
			document.body.classList.remove('mast-ahoy')

			this.headerLayout()
			this.blockContainers()
			this.mainScrollContainer()
			this.mastheadScrollListener()

			if (window.LazyLoad) {
				this.adjustLazyLoading()
			} else {
				window.addEventListener('lazyloadReady', () => this.adjustLazyLoading())
			}

			Lightbox.init()
		},

		headerLayout() {
			this.switchFeaturedImage()
			this.addPhotogByline()
			this.moveSubheader()

			const header = document.querySelector('.post-header')
			header.classList.add('header-ready')
		},

		switchFeaturedImage() {
			const featuredImage = document.querySelector('.post-header__image')
			if (featuredImage) {
				const sources = featuredImage.querySelectorAll('source')
				const portraitSource = Array.from(sources).filter(s => s.media.indexOf('orientation: portrait') > -1)
				if (portraitSource) {
					const portraitSrcset = portraitSource[0].srcset
					const img = featuredImage.querySelector('img')
					img.srcset = portraitSrcset
					sources.forEach(s => s.remove())
				}
			}
		},

		addPhotogByline() {
			const byline = document.querySelector('.post-subheader__byline')
			if (byline) {
				byline.innerHTML = byline.innerHTML.replace(' and ', '<br/>Photography by ')
			}
		},

		moveSubheader() {
			const subheader = document.querySelector('.post-subheader')
			const headerText = document.querySelector('.post-header__text')
			if (subheader && headerText) {
				headerText.insertAdjacentElement('beforeend', subheader)
			}
		},

		blockContainers() {
			const blocks = document.querySelectorAll('.post-content > *')
			blocks.forEach(b => {
				const container = document.createElement('div')
				container.className = this.getContainerClasses(b)
				b.insertAdjacentElement('beforebegin', container)
				container.insertAdjacentElement('afterbegin', b)
			})
		},

		getContainerClasses(block) {
			let classes = 'essay__block'
			const portraitImgs = block.querySelectorAll('.image--portrait')
			if (portraitImgs.length > 1) {
				classes += ` essay__block--portrait-gallery essay__block--portrait-gallery-${portraitImgs.length}`
			}
			return classes
		},

		mainScrollContainer() {
			const scrollContainer = document.querySelector('.post-content')
			const masthead = document.querySelector('.masthead')
			const header = document.querySelector('.post-header')
			const footer = document.querySelector('.post-footer')
			const recirc = document.querySelector('.footer-recirc')
			const siteFooter = document.querySelector('.footer')

			scrollContainer.insertAdjacentElement('afterbegin', header)
			scrollContainer.insertAdjacentElement('afterbegin', masthead)
			scrollContainer.insertAdjacentElement('beforeend', footer)
			scrollContainer.insertAdjacentElement('beforeend', recirc)
			scrollContainer.insertAdjacentElement('beforeend', siteFooter)
		},

		mastheadScrollListener() {
			const postHeader = document.querySelector('.post-header')
			const observer = new IntersectionObserver(entries => {
				const inView = entries[0].isIntersecting
				inView ? document.body.classList.remove('hide-masthead') : document.body.classList.add('hide-masthead')
			}, { root: null, rootMargin: '0px', threshold: 0.01 })
			observer.observe(postHeader)
		},

		adjustLazyLoading() {
			const postContent = document.querySelector('.post-content')
			const els = postContent.querySelectorAll('.post-content [data-src]')

			const options = { root: postContent, rootMargin: '100% 0%', threshold: .01 }
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						const el = entries[0].target
						LazyLoad.loadSrc(el)
						observer.unobserve(el)
					}
				})
			}, options)

			els.forEach(el => observer.observe(el))
		}
	}

	PhotoEssay.init()
}())