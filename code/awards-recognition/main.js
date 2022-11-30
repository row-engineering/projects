(function () {
	const Awards = {
		init() {
			document.body.classList.add('awards')
			// disable dark mode since it's already dark mode
			document.body.classList.add('shadow-ban')
			this.alterHeader()
			this.getIntro()
			this.formatAwards()
		},

		alterHeader() {
			const header = document.querySelector('.page-heading h1')
			header.innerHTML = header.innerHTML.replace('&amp;', '<span>&</span>')
			if (!CSS.supports('text-align-last', 'right')) {
				header.innerHTML = header.innerHTML.replace('Recognition', '<span>Recognition</span>')
				const recognitionText = document.querySelector('.page-heading__title span:last-of-type')
				const indentation = document.querySelector('.page-heading__title').offsetWidth - recognitionText.offsetWidth
				if (indentation > 5) recognitionText.style.marginLeft = indentation + 'px';
			}
		},

		getIntro() {
			const section = document.createElement('div')
			section.className = 'awards__intro'
			let el = document.querySelector('.page-content > * ')
			if (el && el.tagName !== 'HR' && el.nextElementSibling) {
				let next = el.nextElementSibling
				section.append(el)
				el = next
			}
			if (el && el.tagName === 'HR') el.remove()
			document.querySelector('.page-content').prepend(section)
		},

		formatAwards() { // wrap award heading in h5 tag
			const awards = document.querySelectorAll('.page-content > h3 + ul > li')
			awards.forEach(award => {
				const h5 = document.createElement('H5');
				award.childNodes[0].after(h5);
				h5.appendChild(award.childNodes[0]);
			})
		}
	}
	
	Awards.init()
}())