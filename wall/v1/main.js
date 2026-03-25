(function () {
	const Barrier = {
		init() {
			window.addEventListener('insert_wall', () => this.insertWall())
			window.Barrier = this
			window.dispatchEvent(new CustomEvent('barrier_ready'))
		},

		insertWall() {
			const main = document.querySelector('main')
			if (!main) return

			const wall = document.createElement('div')
			wall.id = 'waypoint'
			wall.innerHTML = `
				<div>
					<h3>Proof of concept: registration wall</h3>
					<p>This content is behind a registration wall.</p>
					<p>Create a free account, or log in. Gain access to our articles, select newsletters, and some more things.</p>
					<button id="regi-wall-dismiss" style="
						padding: 10px 24px;
						background: #111;
						color: #fff;
						border: none;
						border-radius: 4px;
						font-size: 1rem;
						cursor: pointer;
						align-self: flex-start;
					">Dismiss</button>
				<div>
			`

			main.appendChild(wall)
			main.style.height = '150vh'
			main.style.overflow = 'hidden'

			setTimeout(function(){
				wall.style.top = '50vh'
			}, 99)

			document.getElementById('regi-wall-dismiss').addEventListener('click', () => {
				wall.remove()
			})
		}
	}

	Barrier.init()
}())