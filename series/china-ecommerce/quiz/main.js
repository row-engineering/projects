import social from '../../../shared/social'
import svgs from '../assets/svgs'
import shuffle from '../../../shared/utils/shuffle'
import Baubles from '../baubles/main'
import questions from './data'

(function () {
	const Quiz = {
		init() {
			let index = document.currentScript.getAttribute('data-idx')
			this.article = index ? document.querySelector(`article:nth-child(${index})`) : document.querySelector('article')
			this.article.classList.add('quiz')

			this.correctAnswers = 0
			this.answeredQuestions = 0
			this.totalQuestions = questions.length

			this.modifyHeader()
			this.insertQuiz()
			this.insertCounter()
			this.insertSummary()
			this.summaryBaubles()
			this.saveSelectors()
			this.addListeners()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', () => LazyLoad.observe())
			}
		},

		modifyHeader() {
			this.headerArt()
			this.headerBaubles()
		},

		headerArt() {
			const headerImg = this.article.querySelector('.post-header__image')
			if (headerImg) {
				const imgWrapper = headerImg.querySelector('.image__wrapper')
				if (imgWrapper) {
					const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
					const path = `${base}/wp-content/projects/series/china-ecommerce/quiz/assets/`
					imgWrapper.innerHTML = `<img src="${path}/quiz-header-sm.gif" srcset="${path}/quiz-header-sm.gif 900w, ${path}/quiz-header-lg.gif 1200w" sizes="(min-height: 850px) 600px, 70vh"/>`
				}
				headerImg.closest('.post-header__image').classList.add('ready')
			}
		},

		headerBaubles() {
			const header = this.article.querySelector('.post-header__image')
			if (header) {
				header.classList.add('image-baubles')

				const options = {
					arrangement: 'maximal',
					baubleType: 'mixed'
				}
				new Baubles(header.parentElement, options)
			}
		},

		insertQuiz() {
			const insertionPt = this.article.querySelector('.post-content .chapter_break, .post-content hr')
			if (insertionPt) {
				this.removeFallbackMarkup(insertionPt)
				this.insertQuizMarkup(insertionPt)

				insertionPt.parentElement.removeChild(insertionPt)
			}
		},

		removeFallbackMarkup(insertionPt) {
			let el = insertionPt.nextElementSibling
			while (el && el.tagName.toLowerCase() !== 'hr' && !el.classList.contains('chapter_break')) {
				const next = el.nextElementSibling
				el.parentElement.removeChild(el)
				el = next
			}
			if (el) {	// remove the last chapter break
				el.parentElement.removeChild(el)
			}

			let fallbackAnswers = document.querySelectorAll('.quiz-answers')
			fallbackAnswers.forEach(a => a.parentElement.removeChild(a))
		},

		insertQuizMarkup(insertionPt) {
			let questionsHTML = ''
			questions.forEach((q, qI) => {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				const imgPath = `${base}/wp-content/projects/series/china-ecommerce/quiz/assets`

				let answersHTML = ''
				shuffle(q.answers).forEach((a, aI) => answersHTML += `<li data-idx="${aI}"><button>${a.text}</button></li>`)

				let explanationImgHTML = ''
				if (q.explanation.image.src) {
					explanationImgHTML = `
						<figure class="image unloaded preload">
							<div class="image__container">
								<div class="image__wrapper">
									<img data-src="${imgPath}/${q.explanation.image.src}"/>
								</div>
							</div>
						</figure>
					`
				}

				questionsHTML += `
					<li class="quiz-q" data-idx="${qI}">
						<h4 class="quiz-q__text">${q.question}</h4>
						<figure class="quiz-q__image image unloaded preload">
							<div class="image__container">
								<div class="image__wrapper">
									<img data-src="${imgPath}/${q.image.src}" alt="${q.image.alt}"/>
								</div>
							</div>
						</figure>
						<ul class="quiz-q__options">
							${answersHTML}
						</ul>
						<div class="quiz-q__answer">
							<div>
								<span class="feedback"></span>
								<div class="explanation">
									${q.explanation.text}
								</div>
								${explanationImgHTML}
							</div>
						</div>
					</li>
				`
			})

			questionsHTML = `
				<ol class="quiz-questions">
					${questionsHTML}
				</ol>
			`

			insertionPt.insertAdjacentHTML('afterend', questionsHTML)
		},

		insertCounter() {
			const postContent = this.article.querySelector('.post-content')
			const counterHTML = `
				<div class="quiz-counter">
					<div class="quiz-counter__wrapper">
						<div class="quiz-cart quiz-counter__icon">
							<div class="quiz-counter__icon-cart">
								${svgs.cart}
							</div>
							<span class="quiz-correct quiz-cart__icon-number">0</span>
						</div>
						<div class="quiz-counter__text">
							<span class="quiz-correct">0</span>/${this.totalQuestions} correct
						</div>
					</div>
				</div>
			`
			postContent.insertAdjacentHTML('beforeend', counterHTML)
		},

		insertSummary() {
			const postContent = this.article.querySelector('.post-content')
			const summaryHTML = `
				<div class="quiz-summary unstarted">
					<div class="quiz-summary__msg">Looks like there are still some questions left. Answer them all to see your results.</div>
					<div class="quiz-cart quiz-summary__icon">
						${svgs.cart}
						<span class="quiz-correct quiz-cart__number">0</span>
					</div>
					<div class="quiz-summary__content">
						<div class="quiz-summary__content-count">
							You correctly guessed
							<br/>
							<span class="quiz-correct">0</span> out of <span>${this.totalQuestions}</span> items in the cart.
						</div>
						<div class="article-share">
							${this.getShareTools()}
						</div>
					</div>
				</div>
			`
			postContent.insertAdjacentHTML('beforeend', summaryHTML)

			if (window.Sharing) {
				Sharing.customize()
			} else {
				window.addEventListener('sharingReady', () => Sharing.customize())
			}
		},

		getShareTools() {
			const articleLink = location.href + '?utm-source=sharing'
			const linkEncoded = encodeURIComponent(articleLink)

			let socialLinks = ''
			social.forEach(platform => {
				let link = platform.link
				link = link.replace(/_LINK_/g, articleLink)
				link = link.replace(/_ENCODEDLINK_/g, linkEncoded)
				link = link.replace(/_HEAD_/g, document.title)

				socialLinks += `
					<a href="${link}" title="Share on ${platform.medium}" data-platform="${platform.medium}" target="_blank" rel="noopener noreferrer" class="share-btns__btn share-icon share-icon--${platform.medium}">
						<svg><use xlink:href="#${platform.medium}"></use></svg>
					</a>
				`
			})
			return socialLinks
		},

		summaryBaubles() {
			const summary = this.article.querySelector('.quiz-summary')
			if (summary) {
				summary.classList.add('image-baubles')

				const options = {
					arrangement: 'edges',
					baubleType: 'icon',
					innerEl: '.quiz-summary__content'
				}
				new Baubles(summary.parentElement, options)
			}
		},

		saveSelectors() {
			this.counters = this.article.querySelectorAll('.quiz-correct')
			this.summaryText = this.article.querySelector('.quiz-summary__msg')
		},

		addListeners() {
			const quizContainer = this.article.querySelector('.quiz-questions')
			if (quizContainer) {
				const observer = new IntersectionObserver(entries => {
					entries.forEach(entry => {
						if (entry.isIntersecting) {
							this.article.classList.add('show-counter')
						} else {
							this.article.classList.remove('show-counter')
						}
					})
				}, { threshold: 0, rootMargin: '-75% 0px 0px 0px' })
				observer.observe(quizContainer)
			}

			const answerBtns = this.article.querySelectorAll('.quiz-q__options button')
			answerBtns.forEach(btn => {
				btn.addEventListener('click', () => this.answer(btn.parentElement))
			})

			this.counterCart = document.querySelector('.quiz-counter__icon')
			if (window.matchMedia('(hover:hover)').matches) {
				this.counterCart.addEventListener('mouseenter', () => this.animateCart())
			}
			this.counterCart.addEventListener('click', () => this.animateCart())
		},

		answer(option) {
			const questionEl = option.closest('.quiz-q')

			if (questionEl.classList.contains('answered')) {
				return
			}

			const qIdx = questionEl.dataset.idx
			const aIdx = questions[qIdx].answers.findIndex(a => a.correct)

			if (parseInt(option.dataset.idx) === aIdx) {
				option.classList.add('correct')
				this.updateCorrectCount()
			} else {
				option.classList.add('incorrect')
				const rightOpt = questionEl.querySelector(`.quiz-q__options li[data-idx="${aIdx}"]`)
				if (rightOpt) {
					rightOpt.classList.add('correct')
				}
			}

			this.answeredQuestions++
			questionEl.classList.add('answered')

			this.updateSummaryText()
			this.sendAnalytics()
		},

		updateCorrectCount() {
			this.correctAnswers++
			this.counters.forEach(c => c.innerText = this.correctAnswers)
		},

		updateSummaryText() {
			if (this.summaryText) {
				if (this.answeredQuestions >= 3) {
					document.querySelector('.quiz-summary').classList.remove('unstarted')

					let msg = 'Looks like there are still some questions left. Keep trying!'
					if (this.answeredQuestions === this.totalQuestions) {
						const pct = Math.round(this.correctAnswers / this.totalQuestions * 100)

						if (pct >= 88) {
							msg = 'Someone’s an online shopper! Well done you.'
						} else if (pct >= 58) {
							msg = 'Good job! There were some tough ones in there.'
						} else if (pct >= 29) {
							msg = 'Better luck next time.'
						} else {
							msg = 'Whoops! Seems like someone’s unplugged.'
						}
					}

					this.summaryText.innerText = msg
				}
			}
		},

		sendAnalytics() {
			if (this.answeredQuestions === 1) {
				gtag('event', 'quiz_start')
			} else if (this.answeredQuestions === Math.floor(this.totalQuestions / 2)) {
				gtag('event', 'quiz_halfway')
			} else if (this.answeredQuestions === this.totalQuestions) {
				gtag('event', 'quiz_complete')
			}
		},

		animateCart() {
			const animations = ['roll-away', 'bounce']
			const randomIdx = this.getRandomNumber(2)
			this.counterCart.classList.add(animations[randomIdx])
			setTimeout(() => this.counterCart.classList.remove(animations[randomIdx]), 1000)
		},

		getRandomArrayEl(array) {
			return array[this.getRandomNumber(array.length - 1)]
		},

		getRandomNumber(max) {
			return Math.floor(Math.random() * (max + 1))
		}
	}
	Quiz.init()
}())