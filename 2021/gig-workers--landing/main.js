// https://restofworld.org/2021/the-global-gig-workers/

(function() {
	const GWLanding = {
		init() {
			document.body.className += ' gig-workers gig-workers--landing'

			this.groupContent()
			this.scrollToSection()
			this.initBGVideos()
			this.addShareTools()
			this.initLazyLoad()
			this.videoListener()
		},

		groupContent() {
			let groups = [], group = []

			const els = document.querySelectorAll('.post-content > *')
			els.forEach(el => {
				if (el.tagName.toLowerCase() !== 'hr' && !el.classList.contains('chapter_break')) {
					group.push(el)
				} else {
					groups.push(group)
					group = []
				}
				el.parentElement.removeChild(el)
			})
			groups.push(group)

			const [intro, caseStudies, dataGraf] = groups

			this.buildIntro(intro)
			this.buildCaseStudies(caseStudies)
			this.buildDataGraf(dataGraf)
		},

		scrollToSection() {
			const hash = location.hash.replace('#', '')
			const section = document.getElementById(hash)
			if (section) {
				scrollTo(0, section.getBoundingClientRect().top)
			}
		},

		addShareTools() {
			const shareTools = document.querySelector('.sharing-btns')
			if (shareTools) {
				const postMeta = document.querySelector('.gig-workers__meta')
				if (postMeta) {
					postMeta.insertAdjacentHTML('beforeend', shareTools.outerHTML)
				}
				const mastheadBtns = document.querySelector('.masthead-navigation')
				if (mastheadBtns) {
					mastheadBtns.insertAdjacentHTML('afterbegin', shareTools.outerHTML)
				}
				const postFooter = document.querySelector('.post-footer')
				if (postFooter) {
					const footerShare = `
						<div class="post-footer__share">
							<div class="post-footer__share-wrapper">
								<span class="post-footer__share-title">Share this story:</span>
								${shareTools.outerHTML}
							</div>
						</div>
					`
					postFooter.insertAdjacentHTML('afterbegin', footerShare)
				}
			}
		},

		initLazyLoad() {
			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', () => LazyLoad.observe())
			}
		},

		/******** BACKGROUND VIDEOS ********/

		initBGVideos() {
			this.vimeoSDK = false
			this.players = {
				header: {
					background: document.querySelector('.post-header__image') || false,
					text: document.querySelector('.post-header__text') || false,
					iframe: document.querySelector('#featured-video-player iframe') || false,
					obj: false,
					visible: null,
					inFullView: null
				},
				dataGraf: {
					background: document.querySelector('.gig-workers__data-background') || false,
					text: document.querySelector('.gig-workers__data-text') || false,
					iframe: document.querySelector('.gig-workers__data-background iframe') || false,
					obj: false,
					visible: null,
					inFullView: null
				}
			};
			window.players = this.players;

			if (r.isMobile() || window.innerHeight > window.innerWidth) {
				let portraitVideo = document.querySelector('figure.post-header__image').getAttribute('data-video-portrait')
				let fallbackVideo = document.querySelector('#featured-video-player iframe')
				if (fallbackVideo && portraitVideo) {
				  fallbackVideo.setAttribute('data-src', portraitVideo)
				  fallbackVideo.setAttribute('src', portraitVideo)
				} else {
				  window.addEventListener('featuredvideo', function(e){
					fallbackVideo = document.querySelector('#featured-video-player iframe')
					if (fallbackVideo) {
					  fallbackVideo.setAttribute('data-src', portraitVideo)
					  fallbackVideo.setAttribute('src', portraitVideo)
					}
				  })
				}
			}
			this.setActiveVideos()
			window.addEventListener('scroll', () => this.setActiveVideos())
		},

		setActiveVideos() {
			Object.values(this.players).forEach(player => {
				if (player.background && player.text) {
					this.setVideoState(player)
				}
			})
		},

		setVideoState(player) {
			const rect = player.text.getBoundingClientRect()
			const inFullView = rect.top <= 0 && rect.bottom > window.innerHeight
			const visible = inFullView || (rect.top < innerHeight && rect.bottom > 0)

			if (inFullView !== player.inFullView) {
				inFullView ? player.background.classList.add('active') : player.background.classList.remove('active')
				player.inFullView = inFullView
			}

			if (visible !== player.visible) {
				visible ? this.togglePlayState(player, true) : this.togglePlayState(player, false)
				player.visible = visible
			}

			rect.top > 0 ? player.background.classList.add('anchor-top') : player.background.classList.remove('anchor-top')
		},

		togglePlayState(player, playing) {
			if (!player.obj) {
				this.saveVimeoPlayer(player)
			}
			if (player.obj) {
				playing ? player.obj.play().catch(e => {}) : player.obj.pause().catch(e => {})
			}
		},

		saveVimeoPlayer(player) {
			if (window.Vimeo && Vimeo.Player) {
				this.vimeoSDK = true
				if (!player.iframe) {
					player.iframe = player.background.querySelector('iframe') || false
				}
				if (player.iframe && player.iframe.src) {
					player.obj = new Vimeo.Player(player.iframe)
				}
			}
		},

		/******** INTRO ********/

		buildIntro(els) {
			const headerText = document.querySelector('.post-header__text')
			if (headerText) {
				// move subheader
				const subheader = document.querySelector('.post-subheader')
				if (subheader) {
					headerText.insertAdjacentElement('beforeend', subheader)
				}

				// group metadata
				headerText.innerHTML = `<div class="gig-workers__meta">${headerText.innerHTML}</div>`

				// add intro
				const introHTML = `
					<div class="gig-workers__intro">
						${els.map((el, idx) => {
							// add explore icon to the lead article link
							if (idx === els.length - 1) {
								const exploreIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 16"><path fill-rule="evenodd" clip-rule="evenodd" d="M5 6.00006H1H0V7.00006V15.0001V16.0001H1H9H10V15.0001V10.0001H9V15.0001H1V7.00006H5V6.00006Z"/><path d="M12.4853 3.00001L6.90851 4.4943L10.991 8.57678L12.4853 3.00001ZM4.35355 11.8388L9.65685 6.53554L8.94975 5.82844L3.64645 11.1317L4.35355 11.8388Z"/></svg>'
								const links = el.getElementsByTagName('a')
								if (links.length) {
									const leadArticleLink = links[links.length - 1]
									leadArticleLink.insertAdjacentHTML('beforeend', exploreIcon)
									leadArticleLink.classList.add('gig-workers__intro-link')
								}
							}
							return el.outerHTML
						}).join('')}
					</div>
				`
				headerText.insertAdjacentHTML('beforeend', introHTML)

				// group header content
				headerText.innerHTML = `<div class="gig-workers__header">${headerText.innerHTML}</div>`

				// add table of contents
				const tocHTML = `
					<div class="gig-workers__toc">
						<div class="gig-workers__toc-title meta">Table of Contents</div>
						<nav class="gig-workers__toc-items">
							<a class="gig-workers__toc-item" href="/2021/gig-workers-around-the-world-are-finally-organizing/">
								<span>Feature:</span> How gig workers are fighting back
							</a>
							<a class="gig-workers__toc-item" href="#case-studies">
								<span>Profiles:</span> From Sri Lanka to South Korea: What it’s like to be a gig worker
							</a>
							<a class="gig-workers__toc-item" href="#data-stories">
								<span>In numbers:</span> The platform economy, quantified
							</a>
						</nav>
					</div>
				`
				headerText.insertAdjacentHTML('beforeend', tocHTML)
			}
		},

		/******** CASE STUDIES ********/

		buildCaseStudies(els) {
			const postContent = document.querySelector('.post-content')
			if (postContent) {

				const header = els[0].tagName.toLowerCase() === 'h2' ? els.shift() : false

				// separate elements into groups
				let caseStudies = this.groupCaseStudies(els)

				// generate proper markup
				caseStudies = this.generateCaseStudyMarkup(caseStudies)

				// insert HTML
				const caseStudiesHTML = `
					<div class="gig-workers__cases" id="case-studies">
						${header.outerHTML}
						<div class="gig-workers__cases-wrapper">
							${caseStudies.join('')}
						</div>
					</div>
				`
				postContent.insertAdjacentHTML('beforeend', caseStudiesHTML)

				// set stat info height
				let maxHeight = 0
				const stats = document.querySelectorAll('.gig-workers__case-info')
				stats.forEach(stat => { if (stat.clientHeight > maxHeight) maxHeight = stat.clientHeight })
				document.documentElement.style.setProperty('--info-height', `${maxHeight}px`)
			}
		},

		groupCaseStudies(els) {
			let caseStudies = []
			let caseStudy = document.createElement('div')
			els.forEach(el => {
				if (el.tagName.toLowerCase() === 'h3' && caseStudy.childElementCount !== 0) {
					caseStudies.push(caseStudy)
					caseStudy = document.createElement('div')
				}
				caseStudy.insertAdjacentElement('beforeend', el)
			})
			caseStudies.push(caseStudy)

			return caseStudies
		},

		generateCaseStudyMarkup(caseStudies) {
			return caseStudies.map(container => {
				let country = '', stat = '', desc = '', headshot = '', link = ''

				const h3 = container.querySelector('h3')
				const p = container.querySelector('p:first-of-type')
				const figure = container.querySelector('figure')
				const a = container.querySelector('p:last-of-type a')

				if (a) {
					// country
					if (h3) {
						country = `<div class="gig-workers__case-country meta">${h3.innerText}</div>`
					}

					// stat & description
					if (p) {
						const parts = p.innerHTML.split('|')
						if (parts.length === 2) {
							stat = `<a class="gig-workers__case-stat mono" href="${a.href}">${parts[0].trim()}</a>`
							desc = `<div class="gig-workers__case-desc">${parts[1].trim()}</div>`
						}
					}

					// image
					if (figure) {
						headshot = this.updateImgSize(figure)
						headshot = `<a class="gig-workers__case-img" href="${a.href}">${headshot.outerHTML}</a>`
					}

					// explore link
					const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 15 16"><path fill-rule="evenodd" clip-rule="evenodd" d="M5 6.00006H1H0V7.00006V15.0001V16.0001H1H9H10V15.0001V10.0001H9V15.0001H1V7.00006H5V6.00006Z"/><path d="M12.4853 3.00001L6.90851 4.4943L10.991 8.57678L12.4853 3.00001ZM4.35355 11.8388L9.65685 6.53554L8.94975 5.82844L3.64645 11.1317L4.35355 11.8388Z"/></svg>'
					link = `<a class="gig-workers__case-link meta" href="${a.href}">Explore${icon}</a>`

					return `
						<div class="gig-workers__case">
							<div class="gig-workers__case-info">
								${country}
								${stat}
								${desc}
							</div>
							${headshot}
							${link}
						</div>
					`
				}
			})
		},

		updateImgSize: function(figure) {
			const img = figure.querySelector('img')

			if (img) {
				const loaded = !!img.srcset

				// srcset
				const srcset = loaded ? img.srcset : img.dataset.srcset
				const imgUrl = srcset.match(/(\/[\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}[-\d]*\.(jpg|jpeg|png|webp)\s[\d]+w/)
				let newSrcset = srcset
				if (imgUrl) {
					const path = imgUrl[1]
					const ext = imgUrl[2]
					newSrcset = `
						${path}-900x900.${ext} 900w,
						${path}-640x640.${ext} 640w,
						${path}-320x320.${ext} 320w,
						${path}-160x160.${ext} 160w
					`
				}
				if (loaded) {
					figure.classList.remove('unloaded')
					figure.classList.remove('preload')
					img.srcset = newSrcset
				} else {
					img.dataset.srcset = newSrcset
				}

				// sizes
				img.sizes = '(min-width: 1440px) 300px, (min-width: 768px) 25vw, 50vw'
			}

			return figure
		},

		/******** DATA GRAF ********/

		buildDataGraf(els) {
			this.orientation = innerWidth >= innerHeight ? 'landscape' : 'portrait'
			this.videoIDs = { landscape: '596017635', portrait: '600317902' }

			const postContent = document.querySelector('.post-content')
			if (postContent) {
				const dataGrafHTML = `
					<div class="gig-workers__data" id="data-stories">
						<div class="gig-workers__data-text">
							${els.map(el => { return el.outerHTML }).join('')}
						</div>
						<div class="gig-workers__data-background">
							<figure class="gig-workers__data-background__image image image--${this.orientation} unloaded">
								<div class="image__container">
									<div class="image__wrapper">
										<picture>
											<source media="(orientation: landscape)" srcset="${_row.cdn}/wp-content/uploads/2021/09/Homepage-Video-2-FallbackImage-2800x1575.jpg 2800w, ${_row.cdn}/wp-content/uploads/2021/09/Homepage-Video-2-FallbackImage-1600x900.jpg 1600w, ${_row.cdn}/wp-content/uploads/2021/09/Homepage-Video-2-FallbackImage-768x432.jpg 768w">
											<source media="(orientation: portrait) and (max-height: 900px)" srcset="${_row.cdn}/wp-content/uploads/2021/09/Homepage-Video-2-FallbackImage-1200x2133.jpg 1200w, ${_row.cdn}/wp-content/uploads/2021/09/Homepage-Video-2-FallbackImage-600x1066.jpg 600w">
											<img src="${_row.cdn}/wp-content/uploads/2021/09/Homepage-Video-2-FallbackImage-768x432.jpg" sizes="100vw">
										</picture>
									</div>
								</div>
								<div class="gig-workers__data-background__video">
									<iframe frameborder="0" allow="autoplay; fullscreen" data-src="https://player.vimeo.com/video/${this.videoIDs[this.orientation]}?autoplay=1&loop=1&autopause=0&background=1"></iframe>
								</div>
								</figure>
						</div>
					</div>
				`
				postContent.insertAdjacentHTML('beforeend', dataGrafHTML)

				this.addOrientationListener()
			}
		},

		addOrientationListener() {
			window.addEventListener('debouncedresize', () => {
				const orientation = innerWidth >= innerHeight ? 'landscape' : 'portrait'
				if (orientation !== this.orientation) {
					const dataGrafBG = document.querySelector('.gig-workers__data-background')
					const dataGrafImg = document.querySelector('.gig-workers__data-background .image')
					const dataGrafIframe = document.querySelector('.gig-workers__data-background iframe')
					const headerVideo = document.querySelector('#featured-video-player iframe')

					dataGrafBG.classList.remove(`gig-workers__data-background--${this.orientation}`)
					dataGrafBG.classList.add(`gig-workers__data-background--${orientation}`)
					dataGrafImg.classList.remove(`image--${this.orientation}`)
					dataGrafImg.classList.add(`image--${orientation}`)

					if (dataGrafIframe.src) {
						dataGrafIframe.src = dataGrafIframe.src.replace(this.videoIDs[this.orientation], this.videoIDs[orientation])
					}
					if (dataGrafIframe.dataset.src) {
						dataGrafIframe.dataset.src = dataGrafIframe.dataset.src.replace(this.videoIDs[this.orientation], this.videoIDs[orientation])
					}
					headerVideo.src = orientation === 'landscape' ? this.players.header.background.dataset.videoLandscape : this.players.header.background.dataset.videoPortrait
					headerVideo.dataset.src = orientation === 'landscape' ? this.players.header.background.dataset.videoLandscape : this.players.header.background.dataset.videoPortrait

					this.orientation = orientation
				}
			})
		},

		/******** FULL VIDEO ********/

		videoListener() {
			const tocTitle = document.querySelector('.gig-workers__toc-title')
			if (tocTitle) {
				const html = '<button class="gig-workers__full-vid"><span>&#127949;</span></button>'
				tocTitle.insertAdjacentHTML('beforeend', html)
				const icon = document.querySelector('.gig-workers__full-vid span')
				icon.addEventListener('click', () => this.openVideo())
			}
		},

		insertVideo() {
			const html = `
				<div class="gig-workers__popup" aria-label="open full delivery drive video">
					<button class="gig-workers__popup-close" aria-label="close full delivery drive video">
						<svg><use xlink:href="#X"></use></svg>
					</button>
					<div class="gig-workers__popup-video">
						<iframe frameborder="0" allow="autoplay; fullscreen" src="https://player.vimeo.com/video/589045546?autoplay=1&amp;muted=1&amp;controls=1"></iframe>
					</div>
				</div>
			`
			const main = document.querySelector('main#content')
			if (main) {
				main.insertAdjacentHTML('beforebegin', html)

				if (window.Vimeo && Vimeo.Player) {
					const iframe = document.querySelector('.gig-workers__popup-video iframe')
					this.fsVideo = new Vimeo.Player(iframe)
				}

				const closeBtn = document.querySelector('.gig-workers__popup-close')
				closeBtn.addEventListener('click', () => this.closeVideo())
			}

			window.ga('send', 'event', 'Gig Workers', 'click', 'easter egg')
		},

		openVideo() {
			if (!document.querySelector('.gig-workers__popup')) {
				this.insertVideo()
			}
			document.body.classList.add('gig-workers--fs-video')
			this.fsVideo.play().catch(e => {})
		},

		closeVideo() {
			this.fsVideo.pause().catch(e => {})
			document.body.classList.remove('gig-workers--fs-video')
		}
	}

	GWLanding.init()

}())