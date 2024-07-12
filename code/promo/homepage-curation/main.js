const mainCC = document.querySelector('.curated-collection')
if (mainCC) {
	const stubLink = mainCC.querySelector('a[href*="/support-global-journalism"]')

	if (stubLink) {
		const stub = stubLink.parentElement
		let darkMode = document.body.classList.contains('dark-mode')
		stub.classList.add('promo__container')
		let iframeHTML = '<iframe data-src="/wp-content/projects/code/promo/audio-promo.html?location=homepage" height="156" title="Long Reads Audio Articles Promo"></iframe>'
		const startDate = new Date('March 18, 2024 00:00:00');
		const endDate = new Date('April 1, 2024 00:00:00');
		const now = new Date()
		const env = document.querySelector('html').getAttribute('data-env')
		if (now > startDate && now < endDate) {
			let palette = document.querySelector('html').classList
			if (palette.length === 0) {
				let html = document.querySelector('html')
				const observer = new MutationObserver((mutations) => {
					mutations.forEach((mutation) => {
						if (mutation.attributeName === 'class') {
							if (mutation.target.classList.length > 0) {
								if (mutation.target.classList.value.includes('palette')) {
									palette = mutation.target.classList[0]
								}

								if (document.body.classList.value.includes('dark-mode')) {
									darkMode = true
								} else {
									darkMode = false
								}
								let promo_iframe = stub.querySelector('iframe')
								if (promo_iframe.getAttribute('src')) {
									promo_iframe.setAttribute('src', `/wp-content/projects/code/promo/donate-promo.html?location=homepage&palette=${palette}&dark=${darkMode}`)
								} else {
									promo_iframe.setAttribute('data-src', `/wp-content/projects/code/promo/donate-promo.html?location=homepage&palette=${palette}&dark=${darkMode}`)
								}
							}
						}
					});
				});
				const config = { attributes: true, childList: false, subtree: false };
				observer.observe(html, config)
				observer.observe(document.body, config)
			} else {
				palette = palette[0]
			}
			iframeHTML = `<iframe data-src="/wp-content/projects/code/promo/donate-promo.html?location=homepage&palette=${palette}&dark=${darkMode}" height="187" title="Donate Promo"></iframe>`
		}

		stub.innerHTML = `
		<div class="promo unloaded">
			${iframeHTML}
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
						observer.unobserve(el)
					}
				})
			}, options)
			observer.observe(container)
		}

		const iframe = document.querySelector('.promo__container .promo iframe')
		window.addEventListener('message', e => {
			if (e.origin === location.origin) {
				let data
				try {
					data = JSON.parse(e.data);
				} catch (e) {
					return
				}
				if (data && data.height && data.placement) {
					if (iframe && data.placement === 'homepage') {
						iframe.height = `${data.height}px`
					}
				}
			}
		})
	}
}
