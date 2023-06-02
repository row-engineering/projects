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

			this.type('human', humanTxt, humanCont)
			this.type('bot', botTxt, botCont)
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

		type(pacing, txt, container) {
			txt = this.prepText(pacing, txt)

			let chunkIdx = 0
			let charIdx = 0
			const totalChunks = txt.length
			const speed = pacing === 'human' ? 35 : 50
			const tapTapTap = setInterval(() => {
				const pause = Math.random() < (txt[chunkIdx].isHuman ? .3 : .6)
				if (pause) {
					return
				}

				if (charIdx === 0) {
					const chunkEl = document.createElement(txt[chunkIdx].tag)
					container.insertAdjacentElement('beforeend', chunkEl);
				}
				
				container.lastElementChild.innerHTML += txt[chunkIdx].chars[charIdx];
				if (!txt[chunkIdx].isHuman) container.lastElementChild.innerHTML += ' '
				charIdx++

				if (charIdx === txt[chunkIdx].length) {
					chunkIdx++
					charIdx = 0
				}

				container.scrollTo(0, container.scrollHeight)

				if (chunkIdx === totalChunks) {
					container.classList.add('complete')
					clearInterval(tapTapTap)
				}
			}, speed)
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
		}
  }

  StarshipEnterprise.init()
}())