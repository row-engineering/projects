import comparisons from './config'
import ajax from '../../shared/utils/ajax'

(function() {
  const StarshipEnterprise = {
    init() {
			comparisons.forEach(c => this.insertComparison(c))
		},

		insertComparison(c) {
			let insertionPoint = false
			if (c.selector) {
				insertionPoint = document.querySelector(`.post-content > ${c.selector}`)
			}

			if (insertionPoint) {
				c.insertionPoint = insertionPoint

				switch (c.type) {
					case 'text':
						this.loadTextFile(c)
						break;
				}
			}
		},

		loadTextFile(c) {
      ajax(`/wp-content/projects/2023/ai-enterprise/assets/${c.asset}`, this.insertText.bind(this, c))
		},

		insertText(c, response) {
			const [humanTxt, botTxt] = this.parseTxtFile(response)
			const [humanCont, botCont] = this.insertContainer(c)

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

			this.type(config, c.relativePace)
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

		insertContainer(c) {
			const containerHTML = `
				<figure class="breakout breakout--${c.type}">
					<div class="breakout__bio">
					</div>
					<div class="breakout__comparison">
						<div class="breakout__comparison-item breakout__comparison-item--human"></div>
						<div class="breakout__comparison-item breakout__comparison-item--bot"></div>
					</div>
					<div class="breakout__breakdown">
						<div class="breakout__breakdown-item breakout__breakdown-item--human"></div>
						<div class="breakout__breakdown-item breakout__breakdown-item--bot"></div>
					</div>
				</figure>
			`
			c.insertionPoint.insertAdjacentHTML('afterend', containerHTML)

			const container = c.insertionPoint.nextElementSibling
			const humanCont = container.querySelector('.breakout__comparison-item--human')
			const botCont = container.querySelector('.breakout__comparison-item--bot')

			return [humanCont, botCont]
		},

		type(config, relativePace) {
			let human = config.human
			let bot = config.bot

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

  StarshipEnterprise.init()
}())