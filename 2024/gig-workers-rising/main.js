import ajax from '../../shared/utils/ajax'
import loadScript from '../../shared/utils/load-script'

(function () {

	const GigWorkersRising = {
		series: {},
		articles: [],
		currentIdx: -1,	// to track the video the reader is currently on,
		player: false,

		content: document.querySelector('article.post'),
		header: document.querySelector('.post-header'),
		headerImg: document.getElementsByClassName('post-header__image'),
		subheader: document.querySelector('.post-subheader'),
		text: document.querySelector('.post-content'),
		credits: document.querySelector('.post-footer__contributors'),
		corrections: document.querySelector('.post-footer__corrections'),
		postFooter: document.querySelector('.post-footer'),
		footer: document.querySelector('.footer-recirc'),
		availableNavBtns: document.getElementsByClassName('uprising__nav-link--available'),
		navBtns: document.getElementsByClassName('uprising__nav-link'),
		playlistContainer: document.getElementsByClassName('uprising__nav-container'),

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
									this.continue(previewFeed, publishedFeed)
								} else {
									this.continue(previewFeed, false)
								}
							},
							() => { this.continue(previewFeed, false) }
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

		continue(previewFeed, publishedFeed) {
			this.initSeries(previewFeed, publishedFeed)
			loadScript('vimeo/player.min.js', () => this.initArticle())

			document.body.classList.add('dark-mode')
			document.body.classList.add('uprising')
			document.body.classList.add('show-nav')
		},

		initArticle() {
			this.renameRubric()
			this.initVideo()
			this.customMarkup()
			this.setPlaylistFade()
			this.addEventListeners()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', function() { LazyLoad.observe() })
			}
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
			if (publishedFeed.items) {
				const publishedItems = publishedFeed.items.reverse()	// reversed chronological order

				// override placeholder item data w/ published item data, where available
				allItems = allItems.map((item, idx) => {
					if (publishedItems[idx]) {
						publishedItems[idx]['title'] = item['title']
						return publishedItems[idx]
					} else {
						return item
					}
				})
			}

			// override placeholder feed data w/ published feed data
			previewFeed = Object.assign(previewFeed, publishedFeed)

			// we also overrode the items key, but we don't need it anymore--just the other series data
			delete previewFeed.items

			// save the data
			this.articles = allItems
			this.series = previewFeed
		},

		setInitialIdx() {
			this.isPreview = false
			const postID = parseInt(new URL(location.href).searchParams.get('p'))
			for (let i = 0, l = this.articles.length; i < l; i++) {
				const article = this.articles[i]
				if (postID === this.getArticlePostID(article)) {
					this.isPreview = true
				}
				if (this.articleMatches(article.link) || this.isPreview) {
					this.currentIdx = i
					break
				} 
			}

			if (this.currentIdx < 0) {
				throw 'Could not find current article within collection'
			}
		},

		articleMatches(path) {
			return path && path.indexOf(location.pathname) > -1 && location.pathname.length > 1
		},

		getArticlePostID(article) {
			if (article.id) {
				switch (_row.env) {
					case 'prod':
						return article.id.prod
					case 'stag':
						return article.id.stag
					default:
						return article.id.dev
				}
			}
			return false
		},

		/**********************
		 * VIDEO ADJUSTMENTS  *
		 **********************/

		initVideo() {
			this.playerReady = false
			const iframeContainer = document.querySelector('.post-content .embed--vimeo')
			const iframe = iframeContainer.querySelector('.post-content .embed--vimeo iframe')
			if (iframe) {
				const lazyLoadLink = iframe.getAttribute('data-src')
				if (lazyLoadLink) {
					iframe.src = lazyLoadLink
					iframe.removeAttribute('data-src')
					iframeContainer.classList.remove('unloaded')
					iframeContainer.classList.add('loaded')
				}
				
				this.player = new Vimeo.Player(iframe)
				this.player.ready().then(() => { this.playerReady = true })
				
				this.headerImg[0].insertAdjacentElement('beforeend', iframeContainer)
			}
		},

		/*****************
		 * CUSTOM MARKUP *
		 *****************/

		renameRubric() {
			let rubric = document.querySelector('.post-header__text__section a')
			rubric.innerHTML = 'Video'
		}, 
		
		customMarkup() {
			this.playSVG = '<svg class="play-svg" xmlns="http://www.w3.org/2000/svg" width="63" height="79" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg>'

			this.insertPlayBtn()
			this.insertPlaylist()
			this.setPlaylistCurrentItem()
			this.replaceSeriesCallout()
		},

		insertPlayBtn() {
			const playBtnHTML = `<button class="play-button" aria-label="Play Video">${this.playSVG}</button>`
			const headerText = document.querySelector('.post-header__text')
			headerText.insertAdjacentHTML('beforeend', playBtnHTML)
			const playBtn = document.querySelector('.play-button')
			playBtn.addEventListener('click', () => this.onPlay())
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
					<div class="uprising__nav-container">
						<div class="uprising__nav-wrapper">
							<div class="uprising__nav-item intro-panel">
								<h3>${this.series.title}</h3>
								<p>${briefDescription}</p>
							</div>
				`

				this.articles.forEach((video, index) => {
					const isPublished = 'image' in video

					const videoID = isPublished ? video.videoID : ''
					const thumbnailImg = isPublished ? video.image.featured.url : video.thumbnailSrc
					const overlayContent = isPublished ? this.playSVG : `Coming in ${video.releaseMonth}`
					const itemClass = isPublished ? '' : 'uprising__nav-item--preview'

					const linkTag = isPublished ? 'button' : 'div'
					const linkLabel = isPublished ? `aria-label="Play video for '${video.title}'"` : ''
					const linkClass = isPublished ? ' uprising__nav-link--available' : ''

					playlistHTML += `
					<div class="uprising__nav-item ${itemClass}" data-idx=${index} data-video-id=${videoID}>
						<p class="meta uprising__nav-idx">0${index + 1}</p>
						<${linkTag} class="uprising__nav-link ${linkClass}" ${linkLabel}>
							<div class="image unloaded">
								<div class="video-cover">${overlayContent}</div>
								<img alt="Thumbnail for ${video.title}" src="${thumbnailImg}" loading="lazy">
							</div>
							<h3>${video.title}</h3>
						</${linkTag}>
					</div>`
				})

				playlistHTML += '</div></div>'
				container.insertAdjacentHTML('afterbegin', playlistHTML)
			}
		},

		setPlaylistCurrentItem() {
			Array.from(this.availableNavBtns).forEach((btn, idx) => {
				const isCurrent = this.currentIdx === idx

				const item = btn.closest('.uprising__nav-item')
				const videoCover = item.querySelector('.video-cover')

				videoCover.innerHTML = isCurrent ? 'Now showing' : this.playSVG
				item.className = isCurrent ? 'uprising__nav-item uprising__nav-item--current' : 'uprising__nav-item'
				btn.disabled = isCurrent ? true : false
			})

			if (this.isPreview) {
				const hasNavigated = document.querySelectorAll('.uprising__nav-item--current').length > 1
				const currentButton = hasNavigated ? Array.from(this.navBtns)[Array.from(this.availableNavBtns).length] : Array.from(this.navBtns)[this.currentIdx] 
				const item = currentButton.closest('.uprising__nav-item')
				const videoCover = item.querySelector('.video-cover')

				videoCover.innerHTML = hasNavigated ? this.playSVG : 'Now showing'
				item.className = hasNavigated ? 'uprising__nav-item' : 'uprising__nav-item uprising__nav-item--current'
				currentButton.disabled = hasNavigated ? true : false
			}
		},

		replaceSeriesCallout() {
			let seriesCallout = document.querySelector('.post-container > .series-callout h3')
			if (seriesCallout) {
				seriesCallout.outerHTML = `
					<div class="series-callout__title">About the <span>${this.series.title}</span> series</div>
					<div class="series-callout__desc">${this.series.description}</div>
					<div class="series-callout__collab">
						This series is a collaboration with
						<a href="https://www.context.news/" aria-label="read more about context newsroom"><img src="${_row.fastlyCDN}/projects/2024/gig-workers-rising/context-logo.svg" alt="context newsroom logo"></a>
					</div>
				`
			}
		},

		/*******************
		 * EVENT LISTENERS *
		 *******************/

		addEventListeners() {			
			window.addEventListener('debouncedresize', () => this.setPlaylistFade())

			window.addEventListener('throttledscroll', () => this.navState())

			window.addEventListener('popstate', (e) => this.manageHistory(e))

			Array.from(this.availableNavBtns).forEach(i => i.addEventListener('click', (i) => this.loadArticle(i.currentTarget)))
		},

		navState() {
			!r.inView(this.footer) ? document.body.classList.add('show-nav') : document.body.classList.remove('show-nav')
		},

		onPlay() {
			if (this.playerReady) {
				this.playVideo()
			} else {
				this.player.ready().then(() => this.playVideo())
			}
		},

		playVideo() {
			this.player.play().then(function () {
				document.body.classList.add('playing')
				gtag('event', 'video_play_vimeo')
			}).catch(error => {
				document.body.classList.add('playing')
				const callback = () => {
					this.player.play()
					window.removeEventListener('mousedown', callback)
					window.removeEventListener('scroll', callback)
				}
				window.addEventListener('mousedown', callback)
				window.addEventListener('scroll', callback)
		});
		},

		setPlaylistFade() {
			const playlist = this.playlistContainer[0]
			if (playlist && playlist.scrollWidth > playlist.clientWidth + 20) {
				playlist.classList.add('scroll')
				if (playlist.scrollWidth - playlist.clientWidth - 20) {
					playlist.classList.add('show-fade')
				}
			} else {
				playlist.classList.remove('scroll')
				playlist.classList.remove('show-fade')
			}

			playlist.addEventListener('scroll', () => {		
				playlist.scrollLeft < playlist.scrollWidth - playlist.clientWidth - 20 ? playlist.classList.add('show-fade') : playlist.classList.remove('show-fade')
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
			window.scrollTo(0, 0)

			this.insertContent(response)
			this.insertPlayBtn()
			this.setPlaylistCurrentItem()
			this.renameRubric()
			this.initVideo()
			this.onPlay()
			this.manageHistory()
		},

		insertContent(response) {
			const article = document.createElement('div')
			article.innerHTML = response

			const header = article.querySelector('.post-header')
			const subheader = article.querySelector('.post-subheader')
			const text = article.querySelector('.post-content')
			const credits = article.querySelector('.post-footer__contributors')
			const corrections = article.querySelector('.post-footer__corrections')
			const rowObj = article.querySelector('script#row_')

			this.header.innerHTML = header.innerHTML
			this.subheader.innerHTML = subheader.innerHTML
			this.text.innerHTML = text.innerHTML
			this.credits.innerHTML = credits.innerHTML
			if (this.corrections) {
				if (corrections) {
					this.corrections.innerHTML = corrections.innerHTML
				} else {
					this.corrections.remove()
					this.corrections = null
				}
			} else if (corrections) {
				this.postFooter.insertAdjacentElement('afterbegin', corrections)
				this.corrections = document.querySelector('.post-footer__corrections')
			}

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

			const pageloadEvent = new CustomEvent('new_pageload', { detail: { 'prevArticle' : pageTitle } })
			window.dispatchEvent(pageloadEvent)
		},
	}

	GigWorkersRising.fetchFeeds()

}())