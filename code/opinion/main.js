/*


	Modify Featured Image, change classNames to:

		image--wide image image--landscape loaded

*/

(function() {
	const Opinion = {
		init: function() {
			this.isMobile = ((Math.max(document.documentElement.clientWidth, window.innerWidth || 0) > 768) ? 0 : 1)
			this.img = this.getImg()
			this.editMasthead()
			this.editImage()
			this.insertHeader()
			this.insertExplainer()
			this.editReadingHeader()

			if (!this.img) return

			this.srcset = this.getImgSrcset()

			//this.amendReadingHeader()
		},

		editMasthead: function switchMasthead() {
			document.body.classList.remove('masthead-state-1');
			document.body.classList.add('masthead-state-2');
			document.querySelector('.masthead').style.visibility = 'visible';
		},

		searchForSchema: function() {
			this.schema = {}
			const el = document.querySelector('script.schema') || false
			if (el && el.innerText.length > 0) {
				window.schema = {}
				const json = JSON.parse(el.innerText)
				const graph = json['@graph'] || false
				if (graph) {
					graph.forEach(g => {
						const type = g['@type'] || false
						if (type) {
							this.schema[type] = g
						}
					})
				}
				window.schema = this.schema
			}
		},

		insertHeader: function (){

			if (!window.schema.NewsArticle) {
				this.searchForSchema()
			}

			const author = window.schema.NewsArticle.author[0] || false;
			if (author) {

				const article = window.schema.NewsArticle
				const d = new Date( article.datePublished )
				const month = d.toLocaleString('default', { month: 'long' })
				let day = '' + d.getDate()
				if (day.length < 2) {
					day = '0' + day
				}
				const publishDate = [ day, month, d.getFullYear() ].join(' ')

				const div = document.createElement('div')
				div.id = 'opinion-header'

				let html = '';

				if (author.image) {
					html += `<div class='opinion-header-profile'><img class='opinion-profile-image' src="${author.image}"></div>`
				}
				html += `
					<div class='opinion-header-group'>
						<h2 class="opinion-author">By <span>${author.name}</span></h2>
						<p class="opinion-header__headline">${author.description}</p>
						<div class="post-subheader__meta meta">
							<div class="post-subheader__meta-date">${publishDate}</div>
						</div>
					</div>`

				div.innerHTML = html

				let targetEl = null;
				if (this.isMobile) {
					console.log('mobile')
					targetEl = document.querySelector('.post-header__text')
					targetEl.parentNode.insertBefore( div, targetEl.nextSibling)
				} else {
					targetEl = document.querySelector('article.post')
					targetEl.parentNode.insertBefore( div, targetEl )
				}


			}
		},

		insertExplainer: function() {

			const firstTextBlock = document.querySelector('.post-content p')
			const div = document.createElement( 'div' )
			div.className = 'image--right-rail'
			div.id = 'opinion-explainer'
			div.innerHTML = `
				<div class="image__container ">
					<a href=''>
						<h3><span>Ideas</span> Voices from the rest of the world share their perpsectives</h3>
					</a>
				</div>`

			let insertedNode = firstTextBlock.parentNode.insertBefore( div, firstTextBlock )


			console.log('insertExplainer firstTextBlock', firstTextBlock)

		},

		editReadingHeader: function (){

			// add rubric above Hed
			// Below Hed
			// - add Author
			// - Add author image

			if (this.isMobile) {
				return;
			}

			if (!window.schema.NewsArticle) {
				this.searchForSchema()
			}

			const author = window.schema.NewsArticle.author[0] || false;
			if (author) {

				const headlineEl = document.querySelector('.reading-header__headline') || false;
				if (headlineEl) {
					
					const originalRubricEl = document.querySelector('.post-header h5') || false;
					if (originalRubricEl) {
						const rubricEl = document.createElement('h5')
						rubricEl.className = 'section'
						rubricEl.innerHTML = originalRubricEl.innerHTML
						headlineEl.parentNode.insertBefore( rubricEl, headlineEl )
					}

					const authorImageEl = document.createElement('div')
					authorImageEl.innerHTML = `<img class='opinion-profile-image' src="${author.image}">`
					headlineEl.parentNode.insertBefore( authorImageEl, headlineEl.nextSibling)

					const authorEl = document.createElement('h2')
					authorEl.className = 'opinion-author'
					authorEl.innerHTML = `By <span>${author.name}</span>`
					headlineEl.parentNode.insertBefore( authorEl, headlineEl.nextSibling)

					
				}

			}
		},

		getImg: function() {
			const img = document.querySelector('.post-header__image img') || false
			return img
		},

		getImgSrcset: function() {
			const loaded = !!this.img.srcset
			const srcset = loaded ? this.img.srcset : this.img.dataset.srcset
			const imgUrl = srcset.match(/([\w\d\/-]*)-[\d]{1,4}x[\d]{1,4}.(jpg|jpeg|png)\s[\d]+w/)
			let newSrcset = srcset
			if (imgUrl) {
				const path = imgUrl[1]
				const ext = imgUrl[2]
				newSrcset = `
					${path}-1200x1200.${ext} 1200w,
					${path}-900x900.${ext} 900w,
					${path}-640x640.${ext} 640w,
					${path}-320x320.${ext} 320w,
					${path}-160x160.${ext} 160w
				`
			}

			return newSrcset
		},

		editImage: function(){
			const imgContainer = document.querySelector('.post-header__image')

			let wideClassName = 'image--wide image image--landscape';
			if (imgContainer.className.indexOf('loaded') > -1) {
				//wideClassName += ' loaded';
			}
			imgContainer.className = wideClassName;
		}

	}

	Opinion.init()
}())