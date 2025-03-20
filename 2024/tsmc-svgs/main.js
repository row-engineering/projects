import Annotations from './annotations'

(function() {
	const TSMC = {
		init() {
			this.images = document.querySelectorAll('.image.svg-image')
			this.insertSVGs()
			this.addFadeInObserver()
		},

		insertSVGs() {
			this.images.forEach(figure => {
				const indexMatch = figure.className.match(/\bsvg\-image\-([\d]+)\b/)
				if (indexMatch) {
					const index = parseInt(indexMatch[1])
					const img = figure.querySelector('img')
					const imgWrapper = figure.querySelector('.image__wrapper')
					const imgHTML = `
						<img
							src="${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-1000.jpg"
							srcset="${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-2000.jpg 2000w, ${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-1000.jpg 1000w"
							sizes="${img.sizes}" alt="${img.alt}"
						>
						${Annotations[index - 1]}
					`
					imgWrapper.innerHTML = imgHTML

					// if (figure.classList.contains('svg-image-fade')) {
					// 	figure.style = `
					// 		--url: url(${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-annotations.svg);
					// 	`
					// }

					// const imgHTML = `
					// 	<picture>
					// 		<source media="(orientation: landscape), (min-height: 900px)" srcset="${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-landscape.${ext}">
					// 		<source srcset="${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-portrait.${ext}">
					// 		<img src="${img.src}" sizes="${img.sizes}" alt="${img.alt}">
					// 	</picture>
					// `
					// imgWrapper.innerHTML = imgHTML

					// if (figure.classList.contains('svg-image-fade')) {
					// 	figure.style = `
					// 		--urlPortrait: url(${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-annotations-portrait.svg);
					// 		--urlLandscape: url(${_row.fastlyCDN}/projects/2024/tsmc-svgs/assets/tsmc-${index}-annotations-landscape.svg);
					// 	`
					// }
				}
			})
		},

		addFadeInObserver() {
			const fadein = function(entries) {
        entries.forEach((entry) => {
					const el = entry.target
          entry.isIntersecting ? el.classList.remove('invisible') : el.classList.add('invisible')
        })
      }
      const observer = new IntersectionObserver((entries) => fadein(entries), { threshold: .5, rootMargin: '0px 0px' })

			this.images.forEach(img => {
				if (img.classList.contains('svg-image-fade')) {
					img.classList.add('invisible')
					observer.observe(img)
				}
			})
		}
	}

	TSMC.init()
})()