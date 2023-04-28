import chatData from './data'

(function() {
  const Chats = {
    init() {
			this.insertChats()
      this.addObserver()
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
			console.log(container, content)

			const senderColor = content.config.sender.color ? content.config.sender.color : 'var(--accent)'
			const recipientColor = content.config.recipient.color ? content.config.recipient.color : 'var(--bright)'
			const senderTextColor = content.config.sender.textColor ? content.config.sender.textColor : 'black'
			const recipientTextColor = content.config.recipient.textColor ? content.config.recipient.textColor : 'white'

			container.className = 'chat'
			container.style = `--senderColor: ${senderColor}; --recipientColor: ${recipientColor}; --senderTextColor: ${senderTextColor}; --recipientTextColor: ${recipientTextColor};`

			let chatHTML = ''
			content.convo.forEach(msg => {
				const msgClass = msg.sender ? 'chat-msg--sender' : 'chat-msg--recipient'
				const user = msg.sender ? content.config.sender : content.config.recipient

				let avatar = '', avatarClass = ''
				if (user.avatar) {
					avatar = `<figure class="chat-msg__user-avatar unloaded"><img data-src="${user.avatar}" alt="Avatar for ${user.name}"></figure>`
					avatarClass = 'has-avatar'
				}

				let username = ''
				if (user.name) {
					username = `<span class="chat-msg__user-name">${user.name}</span>`
				}

				chatHTML += `
					<div class="chat-msg ${msgClass} ${avatarClass}">
						<div class="chat-msg__user">
							${username}
							${avatar}
						</div>
						<div class="chat-msg__content">
							<p>${msg.message}</p>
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