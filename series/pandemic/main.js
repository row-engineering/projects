(function pandemicSeriesPage() {
	const header = document.querySelector('.archive-header')
	const hed = document.querySelector('.archive-header__title')
	const dek = document.querySelector('.archive-content__desc').firstChild || false
	const hDek = dek ? `<h2 class='archive-header__dek'>${dek.innerText}</h2>` : false

	header && 
	hed &&
	dek && 
	hDek &&
	header.insertAdjacentElement('afterbegin', document.createElement('div')) &&
	header.children[0].appendChild(hed.cloneNode(true)) &&
	header.children[0].insertAdjacentHTML('beforeend', hDek) || true &&
	header.children[0].classList.add('archive-header__container') || true &&
	hed.remove() || true && 
	dek.parentElement.remove()
})();