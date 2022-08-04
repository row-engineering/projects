(function () {
	const SecureContact = {
		init() {
			this.groupContent()
		},

		groupContent() {
			const pageContent = document.querySelector('.page-content')
			let postContent = [...document.querySelectorAll('.page-content h3, .page-content p, .page-content hr')]
			let i = 1;
			let contactContainer;

			// loop until you reach the first h3 tag
			while (i < postContent.length && postContent[i].tagName !== 'H3') {
				i++
			}

			while (i < postContent.length) {
				if (postContent[i].tagName === 'H3') {
					if (contactContainer) {
						pageContent.appendChild(contactContainer)
					}
					contactContainer = document.createElement('div')
					contactContainer.className = 'contact__container'
					contactContainer.appendChild(postContent[i])
					i++
				} else if (postContent[i].tagName === 'HR') {
					// tag phone number / email
					if (!postContent[i-1].querySelector('a')) {
						let boldText = postContent[i-1].querySelector('strong')
						postContent[i-1].removeChild(boldText)
						let numberContainer = document.createElement('span')
						numberContainer.className = 'contact-number'
						numberContainer.textContent = postContent[i-1].textContent
						postContent[i-1].textContent = ''
						postContent[i-1].appendChild(boldText)
						postContent[i-1].appendChild(numberContainer)
					}
					contactContainer.appendChild(postContent[i])
					i++
					let linksContainer = document.createElement('div')
					linksContainer.className = 'links__container'
					while (postContent[i] && postContent[i].tagName !== 'H3') {
						linksContainer.appendChild(postContent[i])
						var svgWrapper = document.createElement('div');
						svgWrapper.innerHTML = `<svg viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path d="M0.5 3.50005H6H9.5V12.5H0.5V3.50005Z" stroke="black"/>
						<path d="M12.4853 7.86781e-06L6.90851 1.4943L10.991 5.57678L12.4853 7.86781e-06ZM4.35355 8.83884L9.65685 3.53554L8.94975 2.82844L3.64645 8.13174L4.35355 8.83884Z" fill="black"/>
						</svg>`
						var svgShare = svgWrapper.firstChild;
						let link = postContent[i].querySelector('a')
						if (link) {
							link.appendChild(svgShare)
						}
						i++
					}
					contactContainer.appendChild(linksContainer)
				} else {
					contactContainer.appendChild(postContent[i])
					i++
				}
			}
			if (contactContainer) {
				pageContent.appendChild(contactContainer)
			}
		}
	}
	
	SecureContact.init()
}())