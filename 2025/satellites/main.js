(function () {
	const Satellites = {
		init() {
			this.replaceChapterBreaks()
		},

		replaceChapterBreaks() {
			const dividers = document.querySelectorAll('hr, .chapter_break')
			dividers.forEach(d => {
				// replace WP default HRs, in case the article JS hasn't yet
				const chapterBreak = document.createElement('span')
				chapterBreak.className = 'chapter_break'
				chapterBreak.innerHTML = '<span class="circle"></span>'
				d.parentNode.replaceChild(chapterBreak, d)
			})
		},
	}

	if (document.readyState !== 'loading') {
		Satellites.init()
	} else {
		window.addEventListener('DOMContentLoaded', () => Satellites.init())
	}
}())