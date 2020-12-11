/*


	Modify Featured Image, change classNames to:

		image--wide image image--landscape loaded

*/

(function() {
	const BTBT = {
		init: function() {
			this.switchMasthead()
			this.img = this.getImg()
			this.insertHeaderTreatment()
			this.insertExplainer()
			if (!this.img) return

			this.srcset = this.getImgSrcset()

			this.amendImage()
			this.amendReadingHeader()
		},

		switchMasthead: function switchMasthead() {
			document.body.classList.remove('masthead-state-1');
			document.body.classList.add('masthead-state-2');
			document.querySelector('.masthead').style.visibility = 'visible';
		},

		insertHeaderTreatment: function (){

			const div = document.createElement('div')
			div.id = 'opinion-header'
			div.className = 'reading-header-x'
			div.innerHTML = `
				<div id="qa-image" class="qa-image"><img src="https://149346090.v2.pressablecdn.com/wp-content/uploads/2020/09/Velez-transparent2.png" srcset="
					com/wp-content/uploads/2020/09/Velez-transparent2-1200x1200.png 1200w,
					com/wp-content/uploads/2020/09/Velez-transparent2-900x900.png 900w,
					com/wp-content/uploads/2020/09/Velez-transparent2-640x640.png 640w,
					com/wp-content/uploads/2020/09/Velez-transparent2-320x320.png 320w,
					com/wp-content/uploads/2020/09/Velez-transparent2-160x160.png 160w
					" sizes="(min-width: 992px) 120px, 0px"></div>
				<h2 class="reading-header__headline">The man behind Latin America’s “anti-bank”</h2>
				<div class="reading-header__sharing">
					<h5 class="reading-header__sharing-header">Share this story</h5>
				</div>`

			const articleEl = document.querySelector('article.post')
			articleEl.parentNode.insertBefore( div, articleEl )
		},

		insertExplainer: function() {

			const firstTextBlock = document.querySelector('.post-content p')
			const div = document.createElement( 'div' )
			div.className = 'image--right-rail image image--portrait'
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

		amendImage: function(){
			const imgContainer = document.querySelector('.post-header__image')

			let wideClassName = 'image--wide image image--landscape';
			if (imgContainer.className.indexOf('loaded') > -1) {
				//wideClassName += ' loaded';
			}
			imgContainer.className = wideClassName;

			// const loaded = !!this.img.srcset
			// if (loaded) {
			// 	this.img.srcset = this.srcset
			// } else {
			// 	this.img.dataset.srcset = this.srcset
			// }
			// this.img.sizes = '(max-width: 480px) 100vw, 450px'
			// imgContainer.style.display = 'block'
		},

		amendReadingHeader: function(){
			const readingHeader = document.querySelector('div.reading-header h2') || false
			if (readingHeader) {

				const subHeaderEl = document.querySelector('article .post-subheader') || false
				if (subHeaderEl) {
					const postAuthorEl = subHeaderEl.querySelector('.post-subheader__byline')

					// readingHeader.parentNode.insertBefore(postAuthorEl, readingHeader.nextSibling)

					//const postSubHeader = subHeaderEl.querySelector('.post-subheader__meta meta').outerHTML || ''
					// let postAuthorBio = ''
					

					let postMetaEl= document.querySelector('.post-subheader__meta')
					if (postMetaEl) {
						readingHeader.parentNode.insertBefore(postMetaEl, readingHeader.nextSibling)
					} else {
						console.log('postMetaEl', postMetaEl)
					}

					if (postAuthorEl) {
						let postAuthorBioEl = document.querySelector('.post-footer__authors__author')
						if (postAuthorBioEl) {
						readingHeader.parentNode.insertBefore(postAuthorBioEl, readingHeader.nextSibling)
						} else {
							console.log('postAuthorBioEl', postAuthorBioEl)
						}
					}

					console.log('subHeaderEl', subHeaderEl)
					readingHeader.innerHTML = postAuthorEl.innerHTML
					

				}

				const headerImg = document.querySelector('figure.post-header__image img') || false
				if (headerImg) {

					let imgUrl = ''
					const interval = window.setInterval(function() {
						try {
							imgUrl = window.schema.NewsArticle.image.url
							clearInterval(interval)
							BTBT.addImage(readingHeader, imgUrl)
						} catch(e) {}
					}, 300)
				}
			}
		},

		addImage: function(el, imgUrl) {
			const div = document.createElement( 'div' )
			div.id = 'btbt-image'
			div.className = 'btbt-image'
			div.innerHTML = `<img src="${imgUrl}" srcset="${this.srcset}" sizes="(min-width: 992px) 120px, 0px"/>`

			el.parentNode.insertBefore( div, el )
		}
	}

	BTBT.init()
}())