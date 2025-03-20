(function () {
	const NewsletterQuiz = {
		init() {
			this.setNewsletterImage()
			this.getUrlVars()
			this.insertResult()
			this.loadMostPopular()
		},

		setNewsletterImage() {
			let articleFeature = document.querySelector('.quiz__image')
			let newsletterReplacementImage = document.querySelector('figure.image:not(.quiz__image)')

			if (newsletterReplacementImage) {
				articleFeature.parentNode.insertBefore(newsletterReplacementImage, articleFeature);
				articleFeature.remove();
				newsletterReplacementImage.classList.add('quiz__image')
				newsletterReplacementImage.style.opacity = '1'
			} else {
				articleFeature.style.opacity = '1'
			}
		},

		getUrlVars() {
			let vars = {}
			const p = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function (m, k, v) {
				vars[k] = v.split('#')[0]
			})
			this.result = vars['answer']
		},

		insertResult() {
			let resultContainer = document.createElement('div')
			resultContainer.className = 'quiz-result'
			let result = document.createElement('h2')

			if (this.result === undefined) {
				document.body.classList.add('generic-result')
				resultContainer.className = 'quiz-result blank'
				result = document.createElement('p')
				result.innerHTML = 'You’ve reached the answer for this week! Every week, we publish a quiz as part of our Global Newsletter. You can <a href="https://restofworld.org/newsletters/world/">subscribe here</a> for the next one.'
			} else if (this.result === 'c') {
				let correctAnswers = [
					'👏 You are so right.<br>Go you.',
					// '🎉 Nice! Or as they say in China, “做得好!”', 
					'🎉 Nice! “做得好!”',
					'🎈 Success! Great job.',
					'🎈 Correct! Well done!'
				]
				let emoji = ['clap', 'confetti', 'balloon']
				let idx = Math.floor(Math.random() * 3)
				result.innerHTML = correctAnswers[idx]
				this.insertEmoji(emoji[idx])
			} else {
				let incorrectAnswers = [
					'🧐 Nope, sorry!<br>Wrong answer.',
					'🙃 Nope, sorry!<br>Try again next week.',
					'🙀 So very close!<br>Next time.'
				]
				let emoji = ['monocle', 'upsidedown', 'cat']
				let idx = Math.floor(Math.random() * 3)
				result.innerHTML = incorrectAnswers[idx]
				this.insertEmoji(emoji[idx])
			}

			document.querySelector('.page-content').insertAdjacentElement('afterbegin', resultContainer)
			resultContainer.insertAdjacentElement('afterbegin', result)
		},

		insertEmoji(emoji) {
			this.emojiContainer = document.createElement('div')
			this.emojiContainer.className = `emoji animate ${emoji}`
			this.emojiContainer.innerHTML = `	
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
      <span class="emoji__swell"></span>
 `
			let article = document.querySelector('article')
			article.insertAdjacentElement('beforeend', this.emojiContainer)
			let that = this

			document.querySelector('main').addEventListener('click', function (e) {
				if (!e.target.matches('a') && !e.target.matches('p') && !e.target.matches('span') && !e.target.matches('img') && !e.target.classList.contains('newsletter_quiz_article') && !e.target.classList.contains('page-heading__title') && !e.target.classList.contains('quiz__headline') && !e.target.classList.contains('quiz__rubric') && !e.target.classList.contains('.quiz__dek') && !e.target.classList.contains('quiz__author') && !e.target.classList.contains('figcaption')) {
					article.classList.add('clicked')
					const clonedElement = that.emojiContainer.cloneNode(true);
					that.emojiContainer.parentNode.replaceChild(clonedElement, that.emojiContainer);
					that.emojiContainer = clonedElement
				}
			})
		},

		loadMostPopular() {
			const cacheTime = localStorage.getItem('most-popular-cachetimee')
			const now = Math.round(Date.now() / 1000)
			if (cacheTime) {
				if (now - 600 < parseInt(cacheTime, 10)) {
					const response_cache = localStorage.getItem('most-popular-articles')
					if (response_cache) {
						this.insertRecirc(JSON.parse(response_cache))
						return
					}
				}
			}

			const request = new XMLHttpRequest()
			request.open('GET', '/open/endpoint/popular/', true)
			request.onload = () => {
				if (request.status >= 200 && request.status < 400) {
					const response = request.response
					localStorage.setItem('most-popular-cachetime', now)
					localStorage.setItem('most-popular-articles', response)
					const json = JSON.parse(response)
					if (json) {
						this.insertRecirc(json)
					}
				} else {
					console.warn('an error was returned from /open/endpoint/popular/')
				}
			};
			request.onerror = () => {
				console.warn('we could not get anything from /open/endpoint/popular/')
			};
			request.send();
		},

		insertRecirc(data) {
			let mostPopularStories = data.items.length ? data.items : false
			let storyCount = 0
			let storiesHTML = ''
			for (const story of mostPopularStories) {
				if (story.path !== location.pathname) {
					storyCount++
					if (storyCount > 3) {
						break;
					}
					const hed = story.title
					const link = story.path
					const dek = story.dek
					const byline = this.getRecircByline(story.authors)
					const img = this.getRecircImg(story.images)
					storiesHTML += `<article class="recirc-story">
														<a class="recirc-story__image-wrapper" href="${link}" aria-label="${hed}">
														${img}
														</a>
														<div class="recirc-story__text-wrapper">
															<div class="recirc-story__text">
																<div class="recirc-story__rubric"><span>Report</span></div>
																<a class="recirc-story__link" href="${link}">
																	<div class="recirc-story__headline">${hed}</div>
																	<div class="recirc-story__dek">${dek}</div>
																</a>
																<div class="recirc-story__author">${byline}</div>
															</div>
														</div>
													</article>`
				}
			}
			const recirc = `
				<div class="footer-recirc">
					<div class="footer-recirc__header">Most Popular</div>
					<div class="footer-recirc__stories">
						${storiesHTML}
					</div>
				</div>`
			const footer = document.querySelector('footer')
			footer.insertAdjacentHTML('beforebegin', recirc)
			this.trackRecirc()
		},

		getRecircByline(authors) {
			const count = authors.length
			let byline = ''

			if (count === 1) {
				byline = `By <span>${authors[0].name}</span>`
			} else if (count === 2) {
				byline = `By <span>${authors[0].name}</span> and <span>${authors[1].name}</span>`
			} else if (count > 2) {
				authors.forEach((a, i) => {
					const delimeter = i === 0 ? 'By' : (i === authors.length - 1 ? ' and' : ',')
					byline += `${delimeter} <span>${a.name}</span>`
				})
			}
			return byline
		},

		getRecircImg(images) {
			let img = ''

			if (images.sizes) {
				let sizes = []
				let urls = []

				if (images.sizes['0360-03-02']) {
					const src = images.sizes['0360-03-02'].url.replace(_row.cdn, _row.fastlyCDN).replace('/wp-content', '')
					sizes.push('360')
					urls.push(src)
				}
				if (images.sizes['0720-03-02']) {
					const src = images.sizes['0720-03-02'].url.replace(_row.cdn, _row.fastlyCDN).replace('/wp-content', '')
					sizes.push('720')
					urls.push(src)
				}

				if (sizes.length) {
					let src = urls[0]
					let srcset = []
					sizes.forEach((s, i) => srcset.push(`${urls[i]} ${s}w`))
					srcset.join(', ')

					img = `
					<figure class="recirc-story__image image image--landscape unloaded">
						<div class="image__container">
							<div class="image__wrapper">
								<img src="${src}" sizes="(min-width: 768px) calc(50vw - 60px), (min-width: 992px) calc(33vw - 50px), 100px" alt="" srcset="${srcset}">
							</div>
						</div>
					</figure>`
				}
			}
			return img
		},

		trackRecirc() {
			const el = document.querySelector('.footer-recirc')
			if (el) {
				const options = { root: null, rootMargin: '34%', threshold: 0.01 }

				const observer = new IntersectionObserver(entries => {
					const inView = entries[0].intersectionRatio > 0
					if (inView) {
						gtag('event', 'view_most_popular', {
							'page_type': this.pageType,
							'non_interaction': true
						})
						observer.unobserve(el)
					}
				}, options)
				observer.observe(el)

				const links = el.querySelectorAll('.recirc-story a')
				links.forEach((link) => {
					link.addEventListener('click', () => {
						const articleEl = link.closest('li, article')
						gtag('event', 'click_most_popular', {
							'link_url': link.href,
							'link_text': link.innerText.split(/[\n|\t]+/)[0],
							'position': this.getArticlePosition(articleEl),
							'page_type': this.pageType
						})
					})
				})
			}
		},

		getArticlePosition(storyEl) {
			let position = -1
			if (storyEl) {
				const container = storyEl.parentElement
				position = Array.from(container.children).indexOf(storyEl) + 1
			}
			return position
		}
	}
	NewsletterQuiz.init()
}())