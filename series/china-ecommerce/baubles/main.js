import svgs from '../assets/svgs'
import shuffle from '../../../shared/utils/shuffle'

/**
 * ARRANGEMENTS:
 * - minimal: 3 baubles on the edges
 * - edges: 6 baubles on the edges
 * - maximal: lots of baubles near the edges
 *
 * OPTIONS:
 * - arrangement: see above
 * - skipSides: if some edge(s) should not get baubled
 * - baubleType: icon, text or mixed
 * - innerEl: what do the baubles get appended to? .image__container by default; * means append to .image-baubles itself
 */

class Baubles {
	constructor(container, options) {
		this.baubleOpts = {
			text: [
				'flashSale',
				'bestSeller',
				'blowoutSale',
				'hot',
				'lightningDeal',
				'limitedOffer',
			],
			icon: [
				'star',
				'flame',
				'lightning',
			]
		}
		this.colors 		= ['#EF7F31', '#D32216', '#FF97FE']
		this.animations	= ['bounce', 'swell', 'wiggle']

		this.arrangement 	= options.arrangement || 'minimal'
		this.skipSides 		= options.skipSides 	|| []
		this.baubleType		= options.baubleType 	|| 'mixed'
		this.innerEl	    = options.innerEl 	  || '.image__container'

		this.container		= container
		this.baubles			= []

		this.animate = true
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			this.animate = false
		}

		this.createBaubles()
		this.observe()
	}

	createBaubles() {
		const els = this.container.querySelectorAll('.image-baubles')
		els.forEach(el => {
			this.baubleOpts.text = shuffle(this.baubleOpts.text)
			this.baubleOpts.icon = shuffle(this.baubleOpts.icon)

			const distributionGrid = this.getDistributionGrid(el)

			const innerEl = this.innerEl === '*' ? el : el.querySelector(this.innerEl)
			if (innerEl) {
				for (let i = 0, l = distributionGrid.length; i < l; i++) {
					if (i % 3 === 0) {
						// we shuffle these once we've looped through them all,
						// b/c otherwise color, animation & icon all match up since all have 3 options
						this.colors 		= shuffle(this.colors)
						this.animations = shuffle(this.animations)
					}

					this.baubles.push(this.create(innerEl, distributionGrid[i], i))
				}
			}
		})
	}

	getDistributionGrid(el) {
		let grid = []

		if (this.arrangement === 'maximal') {
			if (this.skipSides.indexOf('top') < 0) {
				grid = grid.concat(this.getHorizontalEdgeBaubles(el, 'top'))
			}
			if (this.skipSides.indexOf('right') < 0) {
				grid = grid.concat(this.getVerticalEdgeBaubles(el, 'right'))
			}
			if (this.skipSides.indexOf('bottom') < 0) {
				grid = grid.concat(this.getHorizontalEdgeBaubles(el, 'bottom'))
			}
			if (this.skipSides.indexOf('left') < 0) {
				grid = grid.concat(this.getVerticalEdgeBaubles(el, 'left'))
			}
		} else if (this.arrangement === 'edges') {
			if (this.skipSides.indexOf('top') < 0) {
				grid.push({	// top edge, first half
					hRange: [10,35],
					vRange: [0,0],
				})
				grid.push({	// top edge, second half
					hRange: [65,90],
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

	getHorizontalEdgeBaubles(el, side) {
		const iconSpace = 100
		const textSpace = 200

		const vRange = side === 'bottom' ? [97,103] : [-3,3]

		const elWidth = el.clientWidth
		const grid = Math.floor(elWidth / iconSpace)
		const iconBaubleSlots = Math.floor(grid / 2)														// half the spaces go to icons at 100px per bauble
		const textBaubleSlots = Math.floor(grid / 2 / (textSpace / iconSpace))	// half the space goes to text at 200px per bauble
		const totalSlots = iconBaubleSlots + textBaubleSlots
		const gridPadding = Math.round((elWidth - (iconBaubleSlots * iconSpace) - (textBaubleSlots * textSpace) - 100) / totalSlots)

		let distributionGrid = []
		let pos = 50, i = 0
		while (pos < elWidth && i < totalSlots) {
			if (i % 2 === 0 || i % 3 === 0) {
				// icon
				const lowerRange = this.pixelToPercent(pos + 20, elWidth)
				const upperRange = this.pixelToPercent(pos + iconSpace - 20, elWidth)
				distributionGrid.push({
					hRange: [lowerRange,upperRange],
					vRange,
					type: 'icon'
				})
				pos += iconSpace + gridPadding
			} else {
				// text
				const lowerRange = this.pixelToPercent(pos + 75, elWidth)
				const upperRange = this.pixelToPercent(pos + textSpace - 75, elWidth)
				distributionGrid.push({
					hRange: [lowerRange,upperRange],
					vRange,
					type: 'text'
				})
				pos += textSpace + gridPadding
			}
			i++
		}

		return distributionGrid
	}

	getVerticalEdgeBaubles(el, side) {
		const baubleSpace = 100

		const hRange = side === 'right' ? [97,120] : [-20,3]

		const elHeight = el.clientHeight
		const totalSlots = Math.floor(elHeight / baubleSpace)
		const gridPadding = Math.round((elHeight - (totalSlots * baubleSpace) - 100) / totalSlots)

		let distributionGrid = []
		let pos = 0, i = 0
		while (pos < elHeight && i < totalSlots) {
			const type = i % 3 === 0 ? 'icon' : 'text'
			const lowerRange = this.pixelToPercent(pos + 40, elHeight)
			const upperRange = this.pixelToPercent(pos + baubleSpace - 40, elHeight)
			distributionGrid.push({
				hRange,
				vRange: [lowerRange,upperRange],
				type
			})
			pos += baubleSpace + gridPadding
			i++
		}

		return distributionGrid
	}

	create(el, gridSpot, i) {
		const positionX = this.getBaublePosition(gridSpot.hRange)
		const positionY = this.getBaublePosition(gridSpot.vRange)
		const bauble = document.createElement('div')

		bauble.className = 'bauble-wrapper'
		bauble.style 		 = `--pos-x:${positionX}%; --pos-y:${positionY}%; --idx: ${i};`

		const animation = this.animate ? `data-anim="${this.animations[i % this.animations.length]}"` : ''

		let baubleType = this.baubleType
		if (this.baubleType === 'mixed') {
			if (gridSpot.type) {
				baubleType = gridSpot.type
			} else if (positionX < 10 || positionX > 90) {
				baubleType = 'icon'
			} else {
				baubleType = (i % 2 === 0) ? 'text' : 'icon'
			}
		}

		const icon = this.baubleOpts[baubleType][i % this.baubleOpts[baubleType].length]
		bauble.innerHTML = `
			<div class="bauble bauble--${baubleType} bauble--${icon}" style="--color:${this.colors[i % this.colors.length]};" ${animation}>
				${svgs[icon]}
			</div>
		`
		el.insertAdjacentElement('beforeend', bauble)

		return bauble
	}

	pixelToPercent(px, total) {
		return Math.round(px / total * 100)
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
		const observer = new IntersectionObserver(entries => appear(entries), { rootMargin: '50px 0px', threshold: 1 })
		this.baubles.forEach(b => observer.observe(b))
	}
}

export default Baubles