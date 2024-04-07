
const AIHeader = {
	init() {
		console.log('AIHeader')

		this.queue = []
		this.isUpdating = false

		this.header = document.querySelector('header.post-header')
		this.updateProperties()

		this.colors = {
			'blue'  : '#0043ef',
			'green' : '#0dcc6c',
			'grey'  : '#1a56f1',
			'white' : '#ffffff',
		}

		this.cards = [
			[ 
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				8, 0, 0, 0, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8,
				8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0,
				8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0,
				8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8,
				0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0,
				0, 8, 0, 8, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0,
				0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			],
			[ 
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 8, 8, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 8, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 8, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 8, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 8, 8, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			],
			[ 
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			],
			[ 
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 8, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 8, 8, 0, 0, 8, 8, 8, 0, 0,
				0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 8, 8, 0, 0, 8, 8, 8, 0, 0,
				0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0,
				0, 0, 0, 0, 8, 8, 8, 8, 8, 8, 8, 0, 0, 0, 0, 0, 8, 0, 0, 0, 0, 8, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			],
			[ 
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 0, 0, 0, 8,
				0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8,
				0, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 8, 0,
				8, 8, 8, 8, 8, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 0, 0, 8, 0, 0,
				8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 0, 0, 0, 8, 0, 8, 0,
				8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8, 0, 0, 8, 0, 0, 0, 0, 0, 0, 8, 0, 0, 0, 8,
				8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 8, 8, 8, 8, 0, 0, 8, 0, 0, 0, 8,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			],
			// [ 
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// 	0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
			// ]
		]

		this.currentCard = 0

		this.addCanvas()
		this.renderCanvas()
		this.addEvents()

		// this.updateCard()
	},

	updateProperties() {

		const br = this.header.getBoundingClientRect();
		this.width  = br.width
		this.height = br.height

		this.config = {
			'dotmin':      10, // Controls basic circle size
			'dotmax':      13, // Controls max circle size
			'dotsizebase': 16, // Covers the area affected size changes
			'blockWidth':  24,
			'diff':         4, // Make sure full area is covered by adding a few extra to top and bottom
			'gridNumCols': 26,
			'gridNumRows': 12,
			'gridOffsetX':  0,
			'gridOffsetY':  -5,
		}

		this.config.numCirclesX = Math.floor(this.width / this.config.blockWidth) + this.config.diff

		if (this.config.numCirclesX < 30) {
			this.config.dotmin      =  5;
			this.config.dotmax      =  9;
			this.config.blockWidth  = 12
			this.config.dotsizebase = 10;
			this.config.numCirclesX = Math.floor(this.width / this.config.blockWidth) + this.config.diff
		}

		this.config.numCirclesY = Math.floor(this.height / this.config.blockWidth) + this.config.diff

		this.config.topLeftX = parseInt((this.config.numCirclesX/2), 10) - (this.config.gridNumCols/2) + this.config.gridOffsetX
		
		// let topLeftY = parseInt((this.config.numCirclesY/2), 10) - (this.config.gridNumRows/2) + this.config.gridOffsetY
		this.config.topLeftY = parseInt((this.config.numCirclesY/2), 10) - (this.config.gridNumRows/2) + this.config.gridOffsetY
	},

	addEvents(){

		this.canvas.addEventListener('mousemove',  updateOnMovement , false)
		this.canvas.addEventListener('mouseleave', updateOnMovement , false)
		this.canvas.addEventListener('touchmove',  updateOnMovement , false)

		const self = this
		let resizeTimeout = false
		let updateCardInterval = false

		window.onresize = function(){
			if (self.isUpdating) {
				return
			}
			clearTimeout(resizeTimeout);
			resizeTimeout = setTimeout(function(){
				self.updateProperties()
				self.renderCanvas()
			}, 120);
		};

		function updateOnMovement(event) {
			if (self.isUpdating) {
				return
			}
			self.drawCanvas(true, event)
		}

		updateCardInterval = setInterval(updateCardOverTime, 1360);
		function updateCardOverTime() {
			self.currentCard++
			if (self.currentCard === self.cards.length) {
				self.currentCard = 0
			}
			self.drawCanvas(false)
		}
	},

	addCanvas() {
		this.header.innerHTML += '<canvas class="canvas-dots" style="background-color: ' + this.colors['blue'] + '"></canvas>'
	},

	renderCanvas(){
		console.log('renderCanvas')
		this.canvas = document.querySelector(".canvas-dots")
		this.ctx = this.canvas.getContext('2d')
		this.ctx.canvas.width  = this.width
		this.ctx.canvas.height = this.height
		this.ctx.fillStyle = this.colors['blue']
		this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height)
		this.drawCanvas(false)
	},

	drawCanvas(cursor, event) {

		if (cursor){
			posX = this.getPositionX(event);
			posY = this.getPositionY(event);
		} else {
			posX = -200;
			posY = -200;
		}

		locX = this.canvas.getBoundingClientRect().left;
		locY = this.canvas.getBoundingClientRect().top;

		globalX = posX - locX;
		globalY = posY - locY;

		const c = this.config
		// const ctx = this.ctx
		this.ctx.canvas.width  = this.width;
		this.ctx.canvas.height = this.height;

		const card = this.cards[ this.currentCard ]

		for (let iy = 1; iy <= (c.numCirclesY-3); iy++){
			for (let ix = 1; ix <= (c.numCirclesX-3); ix++){

				this.ctx.fillStyle   = this.colors['grey']
				this.ctx.strokeStyle = this.colors['white']
				this.ctx.beginPath();

				let isDrawn = false
				let scaler  = Math.hypot(globalX/c.blockWidth - ix, globalY/c.blockWidth - iy);
				let dotsize = c.dotsizebase - scaler * 1.05;

				if (dotsize < c.dotmin){
					dotsize = c.dotmin;
				}
				if (dotsize > c.dotmax){
					dotsize = c.dotmax;
				}

				// If within Grid
				if (iy >= c.topLeftY && iy <= (c.topLeftY + c.gridNumRows ) ) {
					if (ix >= c.topLeftX && ix <= (c.topLeftX + c.gridNumCols - 1) ) {

						let x = (ix - c.topLeftX)
						let y = (iy - c.topLeftY)
						let p = (y === 0) ? x : ((c.gridNumCols) * y) + x

						let color = this.colors['grey']
						if (card[p] && card[p] > 0) {
							this.ctx.fillStyle = this.colors['green'];
							// color = this.colors['green']
							if (dotsize > c.dotmax - 2){
								dotsize = c.dotmax - 2;
							}
						}

						this.queue.push([ color, (c.blockWidth * ix - (c.blockWidth/2)), (c.blockWidth * iy - (c.blockWidth/2)), dotsize ])

						this.ctx.arc(c.blockWidth * ix - (c.blockWidth/2), c.blockWidth * iy - (c.blockWidth/2), dotsize, 0, 2 * Math.PI);
						isDrawn = true
					}
				}

				if (!isDrawn) {
					this.ctx.arc(c.blockWidth * ix - (c.blockWidth/2), c.blockWidth * iy - (c.blockWidth/2), dotsize, 0, 2 * Math.PI);
				}

				this.ctx.strokeStyle = "#f05c2c"
				this.ctx.lineWidth = 1
				this.ctx.fill()
			}
		}
	},

	updateCard(){

		console.log('updateCard')
		// const ctx = this.ctx
		// ctx.canvas.width  = this.width;
		// ctx.canvas.height = this.height;
		// const c = this.config
		// ctx.strokeStyle = "#f05c2c"
		// ctx.lineWidth = 1

		for (let i=0; i<this.queue.length; i++) {
			const x = this.queue[i]
			// console.log('x', x)
			this.ctx.fillStyle = x[0];
			this.ctx.arc(x[1], x[2], x[3], 0, 2 * Math.PI);

			this.ctx.strokeStyle = "#f05c2c"
			this.ctx.lineWidth = 1
			this.ctx.fill()
		}
	},

	getPositionX(event){
		if (event.type === 'mousemove') {
			return event.clientX
		} else if (event.type === 'touchmove') {
			return event.touches[0].clientX
		}
		return 0
	},

	getPositionY(event){
		if (event.type === 'mousemove') {
			return event.clientY
		} else if (event.type === 'touchmove') {
			return event.touches[0].clientY
		}
		return 0
	},

	getWidth(el) {
		const r = el.getBoundingClientRect();
		return r.width;
	},

	getHeight(el) {
		const r = el.getBoundingClientRect();
		return r.height;
	}
}

AIHeader.init();


