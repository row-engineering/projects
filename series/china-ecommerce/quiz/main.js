import questions from './data'
import cartSVG from '../assets/cart-svg'

(function () {
	const Quiz = {
		init() {
			console.log('quizz')
			let index = document.currentScript.getAttribute('data-idx')
			console.log('loading script!!!!! quiz')
			console.log(document.currentScript)
			console.log(index)
			this.correctAnswers = 0
			this.article = document
			if (index) {
			  this.article = document.querySelector(`article:nth-child(${index})`)
			} else {
			  this.article = document.querySelector('article')
			}
				  
			this.article.classList.add('quiz')
			this.insertQuiz()
			this.insertCounter()
			this.saveSelectors()
			this.addListeners()

			if (window.LazyLoad) {
				LazyLoad.observe()
			} else {
				window.addEventListener('lazyloadReady', () => LazyLoad.observe())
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
					<div class="quiz-counter__icon">
						${cartSVG}
						<span class="quiz-counter__correct">0</span>
					</div>
					<div class="quiz-counter__text">
						<span class="quiz-counter__correct">0</span>/${totalCt} correct
					</div>
				</div>
			`
			postContent.insertAdjacentHTML('beforeend', counterHTML)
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
	console.log('quzzz')

	Quiz.init()
}())