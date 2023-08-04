import chatData from './data'

(function() {
  const Chats = {
    init() {
			this.chats = []

			this.findChats()
			this.insertChats()
      // this.addObserver()
			this.addScrollListener()

			if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
			}
    },

		findChats() {
			let chatSeries = {}

			const chatImgs = document.querySelectorAll('.chat')
			chatImgs.forEach(c => {
				// if first chat in group, initialize a new group
				if (!c.previousElementSibling.classList.contains('chat')) {
					const idxClass = c.className.match(/chat\-\-([\d]+)/)
					if (idxClass) {
						const idx = parseInt(idxClass[1]) - 1

						if (chatData[idx]) {
							chatSeries = {
								imgs: [],
								content: chatData[idx]
							}
						}
					}
				}

				if (chatSeries.imgs) {
					chatSeries.imgs.push(c)
				}

				if (!c.nextElementSibling.classList.contains('chat')) {
					if (chatSeries.imgs) {
						this.chats.push(chatSeries)
					}
				}
			})
		},

		insertChats() {
			this.chats.forEach(c => {
				const container = this.createChatContainer(c)
				this.insertChat(container, c.content)
			})
		},

		createChatContainer(chat) {
			const container = document.createElement('figure')
			container.className = 'chat'

			chat.imgs[0].insertAdjacentElement('beforebegin', container)

			chat.imgs.forEach(img => img.parentElement.removeChild(img))

			delete chat.imgs

			return container
		},

		insertChat(container, content) {
			let chatHTML = ''
			content.forEach(exchange => {
				let exchangeHTML = `
					<div class="chat-exchange">
						<h3>${exchange.language}</h3>
						<figure>
				`

				exchange.convo.forEach(msg => {
					let msgClass = msg.sender ? 'chat-msg--sender' : 'chat-msg--recipient'
					const username = msg.sender ? 'User' : 'ChatGPT'
					const message = msg.message.replaceAll('\n\n', '</p><p>').replaceAll('\n', '<br/>')

					let translatedMsg = ''
					if (msg.translation) {
						msgClass += ' chat-msg--translated'
						translatedMsg = `<p class="chat-msg__content-translated">${msg.translation}</p>`
					}

					exchangeHTML += `
						<div class="chat-msg ${msgClass}">
							<div class="chat-msg__user">
								<span class="chat-msg__user-name">${username}</span>
							</div>
							<div class="chat-msg__content">
								<p class="chat-msg__content-og">${message}</p>
								${translatedMsg}
							</div>
						</div>
					`
				})

				exchangeHTML += `
						</figure>
					</div>
				`

				chatHTML += exchangeHTML
			})

			container.innerHTML = chatHTML
		},

    addObserver() {
			const chatMsgs = document.querySelectorAll('.chat-msg')
			const translate = function(entries) {
        entries.forEach((entry) => {
          if (entry.intersectionRatio === 0) {
            return false
          } else {
            const el = entry.target
            el.classList.add('translate')
            observer.unobserve(el)
          }
        })
      }
      const observer = new IntersectionObserver((entries) => translate(entries), { threshold: .7 })
      chatMsgs.forEach((s) => observer.observe(s))
    },

		addScrollListener() {
			let wayPoint = innerHeight / 6
			window.addEventListener('throttledresize', () => {
				wayPoint = innerHeight / 6
			})

			const chatMsgs = document.querySelectorAll('.chat-msg--translated .chat-msg__content')
			window.addEventListener('scroll', () => {
				chatMsgs.forEach(msg => {
					const rect = msg.getBoundingClientRect()
					const fromTop = Math.round(rect.top + (rect.height / 2))
					// const approachingCenter = Math.abs(midPoint - fromTop) < midPoint / 2

					let status
					if (fromTop > wayPoint * 5) {
						status = 'og'
					} else if (fromTop <= wayPoint * 5 && fromTop > wayPoint * 4) {
						status = 'ogFade'
					} else if (fromTop <= wayPoint * 4 && fromTop > wayPoint * 3) {
						status = 'translateAppear'
					} else {
						status = 'translate'
					}

					if (status === 'og') {
						msg.style = '--og-transition: 1; --tr-transition: 0;'
						msg.className = 'chat-msg__content original'
					} else if (status === 'ogFade') {
						const pct = (fromTop - wayPoint * 4) / (wayPoint)
						msg.style = `--og-transition: ${pct}; --tr-transition: 0;`
						msg.className = 'chat-msg__content original'
					} else if (status === 'translateAppear') {
						const pct = (fromTop - wayPoint * 3) / (wayPoint)
						msg.style = `--og-transition: 0; --tr-transition: ${1 - pct};`
						msg.className = 'chat-msg__content translated'
					} else {
						msg.style = '--og-transition: 0; --tr-transition: 1;'
						msg.className = 'chat-msg__content translated'
					}

					// if (approachingCenter) {
					// 	// below center, OG visible
					// 	if (fromTop > midPoint) {
					// 		const pct = (fromTop - midPoint) / (innerHeight / 4)
					// 		msg.style = `--og-transition: ${pct}; --tr-transition: ${1 - pct};`
					// 	}
					// 	// above center, translated visible
					// 	else {
					// 		const pct = (midPoint - fromTop) / (innerHeight / 4)
					// 		msg.style = `--og-transition: ${1 - pct}; --tr-transition: ${pct};`
					// 	}
					// }
				})
			})

		}
  }

  Chats.init()
}())