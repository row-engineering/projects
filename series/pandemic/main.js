// https://restofworld.org/series/year-of-the-pandemic/

(function pandemicSeriesPage() {
	const header = document.querySelector('.archive-header')
	const hed = document.querySelector('.archive-header__title')

	header && 
	hed &&
	header.insertAdjacentElement('afterbegin', document.createElement('div')) &&
	header.children[0].appendChild(hed.cloneNode(true)) &&
	header.children[0].classList.add('archive-header__container') || true &&
	hed.remove()
})();