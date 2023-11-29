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

				let usernameHTML = ''
				if (isReplier && user.origin) {
					usernameHTML = `<span class="chat-msgs__user-name">${user.origin}</span>`
				}

				let avatarHTML = ''
				if (isReplier) {
					const bgPalette = `palette-${(idx % 7) + 1}0`
					const emoji = user.emoji ? user.emoji : '🌏'
					const alt = user.origin.indexOf(',') ? 'Globe emoji' : `Flag emoji for ${user.origin}`
					avatarHTML = `<div class="chat-msgs__user-avatar ${bgPalette}" aria-label="${alt}">${emoji}</div>`
				}

				let userHTML = ''
				if (usernameHTML.length || avatarHTML.length) {
					userHTML = `
						<div class="chat-msgs__user">
							${usernameHTML}
							${avatarHTML}
						</div>
					`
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
					<div class="chat-msgs ${msgClass}">
						${userHTML}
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
			const appear = function(entries) {
        entries.forEach((entry) => {
          if (entry.intersectionRatio === 0) {
            return false
          } else {
            const el = entry.target
						const replySender = el.closest('.chat-msgs--replier')
						if (replySender) {
							replySender.classList.add('buffering')
							el.classList.add('type')
							setTimeout(() => {
								el.classList.remove('type')
								el.classList.add('appear')

								if (!replySender.querySelector('.type')) {
									replySender.classList.remove('buffering')
								}
							}, 2000)
						} else {
							el.classList.add('appear')
						}
            observer.unobserve(el)
          }
        })
      }
      const observer = new IntersectionObserver((entries) => appear(entries), { threshold: .5 })
      chatMsgs.forEach((s) => observer.observe(s))
    },
  }

  Chats.init()
}())