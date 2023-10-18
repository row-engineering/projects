import cartSVG from '../assets/cart-svg'
import Baubles from '../main'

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
			let flame = "<div class='flame dropcap-accent'><svg><use xlink:href='#flame'></use></svg></div>"
			firstParagraph.insertAdjacentHTML('beforebegin', flame)

		},
		
		alterArticles() {
			let articleContainer = document.querySelector('.archive-content .articles')
			let ratingsContainer = document.createElement('div')
			ratingsContainer.classList.add('rating-container')
			ratingsContainer.insertAdjacentHTML('afterbegin', '<p>Trending now</p>')
			let star = "<div class='star'><svg><use xlink:href='#star'></use></svg></div>"
			let stars = "<div class='stars'>" + star + star + star + star + star + '</div>'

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
			})

			const options = {
				animate: false,
				arrangement: 'minimal',
				skipSides: ['right']
			}
			new Baubles(document.body, options)
		}
	}

	Ecommerce.init()
}())