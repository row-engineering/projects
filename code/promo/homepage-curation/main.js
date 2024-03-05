const mainCC = document.querySelector('.curated-collection')
if (mainCC) {
	const stubLink = mainCC.querySelector('a[href*="/support-global-journalism"]')

	if (stubLink) {
		const stub = stubLink.parentElement
		let darkMode = document.body.classList.contains('dark-mode')
		if (darkMode) { darkMode = 'false' }
		stub.classList.add('promo__container')

		stub.innerHTML = `
		<div class="promo unloaded">
			<iframe data-src="/wp-content/projects/code/promo/audio-promo.html?location=homepage" height="156" title="Long Reads Audio Articles Promo"></iframe>
		</div>`

		window.dispatchEvent(new Event('insertedHomepagePromo'))

		const container = document.querySelector('.promo')
		if (container) {
			const options = { rootMargin: '0px', threshold: 1 }

			const observer = new IntersectionObserver((entries) => {
				entries.forEach((entry) => {
					if (entry.intersectionRatio === 0) {
						return false
					} else {
						const el = entry.target
						let iframe = el.querySelector('[data-src]')
						const srcset = iframe.dataset.src
						iframe.src = srcset
						iframe.removeAttribute('data-src')
						el.classList.add('loaded')
						el.classList.remove('unloaded')
						this.observer.unobserve(el)
					}
				})
			}, options)
			observer.observe(container)
		}

		const iframe = document.querySelector('.promo__container .promo iframe')
		window.addEventListener('message', e => {
			if (e.origin === location.origin) {
				let data = JSON.parse(e.data);
				if (iframe && data.placement === 'homepage') {
					iframe.height = `${data.height}px`
				}
			}
		})
	}
}
