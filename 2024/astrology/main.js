import loadScript from '../../shared/utils/load-script'

(function () {
	const Astrology = {
		cards: ['death', 'emperor', 'empress', 'fool', 'hanged-man', 'hermit', 'magician', 'moon', 'strength', 'sun', 'temperance', 'wheel-of-fortune'],

		loadScript() {
			loadScript('gsap/minified/gsap.min.js', () => this.init())
		},

		init() {
			this.initHeader()

			document.body.classList.add('astrology')
		},

		initHeader() {
			this.insertHeaderImages()
			this.initHeaderAnimation()
			this.pauseOutOfView()
		},

		insertHeaderImages() {
			const base = _row.env === 'prod' ? 'https://149346090.v2.pressablecdn.com' : ''
			const path = `${base}/wp-content/projects/2024/astrology/assets`

			const headerImg = document.querySelector('.post-header__image .image__wrapper')
			headerImg.innerHTML = ''
			
			this.cards.forEach(card => {
				const cardHTML = `
					<div class="astrology-card">
						<div class="astrology-card__img astrology-card__img--front" style="--img: url(${path}/${card}.jpg)"></div>
						<div class="astrology-card__img astrology-card__img--back" style="--img: url(${path}/tarot-card-back.jpg)"></div>
					</div>`
				headerImg.insertAdjacentHTML('beforeend', cardHTML)
			})
		},

		initHeaderAnimation() {
			const mm = gsap.matchMedia()

			this.animation = mm.add(
				{
					isDesktop: '(min-width: 768px)',
					isMobile: '(max-width: 768px)',
				},
				(context) => {
					let { isDesktop } = context.conditions

					const image = document.querySelector('.astrology-card__img')
					const cardList = gsap.utils.toArray('.astrology-card')
					const count = cardList.length
					const sliceAngle = (2 * Math.PI) / count

					// distance from the image center to the screen center.
					const radius1 = 50 + image.clientHeight / 2
					const radius2 = isDesktop ? 300 - radius1 : 210 - radius1

					gsap
						.timeline()
						.from(cardList, {
							y: window.innerHeight / 2 + image.clientHeight * 1.5,
							rotateX: -180,
							stagger: 0.1,
							duration: 0.5,
							opacity: 0.8,
							scale: 3,
						})
						.set(cardList, {
							transformOrigin: `center ${radius1 + image.clientHeight / 2}px`,
						})
						.to(cardList, {
							y: -radius1,
							duration: 0.5,
							ease: 'power1.out',
						})
						.to(
							cardList,
							{
								rotation: (index) => {
									return (index * 360) / count;
								},
								rotateY: 15,
								duration: 1,
								ease: 'power1.out',
							},
							'<'
						)
						.to(cardList, {
							// expand the radius
							x: (index) => {
								return Math.round(
									radius2 * Math.cos(sliceAngle * index - Math.PI / 4)
								);
							},
							y: (index) => {
								return (
									Math.round(radius2 * Math.sin(sliceAngle * index - Math.PI / 4)) -
									radius1
								);
							},
							rotation: (index) => {
								return (index + 1) * (360 / count);
							},
						})
						.to(
							cardList,
							{
								rotateY: 0,
								opacity: 1,
								duration: 1,
							},
							'<'
						)
						.from(
							'.post-header__text',
							{
								opacity: 0,
								filter: 'blur(60px)',
								duration: 1,
							},
							'<'
						)
						.to(cardList, {
							repeat: -1,
							duration: 2,
							onRepeat: () => {
								gsap.to(cardList[Math.floor(Math.random() * count)], {
									rotateY: '+=180',
								});
							},
						})
						.to(
							'.post-header__image .image__wrapper',
							{
								rotation: 360,
								duration: 20,
								repeat: -1,
								ease: 'none',
							},
							'<-=2'
						);

					return () => {}
				}
			)

			window.animation = this.animation
		},

		pauseOutOfView() {
			const headerImg = document.querySelector('.post-header__image')

		}
	}

	Astrology.loadScript()
}())