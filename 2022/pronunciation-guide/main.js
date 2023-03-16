// https://restofworld.org/2022/global-tech-company-pronunciation-guide/

import loadScript from '../../shared/utils/load-script'

(function() {
	window.PronoGuide = {
    init() {
      document.body.classList.add('pronunciation-guide')

      this.list = document.querySelector('.post-content > ul')
      this.listItems = document.querySelectorAll('.post-content > ul > li')
      this.audioPlayers = document.getElementsByTagName('audio')

      if (this.listItems) {
        this.groupContent()
        this.initParallax()
        this.addPlayListeners()
        this.addResizeListener()
      }
    },

    groupContent() {
      this.listItems.forEach(listItem => {
        const markup = this.getItemMarkup(listItem)
        if (markup) {
          listItem.className = 'pronunciation-guide__item'
        }
        listItem.innerHTML = markup
      })
      this.list.className = 'pronunciation-guide__items'
    },

    getItemMarkup(listItem) {
      let newMarkup = ''
      /*
      Structure:
      - Shein
        - Pronounced: <a href="path/to/audio.mp3">she-in</a>
        - Chinese fashion e-commerce retailer
      */
      const details = listItem.querySelector('ul')
      if (details) {
        const word = listItem.innerHTML.split(details.outerHTML)[0]
        if (word) {
          const detailItems = details.querySelectorAll('li')
          if (detailItems.length === 2) {
            const audioFile = detailItems[0].querySelector('a')
            if (audioFile) {
              const typeRegex = audioFile.href.match(/\/audio\/[\w]+\.([\w]+)$/)
              const fileType = typeRegex[1] === 'mp3' ? 'mpeg' : typeRegex[1];
              const pronunciation = audioFile.innerHTML
              const description = detailItems[1].innerHTML
              if (pronunciation && description) {
                newMarkup = `
                  <button class="pronunciation-guide__item-wrapper" aria-label="play pronunciation audio for ${word}" data-word="${word}">
                    <span class="pronunciation-guide__word">${word}</span>
                    <div class="pronunciation-guide__prono">
                      <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 103.44 100" xml:space="preserve"><g><polygon id="speaker" points="53.39,0.32 23.03,32.23 -0.5,32.23 -0.5,67.77 23.03,67.77 53.39,99.68"/><path id="inner-ring" d="M65.11,25.05V75c8.97-4.72,15.09-14.13,15.09-24.98S74.09,29.77,65.11,25.05z"/><path id="outer-ring" d="M65.11,0.37v11.58c15.83,5.42,27.25,20.43,27.25,38.07c0,17.64-11.42,32.66-27.25,38.08v11.58 c22.03-5.77,38.33-25.84,38.33-49.65S87.14,6.14,65.11,0.37z"/></g></svg>
                      <audio data-word="${word}"><source src="${audioFile.href}" type="audio/${fileType}"></audio>
                      <span>${pronunciation}</span>
                    </div>
                    <span class="pronunciation-guide__desc">${description}</span>
                    <span class="triangle"></span>
                  </button>
                  <span class="shadow"></span>
                `
              }
            }
          }
        }
      }
      return newMarkup
    },

    initParallax() {
			this.isMobile = r.isMobile()
			const is2G = false
			var connection = navigator.connection || false
			if (connection) {
				if (connection.effectiveType.indexOf('2g') > -1 ) {
					is2G = true
				}
			}
			if (!this.isMobile && !is2G) {
        loadScript('rellax/rellax.row.min.js', () => this.justRellax())
      }
    },

    addPlayListeners() {
      const playBtns = document.querySelectorAll('.pronunciation-guide__item button')
      playBtns.forEach(btn => btn.addEventListener('click', e => this.toggleAudio(e.currentTarget)))
    },

    toggleAudio(btn) {
      const audio = btn.querySelector('audio')
      if (audio) {
        const isPlaying = audio.duration > 0 && !audio.paused
        isPlaying ? this.pauseAudio(audio, btn.parentElement) : this.playAudio(audio, btn.parentElement)
      }
    },

    playAudio(audio, container) {
      this.pauseOtherAudio()
      container.classList.add('playing')
      audio.addEventListener('ended', () => container.classList.remove('playing'))
      audio.play()
    },

    pauseAudio(audio, container) {
      container.classList.remove('playing')
      audio.pause()
    },

    pauseOtherAudio() {
      [...this.audioPlayers].forEach(audio => {
        if (audio.duration > 0 && !audio.paused) {
          const container = this.list.querySelector(`button[data-word="${audio.dataset.word}"]`).parentElement
          this.pauseAudio(audio, container)
        }
      })
    },

    justRellax() {
      this.list.classList.add('rellax')
      this.list.dataset.rellaxSpeed = 30

      this.rellax = new Rellax('.rellax')

      this.handleParallaxWhitespace()
    },

    handleParallaxWhitespace() {
      this.postContent = document.querySelector('.post-content')
      this.postContentHeight = this.postContent.clientHeight

      window.addEventListener('scroll', () => this.adjustContentHeight())
    },

    adjustContentHeight() {
      const transform = this.list.style.transform
      if (transform && transform.indexOf('translate3d') === 0) {
        const yTransform = transform.split(',')[1]
        this.postContent.style.height = `${this.postContentHeight - Math.abs(parseInt(yTransform))}px`
      }
    },

    addResizeListener() {
      window.addEventListener('debouncedresize', () => {
        if (this.isMobile !== r.isMobile()) {
    			this.isMobile = r.isMobile()
          if (!this.rellax && !this.isMobile) {
            loadScript('rellax/rellax.row.min.js', () => this.justRellax())
          } else if (this.isMobile && this.rellax) {
            this.rellax.destroy()
            this.rellax = false
            this.postContent.style.height = ''
          }
        } else if (!this.isMobile) {
          this.postContentHeight = this.postContent.clientHeight
        }
      })
    }
  }

  PronoGuide.init()
}());