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
 * - skipSides: if some edge(s) should not get baubled
 * - baubleType: icon, text or mixed
 * - animate: should they wiggle jiggle?
 */

class Baubles {
	constructor(container, options) {
		this.baubleOpts = [
			{
				type: 'text',
				content: 'Limited Time Offer'
			},
			{
				type: 'text',
				content: 'Hot!'
			},
			{
				type: 'text',
				content: '#1 Best Seller'
			},
			{
				type: 'text',
				content: 'Blowout Sale'
			},
			{
				type: 'text',
				content: '<svg><use xlink:href="#lightning"></use></svg> Flash Sale'
			},
			{
				type: 'text',
				content: '<svg><use xlink:href="#lightning"></use></svg> Lightning Deal'
			},
			{
				type: 'icon',
				content: 'star'
			},
			{
				type: 'icon',
				content: 'flame'
			},
			{
				type: 'icon',
				content: 'lightning'
			},
		]
		this.colors 		= ['#EF7F31', '#D74E45', '#FF97FE']
		this.bubbleDir 	= ['bottom', 'left', 'right', 'none']
		this.placement 	= ['top', 'right', 'bottom', 'left']
		this.animations	= ['pop', 'swell', 'wiggle']

		this.arrangement 	= options.arrangement || 'minimal'
		this.skipSides 		= options.skipSides 	|| []
		this.baubleType		= options.baubleType 	|| 'mixed'
		this.animate	    = options.animate 	  || false

		this.container		= container
		this.baubles			= []

		if (this.skipSides) {
			this.placement = this.placement.filter(s => this.skipSides.indexOf(s) < 0)
		}

		if (this.baubleType === 'icon') {
			this.baubleOpts = this.baubleOpts.filter(b => b.type === 'icon')
		} else if (this.baubleType === 'text') {
			this.baubleOpts = this.baubleOpts.filter(b => b.type === 'text')
		}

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
			this.baubles = shuffle(this.baubles)
			this.colors = shuffle(this.colors)
			this.bubbleDir = shuffle(this.bubbleDir)
			this.placement = shuffle(this.placement)
			this.animations = shuffle(this.animations)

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
			grid = [
				{	// top edge, first half
					hRange: [10,50],
					vRange: [0,0],
				},
				{	// top edge, second half
					hRange: [50,90],
					vRange: [0,0],
				},
				{	// right edge
					hRange: [100,100],
					vRange: [30,70],
				},
				{	// bottom edge, first half
					hRange: [10,50],
					vRange: [100,100],
				},
				{	// bottom edge, second half
					hRange: [50,90],
					vRange: [100,100],
				},
				{	// left edge
					hRange: [0,0],
					vRange: [30,70],
				},
			]
		} else if (this.arrangement === 'minimal') {
			grid = [
				{	// top edge
					hRange: [30,70],
					vRange: [0,0],
				},
				{	// right edge
					hRange: [100,100],
					vRange: [30,70],
				},
				{	// bottom edge
					hRange: [30,70],
					vRange: [100,100],
				},
				{	// left edge
					hRange: [0,0],
					vRange: [30,70],
				},
			]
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

		if (this.baubleOpts[i % this.baubleOpts.length].type === 'text') {
			bauble.innerHTML = `
				<div class="bauble bauble--text bauble--text--${this.bubbleDir[i % this.bubbleDir.length]}" style="--color:${this.colors[i % this.colors.length]};" data-anim="${animation}">
					<span>${this.baubleOpts[i % this.baubleOpts.length].content}</span>
				</div>
			`
		} else if (this.baubleOpts[i % this.baubleOpts.length].type === 'icon') {
			bauble.innerHTML = `
				<div class="bauble bauble--icon" style="--color:${this.colors[i % this.colors.length]};" data-anim="${animation}">
					<svg><use xlink:href='#${this.baubleOpts[i % this.baubleOpts.length].content}'></use></svg>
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