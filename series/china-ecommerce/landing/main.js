import shuffle from '../../../shared/utils/shuffle'
import svgs from '../assets/svgs'
import Baubles from '../baubles/main'

(function() {

	const Ecommerce = {
		init() {
			this.customHeader()
			this.formatIntro()
			this.alterArticles()
			this.imageBaubles()
		},

		customHeader() {
			this.header = document.querySelector('.archive-header__title')
			if (this.header) {
				this.insertHeaderMarkup()
				this.createHeaderBaubles()
				this.initHeaderBaubles()
				this.createHeaderAnimation()
				this.observeHeader()
			}
		},

		insertHeaderMarkup() {
			this.insertHeaderSpinner()
			// this.insertFixedHeaderMarkup()
		},

		insertHeaderSpinner() {
			const languages = [
				{ key: 'Chinese', val: '中国' },
				{ key: 'Urdu', val: 'چین' },
				{ key: 'Hindi', val: 'चीन' },
				{ key: 'Bengali', val: 'চীন' },
				{ key: 'Sinala', val: 'චීනය' },
				{ key: 'Tamil', val: 'சீனா' },
				{ key: 'Arabic', val: 'الصين' },
				{ key: 'Russian', val: 'Китай' }
			]

			let languagesHTML = ''
			languages.forEach((l, i) => {
				if (i % 3 === 0) {
					const activeClass = i === 0 ? 'class="slide-in"' : ''
					languagesHTML += `<span data-lang="English" ${activeClass}>China</span>`
				}
				languagesHTML += `<span data-lang="${l.key}">${l.val}</span>`
			})

			const textHTML = `
				<svg viewBox="0 0 318 94" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M51.7425 1.4V5.336H42.0465V35H37.6785V5.336H27.9825V1.4H51.7425ZM69.1289 10.52C74.2649 10.52 77.8649 13.784 77.8649 19.928V35H73.6889V20.84C73.6889 16.232 71.1929 14.216 68.0729 14.216C64.8089 14.216 61.8329 16.328 61.8329 21.32V35H57.6569V0.919998H61.8329V13.88H62.1689C63.4649 12.104 65.3849 10.52 69.1289 10.52ZM106.453 22.52C106.453 23 106.405 23.432 106.357 24.008H88.4533C88.6933 28.76 91.4773 32.024 95.9413 32.024C99.0613 32.024 101.413 30.632 102.229 27.992H106.309C105.253 32.744 101.269 35.48 95.9413 35.48C89.1253 35.48 84.2773 30.632 84.2773 23.24C84.2773 15.464 89.2693 10.52 95.7493 10.52C101.557 10.52 106.453 14.504 106.453 22.52ZM95.7493 13.976C91.7173 13.976 88.9333 17.048 88.5013 20.936H102.373C102.325 16.808 99.6373 13.976 95.7493 13.976ZM131.056 35L125.008 11H128.992L133.456 30.152H133.792L138.976 12.728H143.632L148.768 30.152H149.104L153.616 11H157.6L151.456 35H146.56L141.472 17.384H141.136L135.904 35H131.056ZM202.641 35V11H206.433L206.817 14.312H207.153C208.401 12.152 210.081 10.52 214.017 10.52H215.409V14.744C214.689 14.648 214.017 14.648 213.249 14.648C209.073 14.648 206.817 17.912 206.817 22.424V35H202.641ZM220.61 35V0.919998H224.786V35H220.61ZM250.061 0.919998H254.237V35H250.781L250.397 31.592H250.109C248.909 33.272 246.557 35.48 242.381 35.48C235.949 35.48 231.341 30.44 231.341 22.952C231.341 15.32 236.045 10.52 242.381 10.52C246.413 10.52 248.861 12.488 250.061 14.168V0.919998ZM242.909 31.784C247.229 31.784 250.061 28.232 250.061 22.952C250.061 17.768 247.229 14.216 242.909 14.216C238.541 14.216 235.517 17.768 235.517 22.952C235.517 28.232 238.541 31.784 242.909 31.784ZM264.285 0.919998C266.205 0.919998 267.213 2.552 267.213 4.664C267.213 8.504 264.717 11.048 262.653 12.344L261.453 10.904C262.845 9.752 264.045 8.216 264.093 6.44C262.797 6.584 261.501 5.576 261.501 3.8C261.501 2.072 262.701 0.919998 264.285 0.919998ZM279.967 35.48C273.823 35.48 270.799 32.216 270.559 27.704H274.639C274.975 31.016 277.183 32.168 279.967 32.168C282.319 32.168 284.431 31.208 284.431 28.808C284.431 26.168 281.887 25.16 279.487 24.44L277.855 24.008C275.023 23.192 271.327 21.896 271.327 17.384C271.327 13.064 275.118 10.52 279.439 10.52C285.199 10.52 287.839 13.976 288.031 17.384H283.951C283.759 15.272 282.079 13.832 279.487 13.832C277.279 13.832 275.359 14.936 275.359 17.192C275.359 19.496 277.519 20.168 279.871 20.888L281.407 21.368C284.863 22.328 288.463 24.056 288.463 28.712C288.463 33.416 284.575 35.48 279.967 35.48ZM10.1071 83.48C3.96313 83.48 0.939125 80.216 0.699125 75.704H4.77913C5.11513 79.016 7.32313 80.168 10.1071 80.168C12.4591 80.168 14.5711 79.208 14.5711 76.808C14.5711 74.168 12.0271 73.16 9.62713 72.44L7.99513 72.008C5.16313 71.192 1.46713 69.896 1.46713 65.384C1.46713 61.064 5.25912 58.52 9.57913 58.52C15.3391 58.52 17.9791 61.976 18.1711 65.384H14.0911C13.8991 63.272 12.2191 61.832 9.62713 61.832C7.41913 61.832 5.49913 62.936 5.49913 65.192C5.49913 67.496 7.65913 68.168 10.0111 68.888L11.5471 69.368C15.0031 70.328 18.6031 72.056 18.6031 76.712C18.6031 81.416 14.7151 83.48 10.1071 83.48ZM36.6289 58.52C41.7649 58.52 45.3649 61.784 45.3649 67.928V83H41.1889V68.84C41.1889 64.232 38.6929 62.216 35.5729 62.216C32.3089 62.216 29.3329 64.328 29.3329 69.32V83H25.1569V48.92H29.3329V61.88H29.6689C30.9649 60.104 32.8849 58.52 36.6289 58.52ZM104.654 58.52C111.086 58.52 115.694 63.56 115.694 71.048C115.694 78.68 110.99 83.48 104.654 83.48C100.622 83.48 98.1735 81.512 96.9735 79.832V92.6H92.7975V59H96.2535L96.6375 62.408H96.9255C98.1255 60.728 100.478 58.52 104.654 58.52ZM104.126 79.784C108.494 79.784 111.518 76.232 111.518 71.048C111.518 65.768 108.494 62.216 104.126 62.216C99.8055 62.216 96.9735 65.768 96.9735 71.048C96.9735 76.232 99.8055 79.784 104.126 79.784ZM134.107 58.52C140.539 58.52 145.147 63.56 145.147 71.048C145.147 78.68 140.443 83.48 134.107 83.48C130.075 83.48 127.627 81.512 126.427 79.832V92.6H122.251V59H125.707L126.091 62.408H126.379C127.579 60.728 129.931 58.52 134.107 58.52ZM133.579 79.784C137.947 79.784 140.971 76.232 140.971 71.048C140.971 65.768 137.947 62.216 133.579 62.216C129.259 62.216 126.427 65.768 126.427 71.048C126.427 76.232 129.259 79.784 133.579 79.784ZM153.863 55.16C152.327 55.16 151.031 53.912 151.031 52.376C151.031 50.84 152.327 49.64 153.863 49.64C155.351 49.64 156.599 50.84 156.599 52.376C156.599 53.912 155.351 55.16 153.863 55.16ZM151.751 83V59H155.927V83H151.751ZM163.438 83V59H167.23L167.614 61.88H167.95C169.246 60.104 171.166 58.52 174.91 58.52C180.046 58.52 183.646 61.784 183.646 67.928V83H179.47V68.84C179.47 64.232 176.974 62.216 173.854 62.216C170.59 62.216 167.614 64.328 167.614 69.32V83H163.438ZM211.626 59.192C210.81 60.056 209.274 61.256 207.594 62.072C208.554 63.416 209.082 65 209.082 66.776C209.082 71.816 205.194 74.936 200.058 74.936C198.474 74.936 197.034 74.648 195.738 74.12C194.682 74.648 194.154 75.368 194.154 76.28C194.154 77.768 195.45 78.488 197.61 78.488H202.314C207.69 78.488 210.666 81.032 210.666 85.256C210.666 90.344 206.346 93.08 200.25 93.08C193.194 93.08 189.882 89.336 189.402 84.872L193.434 81.464C191.562 80.792 190.314 79.208 190.314 77.096C190.314 74.984 191.754 73.496 193.386 72.632C191.802 71.192 190.89 69.176 190.89 66.776C190.89 62.024 194.49 58.52 199.914 58.52C202.026 58.52 203.898 59.048 205.386 60.008C206.826 59.288 208.362 57.896 209.274 56.696L211.626 59.192ZM200.058 71.72C203.13 71.72 205.05 69.56 205.05 66.776C205.05 63.8 203.13 61.736 200.058 61.736C196.986 61.736 194.922 63.8 194.922 66.776C194.922 69.56 196.986 71.72 200.058 71.72ZM206.634 85.448C206.634 82.664 203.898 81.896 201.882 81.896H197.658L193.578 85.304C194.154 87.56 195.978 89.768 200.25 89.768C203.562 89.768 206.634 88.472 206.634 85.448ZM242.026 83.48C234.73 83.48 230.074 78.152 230.074 71.144C230.074 63.848 235.066 58.52 241.978 58.52C247.306 58.52 251.962 61.544 252.826 67.112H248.602C247.978 64.472 245.578 62.216 241.978 62.216C237.466 62.216 234.298 66.104 234.298 71.144C234.298 75.992 237.226 79.784 242.026 79.784C245.578 79.784 247.786 77.96 248.698 75.176H252.922C252.01 80.216 247.786 83.48 242.026 83.48ZM279.612 79.736H280.236V83H278.316C276.06 83 274.572 82.232 274.044 79.928C272.364 82.088 269.676 83.48 266.124 83.48C261.66 83.48 258.204 81.32 258.204 76.616C258.204 72.104 261.66 69.752 266.364 69.272L273.516 68.6V67.256C273.516 63.992 271.74 61.976 268.523 61.976C265.26 61.976 263.82 63.944 263.34 66.536H259.164C259.644 61.928 263.004 58.52 268.523 58.52C273.9 58.52 277.74 61.544 277.74 67.352V77.768C277.74 79.16 278.364 79.736 279.612 79.736ZM273.516 73.784V71.672L267.708 72.248C264.588 72.536 262.428 73.928 262.428 76.472C262.428 79.16 264.396 80.12 266.7 80.12C269.868 80.12 273.516 78.44 273.516 73.784ZM285.813 83V59H289.605L289.989 62.312H290.325C291.573 60.152 293.253 58.52 297.189 58.52H298.581V62.744C297.861 62.648 297.189 62.648 296.421 62.648C292.245 62.648 289.989 65.912 289.989 70.424V83H285.813ZM313.786 83.48C308.794 83.48 307.642 80.36 307.642 77.576V62.408H302.554V59H304.186C307.018 59 308.026 58.04 308.026 55.448V52.472H311.866V59H317.866V62.408H311.866V77C311.866 78.728 312.538 80.024 314.89 80.024C315.658 80.024 316.522 79.88 317.29 79.64V82.952C316.426 83.192 315.274 83.48 313.786 83.48Z" fill="white"></path><path d="M56.5263 52.8959L55.446 49.3471C55.2029 48.5481 54.4488 48 53.5929 48H48.2666C47.5671 48 47 48.5522 47 49.2333C47 49.9144 47.5671 50.4666 48.2666 50.4666H53.2716C53.2842 50.4666 53.295 50.4749 53.2982 50.4867L54.5047 55.1889C54.5053 55.191 54.5055 55.1933 54.5055 55.1953V55.3549C54.5055 55.3696 54.5176 55.3813 54.5327 55.3813C54.5453 55.3813 54.5561 55.3896 54.5593 55.4014L58.3048 70V70.0155H58.3089L59.8358 74.7569C60.0897 75.5454 60.84 76.0821 61.6887 76.0821H81.2335C81.933 76.0821 82.5001 75.5299 82.5001 74.8488C82.5001 74.1677 81.933 73.6155 81.2335 73.6155H61.8647C61.8521 73.6155 61.8413 73.6072 61.8381 73.5954L60.928 70.0487C60.9238 70.0319 60.9367 70.0155 60.9546 70.0155H81.6497C82.5518 70.0155 83.3377 69.4172 83.5551 68.5648L83.8097 67.5676L86.9365 55.3813C87.2626 54.1303 86.2916 52.915 84.9658 52.915H56.5527C56.5405 52.915 56.5299 52.9073 56.5265 52.8959H56.5263ZM57.1648 55.3813H62.0094L62.6787 60.232H58.4094L57.1648 55.3813ZM60.2867 67.5492L59.0422 62.6985H63.0191L63.6885 67.5492H60.2867ZM69.4907 67.5492H66.2409L65.5715 62.6985H69.4909V67.5492H69.4907ZM69.4907 60.232H65.2311L64.5618 55.3813H69.4907V60.232ZM75.2158 67.5492H72.0238V62.6985H75.8851L75.2158 67.5492ZM76.2255 60.232H72.024V55.3813H76.8951L76.2257 60.232H76.2255ZM81.2033 67.5492H77.768L78.4373 62.6985H82.4478L81.2033 67.5492ZM83.0806 60.232H78.7777L79.4471 55.3813H84.3252L83.0806 60.232Z" fill="white"></path><path d="M65.3705 81.4355C66.3437 80.4879 66.3437 78.9516 65.3705 78.004C64.3973 77.0564 62.8194 77.0564 61.8462 78.004C60.873 78.9516 60.873 80.4879 61.8462 81.4355C62.8194 82.3831 64.3973 82.3831 65.3705 81.4355Z" fill="white"></path><path d="M80.8219 81.4357C81.7951 80.4881 81.7951 78.9518 80.8219 78.0042C79.8487 77.0566 78.2708 77.0566 77.2976 78.0042C76.3243 78.9518 76.3243 80.4881 77.2976 81.4357C78.2708 82.3833 79.8487 82.3833 80.8219 81.4357Z" fill="white"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M178.962 1C188.329 1 195.924 8.59461 195.924 17.9618C195.924 27.329 188.329 34.9236 178.962 34.9236C169.595 34.9236 162 27.329 162 17.9618C162 8.59461 169.595 1 178.962 1ZM179.879 2.95137V9.43506H185.021C183.862 5.94184 182.013 3.49996 179.879 2.95137ZM179.879 11.2688V17.0449H186.283C186.223 14.9805 185.962 13.0276 185.54 11.2688H179.879ZM179.879 18.8787V24.6548H185.54C185.962 22.896 186.223 20.9431 186.283 18.8787H179.879ZM179.879 26.4885V32.9722C182.013 32.4236 183.862 29.9818 185.021 26.4885H179.879ZM178.045 32.9722V26.4885H172.903C174.061 29.9818 175.91 32.4236 178.045 32.9722ZM178.045 24.6548V18.8787H171.641C171.7 20.9431 171.962 22.896 172.383 24.6548H178.045ZM178.045 17.0449V11.2688H172.383C171.962 13.0276 171.7 14.9805 171.641 17.0449H178.045ZM178.045 9.43506V2.95137C175.91 3.49996 174.061 5.94184 172.903 9.43506H178.045ZM165.392 24.6548H170.534C170.119 22.867 169.865 20.9202 169.805 18.8787H163.861C163.985 20.9431 164.523 22.896 165.392 24.6548ZM187.389 24.6548H192.533C193.402 22.896 193.94 20.9431 194.064 18.8787H188.118C188.06 20.9202 187.805 22.867 187.389 24.6548ZM191.46 26.4885H186.89C186.153 28.8296 185.122 30.8146 183.89 32.2693C186.993 31.2012 189.642 29.1505 191.46 26.4885ZM171.036 26.4885H166.465C168.285 29.1489 170.932 31.1996 174.035 32.2693C172.804 30.8146 171.772 28.8296 171.036 26.4885ZM166.465 9.43506H171.036C171.772 7.09402 172.804 5.10903 174.035 3.65429C170.932 4.72243 168.284 6.77312 166.465 9.43506ZM186.89 9.43506H191.46C189.64 6.77465 186.993 4.72396 183.89 3.65429C185.122 5.10903 186.153 7.09402 186.89 9.43506ZM192.533 11.2688H187.389C187.805 13.0566 188.059 15.0034 188.118 17.0449H194.064C193.94 14.9805 193.402 13.0276 192.533 11.2688ZM170.536 11.2688H165.392C164.523 13.0276 163.985 14.9805 163.861 17.0449H169.807C169.865 15.0034 170.12 13.0566 170.536 11.2688Z" fill="white" stroke="white" stroke-width="0.5" stroke-miterlimit="10"></path></svg>
			`

			this.header.innerHTML = `
				<div class="header-spinner">
					<div class="header-spinner__wrapper">
						${languagesHTML}
					</div>
				</div>
				<div class="header-svg">
					${textHTML}
				</div>
			`
		},

		insertFixedHeaderMarkup() {
			window.scrollTo(0,0)
			document.body.scrollTop = 0
			document.documentElement.scrollTop = 0

			document.body.classList.add('scroll-intro')

			const scrollHeaderEls = '<div class="header-spacer"></div>'
			this.header.parentElement.insertAdjacentHTML('beforebegin', scrollHeaderEls)
		},

		createHeaderBaubles() {
			this.header.classList.add('image-baubles')

			const options = {
				arrangement: 'maximal',
				baubleType: 'mixed',
				appear: false,
				innerEl: '*'
			}
			new Baubles(this.header.parentElement, options)
		},

		initHeaderBaubles() {
			const firstScrollCB = () => {
				const baubles = shuffle([...this.header.querySelectorAll('.bauble-wrapper')])
				const timing = Math.floor(500 / baubles.length)
				let i = 0
				const interval = setInterval(() => {
					if (i < baubles.length) {
						baubles[i].classList.add('appear')
						i++
					} else {
						clearInterval(interval)
					}
				}, timing)
			}
			window.addEventListener('firstinteraction', firstScrollCB)
		},

		// initHeaderBaubles() {
		// 	const headerSpacer = document.body.querySelector('.header-spacer')
		// 	const scrollHeight = headerSpacer.clientHeight
		// 	const baubles = shuffle([...this.header.querySelectorAll('.bauble-wrapper')])
		// 	const baubleCount = baubles.length
		// 	const triggerPtDistance = Math.floor(scrollHeight / baubleCount)

		// 	let baublesLoaded = false
		// 	const scrollInCB = () => {
		// 		const top = headerSpacer.getBoundingClientRect().top

		// 		if (!baublesLoaded) {
		// 			const triggerPt = Math.floor(top / (triggerPtDistance * -1))
		// 			for (let i = 0; i < triggerPt; i++ ) {
		// 				if (baubles[i] && !baubles[i].classList.contains('appear')) {
		// 					baubles[i].classList.add('appear')
		// 				}
		// 			}
		// 		}

		// 		console.log(top, scrollHeight)
		// 		if (top <= scrollHeight * -1) {
		// 			baublesLoaded = true
		// 			document.body.classList.remove('scroll-intro')
		// 		} else {
		// 			document.body.classList.add('scroll-intro')
		// 		}
		// 	}
		// 	window.addEventListener('throttledscroll', scrollInCB)
		// },

		createHeaderAnimation() {
			const headerSpinner = document.querySelector('.header-spinner__wrapper')
			if (headerSpinner) {
				const els = headerSpinner.children
				const totalEls = els.length
				this.headerAnimation = () => {
					const activeIdx = [...els].findIndex(el => el.classList.contains('slide-in'))
					if (activeIdx > -1) {
						els[activeIdx].classList.add('slide-out')
						els[activeIdx].classList.remove('slide-in')
						setTimeout(() => {
							els[activeIdx].classList.remove('slide-out')
						}, 200)
					}

					const	nextIdx = activeIdx >= totalEls - 1 ? 0 : activeIdx + 1
					setTimeout(() => {
						els[nextIdx].classList.add('slide-in')
					}, 200)
				}
			}
		},

		observeHeader() {
			if (this.headerAnimation) {
				const animate = entries => {
					entries.forEach(entry => {
						if (entry.isIntersecting) {
							this.headerInterval = setInterval(() => this.headerAnimation(), 1500)
						} else {
							if (this.headerInterval) {
								clearInterval(this.headerInterval)
							}
						}
					})
				}
				const observer = new IntersectionObserver(entries => animate(entries), { threshold: 0.01, rootMargin: '34%' })
				observer.observe(this.header)
			}
		},

		formatIntro() {
			let firstParagraph = document.querySelector('.archive-content__desc p')
			firstParagraph.classList.add('has-drop-cap')
			const dropcap = firstParagraph.textContent[0];
			firstParagraph.textContent = firstParagraph.textContent.slice(1)
			firstParagraph.innerHTML = '<span>' + dropcap + '</span>' + firstParagraph.textContent
			let flame = `<div class='flame dropcap-accent bauble bauble--icon'>${svgs.flame}</div>`
			firstParagraph.insertAdjacentHTML('beforebegin', flame)
		},

		alterArticles() {
			let articleContainer = document.querySelector('.archive-content .articles')
			let ratingsContainer = document.createElement('div')
			ratingsContainer.classList.add('rating-container')
			ratingsContainer.insertAdjacentHTML('afterbegin', '<p>Trending now</p>')
			let star = `<div class='star'>${svgs.star}</div>`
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
				cartContainer.insertAdjacentHTML('afterbegin', svgs.cart)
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
				arrangement: 'minimal',
				skipSides: ['right']
			}
			new Baubles(document.body, options)
		}
	}

	Ecommerce.init()
}())