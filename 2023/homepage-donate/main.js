(function() {
	const DonateModule = {
		init() {
			const mainCC = document.querySelector('.curated-collection')
			if (mainCC) {
				const stubLink = mainCC.querySelector('a[href*="/support-global-journalism"]')
				if (stubLink) {
					const stub = stubLink.parentElement
					if (new Date().getHours() % 2 === 0) {
						stub.classList.add('calendar-promo__wrapper')
						stub.innerHTML = `
						<div class="calendar-promo-container">
							<div class="calendar-promo">
								<div id="calendar">
									<div id="page-flip">
										<div class="r1">
											<div class="p1">
												<div></div>
											</div>
										</div>
										<div class="p2">
											<div></div>
										</div>
										<div class="r3">
											<div class="p3">
												<div></div>
											</div>
										</div>
									</div>
								</div>
								<div class="text">
									<p>Gift someone<br> (or yourself) our new <b>Rest of World Calendar</b> for 2024</p>
								</div>
							</div>
							<div class="button"><a href="https://restofworld.myshopify.com/discount/ROW20?redirect=%2Fproducts%2F2024-rest-of-world-calendar">Buy Now</a></div>
						</div>`
					} else {
						stub.classList.add('donate-mod__container')
						stub.innerHTML = `
							<a class="cc-story__link" href="/go/donate/400/">
								<div class="donate-mod">
									<div class="donate-mod__bg">
										<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2542.33 1890.73" preserveAspectRatio="xMinYMin slice">
											<circle cx="300.87" cy="300.87" r="300.86"/>
											<path d="M947.1,1890.73l391-157.42c-38.68-148.57,6.62-259.14,115.74-303.07,154.58-62.23,432.61,77.18,755.4-52.78,259.15-104.34,433.99-431.2,268.35-908.23l-391,157.42c45,151.15-11.17,260.97-115.74,303.07-150.03,60.4-435.37-70.93-744.53,53.54-268.24,107.99-439.32,417.96-279.22,907.48h0s0,0,0,0h0Z"/>
										</svg>
									</div>
									<h2 class="cc-story__hed">Take a moment to contribute to <strong>real impact</strong></h2>
									<button class="button button--donate">Donate now</button>
								</div>
							</a>
						`	
					}
				}
			}
		}
	}

	DonateModule.init()
}())