(function() {
	const TSMC = {
		init() {
			this.images = document.querySelectorAll('.image.svg-image')
			this.insertSVGs()
		},

		insertSVGs() {
			this.images.forEach(figure => {
				const indexMatch = figure.className.match(/\bsvg\-image\-([\d]+)\b/)
				if (indexMatch) {
					const img = figure.querySelector('img')
					const loaded = !img.dataset.src
					const dataAttr = loaded ? '' : 'data-'
					
					const imgWrapper = figure.querySelector('.image__wrapper')
					const imgHTML = `
						<picture>
							<source media="(orientation: landscape), (min-height: 900px)" ${dataAttr}srcset="${_row.cdn}/wp-content/projects/2024/tsmc-svgs/assets/tsmc-${indexMatch[1]}-landscape.svg">
							<source ${dataAttr}srcset="${_row.cdn}/wp-content/projects/2024/tsmc-svgs/assets/tsmc-${indexMatch[1]}-portrait.svg">
							<img ${dataAttr}src="${loaded ? img.src : img.dataset.src}" sizes="${img.sizes}">
						</picture>
					`
					imgWrapper.innerHTML = imgHTML
				}
			})
		}
	}

	TSMC.init()
})()