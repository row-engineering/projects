import iconSprite from './assets/icon-sprite'
import shuffle from '../../shared/utils/shuffle'

/**
 * ARRANGEMENTS:
 * - minimal: 3 baubles on the edges
 * - edges: 6 baubles near the edges
 * - maximal: EVERYWHERE
 *
 * OPTIONS:
 * - arrangement: see above
 * - skipSides: if some edge(s) should not get baubled (does not apply when arrangement is 'maximal')
 * - baubleType: icon, text or mixed
 * - animate: should they wiggle jiggle?
 */

class Baubles {
	constructor(container, options) {
		this.baubleOpts = {
			text: [ 
				'Limited Time Offer',
				'Hot!',
				'#1 Best Seller',
				'Blowout Sale',
				'<svg><use xlink:href="#lightning"></use></svg> Flash Sale',
				'<svg><use xlink:href="#lightning"></use></svg> Lightning Deal'
			],
			icon: [
				'star',
				'flame',
				'lightning'
			]
		}
		this.colors 		= ['#EF7F31', '#E3291C', '#FF97FE', '#3AB091']
		this.animations	= ['pop', 'swell', 'wiggle']

		this.arrangement 	= options.arrangement || 'minimal'
		this.skipSides 		= options.skipSides 	|| []
		this.baubleType		= options.baubleType 	|| 'mixed'
		this.animate	    = options.animate 	  || false

		this.container		= container
		this.baubles			= []

		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			this.animate = false
		}

		if (!document.getElementById('enterprise-icon-sprite')) {
			this.insertSVGDefs()
		}

		this.createImageBaubles()
		this.observe()
	}

	createImageBaubles() {
		const images = this.container.querySelectorAll('.image-baubles')
		images.forEach(img => {
			this.baubleOpts.text 	= shuffle(this.baubleOpts.text)
			this.baubleOpts.icon 	= shuffle(this.baubleOpts.icon)
			this.colors 					= shuffle(this.colors)
			this.animations 			= shuffle(this.animations)

			const distributionGrid = this.getDistributionGrid(img)

			const imgContainer = img.querySelector('.image__container')
			if (imgContainer) {
				for (let i = 0, l = distributionGrid.length; i < l; i++) {
					this.baubles.push(this.create(imgContainer, distributionGrid[i], i))
				}
			}
		})
	}

	getDistributionGrid(img) {
		let grid = []

		if (this.arrangement === 'maximal') {
			const horizontalDistribRange = Math.floor(80/(img.clientWidth/300))
			const verticalDistribRange = Math.floor(80/(img.clientHeight/200))
			const horizontal = this.getPositionRanges(horizontalDistribRange)
			const vertical = this.getPositionRanges(verticalDistribRange)

			horizontal.forEach(hRange => {
				vertical.forEach(vRange => {
					grid.push({
						hRange,
						vRange
					})
				})
			})
		} else if (this.arrangement === 'edges') {
			if (this.skipSides.indexOf('top') < 0) {
				grid.push({	// top edge, first half
					hRange: [10,40],
					vRange: [0,0],
				})
				grid.push({	// top edge, second half
					hRange: [60,90],
					vRange: [0,0],
				})
			}
			if (this.skipSides.indexOf('right') < 0) {
				grid.push({	// right edge
					hRange: [100,100],
					vRange: [30,70],
				})
			}
			if (this.skipSides.indexOf('bottom') < 0) {
				grid.push({	// bottom edge, first half
					hRange: [10,40],
					vRange: [100,100],
				})
				grid.push({	// bottom edge, second half
					hRange: [60,90],
					vRange: [100,100],
				})
			}
			if (this.skipSides.indexOf('left') < 0) {
				grid.push({	// left edge
					hRange: [0,0],
					vRange: [30,70],
				})
			}
		} else if (this.arrangement === 'minimal') {
			if (this.skipSides.indexOf('top') < 0) {
				grid.push({	// top edge
					hRange: [30,70],
					vRange: [0,0],
				})
			}
			if (this.skipSides.indexOf('right') < 0) {
				grid.push({	// right edge
					hRange: [100,100],
					vRange: [30,70],
				})
			}
			if (this.skipSides.indexOf('bottom') < 0) {
				grid.push({	// bottom edge
					hRange: [30,70],
					vRange: [100,100],
				})
			}
			if (this.skipSides.indexOf('left') < 0) {
				grid.push({	// left edge
					hRange: [0,0],
					vRange: [30,70],
				})
			}
		}

		return grid
	}

	getPositionRanges(distribution) {
		let ranges = []
		for (let i = 10, m = 90; i <= m; i+= distribution) {
			ranges.push([i, i + distribution])
		}
		return ranges
	}

	create(imgContainer, coordRanges, i) {
		const positionX = this.getBaublePosition(coordRanges.hRange)
		const positionY = this.getBaublePosition(coordRanges.vRange)
		const bauble = document.createElement('div')

		bauble.className = 'bauble-wrapper'
		bauble.style 		 = `--pos-x:${positionX}%; --pos-y:${positionY}%; --idx: ${i};`

		const animation = this.animate ? this.animations[i % this.animations.length] : ''

		let baubleType = this.baubleType
		if (this.baubleType === 'mixed') {
			if (positionX < 10 || positionX > 90) {
				baubleType = 'icon'
			} else {
				baubleType = (i % 2 === 0) ? 'text' : 'icon'
			}
		}

		if (baubleType === 'text') {
			bauble.innerHTML = `
				<div class="bauble bauble--text" style="--color:${this.colors[i % this.colors.length]};" data-anim="${animation}">
					<span>${this.baubleOpts.text[i % this.baubleOpts.text.length]}</span>
				</div>
			`
		} else {
			bauble.innerHTML = `
				<div class="bauble bauble--icon" style="--color:${this.colors[i % this.colors.length]};" data-anim="${animation}">
					<svg><use xlink:href='#${this.baubleOpts.icon[i % this.baubleOpts.icon.length]}'></use></svg>
				</div>
			`
		}
		imgContainer.insertAdjacentElement('beforeend', bauble)

		return bauble
	}

	getBaublePosition(range) {
		return Math.floor(Math.random() * (range[1] - range[0] + 1) + range[0])
	}

	observe() {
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
		this.baubles.forEach(b => observer.observe(b))
	}

	insertSVGDefs() {
		document.body.insertAdjacentHTML('afterbegin', iconSprite)
	}
}

export default Baubles