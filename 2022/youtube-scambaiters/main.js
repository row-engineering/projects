// https://restofworld.org/2023/youtube-scam-call-vigilantes/

(function () {
	const YTScambait = {
		init() {
			this.animating = true

			this.belowDek()
			this.addDividers()
			// this.addSmoke()
			// this.listenForOOV()
		},

		belowDek() {
			const dek = document.querySelector('.post-header__text__dek')
			const subheader = document.querySelector('.post-subheader')
			if (dek && subheader) {
				subheader.insertAdjacentElement('afterbegin', dek)
			}
		},

		addDividers() {
			const dividers = document.querySelectorAll('hr, .chapter_break')
			dividers.forEach(d => {
				d.outerHTML = `
					<span class="chapter_break">
						<img src="/wp-content/projects/2022/youtube-scambaiters/assets/string.png">
					</span>
				`
			})
		}

		// addSmoke() {
		// 	const ftImg = document.querySelector('.post-header__image')
		// 	if (ftImg) {
		// 		const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
		// 		const path = `${base}/wp-content/projects/2022/youtube-scambaiters/assets`
		// 		const smokeImgs = `
		// 			<div class="smoke-bomb animate">
		// 				<img src="${path}/smoke1-sm.png" srcset="${path}/smoke1.png 2000w, ${path}/smoke1-sm.png 1000w" sizes="100vw" style="--i: 1;">
		// 				<img src="${path}/smoke2-sm.png" srcset="${path}/smoke2.png 2000w, ${path}/smoke2-sm.png 1000w" sizes="100vw" style="--i: 2;">
		// 				<img src="${path}/smoke3-sm.png" srcset="${path}/smoke3.png 2000w, ${path}/smoke3-sm.png 1000w" sizes="100vw" style="--i: 3;">
		// 				<img src="${path}/smoke5-sm.png" srcset="${path}/smoke5.png 2000w, ${path}/smoke5-sm.png 1000w" sizes="100vw" style="--i: 4;">
		// 				<img src="${path}/smoke1-sm.png" srcset="${path}/smoke1.png 2000w, ${path}/smoke1-sm.png 1000w" sizes="100vw" style="--i: 8;">
		// 				<img src="${path}/smoke2-sm.png" srcset="${path}/smoke2.png 2000w, ${path}/smoke2-sm.png 1000w" sizes="100vw" style="--i: 7;">
		// 				<img src="${path}/smoke3-sm.png" srcset="${path}/smoke3.png 2000w, ${path}/smoke3-sm.png 1000w" sizes="100vw" style="--i: 6;">
		// 				<img src="${path}/smoke5-sm.png" srcset="${path}/smoke5.png 2000w, ${path}/smoke5-sm.png 1000w" sizes="100vw" style="--i: 5;">
		// 			</div>
		// 		`
		// 		ftImg.insertAdjacentHTML('afterend', smokeImgs)
		// 	}
		// },

		// listenForOOV() {
		// 	const smoke = document.querySelector('.smoke-bomb')
		// 	if (smoke) {
		// 		window.addEventListener('throttledscroll', () => {
		// 			const inView = r.inView(smoke)
		// 			if (inView && !this.animating) {
		// 				smoke.classList.add('animate')
		// 				this.animating = true
		// 			} else if (this.animating && !inView) {
		// 				smoke.classList.remove('animate')
		// 				this.animating = false
		// 			}
		// 		})

		// 		window.addEventListener('visibilitychange', () => {
		// 			document.hidden ? smoke.classList.remove('animate') : smoke.classList.add('animate')
		// 		})
		// 	}
		// }
	}

	YTScambait.init()
}())