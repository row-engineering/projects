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
			const senderColor = content.config.sender.color ? content.config.sender.color : 'var(--primary)'
			const recipientColor = content.config.recipient.color ? content.config.recipient.color : 'var(--secondary-light)'
			const senderTextColor = content.config.sender.textColor ? content.config.sender.textColor : 'var(--white, white)'
			const recipientTextColor = content.config.recipient.textColor ? content.config.recipient.textColor : 'var(--black, black)'

			container.className = 'chat'
			container.style = `--senderColor: ${senderColor}; --recipientColor: ${recipientColor}; --senderTextColor: ${senderTextColor}; --recipientTextColor: ${recipientTextColor};`

			let chatHTML = ''
			content.convo.forEach(msg => {
				const msgClass = msg.sender ? 'chat-msg--sender' : 'chat-msg--recipient'
				const user = msg.sender ? content.config.sender : content.config.recipient
				const useName = content.config.sender.name || content.config.recipient.name
				const useAvatar = content.config.sender.avatar || content.config.recipient.avatar

				let username = ''
				if (useName) {
					username = user.name ? user.name : 'User'
				}

				let avatarHTML = '', avatarClass = ''
				if (useAvatar) {
					const avatarSrc = user.avatar ? user.avatar : 'https://secure.gravatar.com/avatar/?s=120&d=mm&r=g'
					const avatarName = username ? username : 'User'
					avatarHTML = `<figure class="chat-msg__user-avatar unloaded"><img src="${avatarSrc}" alt="Avatar for ${avatarName}" loading="lazy"></figure>`
					avatarClass = 'has-avatar'
				}

				const message = msg.message.replace('\n\n', '</p><p>').replace('\n', '<br/>')

				chatHTML += `
					<div class="chat-msg ${msgClass} ${avatarClass}">
						<div class="chat-msg__user">
							<span class="chat-msg__user-name">${username}</span>
							${avatarHTML}
						</div>
						<div class="chat-msg__content">
							<p>${message}</p>
						</div>
					</div>
				`
			})

			const imgContainer = container.querySelector('.image__container')
			if (imgContainer) {
				imgContainer.innerHTML = chatHTML
			}
		},

    addObserver() {
			const chatMsgs = document.querySelectorAll('.chat-msg')
			const appear = function(entries) {
        entries.forEach((entry) => {
          if (entry.intersectionRatio === 0) {
            return false
          } else {
            const el = entry.target
            el.classList.add('appear')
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