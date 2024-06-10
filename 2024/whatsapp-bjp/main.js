import introMsgs from './data'
import svgs from './assets/svgs'

(function() {
  const WhatsAppBJP = {
    init() {
			this.introMsgs = introMsgs

			this.insertMsgs()
			this.styleMessageMedia()
			this.addEventListeners()
    },

		insertMsgs() {
			const header = document.querySelector('.post-header')
			if (header) {
				const headerText = header.querySelector('.post-header__text')
				if (headerText) {
					// get current user time
					const time = new Date()

					// move header text into a message
					this.introMsgs.push(headerText.innerHTML)
					headerText.innerHTML = ''

					// insert date
					let dateHTML = ''
					const publishDate = document.querySelector('.post-subheader__meta-dateline time')
					if (publishDate) {
						dateHTML = `<div class="whatsapp-date">${publishDate.innerHTML}</div>`
					}
					headerText.insertAdjacentHTML('afterbegin', dateHTML)

					// set time of first message
					time.setMinutes(time.getMinutes() - this.introMsgs.length + 1)

					// insert messages
					this.introMsgs.forEach((m, idx) => {
						const isHeaderMsg = idx === this.introMsgs.length - 1
						const msgTime = this.getMessageTime(time)
						const msgHTML = `
							<div class="whatsapp-msg ${isHeaderMsg ? 'whatsapp-msg--header' : ''}">
								<div class="whatsapp-msg__wrapper">
									<div class="whatsapp-msg__text">
										<p>${m}</p>
									</div>
									<div class="whatsapp-msg__meta">
										<span class="whatsapp-msg__meta-time">${msgTime}</span>
										<span class="whatsapp-msg__meta-status">${svgs.checkmark}</span>
									</div>
								</div>
								<span class="whatsapp-msg__swoop">${svgs.swoop}</span>
							</div>
						`
						headerText.insertAdjacentHTML('beforeend', msgHTML)

						// add one minute for the next message
						time.setMinutes(time.getMinutes() + 1)
					})
				}

				header.classList.add('ready')
			}
		},

		getMessageTime(time) {
			const timeString = time.toLocaleTimeString()
			const timeParts = timeString.split(' ')
			const [hr, min, sec] = timeParts[0].split(':')

			let timeStamp = `${hr}:${min}`
			if (timeParts.length === 2) {
				const AMPM = timeParts[1]
				timeStamp += ` ${AMPM}`
			}

			return  timeStamp
		},

		styleMessageMedia() {
			const time = new Date()
			const msgMedia = document.querySelectorAll('.post-content figure.whatsapp-msg .image__container')
			msgMedia.forEach((m, idx) => {
				time.setMinutes(time.getMinutes() + idx + 1)
				const msgTime = this.getMessageTime(time)
				const metaHTML = `
					<div class="whatsapp-msg__meta">
						<span class="whatsapp-msg__meta-time">${msgTime}</span>
						<span class="whatsapp-msg__meta-status">${svgs.checkmark}</span>
					</div>
				`
				m.insertAdjacentHTML('beforeend', metaHTML)
			})
		},

		addEventListeners() {
			const msgs = document.querySelectorAll('.whatsapp-msg')

			// fade in msg when it crosses the 37% viewport point
			const receivedObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const msg = entry.target

					const enteringFromBelow = !msg.classList.contains('received') && entry.isIntersecting
					const exitingFromAbove = msg.classList.contains('received') && !entry.isIntersecting

					if (enteringFromBelow || exitingFromAbove) {
						msg.classList.toggle('received')
					}
        })
			}, { threshold: 0, rootMargin: '0px 0px -37% 0px' })
      msgs.forEach(msg => receivedObserver.observe(msg))

			// turn checkmarks blue when msgs cross the 67% viewport point
			const readObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const msg = entry.target

					const markRead = !msg.classList.contains('read') && entry.isIntersecting

					if (markRead) {
						msg.classList.add('read')
						readObserver.unobserve(msg)
					}
        })
			}, { threshold: 0, rootMargin: '0px 0px -67% 0px' })
      msgs.forEach(msg => readObserver.observe(msg))

			// embed size listener
			this.embedSizeListener()
		},

		embedSizeListener() {
			const dataEmbeds = document.querySelectorAll('.embed--restofworld')
			window.addEventListener('message', e => {
				if (e.origin === location.origin) {
					dataEmbeds.forEach(embed => {
						const iframe = embed.querySelector('iframe')
						if (iframe && iframe.contentWindow === e.source) {
							if (typeof e.data === 'number') {
								iframe.height = `${e.data}px`
							}
						}
					})
				}
			})
		}
  }

  WhatsAppBJP.init()
}())