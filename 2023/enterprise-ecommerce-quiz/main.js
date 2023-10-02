import questions from './data'

(function() {
  const Quiz = {
    init() {
			document.body.classList.add('quiz')

			this.insertQuiz()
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
				const imgPath = `${base}/wp-content/projects/2023/enterprise-ecommerce-quiz/assets`

				let answersHTML = ''
				q.answers.forEach((a, aI) => answersHTML += `<li data-idx="${aI}"><button>${a.text}</button></li>`)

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
								<figure class="image unloaded preload">
									<div class="image__container">
										<div class="image__wrapper">
											<img data-src="${imgPath}/${q.explanation.image}"/>
										</div>
									</div>
								</figure>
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

		addListeners() {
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
			} else {
				option.classList.add('incorrect')
				const rightOpt = questionEl.querySelector(`.quiz-q__options li[data-idx="${aIdx}"]`)
				if (rightOpt) {
					rightOpt.classList.add('correct')
				}
			}

			questionEl.classList.add('answered')
		}
  }

  Quiz.init()
}())