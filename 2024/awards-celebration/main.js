(function() {
	const AwardsCelebration = {
		init() {
			this.addText()
		},

		addText() {
			let mastheadNav = document.querySelector('.masthead-navigation')
			mastheadNav.insertAdjacentHTML('beforeend', '<a href="https://restofworld.org/inside/rest-of-world-has-won-its-first-national-magazine-award/" class="meta callout">Winner of National Magazine award > </a>')
			let text = document.querySelector('.meta.callout')
			text.addEventListener('mouseout', this.initConfetti);
		},
		
		initConfetti() {
			document.body.className += ' celebrate';
	
			this.active = true;
			this.celebrate();
	
			setTimeout(function() {
				document.body.className = document.body.className.replace(' celebrate', '')
				setTimeout(function() { Confetti.active = false; }, 3000);
			}, 5000);
		},
	
		celebrate() {
			var canvas = document.createElement('canvas');
			canvas.id = 'confetti';
			canvas.style = [
				'overflow-x: hidden;',
				'width: 100%;',
				'margin: 0;',
				'position: fixed;',
				'top: 0;',
				'z-index: 100;',
				'pointer-events: none;',
			].join('');
	
			document.body.insertAdjacentElement('beforeend', canvas)
	
			var W = window.innerWidth;
			var H = window.innerHeight;
			var context = canvas.getContext('2d');
			var maxConfettis = 150;
			var particles = [];
			var possibleColors = ['#0043EF', '#0DCC6C', '#3AB091', '#A732D0', '#D231A0', '#EF7F31', '#D74E45', '#B0C6FF', '#78FFBB', '#87FFE2', '#E496FF', '#FF9CE0', '#FFB886', '#FF8C85'];
	
			canvas.width = W;
			canvas.height = H;
	
			window.addEventListener('debouncedresize', function () {
				W = window.innerWidth;
				H = window.innerHeight;
				canvas.width = window.innerWidth;
				canvas.height = window.innerHeight;
			});
	
			function randomFromTo(from, to) {
				return Math.floor(Math.random() * (to - from + 1) + from);
			}
	
			function confettiParticle() {
				this.x = Math.random() * W; // x
				this.y = Math.random() * H - H; // y
				this.r = randomFromTo(11, 33); // radius
				this.d = Math.random() * maxConfettis + 11;
				this.color = possibleColors[Math.floor(Math.random() * possibleColors.length)];
				this.tilt = Math.floor(Math.random() * 33) - 11;
				this.tiltAngleIncremental = Math.random() * 0.07 + 0.05;
				this.tiltAngle = 0;
	
				this.drawParticle = function () {
					context.beginPath();
					context.lineWidth = this.r / 2;
					context.strokeStyle = this.color;
					context.moveTo(this.x + this.tilt + this.r / 3, this.y);
					context.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 5);
					return context.stroke();
				};
			}
	
			function drawConfetti() {
				var results = [];
	
				if (!Confetti.active) {
					return;
				}
	
				requestAnimationFrame(drawConfetti);
				context.clearRect(0, 0, W, window.innerHeight);
				for (var i = 0; i < maxConfettis; i++) {
					results.push(particles[i].drawParticle());
				}
				var particle = {};
				var remainingFlakes = 0;
				for (var i = 0; i < maxConfettis; i++) {
					particle = particles[i];
	
					particle.tiltAngle += particle.tiltAngleIncremental;
					particle.y += (Math.cos(particle.d) + 3 + particle.r / 2) / 3.5;
					particle.tilt = Math.sin(particle.tiltAngle - i / 3) * 15;
					if (particle.y <= H) {
						remainingFlakes++
					};
					if (particle.x > W + 30 || particle.x < -30 || particle.y > H) {
						particle.x = Math.random() * W;
						particle.y = -30;
						particle.tilt = Math.floor(Math.random() * 10) - 20;
					}
				}
				return results;
			}
	
			for (var i = 0; i < maxConfettis; i++) {
				particles.push(new confettiParticle());
			}
	
			drawConfetti();
		}
	}

	AwardsCelebration.init()
}())