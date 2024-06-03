// https://restofworld.org/2023/china-shopping-streaming-influencers/

(function () {
  const VimeoFullscreen = {
    init() {
      let index = document.currentScript.getAttribute('data-idx')
      this.article = document
      if (index) {
        this.article = document.querySelector(`article:nth-child(${index})`)
      } else {
        this.article = document.querySelector('article')
        document.body.classList.remove('article--full')
        document.body.classList.add('article--medium')
        document.body.classList.add('initial-story-video')
      }

      this.article.classList.add('ecommerce-video')
      this.loadScript(this.run)
    },

    loadScript(callback) {
      const el = document.createElement('script')
      const self = this
      el.src = 'https://player.vimeo.com/api/player.js'
      el.onload = function () {
        callback.bind(self).call()
      }
      document.body.insertAdjacentElement('beforeend', el)
    },

    run() {
      let iframe = this.article.querySelector('.post-content .embed--vimeo iframe');
      let lazyLoadLink = iframe.getAttribute('data-src');
      if (lazyLoadLink) {
        iframe.src = lazyLoadLink
      }
			var player = new Vimeo.Player(iframe);

      if (player) {
        // fix header on tall screens (make header take up 100vw)
        let sources = this.article.querySelectorAll('.post-header__image source')
        sources.forEach((source, idx) => {
          if (idx === 0) {
            source.setAttribute('media', '(orientation: landscape)')
          } else {
            source.setAttribute('media', '(orientation: portrait)')
          }
        })

        if (r.isMobile()) {
          let fallbackVideo = this.article.querySelector('#featured-video-player iframe')
          let portraitVideo = this.article.querySelector('figure.post-header__image').getAttribute('data-video-portrait')
          if (fallbackVideo && portraitVideo) {
            fallbackVideo.setAttribute('data-src', portraitVideo)
            fallbackVideo.setAttribute('src', portraitVideo)  
          }
        }

        // check resizing
        window.addEventListener('debouncedresize', () => {
          let fallbackVideo = this.article.querySelector('#featured-video-player iframe')
          let src = fallbackVideo.getAttribute('src')
          if (r.isMobile()) {
            let portraitVideo = this.article.querySelector('figure.post-header__image').getAttribute('data-video-portrait')
            if (fallbackVideo && portraitVideo && portraitVideo !== src) {
              fallbackVideo.setAttribute('data-src', portraitVideo)
              fallbackVideo.setAttribute('src', portraitVideo)  
            }  
          } else {
            let landscapeVideo = this.article.querySelector('figure.post-header__image').getAttribute('data-video-landscape')
            if (fallbackVideo && landscapeVideo && landscapeVideo !== src) {
              fallbackVideo.setAttribute('data-src', landscapeVideo)
              fallbackVideo.setAttribute('src', landscapeVideo)  
            }  
          }
        })
  

        // add play button
        let headerText = this.article.querySelector('.post-header__text')
        headerText.insertAdjacentHTML('beforeend', '<div class="play_button"><svg xmlns="http://www.w3.org/2000/svg" width="63" height="79" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg><span>Play video</span></div>')
        let playBtn = headerText.querySelector('.play_button')
        //add x button
        let closeBtn = document.createElement('div')
        closeBtn.classList.add('closeBtn')
        closeBtn.innerHTML = '<svg aria-label="Close"><use xlink:href="#X"></use></svg>'
        let embed = document.querySelector('.embed--vimeo')
        embed.insertAdjacentElement('afterbegin', closeBtn)

        let that = this
        playBtn.addEventListener('click', function () {
          player.play().then(function () {
            that.article.classList.add('playing')
            document.body.style.overflow = 'hidden'
            gtag('event', 'video_play_vimeo')
          })
        })

        closeBtn.addEventListener('click', function () {
          player.pause().then(function () {
            that.article.classList.remove('playing')
            document.body.style.removeProperty('overflow')
          })
        })
      }
    }
  }
  VimeoFullscreen.init()
}())