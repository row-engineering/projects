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
			const chatImgs = document.querySelectorAll('.chat')
			chatImgs.forEach((c, i) => {
				let idx = i + 1
				const idxClass = c.className.match(/chat\-\-([\d]+)/)
				if (idxClass) {
					idx = parseInt(idxClass[1]) - 1
				}

				if (chatData[idx]) {
					this.insertChat(c, chatData[idx])
				}
			})
		},

		insertChat(container, content) {
			let convoHTML = ''
			content.convo.forEach((user, idx) => {
				const isReplier = user.emoji
				const bgPalette = `${(idx % 7) + 1}0`
				const emoji = user.emoji ? user.emoji : '🌏'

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
							imgPath = `/wp-content/projects/2023/laughing-bento/assets/${filenameMatches[1]}`
							alt = msg.alt ? msg.alt : 'Silly meme'
							content = `<figure class="unloaded"><img data-src="${imgPath}" alt="${alt}"></figure>`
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
								<div class="chat-msgs__msg-text typing">
									<div class="chat-msgs__msg-wrapper">
										<span></span><span></span><span></span>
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
					<div class="chat-msgs ${msgClass}" style="--avatar: '${emoji}'; --pastel: var(--pastel-${bgPalette});">
						${usernameHTML}
						<div class="chat-msgs__content">
							${messagesHTML}
						</div>
					</div>
				`
			})

			const paletteClass = content.config.paletteClass ? content.config.paletteClass : `palette-${idx + 1}0`
			const time = content.config.time ? content.config.time : '11:11'
			const title = content.config.title ? content.config.title : ''

			const chatHTML = `
				<div class="chat-header">
					<span class="chat-header__time">${time}</span>
					<h2 class="chat-header__title">${title}</h2>
					<span class="chat-header__battery">${batterySVG}</span>
				</div>
				<div class="chat-convo">
					${convoHTML}
				</div>
			`
			container.className = `chat ${paletteClass}`

			const imgContainer = container.querySelector('.image__container')
			if (imgContainer) {
				imgContainer.classList.add('chat-wrapper')
				imgContainer.innerHTML = chatHTML
			}
		},

    addObserver() {
			const chatMsgs = document.querySelectorAll('.chat-msgs__msg')

			// show typing animation when messages cross the 10% viewport point
			const typingObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const msg = entry.target
					const msgGroup = msg.closest('.chat-msgs')

					const top = msg.getBoundingClientRect().top
					const triggerPt = Math.ceil(innerHeight * .9)

					const enteringFromBelow = !msg.classList.contains('type') && top <= triggerPt && top > 0
					const exitingFromAbove = msg.classList.contains('type') && top >= triggerPt

					if (enteringFromBelow) {
						msgGroup.classList.add('buffering')
						msg.classList.add('type')
						this.updateLastVisible(msgGroup)
					} else if (exitingFromAbove) {
						msg.classList.remove('type')
						if (!msgGroup.querySelector('.type')) {
							msgGroup.classList.remove('buffering')
						}
					}
        })
			}, { threshold: 0, rootMargin: '0px 0px -10% 0px' })

			// show message content when they cross the 67% viewport point
			const sendObserver = new IntersectionObserver(entries => {
				entries.forEach(entry => {
					const msg = entry.target
					const msgGroup = msg.closest('.chat-msgs')

					const top = msg.getBoundingClientRect().top
					const triggerPt = Math.ceil(innerHeight * .67)

					const enteringFromBelow = !msg.classList.contains('appear') && top <= triggerPt && top > 0
					const exitingFromAbove = msg.classList.contains('appear') && top >= triggerPt

					if (enteringFromBelow) {
						console.log(msg.querySelector('.chat-msgs__msg-text.sent').innerText + ' - send: entering from below', msg)
						msg.classList.remove('type')
						console.log('remove type (' + msg.querySelector('.chat-msgs__msg-text.sent').innerText + ')')
						this.updateLastVisible(msgGroup)
						if (!msgGroup.querySelector('.type')) {
							msgGroup.classList.remove('buffering')
							console.log('remove buffering', msgGroup)
						}
						msg.classList.add('appear')
					} else if (exitingFromAbove) {
						console.log(msg.querySelector('.chat-msgs__msg-text.sent').innerText + ' - send: exiting from above', msg)
						msgGroup.classList.add('buffering')
						console.log('add buffering', msgGroup)
						msg.classList.add('type')
						console.log('add type (' + msg.querySelector('.chat-msgs__msg-text.sent').innerText + ')')
						msg.classList.remove('appear')
					}
        })
			}, { threshold: 0, rootMargin: '0px 0px -33% 0px' })

			chatMsgs.forEach((s) => {
				sendObserver.observe(s)

				if (s.closest('.chat-msgs--replier')) {
					typingObserver.observe(s)
				}
			})
    },

		updateLastVisible(msgGroup) {
			// if last visible message, show user avatar
			const lastVisible = msgGroup.querySelector('.type')
			if (lastVisible) {
				const lastViz = msgGroup.querySelector('.last-visible')
				if (lastViz) {
					lastViz.classList.remove('last-visible')
				}
				lastVisible.classList.add('last-visible')
			}
		}
  }

  Chats.init()
}())