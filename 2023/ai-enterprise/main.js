import ajax from '../../shared/utils/ajax'

(function() {
	/*********************
	 * TYPING COMPARISON *
	 *********************/
	const TypeComparison = {
		init(container) {
			const humanCont = container.querySelector('.item-human .breakout__comparison-item__visual')
			const botCont = container.querySelector('.item-bot .breakout__comparison-item__visual')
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
					complete: false,
					typo: false
				},
				bot: {
					textBlocks: this.prepText('bot', botTxt),
					container: botCont,
					blockIdx: 0,
					chunkIdx: 0,
					complete: false,
					typo: false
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
				}
				block = block.trim()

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
					const updatedConfig = this.typeChunk(human, commonInterval)
					if (updatedConfig) {
						human = updatedConfig
					} else {
						return
					}
				}
				// bot generating
				if (tapBot) {
					const updatedConfig = this.typeChunk(bot, commonInterval)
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

		typeChunk(config, interval) {
			let { textBlocks, container, blockIdx, chunkIdx, totalBlocks, complete, typo } = config
			const isHuman = textBlocks[blockIdx].isHuman

			const pause = Math.random() < (isHuman ? .3 : .6)
			if (pause) {
				return false
			}

			if (chunkIdx === 0) {
				const blockEl = document.createElement(textBlocks[blockIdx].tag)
				container.insertAdjacentElement('beforeend', blockEl);
			}

			// if (typo) {
			// 	container.lastElementChild.innerHTML = container.lastElementChild.innerHTML.slice(0, -1)
			// 	typo = false
			// } else {

				let nextChunk = textBlocks[blockIdx].chars[chunkIdx]

				// typo = isHuman ? Math.random() < .1 : false
				// if (typo) {
				// 	const alphabet = 'abcdefghijklmnopqrstuvwxyz'
				// 	nextChunk = alphabet[Math.floor(Math.random() * alphabet.length)]
				// }

				container.lastElementChild.innerHTML += nextChunk
				if (!isHuman) container.lastElementChild.innerHTML += ' '
				if (!typo) chunkIdx++
			// }

			if (chunkIdx === textBlocks[blockIdx].length) {
				blockIdx++
				chunkIdx = 0
			}

			container.scrollTo(0, container.scrollHeight)

			if (blockIdx === totalBlocks - 1) {
				container.classList.add('complete')
				complete = true
			}

			return { textBlocks, container, blockIdx, chunkIdx, totalBlocks, complete, typo }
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

	/********************
	 * EMAIL COMPARISON *
	 ********************/
  const EmailComparison = {
		init(container) {
			const humanCont = container.querySelector('.item-human .breakout__comparison-item__visual')
			const botCont = container.querySelector('.item-bot .breakout__comparison-item__visual')
      ajax('/wp-content/projects/2023/ai-enterprise/assets/email.txt', this.insertText.bind(this, humanCont, botCont))
		},

		insertText(humanCont, botCont, response) {
			let [humanTxt, botTxt] = this.parseTxtFile(response)
			humanTxt = this.prepText(humanTxt)
			botTxt = this.prepText(botTxt)

			this.printText(humanTxt, humanCont)
			this.printText(botTxt, botCont)
		},

		parseTxtFile(content) {
			let humanTxt = content.match(/---HUMAN---((.|\s)+?)---AI---/)
			let botTxt = content.match(/---AI---((.|\s)+)/)

			if (humanTxt) humanTxt = humanTxt[1]
			if (botTxt) botTxt = botTxt[1]

			return [humanTxt, botTxt]
		},

		prepText(txt) {
			const blocks = txt.trim().split('\n').filter(i => i.trim().length)

			return blocks.map(block => {
				let tag = 'p', text = ''

				const typeIndicator = block.match(/::([\w]+)::/)
				if (typeIndicator) {
					switch (typeIndicator[1]) {
						case 'subject':
							tag = 'h3'
							break;
					}
					block = block.replace(typeIndicator[0], '')
				}
				text = block.trim()
				text = text.replaceAll('<<','<strong>')
				text = text.replaceAll('>>','</strong>')

				return {
					tag,
					text
				}
			})
		},

		printText(blocks, container) {
			blocks.forEach(block => {
				const blockMarkup = `
					<${block.tag}>
						${block.text}
					</${block.tag}>
				`
				container.insertAdjacentHTML('beforeend', blockMarkup)
			})
		}
	}

	/*********************
	 * BREAKOUT SECTIONS *
	 *********************/
  const StarshipEnterprise = {
    init() {
			this.watchList = []

			this.createBreakoutSections()
			this.setObservers()
		},

		createBreakoutSections() {
			const bios = document.querySelectorAll('.post-content > h2')
			bios.forEach(bio => {
				const container = this.groupIntoContainer(bio)
				this.structureBreakoutMarkup(container)
			})
		},

		groupIntoContainer(name) {
			// create the breakout container
			const container = document.createElement('div')
			container.classList.add('breakout')
			name.insertAdjacentElement('beforebegin', container)

			container.id = name.id
			name.removeAttribute('id')

			let nextEl = name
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
			const gallery = section.querySelector('.gallery--double')
			if (!gallery) {
				return
			}

			const info = this.getComparisonInfo(gallery)

			this.groupIntro(section)
			this.groupComparison(section, gallery, info.stats)
			this.groupSummary(section, info.tools)
		},

		getComparisonInfo(gallery) {
			let info = {
				stats: {
					human: [],
					bot: []
				},
				tools: []
			}

			const imageCaptions = gallery.querySelectorAll('.figcaption')
			imageCaptions.forEach((caption, idx) => {
				if (idx === 0) {
					info.stats.human = this.getStatsInfo(caption)
				} else {
					info.stats.bot = this.getStatsInfo(caption)
				}
			})

			info.tools = this.getToolsInfo(gallery)

			return info
		},

		getStatsInfo(caption) {
			let statsInfo = []

			let stats = caption.innerText.split(' · ')
			statsInfo = stats.map(stat => {
				const parts = stat.split(': ')
				if (parts && parts.length === 2) {
					return {
						key: parts[0],
						value: parts[1]
					}
				}
			})

			caption.parentElement.removeChild(caption)

			return statsInfo
		},

		getToolsInfo(gallery) {
			let toolsInfo = []

			const galleryCaption = gallery.querySelector('.gallery__caption')
			if (galleryCaption) {
				const captionText = galleryCaption.innerText
				const parts = captionText.split(': ')
				const toolsList = parts.length > 1 ? parts[1] : parts[0]
				toolsInfo = toolsList.split(', ')
			}

			return toolsInfo
		},

		groupIntro(section) {
			const container = document.createElement('div')
			container.classList.add('breakout__intro')
			section.insertAdjacentElement('afterbegin', container)

			const bio = this.groupBio(section)
			container.insertAdjacentElement('beforeend', bio)

			const writeup = this.groupWriteup(section)
			container.insertAdjacentElement('beforeend', writeup)
		},

		groupBio(section) {
			const container = document.createElement('div')
			container.classList.add('breakout__intro-bio')

			const name = section.querySelector('h2')
			container.insertAdjacentElement('beforeend', name)

			const bio = section.querySelector('h4')
			if (bio) {
				bio.innerHTML = `<span>${bio.innerText}</span>`
				container.insertAdjacentElement('beforeend', bio)
			}

			const image = section.querySelector('.breakout__intro + .image')
			if (image) {
				container.insertAdjacentElement('beforeend', image)
			}

			return container
		},

		groupWriteup(section) {
			const paragraphs = section.querySelectorAll('p')

			if (!paragraphs) {
				return
			}

			const container = document.createElement('div')
			container.classList.add('breakout__intro-writeup')
			paragraphs[0].insertAdjacentElement('beforebegin', container)

			for (let i = 0, l = paragraphs.length; i < l; i++) {
				const p = paragraphs[i]
				// the paragraph(s) after the gallery are the comparison annotations
				if (p.previousElementSibling && p.previousElementSibling.classList.contains('gallery')) {
					break
				} else {
					container.insertAdjacentElement('beforeend', p)
				}
			}

			return container
		},

		groupComparison(section, gallery, stats) {
			let typeClass = '', isTypingComparison = false, isEmailComparison = false
			
			if (gallery.classList.contains('typing-comparison')) {
				typeClass = 'typing-comparison'
				isTypingComparison = true
			} else if (gallery.classList.contains('email-comparison')) {
				typeClass = 'email-comparison'
				isEmailComparison = true
			}

			const markup = `
				<div class="breakout__comparison ${typeClass}">
					<div class="breakout__comparison-wrapper">
						<div class="breakout__comparison-item item-human">
							<div class="breakout__comparison-item__visual"></div>
							<div class="breakout__comparison-item__stats"></div>
						</div>
						<div class="breakout__comparison-item item-bot">
							<div class="breakout__comparison-item__visual"></div>
							<div class="breakout__comparison-item__stats"></div>
						</div>
					</div>
				</div>
			`
			const summary = section.querySelector('.breakout__intro')
			if (summary) {
				summary.insertAdjacentHTML('afterend', markup)
			}

			const comparisonEl = section.querySelector('.breakout__comparison-wrapper')
			const humanViz = comparisonEl.querySelector('.item-human .breakout__comparison-item__visual')
			const humanStats = comparisonEl.querySelector('.item-human .breakout__comparison-item__stats')
			const botViz = comparisonEl.querySelector('.item-bot .breakout__comparison-item__visual')
			const botStats = comparisonEl.querySelector('.item-bot .breakout__comparison-item__stats')

			const images = gallery.querySelectorAll('figure')
			images.forEach((image, idx) => {
				let compKey, vizEl, statsEl
				if (idx === 0) {
					compKey = 'human', vizEl = humanViz, statsEl = humanStats
				} else {
					compKey = 'bot', vizEl = botViz, statsEl = botStats
				}

				if (isTypingComparison || isEmailComparison) {
					image.parentElement.removeChild(image)
				} else {
					const img = image.querySelector('img')
					img.style = ''	// unset the height/width set by the gallery JS
					vizEl.insertAdjacentElement('afterbegin', image)
				}

				this.generateStatsHTML(stats[compKey], statsEl)
			})

			if (isTypingComparison) {
				this.watchList.push({ type: 'typing', el: comparisonEl })
			} else if (isEmailComparison) {
				EmailComparison.init(comparisonEl)
			}

			gallery.parentElement.removeChild(gallery)
		},

		generateStatsHTML(stats, el) {
			stats.forEach((stat, idx) => {
				let iconClass = 'unknown'
				const words = stat.key.toLowerCase().split(' ')
				if (words.indexOf('time') > -1 || words.indexOf('days') > -1) {
					iconClass = 'time'
				} else if (words.indexOf('money') > -1 || words.indexOf('cost') > -1) {
					iconClass = 'money'
				} else if (words.indexOf('words') > -1 || words.indexOf('edits') > -1) {
					iconClass = 'words'
				}

				let countupClass = ''
				const countup = stat.key.toLowerCase().indexOf('time') > -1 && stat.value.indexOf(':') > -1
				const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
				if (countup && !reducedMotion) {
					countupClass = 'countup'
				}

				const statMarkup = `
					<div class="comparison-stat">
						<span class="comparison-stat__number ${countupClass}">${stat.value}</span>
						<span class="comparison-stat__label ${iconClass}">${stat.key}</span>
					</div>
				`
				el.insertAdjacentHTML('beforeend', statMarkup)

				if (countup) {
					const countupEl = el.querySelector('.countup')
					this.watchList.push({ type: 'countup', el: countupEl })
				}
			})
		},

		groupSummary(section, tools) {
			const markup = `
				<div class="breakout__summary">
					<div class="breakout__summary-tools">
						<h5>AI Tools Used</h5>
						<ul></ul>
					</div>
					<div class="breakout__summary-annotation"></div>
				</div>
			`
			section.insertAdjacentHTML('beforeend', markup)

			const toolsEl = section.querySelector('.breakout__summary-tools ul')
			const annotationEl = section.querySelector('.breakout__summary-annotation')

			tools.forEach(tool => {
				const toolSlug = tool.toLowerCase().split(' ').join('-')
				toolsEl.innerHTML += `
					<li>
						<i class="icon--${toolSlug}"></i>
						${tool}
					</li>
				`
			})

			const annotationGrafs = section.querySelectorAll('.breakout__comparison ~ p')
			annotationGrafs.forEach(p => annotationEl.insertAdjacentElement('beforeend', p))
		},

		setObservers() {
			this.watchList.forEach(item => {
				let callback
				switch (item.type) {
					case 'typing':
						callback = TypeComparison.init.bind(TypeComparison)
						break;
					case 'countup':
						callback = this.countupTime
						break;
				}

				const observer = new IntersectionObserver(entries => {
					entries.forEach((entry) => {
						if (entry.intersectionRatio === 0) {
							return false
						} else {
							const el = entry.target
							callback(el)
							observer.unobserve(el)
						}
					})
				}, { threshold: 1, rootMargin: '0px 50%' })
				observer.observe(item.el)
			})
		},

		countupTime(el) {
			const time = el.innerText
			el.innerText = '0:00'

			// RANDOM NUMBERS
			let i = 0
			const countup = setInterval(() => {
				if (i < 2000) {
					const h = Math.floor(Math.random() * 12)
					const m = Math.floor(Math.random() * 60)
					el.innerText = `${h}:${m < 10 ? '0' + m : m}`
					i += 100
				} else {
					el.innerText = time
					clearInterval(countup)
				}
			}, 50)
			// COUNT UP
			// const parts = time.split(':')
			// const hour = parseInt(parts[0])
			// const min = parseInt(parts[1])

			// let h = 0, m = 0, i = 0
			// const countup = setInterval(() => {
			// 	m += 1
			// 	if (i % 600 === 0 && i !== 0) {
			// 		h += 1
			// 		m = 0
			// 	}

			// 	el.innerText = `${h}:${m < 10 ? '0' + m : m}`
			// 	i += 10

			// 	if (h === hour & m === min) {
			// 		clearInterval(countup)
			// 	}
			// }, 10)
		},

		isChapterBreak(el) {
			return el.tagName.toLowerCase() === 'hr' || el.className === 'chapter_break'
		}
  }

  StarshipEnterprise.init()
}())