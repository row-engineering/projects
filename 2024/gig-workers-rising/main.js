import ajax from '../../shared/utils/ajax'
import loadScript from '../../shared/utils/load-script'

(function () {

	const GigWorkersRising = {
		series: {},
		articles: [],
		currentIdx: -1,	// to track the video the reader is currently on

		content: document.querySelector('article.post'),
		header: document.querySelector('.post-header'),
		subheader: document.querySelector('.post-subheader'),
		text: document.querySelector('.post-content'),
		footer: document.querySelector('.footer-recirc'),
		availableNavItems: document.getElementsByClassName('uprising__nav-link--available'),

		fetchFeeds() {
			const previewFeedPath = '/wp-content/projects/2024/gig-workers-rising/articles.json'
			const publishedFeedPath = '/feed/series/gig-workers-rising/json'

			ajax(
				// first fetch the hard-coded feed of all series stories
				previewFeedPath,
				// success callback
				(r) => {
					const previewFeed = this.getResponse(r)
					if (previewFeed && previewFeed.items) {
						// if the preview feed exists, fetch the published feed
						ajax(
							publishedFeedPath,
							(r) => {
								// initialize the series either with the combined feeds or, if nothing is published yet, the preview feed only
								const publishedFeed = this.getResponse(r)
								if (publishedFeed && publishedFeed.items) {
									this.init(previewFeed, publishedFeed)
								} else {
									this.init(previewFeed, false)
								}
							},
							() => { this.init(previewFeed, false) }
						)
					}
				},
				// failure callback
				() => { console.warn('Unable to load other articles in series') }
			)
		},

		getResponse(responseText) {
			let response
			try {
				response = JSON.parse(responseText)
			} catch (e) {
				console.warn('Unable to parse series feed')
			}

			return response
		},

		init(previewFeed, publishedFeed) {
			this.initSeries(previewFeed, publishedFeed)
			loadScript('vimeo/player.min.js', () => {
				this.customMarkup()
				this.addEventListeners()
			})

			document.body.classList.add('dark-mode')
			document.body.classList.add('uprising-video')
		},

		articleMatches(path) {
			return path && path.indexOf(location.pathname) > -1
		},

		/****************
		 * SERIES SETUP *
		 ****************/

		initSeries(previewFeed, publishedFeed) {
			this.saveData(previewFeed, publishedFeed)
			this.setInitialIdx()
		},

		saveData(previewFeed, publishedFeed) {
			let allItems = previewFeed.items
			const publishedItems = publishedFeed.items.reverse()	// reversed chronological order

			// override placeholder item data w/ published item data, where available
			allItems = allItems.map((item, idx) => {
				return publishedItems[idx] ? publishedItems[idx] : item
			})

			// override placeholder feed data w/ published feed data
			previewFeed = Object.assign(previewFeed, publishedFeed)

			// we also overrode the items key, but we don't need it anymore--just the other series data
			delete previewFeed.items

			// save the data
			this.articles = allItems
			this.series = previewFeed
		},

		setInitialIdx() {
			for (let i = 0, l = this.articles.length; i < l; i++) {
				const article = this.articles[i]
				if (this.articleMatches(article.link)) {
					this.currentIdx = i
					break
				}
			}

			if (this.currentIdx < 0) {
				throw 'Could not find current article within collection'
			}
		},

		/**********************
		 * VIMEO ADJUSTMENTS  *
		 **********************/

		initVimeo() {
			let iframe = document.querySelector('.post-content .embed--vimeo iframe');
			let lazyLoadLink = iframe.getAttribute('data-src');
			if (lazyLoadLink) {
				iframe.src = lazyLoadLink
			}
			this.player = new Vimeo.Player(iframe);
			if (this.player) {
				let sources = document.querySelectorAll('.post-header__image source')
				sources.forEach((source, idx) => {
					if (idx === 0) {
						source.setAttribute('media', '(orientation: landscape)')
					} else {
						source.setAttribute('media', '(orientation: portrait)')
					}
				})
				this.adjustVimeo()
			}
		},

		adjustVimeo() {
			const fallbackVideo = document.querySelector('#featured-video-player iframe')
			const portraitVideo = document.querySelector('figure.post-header__image').getAttribute('data-video-portrait')
			const landscapeVideo = document.querySelector('figure.post-header__image').getAttribute('data-video-landscape')

			if (fallbackVideo) {
				const src = fallbackVideo.getAttribute('src')

				if (window.matchMedia('(orientation: portrait)').matches) {
					if (fallbackVideo && portraitVideo && portraitVideo !== src) {
						fallbackVideo.setAttribute('data-src', portraitVideo)
						fallbackVideo.setAttribute('src', portraitVideo)
					}
				}

				if (window.matchMedia('(orientation: landscape)').matches) {
					if (fallbackVideo && landscapeVideo && landscapeVideo !== src) {
						fallbackVideo.setAttribute('data-src', landscapeVideo)
						fallbackVideo.setAttribute('src', landscapeVideo)
					}
				}
			}
		},
		/*****************
		 * CUSTOM MARKUP *
		 *****************/

		customMarkup() {
			this.playSVG = '<svg class="play-svg" xmlns="http://www.w3.org/2000/svg" width="63" height="79" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg>'

			this.initVimeo()
			this.insertButtonControls()
			this.insertPlaylist()
			this.replaceSeriesCallout()

			LazyLoad.observe()
		},

		insertButtonControls() {
			this.playButtonHTML = `<button class="play-button" aria-label="Play Video">${this.playSVG}</button>`
			this.closeBtnHTML = '<button class="close-button" aria-label="Close Video"><svg aria-label="Close"><use xlink:href="#X"></use></svg></button>'

			// play button
			const headerText = document.querySelector('.post-header__text')
			this.insertButtonHTML(true, headerText, 'beforeend')

			// close button
			const embed = document.querySelector('.embed--vimeo')
			this.insertButtonHTML(false, embed, 'beforeend')
		},

		insertButtonHTML(isPlay, insertionPoint, placement) {
			if (isPlay) {
				insertionPoint.insertAdjacentHTML(placement, this.playButtonHTML)
				const playBtn = insertionPoint.querySelector('.play-button')
				playBtn.addEventListener('click', () => this.playVideo())
			} else {
				insertionPoint.insertAdjacentHTML(placement, this.closeBtnHTML)
				const closeBtn = document.querySelector('.close-button')
				closeBtn.addEventListener('click', () => this.closeVideo())
			}
		},

		insertPlaylist() {
			let container = document.querySelector('.post-container')
			if (container) {
				let briefDescription = this.series.description
				const seriesCallout = document.querySelector('.series-callout h3')
				if (seriesCallout) {
					const seriesTitle = seriesCallout.querySelector('span')
					if (seriesTitle) {
						seriesTitle.remove()
					}
					briefDescription = seriesCallout.innerText.trim()
				}

				let playlistHTML = `
					<div class="uprising__nav__container">
						<div class="uprising__nav__wrapper">
							<div class="uprising__nav-item intro-panel">
								<h3>${this.series.title}</h3>
								<p>${briefDescription}</p>
							</div>
				`

				this.articles.forEach((video, index) => {
					const isCurrent = this.currentIdx === index
					const isPublished = 'image' in video

					const videoID = isPublished ? video.videoID : ''
					const thumbnailImg = isPublished ? video.image.featured.url : video.thumbnailSrc
					const overlayContent = isCurrent ? 'Now showing' : (isPublished ? this.playSVG : `Coming in ${video.releaseMonth}`)
					const itemClass = isCurrent ? 'uprising__nav-item--current' : (isPublished ? '' : 'uprising__nav-item--preview')

					const linkTag = isPublished ? 'button' : 'div'
					const linkLabel = isPublished ? `aria-label="Play video for '${video.title}'"` : ''
					const linkClass = isPublished && !isCurrent ? ' uprising__nav-link--available' : ''

					playlistHTML += `
					<div class="uprising__nav-item ${itemClass}" data-idx=${index} data-video-id=${videoID}>
						<p class="meta uprising__nav-idx">0${index + 1}</p>
						<${linkTag} class="uprising__nav-link ${linkClass}" ${linkLabel}>
							<div class="image unloaded">
								<div class="video-cover">${overlayContent}</div>
								<img alt="Thumbnail for ${video.title}" data-src="${thumbnailImg}">
							</div>
							<h3>${video.title}</h3>
						</${linkTag}>
					</div>`
				})

				playlistHTML += '</div></div>'
				container.insertAdjacentHTML('afterbegin', playlistHTML)
			}
		},

		replaceSeriesCallout() {
			let seriesCallout = document.querySelector('.post-container > .series-callout h3')
			if (seriesCallout) {
				seriesCallout.innerHTML = '<span>About the ' + this.series.title + ' series</span>' + this.series.description + '<span class="collab">This series is a collaboration with the newsroom at Context.</span>'
			}
		},

		/*******************
		 * EVENT LISTENERS *
		 *******************/

		addEventListeners() {
			window.addEventListener('debouncedresize', () => this.adjustVimeo())

			window.addEventListener('throttledscroll', () => this.navState())

			window.addEventListener('popstate', (e) => this.manageHistory(e))

			Array.from(this.availableNavItems).forEach(i => i.addEventListener('click', (i) => this.loadArticle(i.currentTarget)))
		},

		navState() {
			!r.inView(this.footer) ? document.body.classList.add('show-nav') : document.body.classList.remove('show-nav')
		},

		playVideo() {
			this.player.play().then(function () {
				document.body.classList.add('playing')
				document.body.style.overflow = 'hidden'
				gtag('event', 'video_play_vimeo')
			})
		},

		closeVideo() {
			this.player.pause().then(function () {
				document.body.classList.remove('playing')
				document.body.style.removeProperty('overflow')
			})
		},

		/**************
		 * NAVIGATION *
		 **************/

		loadArticle(navLink) {
			const navItem = navLink.closest('.uprising__nav-item')
			const index = parseInt(navItem.dataset.idx)
			const link = this.articles[index].link
			if (link) {
				this.currentIdx = index
				ajax(link, this.updateCurrentArticle.bind(this))
			}
		},

		updateCurrentArticle(response) {
			this.insertContent(response)
			this.manageHistory()
			// this.updateNav()
		},

		insertContent(response) {
			const article = document.createElement('div')
			article.innerHTML = response

			const header = article.querySelector('.post-header')
			const subheader = article.querySelector('.post-subheader')
			const text = article.querySelector('.post-content')
			const rowObj = article.querySelector('script#row_')

			this.header.innerHTML = header.innerHTML
			this.subheader.innerHTML = subheader.innerHTML
			this.text.innerHTML = text.innerHTML

			new Article(this.content, rowObj)
			LazyLoad.observe(this.content)
			Sharing.customize(this.content)
		},

		manageHistory(event) {
			const currentArticle = this.articles[this.currentIdx]
			const pageTitle = currentArticle.title

			if (!this.navigating) {
				history.pushState({ article: pageTitle }, '', currentArticle.link)
				document.title = window.dataLayer.title = pageTitle
			}

			window.dataLayer.location = location.href
			window.dataLayer.page = location.pathname

			const pageloadEvent = new CustomEvent('new_pageload')
			window.dispatchEvent(pageloadEvent)
		},

		updateNav() {
			this.availableNavItems.forEach(item => {
				const link = item.querySelector('a')
				this.articleMatches(link.href) ? item.classList.add('selected') : item.classList.remove('selected')
			})
		},
	}

	GigWorkersRising.fetchFeeds()

}())