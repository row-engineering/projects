import cartSVG from '../assets/cart-svg'
import ChinaECommerce from '../main'

(function() {

	const Ecommerce = {
		init() {
			this.formatIntro()
			this.alterArticles()
			this.imageBaubles()
		},

		formatIntro() {
			let firstParagraph = document.querySelector('.archive-content__desc p')
			firstParagraph.classList.add('has-drop-cap')
			const dropcap = firstParagraph.textContent[0];
			firstParagraph.textContent = firstParagraph.textContent.slice(1)
			firstParagraph.innerHTML = '<span>' + dropcap + '</span>' + firstParagraph.textContent
		},
		
		alterArticles() {
			let articleContainer = document.querySelector('.archive-content .articles')
			let ratingsContainer = document.createElement('div')
			ratingsContainer.classList.add('rating-container')
			ratingsContainer.insertAdjacentHTML('afterbegin', '<p>Trending now</p>')
			const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
			const imgPath = `${base}/wp-content/projects/series/china-ecommerce/assets/stars.png`
			let stars = 
			`<figure class="image unloaded preload stars">
			<div class="image__container">
				<div class="image__wrapper">
					<img data-src="${imgPath}"/>
				</div>
			</div>
		</figure>`

			ratingsContainer.insertAdjacentHTML('beforeend', stars);
			articleContainer.insertAdjacentElement('afterbegin', ratingsContainer)
			
			const articles = document.querySelectorAll('.archive-content .article')
			articles.forEach((article, idx) => {
				const info = article.querySelector('.article-info')
				let checkout = document.createElement('div')
				checkout.classList.add('checkout')
				let cartContainer = document.createElement('div')
				cartContainer.classList.add('cartContainer')
				cartContainer.insertAdjacentHTML('afterbegin', cartSVG)
				checkout.insertAdjacentElement('afterbegin', cartContainer)
				checkout.insertAdjacentHTML('afterbegin', stars)
				info.insertAdjacentElement('beforeend', checkout)

				let link = article.querySelector('.article-link')
				let h3 = document.createElement('h3')
				h3.textContent = '0' + (parseInt(idx) + 1)
				link.insertAdjacentElement('beforebegin', h3)
			})

			articleContainer.insertAdjacentHTML('afterend', '<div class="post-footer"><div class="post-footer__contributors"><p><strong>Editing by</strong> Michael Zelenko and Victoria Turk</p><p><strong>Reporting and Research by</strong> Names go here</p><p><strong>Copy editing by</strong> Mithila Phadka</p><p><strong>Development by</strong> Anna Rasshivkina and Lily Lou</p><p><strong>Visual editing by</strong> Cengiz Yar</p><p><strong>Design by</strong> Joanne Lee </p></div></div>')
		},

		imageBaubles() {
			const articleImages = document.querySelectorAll('.article-image')
			articleImages.forEach((image) => {
				image.classList.add('image-baubles')
				ChinaECommerce.imageBaubles(image.parentElement, false)

			})
		}
	}

	Ecommerce.init()
}())