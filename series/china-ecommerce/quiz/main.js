import social from '../../../shared/social'
import Baubles from '../main'
import questions from './data'
import cartSVG from '../assets/cart-svg'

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
			this.switchHeaderArt()
			this.addHeaderShareTools()
			this.headerBaubles()
		},

		switchHeaderArt() {
			const headerImg = this.article.querySelector('.post-header__image .image__wrapper')
			if (headerImg) {
				// TO DO: add responsive image sizes
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				const path = `${base}/wp-content/projects/series/china-ecommerce/quiz/assets/quiz-header-sq.jpg`
				headerImg.innerHTML = `<img src="${path}"/>`
			}
		},

		addHeaderShareTools() {
			const postSubheader = this.article.querySelector('.post-subheader')
			if (postSubheader) {
				const shareHTML = `<div class="quiz-share">${this.getShareTools()}</div>`
				postSubheader.insertAdjacentHTML('beforeend', shareHTML)
			}
		},

		headerBaubles() {
			const header = this.article.querySelector('.post-header__image')
			if (header) {
				header.classList.add('image-baubles')

				const options = {
					animate: true,
					arrangement: 'minimal',
					baubleType: 'mixed'
				}
				new Baubles(header.parentElement, options)
			}
		},

		insertQuiz() {
			const insertionPt = this.article.querySelector('.post-content .chapter_break, hr')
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
		},

		insertQuizMarkup(insertionPt) {
			let questionsHTML = ''
			questions.forEach((q, qI) => {
				const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
				const imgPath = `${base}/wp-content/projects/series/china-ecommerce/quiz/assets`

				let answersHTML = ''
				q.answers.forEach((a, aI) => answersHTML += `<li data-idx="${aI}"><button>${a.text}</button></li>`)

				let explanationImgHTML = ''
				if (q.explanation.image) {
					explanationImgHTML = `
						<figure class="image unloaded preload">
							<div class="image__container">
								<div class="image__wrapper">
									<img data-src="${imgPath}/${q.explanation.image}"/>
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
									<img data-src="${imgPath}/${q.image}"/>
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
					<div class="quiz-cart quiz-counter__icon">
						${cartSVG}
						<span class="quiz-correct quiz-cart__number">0</span>
					</div>
					<div class="quiz-counter__text">
						<span class="quiz-correct">0</span>/${this.totalQuestions} correct
					</div>
				</div>
			`
			postContent.insertAdjacentHTML('beforeend', counterHTML)
		},

		insertSummary() {
			const postContent = this.article.querySelector('.post-content')
			const summaryHTML = `
				<div class="quiz-summary">
					<div class="quiz-summary__msg">You still have questions left. Keep trying!</div>
					<div class="quiz-cart quiz-summary__icon">
						${cartSVG}
						<span class="quiz-correct quiz-cart__number">0</span>
					</div>
					<div class="quiz-summary__content image__container">
						<div class="quiz-summary__content-count">
							You correctly guessed 
							<br/>
							<span class="quiz-correct">0</span> out of <span>${this.totalQuestions}</span> items in the cart.
						</div>
						<div class="quiz-share">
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
			const link = location.href + '?utm-source=sharing'
			const linkEncoded = encodeURIComponent(link)

			let socialLinks = ''
			social.forEach(platform => {
				let link = platform.link
				link = link.replace(/_LINK_/g, link)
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
					animate: true,
					arrangement: 'edges',
					baubleType: 'icon'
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
		},

		updateCorrectCount() {
			this.correctAnswers++
			this.counters.forEach(c => c.innerText = this.correctAnswers)
		},

		updateSummaryText() {
			if (this.summaryText) {
				let msg = 'You still have questions left. Keep trying!'
				if (this.answeredQuestions === this.totalQuestions) {
					const pct = Math.round(this.correctAnswers / this.totalQuestions * 100)

					let options
					if (pct >= 90) {
						options = [
							'Wow! Are you a brand influencer? You know a lot about online shopping!',
							'Genius, babe',
							'Let\'s go drop-shipping, honey'
						]
					} else if (pct >= 75) {
						options = [
							'Good eye!',
							'Oh, happy days!',
							'You\'re a rising star'
						]
					} else if (pct >= 50) {
						options = [
							'Better luck next time!',
						]
					} else {
						options = [
							'I wish I could be this unplugged!',
						]
					}

					msg = this.getRandomArrayEl(options)
				}

				this.summaryText.innerText = msg
			}
		},

		getRandomArrayEl(array) {
			return array[Math.floor(Math.random() * array.length)]
		}
	}
	Quiz.init()
}())