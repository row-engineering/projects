import batterySVG from './assets/battery-svg'
import chatData from './data'

(function() {
  const Chats = {
    init() {
			this.insertChats()
      this.addObserver()

			if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
			}
    },

		insertChats() {
			const insertPt = document.querySelector('hr, .chapter_break')

			let nextSib = insertPt.nextElementSibling
			while (nextSib && (!nextSib.classList.contains('chapter_break') && nextSib.tagName.toUpperCase() !== 'HR')) {
				nextSib.parentElement.removeChild(nextSib)
				nextSib = insertPt.nextElementSibling
			}

			this.insertChat(insertPt, chatData[0])

			insertPt.parentElement.removeChild(insertPt)
			nextSib.parentElement.removeChild(nextSib)
		},

		insertChat(insertPt, content) {
			let convoHTML = ''
			content.forEach((user, idx) => {
				const isReplier = user.emoji
				const bgPalette = `${(idx % 7) + 1}0`
				const emoji = user.emoji ? user.emoji : '🌏'
				const totalMsgs = user.messages.length

				let usernameHTML = ''
				if (isReplier && user.origin) {
					usernameHTML = `<span class="chat-msgs__username">${user.origin}</span>`
				}

				let messagesHTML = ''
				user.messages.forEach(msg => {
					let isImg = false, imgPath = '', alt = ''
					let content = ''
					if (msg.content.indexOf('<--') === 0) {
						// image
						const filenameMatches = msg.content.match(/<-- ([\w\-]+.(jpg|jpeg|png)) -->/)
						if (filenameMatches) {
							isImg = true
							imgPath = `${_row.fastlyCDN}/projects/2023/laughing-bento/assets/${filenameMatches[1]}`
							alt = msg.alt ? msg.alt : ''
							content = `<figure class="unloaded"><img src="${imgPath}" alt="${alt}" loading="lazy"></figure>`
						}
					} else {
						// text
						content = msg.content
					}

					// message content
					let msgHTML = '<div class="chat-msgs__msg">'
					if (content.length) {
						if (isReplier) {
							// typing indicator
							msgHTML += `
								<div class="chat-msgs__msg-text animated-ellipsis">
									<div class="chat-msgs__msg-wrapper">
										<div class="animated-ellipsis__wrapper">
											<span></span><span></span><span></span>
										</div>
									</div>
								</div>
							`
						}
						msgHTML += `
							<div class="chat-msgs__msg-text sent ${isImg ? 'is-img' : ''}" ${isImg ? `style="--bg: url(${imgPath})"` : ''}>
								<div class="chat-msgs__msg-wrapper">
									${content}
								</div>
							</div>
						`
					}

					// message note
					if (msg.note) {
						msgHTML += `<div class="chat-msgs__msg-note">${msg.note}</div>`
					}

					msgHTML += '</div>'
					messagesHTML += msgHTML
				})

				const msgClass = isReplier ? 'chat-msgs--replier' : 'chat-msgs--sender'

				convoHTML += `
					<div class="chat-msgs ${msgClass}" data-total="${totalMsgs}" style="--avatar: '${emoji}'; --secondary-light: var(--secondary-light-${bgPalette});">
						${usernameHTML}
						<div class="chat-msgs__content">
							${messagesHTML}
						</div>
					</div>
				`
			})

			const chatHTML = `
				<div class="chat">
					<div class="chat-wrapper">
						<div class="chat-header">
							<span class="chat-header__time">23:33</span>
							<figure class="chat-header__thread">
								<img src="${_row.fastlyCDN}/projects/2023/laughing-bento/assets/header-bubbles.png">
								<figcaption>Rest of World</figcaption>
							</figure>
							<span class="chat-header__battery">${batterySVG}</span>
						</div>
						<div class="chat-convo">
							${convoHTML}
						</div>
					</div>
				</div>
			`

			insertPt.insertAdjacentHTML('afterend', chatHTML)
		},

    addObserver() {
			const chatMsgs = document.querySelectorAll('.chat-msgs__msg')

			// show typing animation when messages cross the 90% viewport point
			const typingObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => this.inTypeArea(entry))
			}, { threshold: 0, rootMargin: '0px 0px -10% 0px' })

			// show message content when they cross the 67% viewport point
			const sendObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => this.inSendArea(entry))
			}, { threshold: 0, rootMargin: '0px 0px -33% 0px' })

			chatMsgs.forEach((s) => {
				sendObserver.observe(s)

				if (s.closest('.chat-msgs--replier')) {
					typingObserver.observe(s)
				}
			})
    },

		inTypeArea(entry) {
			const msg = entry.target
			const msgGroup = msg.closest('.chat-msgs')

			const rect = msg.getBoundingClientRect()
			const triggerPt = Math.ceil(innerHeight * .9)

			// entering from below
			if (rect.top > 0 && rect.top <= triggerPt && !msg.classList.contains('type')) {
				msgGroup.classList.add('buffering')
				msg.classList.add('type')
			}
			// exiting from above
			else if (rect.bottom >= triggerPt && msg.classList.contains('type')) {
				msg.classList.remove('type')
				if (!msgGroup.querySelector('.type')) {
					msgGroup.classList.remove('buffering')
				}
			}
			this.updateLastVisible(msgGroup)
		},

		inSendArea(entry) {
			const msg = entry.target
			const msgGroup = msg.closest('.chat-msgs')

			const rect = msg.getBoundingClientRect()
			const triggerPt = Math.ceil(innerHeight * .67)

			// entering from below
			if (rect.top > 0 && rect.top <= triggerPt && !msg.classList.contains('send')) {
				msg.classList.remove('type')
				msg.classList.add('send')
				if (msgGroup.querySelectorAll('.send').length === parseInt(msgGroup.dataset.total)) {
					msgGroup.classList.add('all-told')
					msgGroup.classList.remove('buffering')
				} else {
					msgGroup.classList.add('buffering')
				}
			}
			// exiting from above
			else if (rect.bottom >= triggerPt && msg.classList.contains('send')) {
				msgGroup.classList.remove('all-told')
				msgGroup.classList.add('buffering')
				msg.classList.add('type')
				msg.classList.remove('send')
			}
			this.updateLastVisible(msgGroup)
		},

		updateLastVisible(msgGroup) {
			// the last visible message is either the first one being typed, or the last one sent
			let newestMsg = msgGroup.querySelector('.type')
			if (!newestMsg) {
				const sentMsgs = msgGroup.querySelectorAll('.send')
				newestMsg = sentMsgs[sentMsgs.length - 1]
			}

			if (newestMsg) {
				const prevMesg = msgGroup.querySelector('.last-visible')
				if (prevMesg) {
					prevMesg.classList.remove('last-visible')
				}
				newestMsg.classList.add('last-visible')
			}
		}
  }

  Chats.init()
}())