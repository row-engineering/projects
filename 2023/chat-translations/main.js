import chatData from './data'

(function() {
  const Chats = {
    init() {
			this.chats = []

			this.findChats()
			this.insertChats()
			this.setInitialHeights()
			this.addEventListeners()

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

					let contentClass = ''
					let translatedMsg = ''
					if (msg.translation) {
						msgClass += ' chat-msg--translated'
						contentClass = 'original'
						translatedMsg = `<p class="chat-msg__content-translated"><span>${msg.translation}</span></p>`
					}

					exchangeHTML += `
						<div class="chat-msg ${msgClass}">
							<div class="chat-msg__user">
								<span class="chat-msg__user-name">${username}</span>
							</div>
							<div class="chat-msg__content ${contentClass}">
								<p class="chat-msg__content-original"><span>${message}</span></p>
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

		setInitialHeights() {
			const chatMsgs = document.querySelectorAll('.chat-msg--translated .chat-msg__content')
			chatMsgs.forEach(msg => {
				const originalMsg = msg.querySelector('.chat-msg__content-original span')
				msg.style.height = `${originalMsg.offsetHeight + 39}px`
			})
		},

		addEventListeners() {
			// toggle translated messages when they cross the viewpoint center
			const chatMsgs = document.querySelectorAll('.chat-msg--translated .chat-msg__content')
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
          if (entry.intersectionRatio === 0) {
            return false
          } else {
						const msg = entry.target
						const rect = msg.getBoundingClientRect()
						const fromTop = Math.round(rect.top + (rect.height / 2))
						const midPoint = innerHeight / 2

						if (msg.classList.contains('original') && fromTop <= midPoint) {
							this.toggleTranslation('translated', msg)
						} else if (msg.classList.contains('translated') && fromTop > midPoint) {
							this.toggleTranslation('original', msg)
						}
          }
        })
			}, { threshold: 0.5, rootMargin: '0px 0px -50% 0px' })
      chatMsgs.forEach((s) => observer.observe(s))

			// toggle translated messages on click
			chatMsgs.forEach(msg => {
				msg.addEventListener('click', () => {
					msg.classList.toggle('translated')
					msg.classList.toggle('original')
				})
			})

			// split screen into 6:
			// |--------------------------|
			// |     show translated      |
			// |--------------------------|
			// |     show translated      |
			// |--------------------------|
			// |     show translated      |
			// |--------------------------|
			// |    fade in translated    |
			// |--------------------------|
			// |    fade out original     |
			// |--------------------------|
			// |      show original       |
			// |--------------------------|
			// let wayPoint = innerHeight / 6
			// window.addEventListener('throttledresize', () => {
			// 	wayPoint = innerHeight / 6
			// })
			//
			// window.addEventListener('scroll', () => {
			// 	chatMsgs.forEach(msg => {
			// 		const rect = msg.getBoundingClientRect()
			// 		const fromTop = Math.round(rect.top + (rect.height / 2))

			// 		if (fromTop > wayPoint * 5) {
			// 			// show OG
			// 			msg.style = '--og-transition: 1; --tr-transition: 0;'
			// 			msg.className = 'chat-msg__content original'
			// 		} else if (fromTop <= wayPoint * 5 && fromTop > wayPoint * 4) {
			// 			// fade out OG
			// 			const pct = (fromTop - wayPoint * 4) / (wayPoint)
			// 			msg.style = `--og-transition: ${pct}; --tr-transition: 0;`
			// 			msg.className = 'chat-msg__content original'
			// 		} else if (fromTop <= wayPoint * 4 && fromTop > wayPoint * 3) {
			// 			// fade in translated
			// 			const pct = (fromTop - wayPoint * 3) / (wayPoint)
			// 			msg.style = `--og-transition: 0; --tr-transition: ${1 - pct};`
			// 			msg.className = 'chat-msg__content translated'
			// 		} else {
			// 			// show translated
			// 			msg.style = '--og-transition: 0; --tr-transition: 1;'
			// 			msg.className = 'chat-msg__content translated'
			// 		}
			// 	})
			// })
		},

		toggleTranslation(activeVersion, msg) {
			const activeMsg = msg.querySelector(`.chat-msg__content-${activeVersion} span`)
			msg.style.height = `${activeMsg.offsetHeight + 39}px`
			msg.classList.toggle('original')
			msg.classList.toggle('translated')
		}
  }

  Chats.init()
}())