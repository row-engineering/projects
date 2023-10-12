import iconSprite from './assets/icon-sprite'
import shuffle from '../../shared/utils/shuffle'

const ChinaECommerce = {
	text: ['Limited Time Offer', 'Hot!', 'Blowout Sale', '<svg class="lightning" fill="#000000" viewBox="0 0 32 32"><path d="M23.5 13.187h-7.5v-12.187l-7.5 17.813h7.5v12.187l7.5-17.813z"></path></svg> Flash Sale'],
	icons: ['<svg class="star" viewBox="0 0 67.93 64.61"><polygon stroke="#000" stroke-miterlimit="10" stroke-width="3px" points="33.97 3.39 43.47 22.64 64.71 25.72 49.34 40.71 52.96 61.86 33.97 51.88 14.97 61.86 18.59 40.71 3.22 25.72 24.47 22.64 33.97 3.39"/></svg>', '<svg class="flash" viewBox="0 0 39.14 92.15"><polygon stroke="#000" stroke-miterlimit="10" stroke-width="3px" points="12.29 83.15 36.59 39.72 20.76 39.72 26.86 9 2.56 52.42 18.39 52.42 12.29 83.15"/></svg>', '<svg class="flame" viewBox="0 0 46.18 71.48"><path fill-rule="evenodd" stroke="#000" stroke-linejoin="round" stroke-width="3px" d="M44.68,48.05c.16,7.25-3.27,13.73-8.67,17.77-3.09,2.31-6.73,3.73-10.52,4.16-.01,0-.02-.01-.03-.02,12.23-7.82,9.32-22.2,.92-31.75,1.03,9.54,1.8,19.53-8.05,22.95-.44-3.39,.9-5.82,2.33-8.31-8.03,5.42-7.01,12.79-2.54,16.69-3.89-.92-7.47-2.93-10.3-5.76-3.8-3.8-6.19-9-6.32-14.79-.25-11.37,10.26-14.59,6.09-28.14,2.05,.34,6.53,2.67,9.33,6.21-3.8-7.23-4.98-17.54,9.82-25.56-7.25,15.23,17.58,30.31,17.94,46.55h0Z"/></svg>'],
	colors: ['#EF7F31', '#D74E45', '#FF97FE'],
	bubbleDir: ['bottom', 'left', 'right', 'none'],
	placement: ['top', 'right', 'bottom', 'left'],
	animations: ['pop', 'swell', 'wiggle'],

	imageBaubles(container, animate = false) {
		if (!document.getElementById('enterprise-icon-sprite')) {
			this.insertSVGDefs()
		}

		const baubles = this.createImageBaubles(container, animate)

		this.observe(baubles)
		// if (r.interaction) {
		// 	this.observe(baubles)
		// } else {
		// 	window.addEventListener('firstinteraction', () => this.observe(baubles))
		// }
	},

	insertSVGDefs() {
		document.body.insertAdjacentHTML('afterbegin', iconSprite)
	},

	createImageBaubles(container, animate) {
		let baubles = []

		const images = container.querySelectorAll('.image-baubles')
		images.forEach(img => {
			this.text = shuffle(this.text)
			this.icons = shuffle(this.icons)
			this.colors = shuffle(this.colors)
			this.bubbleDir = shuffle(this.bubbleDir)
			this.placement = shuffle(this.placement)
			this.animations = shuffle(this.animations)

			const imgContainer = img.querySelector('.image__container')
			if (imgContainer) {
				for (let i = 0, l = 3; i < l; i++) {
					baubles.push(this.create(imgContainer, i, animate))
				}
			}
		})

		return baubles
	},

	create(imgContainer, i, animate) {
		const position = Math.floor(Math.random() * (70 - 30 + 1) + 30)	// random # 30-70
		const bauble = document.createElement('div')

		bauble.className = `bauble-wrapper bauble-wrapper--${this.placement[i]}`
		bauble.style 		 = `--pos:${position}%; --idx: ${i};`

		let animation = ''
		if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			animation = this.animations[i]
		}

		if (i % 2 === 0) {
			bauble.innerHTML = `
				<div class="bauble bauble--text bauble--text--${this.bubbleDir[i]}" style="--color:${this.colors[i]};" data-anim="${animation}">
					<span>${this.text[i]}</span>
				</div>
			`
		} else {
			bauble.innerHTML = `
				<div class="bauble bauble--icon" style="--color:${this.colors[i]};" data-anim="${animation}">
					${this.icons[i]}
				</div>
			`
		}
		imgContainer.insertAdjacentElement('beforeend', bauble)

		return bauble
	},

	observe(baubles) {
		const appear = function(entries) {
			entries.forEach(entry => {
				const el = entry.target
				const innerDiv = el.querySelector('.bauble')

				if (entry.intersectionRatio < 1) {
					if (innerDiv && innerDiv.dataset.anim) {
						innerDiv.classList.remove(innerDiv.dataset.anim)
					}
				} else {
					el.classList.add('appear')
					if (innerDiv && innerDiv.dataset.anim) {
						innerDiv.classList.add(innerDiv.dataset.anim)
					}
				}
			})
		}
		const observer = new IntersectionObserver(entries => appear(entries), { threshold: 1 })
		baubles.forEach(b => observer.observe(b))
	}
}

export default ChinaECommerce