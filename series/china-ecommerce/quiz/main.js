import social from '../../../shared/social'
import Baubles from '../main'
import questions from './data'
import cartSVG from '../assets/cart-svg'

(function () {
	const Quiz = {
		init() {
			this.article = document
			let index = document.currentScript.getAttribute('data-idx')
			if (index) {
			  this.article = document.querySelector(`article:nth-child(${index})`)
			} else {
			  this.article = document.querySelector('article')
			}
			this.article.classList.add('quiz')

			this.correctAnswers = 0

			this.headerBaubles()
			this.insertQuiz()
			this.insertCounter()
			this.insertSummary()
			this.saveSelectors()
			this.addListeners()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', () => LazyLoad.observe())
			}
		},

		headerBaubles() {
			const header = document.querySelector('.post-header__image')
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
			const insertionPt = document.querySelector('.post-content .chapter_break, hr')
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
			const totalCt = document.querySelectorAll('.quiz-q').length
			const postContent = document.querySelector('.post-content')
			const counterHTML = `
				<div class="quiz-counter">
					<div class="quiz-cart quiz-counter__icon">
						${cartSVG}
						<span class="quiz-cart__number quiz-counter__correct">0</span>
					</div>
					<div class="quiz-counter__text">
						<span class="quiz-counter__correct">0</span>/${totalCt} correct
					</div>
				</div>
			`
			postContent.insertAdjacentHTML('beforeend', counterHTML)
		},

		insertSummary() {
			const totalCt = document.querySelectorAll('.quiz-q').length
			const postContent = document.querySelector('.post-content')
			const summaryHTML = `
				<div class="quiz-summary">
					<div class="quiz-cart quiz-summary__icon">
						${cartSVG}
						<span class="quiz-cart__number quiz-summary__correct">0</span>
					</div>
					<div class="quiz-summary__text">
						Your correctly guessed <span class="quiz-summary__correct">0</span> out of <span>${totalCt}</span> of these wacky Temu items.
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

		saveSelectors() {
			this.counters = document.querySelectorAll('.quiz-counter__correct')
		},

		addListeners() {
			const quizContainer = document.querySelector('.quiz-questions')
			if (quizContainer) {
				const observer = new IntersectionObserver(entries => {
					entries.forEach(entry => {
						if (entry.isIntersecting) {
							document.body.classList.add('show-counter')
						} else {
							document.body.classList.remove('show-counter')
						}
					})
				}, { threshold: 0, rootMargin: '-75% 0px 0px 0px' })
				observer.observe(quizContainer)
			}

			const answerBtns = document.querySelectorAll('.quiz-q__options button')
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

			questionEl.classList.add('answered')
		},

		updateCorrectCount() {
			this.correctAnswers++
			this.counters.forEach(c => c.innerText = this.correctAnswers)
		},
	}
	Quiz.init()
}())