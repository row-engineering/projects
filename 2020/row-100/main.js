(function() {
	const RoW100 = {
		init() {
			this.stories = document.querySelectorAll('.row-100__list > li > a')
			this.stats = window.stats

			if (!this.stories) return

			this.formatStories()
			this.placeStats()
		},

		formatStories() {
			this.stories.forEach(story => {
				const parts = story.innerText.split(/[\[|\]]/)
				const hed = parts[0]
				const country = parts[1] ? parts[1] : ''
				story.innerHTML = `
					<span class="row-100__list-hed">${hed}</span>
					<span class="row-100__list-country meta">${country}</span>
				`
			})
		},

		placeStats() {
			if (!this.stats) return

			const totalGroups = stats.length
			const totalStories = this.stories.length
			const interval = Math.floor(totalStories/(totalGroups + 1))

			let idx = interval - 1
			stats.forEach(group => {
				let statsHTML = ''
				group.forEach(stat => {
					const num = stat.stat
					const desc = stat.desc
					statsHTML += `
					<span class="stat">
						<span class="num">${num}</span>
						${desc}
					</span>
					`
				})

				// &#x1f4af; ==> 💯
				const precedingStory = this.stories[idx]
				const html = `
				<div class="row-100__stat">
					<div class="meta-header">
						<span class="meta-header__text">Rest of World at <span class="stat-moji">&#x1f4af;</span></span>
						<span class="meta-header__rule"></span>
					</div>
					${statsHTML}
				</div>
				`
				precedingStory.parentElement.insertAdjacentHTML('afterend', html)

				idx += interval
			})
		}
	}

	RoW100.init()
}())