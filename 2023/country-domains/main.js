(function () {
	const CountryDomains = {
		init() {
			document.body.classList.add('country-domain')
			this.headersHTMLObject = []
			this.headersText = []
			this.insertHeader()
			this.animateHeadingText()
		},

		insertHeader() {
			let title = document.querySelector('.post-header__text__title')
			const container = document.createElement('div')
			container.className = 'featured-animation'
			title.insertAdjacentElement('afterend', container)
			// add search box
			const searchBox = document.createElement('div')
			searchBox.className = 'search-header'
			searchBox.innerHTML = `	<svg xmlns=;http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
									<path fill-rule="evenodd" clip-rule="evenodd" d="M14.2332 12.9068L21.1924 19.866L19.866 21.1924L12.9068 14.2332C11.5495 15.3045 9.83536 15.9439 7.97193 15.9439C3.56915 15.9439 0 12.3747 0 7.97193C0 3.56915 3.56915 0 7.97193 0C12.3747 0 15.9439 3.56915 15.9439 7.97193C15.9439 9.83536 15.3045 11.5495 14.2332 12.9068ZM7.97193 14.0681C11.3388 14.0681 14.0681 11.3388 14.0681 7.97193C14.0681 4.6051 11.3388 1.87575 7.97193 1.87575C4.6051 1.87575 1.87575 4.6051 1.87575 7.97193C1.87575 11.3388 4.6051 14.0681 7.97193 14.0681Z"/>
									</svg>
									<h2 class="wp-block-heading">restofworld<strong></strong></h2>
									`
			//add buttons decoration
			const buttons = document.createElement('div')
			buttons.className = 'buttons-container'
			const buttonLeft = document.createElement('div')
			buttonLeft.className = 'buttons-left'
			buttons.appendChild(buttonLeft)
			const buttonCenter = document.createElement('div')
			buttonCenter.className = 'buttons-center'
			buttons.appendChild(buttonCenter)
			const buttonRight = document.createElement('div')
			buttonRight.className = 'buttons-right'
			buttons.appendChild(buttonRight)

			container.appendChild(buttons)
			container.appendChild(searchBox)
		},

		animateHeadingText() {
			let headers = document.querySelectorAll('.post-content h2')
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const headerText = entry.target
					if (entry.isIntersecting) {
						let idx = this.headersHTMLObject.indexOf(headerText)
						addTypeEffect(this.headersHTMLObject[idx], this.headersText[idx])
						observer.unobserve(entry.target)

					}
				})
			}, { threshold: 0, rootMargin: '0px' })

			headers.forEach((header) => {
				addBrowserStyling(header)
				this.headersText.push(header.textContent)
				header.innerHTML = 'restofworld<strong></strong>'
				let boldedURL = header.querySelector('strong')
				console.log(boldedURL)
				this.headersHTMLObject.push(boldedURL)
				observer.observe(boldedURL)
			})

			// animate article header with repeating typing effect
			let domains = ['.io', '.ai', '.gg', '.tv', '.dj', '.fm', '.ly', '.it', '.me', '.vc']
			let typingHeader = document.querySelector('.featured-animation .search-header h2 strong')
			addTypeEffect(typingHeader, domains, true)
			function addTypeEffect(htmlObject, headerText, isFeatured = false) {
				let x = 0
				let domainsArray = []
				if (isFeatured) {
					domainsArray = headerText
					headerText = headerText[x]
				}

				let i = 0
				let reverse = false
				let setUpdate = setInterval(function () {
					if (reverse) {
						htmlObject.innerHTML = headerText.slice(0, i);
						i = i - 1
						if (i <= 0) {
							x += 1
							i = 0
							reverse = false
							if (x < domainsArray.length) {
								headerText = domainsArray[x]
							} else {
								x = 0
								headerText = domainsArray[x]
							}
						}
					} else if (i > headerText.length) {
						if (isFeatured) {
							reverse = true
							i = i - 1
						} else {
							htmlObject.classList.add('complete')
							clearInterval(setUpdate)
						}
					} else {
						htmlObject.innerHTML = headerText.slice(0, i);
						i += 1
					}
				}, 200)
			}

			function addBrowserStyling(header) {
				const container = document.createElement('div')
				container.className = 'domain-country-heading'
				header.insertAdjacentElement('beforebegin', container)

				// add search box
				const searchBox = document.createElement('div')
				searchBox.className = 'search-header'
				searchBox.innerHTML = `	<svg xmlns=;http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none">
										<path fill-rule="evenodd" clip-rule="evenodd" d="M14.2332 12.9068L21.1924 19.866L19.866 21.1924L12.9068 14.2332C11.5495 15.3045 9.83536 15.9439 7.97193 15.9439C3.56915 15.9439 0 12.3747 0 7.97193C0 3.56915 3.56915 0 7.97193 0C12.3747 0 15.9439 3.56915 15.9439 7.97193C15.9439 9.83536 15.3045 11.5495 14.2332 12.9068ZM7.97193 14.0681C11.3388 14.0681 14.0681 11.3388 14.0681 7.97193C14.0681 4.6051 11.3388 1.87575 7.97193 1.87575C4.6051 1.87575 1.87575 4.6051 1.87575 7.97193C1.87575 11.3388 4.6051 14.0681 7.97193 14.0681Z"/>
										</svg>`

				//add buttons decoration
				const buttons = document.createElement('div')
				buttons.className = 'buttons-container'
				const buttonLeft = document.createElement('div')
				buttonLeft.className = 'buttons-left'
				buttons.appendChild(buttonLeft)
				const buttonCenter = document.createElement('div')
				buttonCenter.className = 'buttons-center'
				buttons.appendChild(buttonCenter)
				const buttonRight = document.createElement('div')
				buttonRight.className = 'buttons-right'
				buttons.appendChild(buttonRight)

				container.appendChild(buttons)
				container.appendChild(searchBox)
				searchBox.appendChild(header)
			}
		},
	}

	CountryDomains.init()
}())