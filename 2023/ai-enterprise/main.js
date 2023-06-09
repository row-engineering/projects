import ajax from '../../shared/utils/ajax'

(function() {
	/*********************
	 * TYPING COMPARISON *
	 *********************/
	const TypeComparison = {
		init(humanCont, botCont) {
      ajax('/wp-content/projects/2023/ai-enterprise/assets/copy.txt', this.insertText.bind(this, humanCont, botCont))
		},

		insertText(humanCont, botCont, response) {
			const [humanTxt, botTxt] = this.parseTxtFile(response)

			const config = {
				human: {
					textBlocks: this.prepText('human', humanTxt),
					container: humanCont,
					blockIdx: 0,
					chunkIdx: 0,
					complete: false
				},
				bot: {
					textBlocks: this.prepText('bot', botTxt),
					container: botCont,
					blockIdx: 0,
					chunkIdx: 0,
					complete: false
				},
			}

			config.human.totalBlocks = config.human.textBlocks.length
			config.bot.totalBlocks = config.bot.textBlocks.length

			config.human.totalChunks = config.human.textBlocks.reduce((t, b) => t + b.length, 0)
			config.bot.totalChunks = config.bot.textBlocks.reduce((t, b) => t + b.length, 0)

			this.type(config)
		},

		parseTxtFile(content) {
			let humanTxt = content.match(/---HUMAN---((.|\s)+?)---AI---/)
			let botTxt = content.match(/---AI---((.|\s)+)/)

			if (humanTxt) humanTxt = humanTxt[1]
			if (botTxt) botTxt = botTxt[1]

			return [humanTxt, botTxt]
		},

		prepText(pacing, txt) {
			const blocks = txt.trim().split('\n').filter(i => i.trim().length)

			return blocks.map(block => {
				let tag = 'p'

				const typeIndicator = block.match(/::([\w]+)::/)
				if (typeIndicator) {
					switch (typeIndicator[1]) {
						case 'title':
							tag = 'h2'
							break;
						case 'heading':
							tag = 'h3'
							break;
						case 'prompt':
							tag = 'h5'
							break;
					}
					block = block.replace(typeIndicator[0], '')
					block = block.trim()
				}

				const isHuman = pacing === 'human' || tag === 'h5'
				const chars = isHuman ? block.split('') : block.split(' ')
				const length = chars.length

				return {
					tag,
					chars,
					length,
					isHuman
				}
			})
		},

		type(config) {
			let human = config.human
			let bot = config.bot

			const relativePace = 12
			const humanInterval = Math.round((10000 * relativePace) / human.totalChunks)
			const botInterval = Math.round(10000 / bot.totalChunks)
			const commonInterval = this.getGreatestDivisor(humanInterval, botInterval)

			let interval = 0
			const tapTapTap = setInterval(() => {
				let tapHuman = false, tapBot = false
				// human typing
				if (interval % humanInterval === 0) {
					if (!human.complete) {
						tapHuman = true
					}
					// some blocks in the bot text are human-entered prompts
					if (bot.textBlocks[bot.blockIdx].isHuman) {
						tapBot = true
					}
				}
				// bot generating
				if (interval % botInterval === 0) {
					if (!bot.complete) {
						tapBot = true
					}
				}

				if (tapHuman) {
					const updatedConfig = this.typeChunk(human)
					if (updatedConfig) {
						human = updatedConfig
					} else {
						return
					}
				}
				// bot generating
				if (tapBot) {
					const updatedConfig = this.typeChunk(bot)
					if (updatedConfig) {
						bot = updatedConfig
					} else {
						return
					}
				}

				if (human.complete && bot.complete) {
					clearInterval(tapTapTap)
				} else {
					interval += commonInterval
				}
			}, commonInterval)
		},

		typeChunk(config) {
			let { textBlocks, container, blockIdx, chunkIdx, totalBlocks, complete } = config

			const pause = Math.random() < (textBlocks[blockIdx].isHuman ? .3 : .6)
			if (pause) {
				return false
			}

			if (chunkIdx === 0) {
				const blockEl = document.createElement(textBlocks[blockIdx].tag)
				container.insertAdjacentElement('beforeend', blockEl);
			}

			container.lastElementChild.innerHTML += textBlocks[blockIdx].chars[chunkIdx]
			if (!textBlocks[blockIdx].isHuman) container.lastElementChild.innerHTML += ' '
			chunkIdx++

			if (chunkIdx === textBlocks[blockIdx].length) {
				blockIdx++
				chunkIdx = 0
			}

			container.scrollTo(0, container.scrollHeight)

			if (blockIdx === totalBlocks - 1) {
				container.classList.add('complete')
				complete = true
			}

			return { textBlocks, container, blockIdx, chunkIdx, totalBlocks, complete }
		},

		getGreatestDivisor(x, y) {
			while (y) {
				let t = y
				y = x % y
				x = t
			}
			return x
		}
	}

	/*********************
	 * BREAKOUT SECTIONS *
	 *********************/
  const StarshipEnterprise = {
    init() {
			this.createBreakoutSections()
		},

		createBreakoutSections() {
			const bios = document.querySelectorAll('.post-content > h4')
			bios.forEach(bio => {
				const container = this.groupIntoContainer(bio)
				this.structureBreakoutMarkup(container)
			})
		},

		groupIntoContainer(bio) {
			// create the breakout container
			const container = document.createElement('div')
			container.classList.add('breakout')
			bio.insertAdjacentElement('beforebegin', container)

			const name = bio.querySelector('strong')
			if (name) {
				container.id = name.innerHTML.toLowerCase().split(' ').join('-')
			}

			let nextEl = bio
			while (nextEl && !this.isChapterBreak(nextEl)) {
				// move next element into container
				const next = nextEl.nextElementSibling
				container.insertAdjacentElement('beforeend', nextEl)
				nextEl = next
			}

			const prevSibling = container.previousElementSibling
			const nextSibling = container.nextElementSibling
			if (prevSibling && this.isChapterBreak(prevSibling)) {
				prevSibling.parentElement.removeChild(prevSibling)
			}
			if (nextSibling && this.isChapterBreak(nextSibling)) {
				nextSibling.parentElement.removeChild(nextSibling)
			}

			return container
		},

		structureBreakoutMarkup(section) {
			this.groupSummary(section)
			this.structureComparison(section)
		},

		groupSummary(section) {
			const container = document.createElement('div')
			container.classList.add('breakout__summary')
			section.insertAdjacentElement('afterbegin', container)

			const bio = section.querySelector('h4')
			bio.className = 'breakout__summary-bio'
			container.insertAdjacentElement('beforeend', bio)

			const writeup = this.groupWriteup(section)
			container.insertAdjacentElement('beforeend', writeup)
		},

		groupWriteup(section) {
			const paragraphs = section.querySelectorAll('p')

			if (!paragraphs) {
				return
			}

			const container = document.createElement('div')
			container.classList.add('breakout__summary-writeup')
			paragraphs[0].insertAdjacentElement('beforebegin', container)

			paragraphs.forEach(p => {
				container.insertAdjacentElement('beforeend', p)
			})

			return container
		},

		structureComparison(section) {
			const gallery = section.querySelector('.gallery--double')
			if (!gallery) {
				return
			}

			const isTypingComparison = gallery.classList.contains('typing-comparison')

			const typeClass = isTypingComparison ? 'typing-comparison' : ''
			const markup = `
				<div class="breakout__comparison ${typeClass}">
					<div class="breakout__comparison-item item-human">
						<div class="breakout__comparison-item__visual"></div>
						<div class="breakout__comparison-item__stats"></div>
					</div>
					<div class="breakout__comparison-item item-bot">
						<div class="breakout__comparison-item__visual"></div>
						<div class="breakout__comparison-item__stats"></div>
					</div>
				</div>
			`
			section.insertAdjacentHTML('beforeend', markup)

			const humanViz = section.querySelector('.item-human .breakout__comparison-item__visual')
			const botViz = section.querySelector('.item-bot .breakout__comparison-item__visual')

			const images = gallery.querySelectorAll('figure')
			images.forEach((image, idx) => {
				// TO DO: insert the info
				const info = this.getComparisonInfo(image)

				if (isTypingComparison) {
					image.parentElement.removeChild(image)
				} else {
					if (idx === 0) {
						humanViz.insertAdjacentElement('afterbegin', image)
					} else {
						botViz.insertAdjacentElement('afterbegin', image)
					}
				}
			})

			// TO DO: insert the info
			const galleryCaption = gallery.querySelector('.gallery__caption')

			if (isTypingComparison) {
				TypeComparison.init(humanViz, botViz)
			}

			gallery.parentElement.removeChild(gallery)
		},

		getComparisonInfo(figure) {
			const caption = figure.querySelector('figcaption')
			const parts = caption.innerText.split(' | ')
			const statText = parts[0]
			const notes = parts[1]

			let stats = statText.split(' · ')
			stats = stats.map(stat => {
				const parts = stat.split(': ')
				if (parts && parts.length === 2) {
					return {
						key: parts[0],
						value: parts[1]
					}
				}
			})

			caption.parentElement.removeChild(caption)

			return { stats, notes }
		},

		isChapterBreak(el) {
			return el.tagName.toLowerCase() === 'hr' || el.className === 'chapter_break'
		}
  }

  StarshipEnterprise.init()
}())