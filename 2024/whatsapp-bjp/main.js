import introMsgs from './data'
import svgs from './assets/svgs'

(function() {
  const WhatsAppIntro = {
    init() {
			this.introMsgs = introMsgs

			this.insertMsgs()
			this.addEventListeners()
    },

		insertMsgs() {
			const header = document.querySelector('.post-header')
			if (header) {
				const headerText = header.querySelector('.post-header__text')
				if (headerText) {
					// get current user time
					const time = new Date()

					// place usual header text into a message div
					const headerMsg = document.createElement('div')
					const headerMsgText = document.createElement('div')
					headerMsg.className = 'intro-msg intro-msg--header'
					headerMsgText.className = 'intro-msg__text'
					Array.from(headerText.children).forEach(c => headerMsgText.insertAdjacentElement('beforeend', c))
					headerMsg.insertAdjacentElement('beforeend', headerMsgText)
					const headerMsgMeta = `
						<div class="intro-msg__meta">
							<span class="intro-msg__meta-time">${this.getMessageTime(time)}</span>
							<span class="intro-msg__meta-status">${svgs.checkmark}</span>
						</div>
					`
					headerMsg.insertAdjacentHTML('beforeend', headerMsgMeta)

					// insert date
					let dateHTML = ''
					const publishDate = this.getPublishDate()
					if (publishDate) {
						dateHTML = `<div class="intro-date">${publishDate}</div>`
					}
					headerText.insertAdjacentHTML('afterbegin', dateHTML)

					// set time of first message
					time.setMinutes(time.getMinutes() - this.introMsgs.length)

					// insert intro messages
					this.introMsgs.forEach(m => {
						const msgTime = this.getMessageTime(time)
						const msgHTML = `
							<div class="intro-msg">
								<div class="intro-msg__wrapper">
									<p class="intro-msg__text">${m}</p>
									<div class="intro-msg__meta">
										<span class="intro-msg__meta-time">${msgTime}</span>
										<span class="intro-msg__meta-status">${svgs.checkmark}</span>
									</div>
								</div>
								<span class="intro-msg__swoop">${svgs.swoop}</span>
							</div>
						`
						headerText.insertAdjacentHTML('beforeend', msgHTML)

						// add one minute for the next message
						time.setMinutes(time.getMinutes() + 1)
					})

					// re-add the header text, along with
					headerText.insertAdjacentElement('beforeend', headerMsg)
				}

				header.classList.add('ready')
			}
		},

		getPublishDate() {
			let dateString = ''

			const dateEl = document.querySelector('.post-subheader__meta-date time')
			if (dateEl) {
				const dateParts = dateEl.innerHTML.split(' ')
				if (dateParts.length === 3) {
					const [day, month, year] = dateParts
					dateString = `${month} ${day}, ${year}`
				}
			}

			return dateString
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

		addEventListeners() {
			const msgs = document.querySelectorAll('.intro-msg')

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
		}
  }

  WhatsAppIntro.init()
}())