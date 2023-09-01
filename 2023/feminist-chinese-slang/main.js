import posts from './data'

(function () {
	const Posts = {
		init() {
			this.posts = []

			this.findPosts()
			this.insertPosts()
			this.setHeights()
			this.addEventListeners()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', () => LazyLoad.observe())
			}
		},

		findPosts() {
			let postSeries = {}

			const postImgs = document.querySelectorAll('.socialpost')
			postImgs.forEach(p => {
				// if first post in group, initialize a new group
				if (!p.previousElementSibling.classList.contains('socialpost')) {
					const idxClass = p.className.match(/socialpost\-\-([\d]+)/)
					if (idxClass) {
						const idx = parseInt(idxClass[1]) - 1

						if (posts[idx]) {
							let caption = p.querySelector('.figcaption .figcaption__caption') 
							if (caption) {
								posts[idx].caption = caption.parentElement
							}
							postSeries = {
								imgs: [],
								content: posts[idx]
							}
						}
					}
				}

				if (postSeries.imgs) {
					postSeries.imgs.push(p)
				}

				if (!p.nextElementSibling.classList.contains('socialpost')) {
					if (postSeries.imgs) {
						this.posts.push(postSeries)
					}
				}
			})
		},

		insertPosts() {
			this.posts.forEach(p => {
				const container = this.createPostContainer(p)
				this.insertPost(container, p.content)
			})
		},

		createPostContainer(post) {
			const container = document.createElement('figure')
			container.className = 'socialpost-container'
			if (post.caption) {
				container.appendChild(caption)
			}
			post.imgs[0].insertAdjacentElement('beforebegin', container)

			post.imgs.forEach(img => img.parentElement.removeChild(img))

			delete post.imgs

			return container
		},

		insertPost(container, content) {
			let exchangeHTML = ''
			exchangeHTML += `
				<div class="socialpost">
					<span class="socialpost__avatar"><img src="https://secure.gravatar.com/avatar/?s=120&d=mm&r=g" alt="Profile picture of user"></span>
					<div class='socialpost__full'>
						<div class="socialpost__user">
							<span class="socialpost__user-name">${content.config.name ? content.config.name : ''}</span>
							<span class="socialpost__post-info">${content.config.postInfo ? content.config.postInfo : ''}</span>
						</div>
						<div class="socialpost__content-container">
							<div class="socialpost__content socialpost__content--original">
								<span>${content.post}</span>
							</div>
							<div class="socialpost__content socialpost__content--translated">
								<span>${content.translation}</span>
							</div>
						</div>
					</div>
				</div>
				${content.caption.outerHTML}
			`
			container.innerHTML = exchangeHTML
		},

		setHeights() {
			const socialPosts = document.querySelectorAll('.socialpost-container')
			socialPosts.forEach(post => {
				post.style = '--h: unset'
				const originalText = post.querySelector('.socialpost__content--original span')
				const translatedText = post.querySelector('.socialpost__content--translated span')
				let containerHeight = post.offsetHeight
				const captionHeight = post.querySelector('.figcaption')

				if (captionHeight) {
					containerHeight += captionHeight.offsetHeight
				}
				post.style = `--h: ${containerHeight + 20}px; --og-h: ${originalText.offsetHeight}px; --tr-h: ${translatedText.offsetHeight}px;`
				let postContent = post.querySelector('.socialpost')
				if (originalText.offsetHeight > translatedText.offsetHeight) {
					postContent.classList.add('og-taller')
				} else {
					postContent.classList.add('tr-taller')
				}

				if (!postContent.classList.contains('translated')) {
					postContent.classList.add('original')
				}
			})
		},

		addEventListeners() {
			// toggle translated posts when they cross the 70% viewport point
			const socialPosts = document.querySelectorAll('.socialpost')
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const post = entry.target
					const top = post.getBoundingClientRect().top
					const triggerPt = innerHeight * .45

					const enteringFromBelow = post.classList.contains('original') && top <= triggerPt && entry.isIntersecting
					const exitingFromAbove = post.classList.contains('translated') && top >= triggerPt && !entry.isIntersecting

					if (enteringFromBelow || exitingFromAbove) {
						this.toggleTranslation(post)
					}
				})
			}, { threshold: [0, .5, .7], rootMargin: '0px 0px -55% 0px' })
			socialPosts.forEach((s) => observer.observe(s))

			// toggle translated messages on click
			socialPosts.forEach(post => {
				post.addEventListener('click', () => this.toggleTranslation(post))
			})

			// adjust heights on window resize
			window.addEventListener('debouncedresize', () => this.setHeights())

		},

		toggleTranslation(post) {
			post.classList.toggle('original')
			post.classList.toggle('translated')
		}
	}

	Posts.init()
}())