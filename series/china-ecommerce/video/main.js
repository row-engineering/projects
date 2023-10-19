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
      }

      this.article.classList.add('ecommerce-video')
      this.portraitImage()
      window.addEventListener('featuredvideo', () => {
        this.portraitImage()
      })
      this.loadScript(this.run)
    },

    portraitImage() {
      let video = this.article.querySelector('#featured-video-player iframe')
      if (video && innerWidth/innerHeight < 1.78 && innerWidth > 768) {
        let image = this.article.querySelector('.post-header__image')
        if (image) {
          video.src = 'https://player.vimeo.com/video/' + image.dataset.videoPortrait + '?autoplay=1&loop=1&autopause=0&background=1' 
        }
      }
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

        if (r.isMobile() && document.documentElement.clientHeight > 900) {
          let fallbackVideo = this.article.querySelector('#featured-video-player iframe')
          let portraitVideo = this.article.querySelector('figure.post-header__image').getAttribute('data-video-portrait')

          fallbackVideo.setAttribute('data-src', `https://player.vimeo.com/video/${portraitVideo}?autoplay=1&loop=1&autopause=0&background=1`)
          fallbackVideo.setAttribute('src', `https://player.vimeo.com/video/${portraitVideo}?autoplay=1&loop=1&autopause=0&background=1`)
        }

        // move byline 
        let byline = this.article.querySelector('.post-subheader__byline')
        let date = this.article.querySelector('.post-subheader__meta-date')
        let headerText = this.article.querySelector('.post-header__text')
        headerText.insertAdjacentElement('beforeend', byline)
        headerText.insertAdjacentElement('beforeend', date)
        // add play button
        headerText.insertAdjacentHTML('beforeend', '<div class="play_button"><svg xmlns="http://www.w3.org/2000/svg" width="63" height="79" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg></div>')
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