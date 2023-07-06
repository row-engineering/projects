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
			this.styleIntroGraf()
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
			stats.forEach(stat => {
				if (stat) {
					let type = ''
					let icon = ''
					
					const words = stat.key.toLowerCase().split(' ')
					if (words.indexOf('time') > -1 || words.indexOf('days') > -1 || words.indexOf('hours') > -1 || words.indexOf('minutes') > -1) {
						type = 'time'
						icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" xml:space="preserve" fill="var(--white, white)"><path d="M94.3,31.2c-2.4-5.6-5.8-10.7-10.2-15.1S74.7,8.3,69,5.9c-5.9-2.5-12.1-3.7-18.5-3.7S37.9,3.4,32,5.9 c-5.6,2.4-10.7,5.8-15.1,10.2S9.1,25.5,6.7,31.2C4.3,37,3,43.2,3,49.7s1.3,12.6,3.7,18.5c2.4,5.6,5.8,10.7,10.2,15.1 c4.4,4.4,9.4,7.8,15.1,10.2c5.9,2.5,12.1,3.7,18.5,3.7s12.6-1.3,18.5-3.7c5.6-2.4,10.7-5.8,15.1-10.2c4.4-4.4,7.8-9.4,10.2-15.1 c2.5-5.9,3.7-12.1,3.7-18.5S96.7,37,94.3,31.2z M50.5,91.5c-23.1,0-41.8-18.8-41.8-41.8S27.4,7.8,50.5,7.8s41.8,18.8,41.8,41.8 S73.6,91.5,50.5,91.5z"/><path d="M53.2,50.5V24.4c0-1.7-1.4-3.1-3.1-3.1c-1.7,0-3.1,1.4-3.1,3.1v27.5c0,0.1,0,0.1,0,0.2c0,0,0,0,0,0.1 s0,0.1,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0,0,0c0,0,0,0.1,0,0.1c0,0,0,0,0,0c0,0,0,0.1,0,0.1 c0,0,0,0,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0,0,0.1c0,0,0,0.1,0,0.1c0,0,0,0,0,0.1c0,0,0,0,0,0.1c0,0,0,0,0,0.1c0,0,0,0,0,0.1 c0,0,0,0.1,0,0.1c0,0,0,0,0,0c0,0,0,0.1,0,0.1c0,0,0,0,0,0c0,0,0,0.1,0.1,0.1c0,0,0,0,0,0c0,0,0,0.1,0.1,0.1c0,0,0,0,0,0 c0,0,0,0,0.1,0.1c0,0,0,0,0.1,0.1c0,0,0,0,0,0c0,0,0.1,0.1,0.1,0.1l16.6,16.6c0.6,0.6,1.4,0.9,2.2,0.9s1.6-0.3,2.2-0.9 c1.2-1.2,1.2-3.1,0-4.3L53.2,50.5z"/></svg>'
					} else if (words.indexOf('money') > -1 || words.indexOf('cost') > -1) {
						type = 'money'
						icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" xml:space="preserve" fill="var(--white, white)"><path d="M71.4,60.7c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1c0-3.6,2.9-6.8,8.2-9.1 c4.9-2.1,11.3-3.3,18.2-3.3s13.3,1.2,18.2,3.3c5.3,2.3,8.2,5.6,8.2,9.1s-2.9,6.8-8.2,9.1C84.7,59.5,78.2,60.7,71.4,60.7z M71.4,39 c-6.4,0-12.4,1.1-16.9,3c-4,1.8-6.3,4-6.3,6.3c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3c6.4,0,12.4-1.1,16.9-3 c4-1.8,6.3-4,6.3-6.3c0-2.2-2.3-4.5-6.3-6.3C83.8,40.1,77.8,39,71.4,39z"/><path d="M71.4,73.1c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1c0-0.9,0.7-1.6,1.6-1.6c0.9,0,1.6,0.7,1.6,1.6 c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3c6.4,0,12.4-1.1,16.9-3c4-1.8,6.3-4,6.3-6.3c0-0.9,0.7-1.6,1.6-1.6s1.6,0.7,1.6,1.5 c0,3.6-2.9,6.8-8.2,9.1C84.7,71.9,78.2,73.1,71.4,73.1z"/><path d="M71.4,85.5c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1c0-0.9,0.7-1.6,1.6-1.6c0.9,0,1.6,0.7,1.6,1.6 c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3c6.4,0,12.4-1.1,16.9-3c4-1.8,6.3-4,6.3-6.3c0-0.9,0.7-1.6,1.6-1.6s1.6,0.7,1.6,1.6 c0,3.6-2.9,6.8-8.2,9.1C84.7,84.4,78.2,85.5,71.4,85.5z"/><path d="M71.4,98c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1V48.3c0-0.9,0.7-1.6,1.6-1.6 c0.9,0,1.6,0.7,1.6,1.6v37.3c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3c6.4,0,12.4-1.1,16.9-3c4-1.8,6.3-4,6.3-6.3V48.3 c0-0.9,0.7-1.6,1.6-1.6s1.6,0.7,1.6,1.6v37.3c0,3.6-2.9,6.8-8.2,9.1C84.7,96.8,78.2,98,71.4,98z"/><path d="M27.9,26.6c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1S4.4,7.3,9.7,5C14.6,2.9,21,1.7,27.9,1.7 S41.2,2.9,46.1,5c5.3,2.3,8.2,5.6,8.2,9.1s-2.9,6.8-8.2,9.1C41.2,25.4,34.7,26.6,27.9,26.6z M27.9,4.8c-6.4,0-12.4,1.1-16.9,3 c-4,1.8-6.3,4-6.3,6.3s2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3s12.4-1.1,16.9-3c4-1.8,6.3-4,6.3-6.3s-2.3-4.5-6.3-6.3 C40.3,5.9,34.3,4.8,27.9,4.8z"/><path d="M27.9,39c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1C1.5,25.7,2.2,25,3,25s1.6,0.7,1.6,1.6 c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3s12.4-1.1,16.9-3c4-1.8,6.3-4,6.3-6.3c0-0.9,0.7-1.6,1.6-1.6c0.9,0,1.6,0.7,1.6,1.6 c0,3.6-2.9,6.8-8.2,9.1C41.2,37.8,34.7,39,27.9,39z"/><path d="M27.9,51.4c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1c0-0.9,0.7-1.6,1.6-1.6s1.6,0.7,1.6,1.6 c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3c3.7,0,7.2-0.4,10.5-1.1c0.8-0.2,1.7,0.4,1.8,1.2c0.2,0.8-0.4,1.7-1.2,1.8 C35.6,51,31.8,51.4,27.9,51.4z"/><path d="M27.9,63.8c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1c0-0.9,0.7-1.6,1.6-1.6s1.6,0.7,1.6,1.6 c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3c3.7,0,7.2-0.4,10.5-1.1c0.8-0.2,1.7,0.4,1.8,1.2c0.2,0.8-0.4,1.7-1.2,1.8 C35.6,63.4,31.8,63.8,27.9,63.8z"/><path d="M27.9,76.2c-6.8,0-13.3-1.2-18.2-3.3c-5.3-2.3-8.2-5.6-8.2-9.1V14.1c0-0.9,0.7-1.6,1.6-1.6s1.6,0.7,1.6,1.6 v49.7c0,2.2,2.3,4.5,6.3,6.3c4.5,2,10.5,3,16.9,3c3.7,0,7.2-0.4,10.5-1.1c0.8-0.2,1.7,0.4,1.8,1.2c0.2,0.8-0.4,1.7-1.2,1.8 C35.6,75.8,31.8,76.2,27.9,76.2z"/><path d="M52.7,34.3c-0.9,0-1.6-0.7-1.6-1.6V14.1c0-0.9,0.7-1.6,1.6-1.6c0.9,0,1.6,0.7,1.6,1.6v18.6 C54.3,33.6,53.6,34.3,52.7,34.3z"/></svg>'
					} else if (words.indexOf('words') > -1 || words.indexOf('edits') > -1) {
						type = 'words'
						icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 74.02 73.31" fill="var(--white, white)"><path d="M11.32,69.62c-.69,0-1.25-.57-1.25-1.27,.02-2.77-2.22-5.04-4.99-5.06-.69,0-1.25-.57-1.25-1.27s.57-1.25,1.27-1.25c4.16,.03,7.51,3.44,7.48,7.59,0,.69-.57,1.25-1.27,1.25Z"/><path d="M1.25,73.31c-.33,0-.65-.13-.88-.37-.35-.35-.45-.87-.28-1.33l7.69-20.03c.06-.17,.16-.32,.29-.44L59.43,.36C59.66,.13,59.98,0,60.32,0c7.62,.06,13.76,6.3,13.7,13.92,0,.33-.14,.65-.37,.88L22.28,65.58c-.13,.13-.28,.22-.45,.28L1.69,73.24c-.14,.05-.29,.08-.44,.08Zm8.77-20.58l-6.6,17.2,17.3-6.33L71.39,13.5c-.21-5.83-4.87-10.56-10.7-10.86L10.02,52.73Z"/><path d="M21.39,65.94c-.63,0-1.17-.48-1.24-1.13l-1.07-10.31-10.29-1.22c-.69-.08-1.18-.71-1.1-1.39,.08-.69,.71-1.18,1.39-1.1l11.29,1.34c.58,.07,1.04,.53,1.1,1.12l1.17,11.31c.07,.69-.43,1.31-1.12,1.38-.05,0-.09,0-.14,0Z"/><path d="M65.37,22.47c-.69,0-1.25-.57-1.25-1.27,.05-6.23-4.98-11.34-11.21-11.39-.69,0-1.25-.57-1.25-1.27s.57-1.25,1.27-1.25c7.62,.06,13.76,6.3,13.7,13.92,0,.69-.57,1.25-1.27,1.25Z"/><path d="M20.57,54.37c-.43,0-.83-.35-1.15-.68-.65-.66-.47-1.03,.19-1.68L60.01,12.24c.65-.65,1.71-.64,2.36,.02,.65,.66,.23,1.21-.42,1.86L21.55,53.89c-.33,.32-.55,.49-.97,.48Z"/></svg>'
					}

					let countupClass = ''
					const countup = type === 'time' && stat.value.indexOf(':') > -1
					const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
					if (countup && !reducedMotion) {
						countupClass = 'countup'
					}

					const statMarkup = `
						<div class="comparison-stat">
							<span class="comparison-stat__number ${countupClass}">${stat.value}</span>
							<div class="comparison-stat__label">
								<i>${icon}</i>
								<span>${stat.key}</span>
							</div>
						</div>
					`
					el.insertAdjacentHTML('beforeend', statMarkup)

					if (countup) {
						const countupEl = el.querySelector('.countup')
						this.watchList.push({ type: 'countup', el: countupEl })
					}
				}
			})
		},

		groupSummary(section, tools) {
			const markup = `
				<div class="breakout__summary">
					<div class="breakout__summary-tools">
						<h5>AI Tool Used</h5>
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

		styleIntroGraf() {
			const firstSection = document.querySelector('.breakout')
			if (firstSection) {
				const prevBlock = firstSection.previousElementSibling
				if (prevBlock && prevBlock.tagName === 'P') {
					const bold = prevBlock.querySelector('strong')
					if (bold && bold.innerText === prevBlock.innerText) {
						prevBlock.classList.add('breakout-lead')
					}
				}
			}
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