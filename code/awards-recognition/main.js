const Awards = {
	init() {
		document.body.classList.add('awards')
		// disable dark mode since it's already dark mode
		document.body.classList.add('shadow-ban')
		this.alterHeader()
		this.getIntro()
		this.formatAwards()
		this.addConfetti()
	},

	alterHeader() {
		const header = document.querySelector('.page-heading h1')
		header.innerHTML = header.innerHTML.replace('&amp;', '<span>&</span>')
		if (!CSS.supports('text-align-last', 'right')) {
			header.innerHTML = header.innerHTML.replace('Recognition', '<span>Recognition</span>')
			const recognitionText = document.querySelector('.page-heading__title span:last-of-type')
			const indentation = document.querySelector('.page-heading__title').offsetWidth - recognitionText.offsetWidth
			if (indentation > 5) recognitionText.style.marginLeft = indentation + 'px';
		}

		const confettiDiv = document.createElement('div')
		confettiDiv.id = 'confetti'
		document.querySelector('.main').prepend(confettiDiv)
	},

	getIntro() {
		const section = document.createElement('div')
		section.className = 'awards__intro'
		let el = document.querySelector('.page-content > * ')
		if (el && el.tagName !== 'HR' && el.nextElementSibling) {
			let next = el.nextElementSibling
			section.append(el)
			el = next
		}
		if (el && el.tagName === 'HR') el.remove()
		document.querySelector('.page-content').prepend(section)
	},

	formatAwards() { // wrap award heading in h5 tag
		const awards = document.querySelectorAll('.page-content > h2 + ul > li')
		awards.forEach(award => {
			const h3 = document.createElement('H3');
			award.childNodes[0].after(h3);
			h3.appendChild(award.childNodes[0]);
		})
	},

	addConfetti() {
		const resources = ['https://cdnjs.cloudflare.com/ajax/libs/twitter-bootstrap/4.5.0/css/bootstrap.min.css', 'https://cdn.jsdelivr.net/npm/tsparticles@1.41.5/tsparticles.js', 'https://cdn.jsdelivr.net/npm/tsparticles-preset-confetti@1.41.5/tsparticles.preset.confetti.js']
		resources.forEach(resource => {
			let el

			const parts = resource.split('.')
			if (parts[parts.length - 1] === 'js') {
				el = document.createElement('script')
				el.src = resource
			} else {
				el = document.createElement('link')
				el.href = resource
			}
			document.head.appendChild(el)
		})

		let count = 0
		const interval = setInterval(() => {
			count++
			if (typeof tsParticles !== 'undefined') {
				this.initConfetti()
				clearInterval(interval)
			} else if (count > 10) {
				clearInterval(interval)
			}
		}, 100)
	},

	initConfetti() {
		loadConfettiPreset(tsParticles)

		tsParticles.load('confetti', {
			particles: {
				shape:
				{
					type: 'image',
					options: {
						image: [
							{
								src: `${_row.fastlyCDN}/themes/orbis/assets/media/diacritics/cedilla.svg`,
								width: 10,
								height: 10,
								replaceColor: true
							},
							{
								src: `${_row.fastlyCDN}/themes/orbis/assets/media/diacritics/caron.svg`,
								width: 10,
								height: 10,
								replaceColor: true
							},
							{
								src: `${_row.fastlyCDN}/themes/orbis/assets/media/diacritics/breve.svg`,
								width: 10,
								height: 10,
								replaceColor: true
							},
							{
								src: `${_row.fastlyCDN}/themes/orbis/assets/media/diacritics/c-hook.svg`,
								width: 10,
								height: 10,
								replaceColor: true
							},
							{
								src: `${_row.fastlyCDN}/themes/orbis/assets/media/diacritics/c-tilde.svg`,
								width: 10,
								height: 10,
								replaceColor: true
							},
							{
								src: `${_row.fastlyCDN}/themes/orbis/assets/media/diacritics/tilde.svg`,
								width: 10,
								height: 10,
								replaceColor: true
							},
						],
					}
				},
				color: {
					value: ['#66FFB2', '#FF691F', '#9EE9DF', '#D231A0', '#242EF7', '#FFBEF0', '#9EE9DF']
				},
				life: {
					duration: {
						value: 0
					}
				},
				number: {
					value: 120,
					max: 0,
					density: {
						enable: true
					}
				},
				move: {
					gravity: {
						enable: false
					},
					decay: 0,
					direction: 'bottom',
					speed: 2,
					outModes: {
						default: 'out',
						left: 'out',
						right: 'out',
						bottom: 'out',
						top: 'out'
					}
				},
				size: {
					value: 12
				},
				opacity: {
					value: 1,
					animation: {
						enable: false
					}
				}
			},
			background: {
				opacity: 0
			},
			emitters: [],
			interactivity: {
				events: {
					onClick: {
						enable: true,
						mode: 'repulse'
					}
				}
			},
			preset: 'confetti'
		})

		setTimeout(() => {
			const canvas = document.querySelector('#confetti canvas')
			if (canvas) {
				this.canvas = canvas

				canvas.style.position = 'absolute'
				canvas.style.zIndex = '10'
				canvas.style.opacity = '1'
			}
		}, 300)
	}
}

Awards.init()