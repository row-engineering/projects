import social from '../../shared/social'
import shuffle from '../../shared/utils/shuffle'

(function () {
	const Quiz = {
		article: document.querySelector('article'),
		postContent: document.querySelector('.post-content'),

		init() {
			this.article.classList.add('quiz')

			this.correctAnswers = 0
			this.answeredQuestions = 0

			this.getQuizData()

			this.totalQuestions = this.questions.length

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

		insertQuiz() {
			const insertionPt = this.article.querySelector('.post-content .chapter_break, .post-content hr')
			if (insertionPt) {
				this.removeFallbackMarkup(insertionPt)
				this.insertQuizMarkup(insertionPt)

				insertionPt.parentElement.removeChild(insertionPt)
			}
		},

		getQuizData() {
			this.questions = []

			const [questions, answers] = this.getQuestionsAnswers()

			questions.forEach(question => {
				this.questions.push(this.getQuestionData(question))
			})

			answers.forEach((answer, idx) => {
				this.questions[idx].answer = this.getAnswerData(answer)
			})

			// if there are any questions w/o a correct answer specified, remove them
			this.questions = this.questions.filter(q => {
				return !!q.options.find(o => o.correct)
			})
		},

		getQuestionsAnswers() {
			const postContent = document.querySelector('.post-content')
			const h3s = Array.from(postContent.querySelectorAll('h3'))
			const answers = Array.from(postContent.querySelectorAll('h2 ~ h3'))
			const questions = h3s.filter(h3 => { return !answers.includes(h3) })

			return [questions, answers]
		},

		getQuestionData(heading) {
			const questionData = {
				question: '',
				contextHTML: '',
				imageHTML: '',
				options: []
			}

			let el = heading
			let nextQuestion = el !== heading && el.tagName.toLowerCase() === 'h3'
			let endOfSection = this.isSeparator(el)

			while (el && !nextQuestion && !endOfSection) {
				if (el.tagName.toLowerCase() === 'h3') {
					questionData.question = el.innerHTML.replaceAll(/(<strong>)|(<\/strong>)/g, '').replace(/^[\d]+\.\s/, '')
				} else if (el.tagName.toLowerCase() === 'p') {
					if (!questionData.contextHTML) questionData.contextHTML = ''
					questionData.contextHTML += el.outerHTML
				} else if (el.tagName.toLowerCase() === 'figure') {
					questionData.imageHTML = this.checkLazyLoad(el.outerHTML)
				} else if (el.tagName.toLowerCase() === 'ol') {
					questionData.options = Array.from(el.querySelectorAll('li')).map(li => { return { text: li.innerHTML, correct: false } })
				}

				el = el.nextElementSibling
				if (el) {
					nextQuestion = el !== heading && el.tagName.toLowerCase() === 'h3'
					endOfSection = this.isSeparator(el)
				}
			}

			return questionData
		},

		getAnswerData(heading) {
			const letterIdx = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
			const answerData = {
				explanationHTML: '',
				imageHTML: ''
			}

			let el = heading
			let nextAnswer = el !== heading && el.tagName.toLowerCase() === 'h3'
			let endOfSection = this.isSeparator(el)

			while (el && !nextAnswer && !endOfSection) {
				if (el.tagName.toLowerCase() === 'h3') {
					const questionNumber = el.innerText.match(/^[\d]+/)
					const answer = el.innerHTML.replace(/^[\d]+\.\s/, '').trim()
					const answerIdx = letterIdx.indexOf(answer)

					if (questionNumber && answerIdx >= 0) {
						const questionIdx = parseInt(questionNumber[0]) - 1
						if (this.questions[questionIdx] && this.questions[questionIdx].options[answerIdx]) {
							this.questions[questionIdx].options[answerIdx].correct = true
						}
					}
				} else if (el.tagName.toLowerCase() === 'p') {
					if (!answerData.explanationHTML) answerData.explanationHTML = ''
					answerData.explanationHTML += el.outerHTML
				} else if (el.tagName.toLowerCase() === 'figure') {
					answerData.imageHTML = this.checkLazyLoad(el.outerHTML)
				}

				el = el.nextElementSibling
				if (el) {
					nextAnswer = el !== heading && el.tagName.toLowerCase() === 'h3'
					endOfSection = this.isSeparator(el)
				}
			}

			return answerData
		},

		checkLazyLoad(figureHTML) {
			// sometimes we catch the HTML after LazyLoad has set the src but before it's removed the .unloaded class
			const tempDIV = document.createElement('div')
			tempDIV.innerHTML = figureHTML
			if (!tempDIV.querySelector('[data-src]') && tempDIV.querySelector('.unloaded')) {
				// all we have to do is reset data-src and we'll let the LazyLoad library handle the rest as usual
				Array.from(tempDIV.querySelectorAll('[src]')).forEach(el => {
					el.dataset.src = el.src
				})
			}

			return tempDIV.querySelector('figure').outerHTML
		},

		isSeparator(el) {
			return el.tagName.toLowerCase() === 'hr' || el.classList.contains('chapter_break')
		},

		removeFallbackMarkup(insertionPt) {
			let el = insertionPt.nextElementSibling
			while (el) {
				const next = el.nextElementSibling
				el.parentElement.removeChild(el)
				el = next
			}
		},

		insertQuizMarkup(insertionPt) {
			let questionsHTML = ''
			this.questions.forEach((q, qI) => {
				let optionsHTML = ''
				const options = q.options.length > 2 ? shuffle(q.options) : q.options
				options.forEach((a, aI) => optionsHTML += `<li data-idx="${aI}"><button>${a.text}</button></li>`)

				questionsHTML += `
					<li class="quiz-q" data-idx="${qI}">
						<div class="quiz-q__text">
							<h4>${q.question}</h4>
							${q.contextHTML}
						</div>
						${q.imageHTML || ''}
						<ul class="quiz-q__options">
							${optionsHTML}
						</ul>
						<div class="quiz-q__answer">
							<div>
								<div class="explanation">
									${q.answer.explanationHTML}
								</div>
								${q.answer.imageHTML || ''}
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
			const counterHTML = `
				<div class="quiz-counter">
					<div class="quiz-counter__wrapper">
						<span class="quiz-counter__count">
							<span class="quiz-correct">0</span>/${this.totalQuestions}
						</span>
						<span class="quiz-counter__text meta">
							correct
						</span>
					</div>
				</div>
			`
			this.postContent.insertAdjacentHTML('beforeend', counterHTML)
		},

		insertSummary() {
			const summaryHTML = `
				<div class="quiz-summary">
					<div class="quiz-summary__msg">You still have some questions left to answer.</div>
					<div class="quiz-summary__content">
						<div class="quiz-summary__content-count">
							You correctly guessed <span class="quiz-correct">0</span> out of <span>${this.totalQuestions}</span> questions.
						</div>
						<div class="article-share">
							${this.getShareTools()}
						</div>
					</div>
				</div>
			`
			this.postContent.insertAdjacentHTML('beforeend', summaryHTML)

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
			const aIdx = this.questions[qIdx].options.findIndex(a => a.correct)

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
				let msg = 'You still have some questions left to answer.'
				if (this.answeredQuestions === this.totalQuestions) {
					const pct = Math.round(this.correctAnswers / this.totalQuestions * 100)

					if (pct > 90) {
						msg = 'Someone’s a quiz wizard! Well done you.'
					} else if (pct >= 50) {
						msg = 'Good job! There were some tough ones in there.'
					} else if (pct >= 20) {
						msg = 'Better luck next time.'
					} else {
						msg = 'Whoops! Seems like someone’s unplugged.'
					}
				}

				this.summaryText.innerText = msg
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