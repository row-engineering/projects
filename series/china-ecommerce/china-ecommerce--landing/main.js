(function() {

	const Ecommerce = {
		init() {
			this.formatIntro()
			this.alterArticles()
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
			let stars = document.createElement('div')
			stars.classList.add('stars')
			ratingsContainer.insertAdjacentElement('beforeend', stars);
			articleContainer.insertAdjacentElement('afterbegin', ratingsContainer)
			
			const articles = document.querySelectorAll('.archive-content .article')
			articles.forEach((article, idx) => {
				const info = article.querySelector('.article-info')
				let checkout = document.createElement('div')
				checkout.classList.add('checkout')
				let cart = document.createElement('div')
				let cartContainer = document.createElement('div')
				cart.classList.add('cart')
				cartContainer.classList.add('cartContainer')
				cartContainer.insertAdjacentElement('afterbegin', cart)
				let rating = document.createElement('div')
				rating.classList.add('stars')
				checkout.insertAdjacentElement('afterbegin', cartContainer)
				checkout.insertAdjacentElement('afterbegin', rating)
				info.insertAdjacentElement('beforeend', checkout)

				let link = article.querySelector('.article-link')
				let h3 = document.createElement('h3')
				h3.textContent = '0' + (parseInt(idx) + 1)
				link.insertAdjacentElement('beforebegin', h3)
			})
		}
	}

	Ecommerce.init()
}())