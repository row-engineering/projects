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

			this.type(config)
		},

		parseTxtFile(content) {
			let humanTxt = content.match(/---HUMAN---((.|\s)+?)---AI---/)
			let botTxt = content.match(/---AI---((.|\s)+)/)
			if (humanTxt && botTxt) {
				humanTxt = this.tidyText(humanTxt[1])
				botTxt = this.tidyText(botTxt[1])
			}

			return [humanTxt, botTxt]
		},

		tidyText(txt) {
			return txt.trim().split('\n').filter(i => i.trim().length)
		},

		prepText(pacing, txt) {
			return txt.map(chunk => {
				let tag = 'p'

				const typeIndicator = chunk.match(/::([\w]+)::/)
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
					chunk = chunk.replace(typeIndicator[0], '')
					chunk = chunk.trim()
				}

				const isHuman = pacing === 'human' || tag === 'h5'
				const chars = isHuman ? chunk.split('') : chunk.split(' ')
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
				<figure class="comparison comparison--${c.type}">
					<div class="comparison__item comparison__item--human"></div>
					<div class="comparison__item comparison__item--bot"></div>
				</figure>
			`
			c.insertionPoint.insertAdjacentHTML('afterend', containerHTML)

			const container = c.insertionPoint.nextElementSibling
			const humanCont = container.querySelector('.comparison__item--human')
			const botCont = container.querySelector('.comparison__item--bot')

			return [humanCont, botCont]
		},

		type(config) {
			const human = config.human
			const bot = config.bot
			const totalHumanBlocks = human.textBlocks.length
			const totalBotBlocks = bot.textBlocks.length

			let interval = 0
			const tapTapTap = setInterval(() => {
				// TO DO: human prompt should run in this part of the loop
				// human typing
				if (interval % 15 === 0 && !human.complete) {
					const pause = Math.random() < .3
					if (pause) {
						return
					}

					if (human.chunkIdx === 0) {
						const blockEl = document.createElement(human.textBlocks[human.blockIdx].tag)
						human.container.insertAdjacentElement('beforeend', blockEl);
					}
	
					human.container.lastElementChild.innerHTML += human.textBlocks[human.blockIdx].chars[human.chunkIdx]
					human.chunkIdx++
	
					if (human.chunkIdx === human.textBlocks[human.blockIdx].length) {
						human.blockIdx++
						human.chunkIdx = 0
					}
	
					human.container.scrollTo(0, human.container.scrollHeight)
	
					if (human.blockIdx === totalHumanBlocks) {
						human.container.classList.add('complete')
						human.complete = true
					}
				}
				// bot generating
				if (interval % 25 === 0 && !bot.complete) {
					const pause = Math.random() < (bot.textBlocks[bot.blockIdx].isHuman ? .3 : .6)
					if (pause) {
						return
					}

					if (bot.chunkIdx === 0) {
						const blockEl = document.createElement(bot.textBlocks[bot.blockIdx].tag)
						bot.container.insertAdjacentElement('beforeend', blockEl);
					}
	
					bot.container.lastElementChild.innerHTML += bot.textBlocks[bot.blockIdx].chars[bot.chunkIdx]
					if (!bot.textBlocks[bot.blockIdx].isHuman) bot.container.lastElementChild.innerHTML += ' '
					bot.chunkIdx++
	
					if (bot.chunkIdx === bot.textBlocks[bot.blockIdx].length) {
						bot.blockIdx++
						bot.chunkIdx = 0
					}
	
					bot.container.scrollTo(0, bot.container.scrollHeight)
	
					if (bot.blockIdx === totalBotBlocks) {
						bot.container.classList.add('complete')
						bot.complete = true
					}
				}

				if (human.complete && bot.complete) {
					clearInterval(tapTapTap)
				} else {
					interval += 5
				}
			}, 5)
		},
		
		typeChunk(config) {
			
		}
  }

  StarshipEnterprise.init()
}())