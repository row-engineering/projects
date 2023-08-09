import chatData from './data'

(function() {
  const Chats = {
    init() {
			this.chats = []

			this.findChats()
			this.insertChats()
			this.setHeights()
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
					<div class="chat-exchange" data-lang="${exchange.language}">
						<h3>${exchange.language}</h3>
						<figure>
				`

				exchange.convo.forEach(msg => {
					let msgClass = msg.sender ? 'chat-msg--sender' : 'chat-msg--recipient'
					const username = msg.sender ? 'User' : 'ChatGPT'

					let translatedMsg = ''
					if (msg.translation) {
						msgClass += ' chat-msg--translated'
						translatedMsg = `
							<div class="chat-msg__content chat-msg__content--translated">
								<span>
									<p>${msg.translation.replaceAll('\n\n', '</p><p>').replaceAll('\n', '<br/>')}</p>
								</span>
							</div>
						`
					}

					exchangeHTML += `
						<div class="chat-msg ${msgClass}">
							<div class="chat-msg__user">
								<span class="chat-msg__user-name">${username}</span>
							</div>
							<div class="chat-msg__content-container">
								<div class="chat-msg__content chat-msg__content--original">
									<span>
										<p>${msg.message.replaceAll('\n\n', '</p><p>').replaceAll('\n', '<br/>')}</p>
									</span>
								</div>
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

		setHeights() {
			const chatExchanges = document.querySelectorAll('.chat-exchange')
			chatExchanges.forEach(exchange => {
				exchange.style = `--h: ${exchange.offsetHeight}px`
				
				const chatMsgs = exchange.querySelectorAll('.chat-msg--translated .chat-msg__content-container')
				chatMsgs.forEach(msg => {
					const originalText = msg.querySelector('.chat-msg__content--original span')
					const translatedText = msg.querySelector('.chat-msg__content--translated span')
					msg.style = `--og-h: ${originalText.offsetHeight + 39}px; --tr-h: ${translatedText.offsetHeight + 39}px;`

					if (originalText.offsetHeight > translatedText.offsetHeight) {
						msg.classList.add('og-taller')
					} else {
						msg.classList.add('tr-taller')
					}

					if ( !msg.classList.contains('translated') ) {
						msg.classList.add('original')
					}
				})
			})
		},

		addEventListeners() {
			// toggle translated messages when they cross the 70% viewport point
			const chatMsgs = document.querySelectorAll('.chat-msg--translated .chat-msg__content-container')
			const observer = new IntersectionObserver(entries => {
				entries.forEach(entry => {
          if (entry.intersectionRatio === 0) {
            return false
          } else {
						const msg = entry.target

						if (
							msg.classList.contains('original') && entry.isIntersecting || 
							msg.classList.contains('translated') && !entry.isIntersecting
						) {
							this.toggleTranslation(msg)
						}
          }
        })
			}, { threshold: 0.1, rootMargin: '64% 0px -34% 0px' })
      chatMsgs.forEach((s) => observer.observe(s))

			// toggle translated messages on click
			chatMsgs.forEach(msg => {
				msg.addEventListener('click', () => {
					msg.classList.contains('translated') ? this.toggleTranslation('original', msg) : this.toggleTranslation('translated', msg)
				})
			})

			// adjust heights on window resize
			window.addEventListener('debouncedresize', () => this.setHeights())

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

		toggleTranslation(msg) {
			msg.classList.toggle('original')
			msg.classList.toggle('translated')
		}
  }

  Chats.init()
}())