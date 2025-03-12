const mainCC = document.querySelector('.curated-collection')
if (mainCC) {
	const stubLink = mainCC.querySelector('a[href*="/support-global-journalism"]')
	const currentScript = document.currentScript
	const scriptUrl = new URL(currentScript.src)
	const version = scriptUrl.searchParams.get('ver')
	let iframe = 'light-promo'
	switch(version) {
		case 'bright':
			iframe = 'bright-promo'
			break;
		case 'white':
			iframe = 'light-promo'
			break;
		case 'image':
			iframe = 'new-palette'
	}
	
	const iframeBase = `/wp-content/projects/code/promo/homepage-donate-promo/${iframe}.html?1`
	if (stubLink) {
		const stub = stubLink.parentElement
		let darkMode = document.body.classList.contains('dark-mode')
		stub.classList.add('promo__container')
		let palette = ''
		for (const className of document.querySelector('html').classList) {
			if (className.includes('palette') || className.includes('brand-new')) {
				palette = className
				break
			}
		}

		let html = document.querySelector('html')
		const observer = new MutationObserver((mutations) => {
			mutations.forEach((mutation) => {
				if (mutation.attributeName === 'class') {
					if (mutation.target.classList.length > 0) {
						let tempPalette = ''
						for (const className of document.querySelector('html').classList) {
							if (className.includes('palette') || className.includes('brand-new')) {
								tempPalette = className
								break
							}
						}

						let tempDarkMode = false
						if (document.body.classList.value.includes('dark-mode')) {
							tempDarkMode = true
						}

						if (tempPalette !== palette || darkMode !== tempDarkMode) {
							palette = tempPalette
							darkMode = tempDarkMode
							let promo_iframe = stub.querySelector('iframe')
							if (promo_iframe.getAttribute('src')) {
								promo_iframe.setAttribute('src', `${iframeBase}?location=homepage&palette=${palette}&dark=${darkMode}&cache=4`)
							} else {
								promo_iframe.setAttribute('data-src', `${iframeBase}?location=homepage&palette=${palette}&dark=${darkMode}&cache=4`)
							}
						}
					}
				}
			});
		});
		const config = { attributes: true, childList: false, subtree: false };
		observer.observe(html, config)
		observer.observe(document.body, config)

		let iframeHTML = `<iframe data-src="${iframeBase}?location=homepage&palette=${palette}&dark=${darkMode}&cache=4" height="187" title="Donate Promo"></iframe>`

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
						if (iframe) {
							const src = iframe.dataset.src
							if (src) {
								iframe.src = src
								iframe.removeAttribute('data-src')
								el.classList.add('loaded')
								el.classList.remove('unloaded')
								observer.unobserve(el)
							}
						}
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
