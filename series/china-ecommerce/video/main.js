(function () {
  const VimeoFullscreen = {
    init() {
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
      var iframe = document.querySelector('.post-content .embed--vimeo iframe');
      var player = new Vimeo.Player(iframe);
      if (player) {
        // fix header on tall screens (make header take up 100vw)
        let sources = document.querySelectorAll('.post-header__image source')
        sources.forEach((source, idx) => {
          if (idx === 0) {
            source.setAttribute('media', '(orientation: landscape)')
          } else {
            source.setAttribute('media', '(orientation: portrait)')
          }
        })

        if (r.isMobile() && document.documentElement.clientHeight > 900) {
          let fallbackVideo = document.querySelector('#featured-video-player iframe')
          let portraitVideo = document.querySelector('figure.post-header__image').getAttribute('data-video-portrait')

          fallbackVideo.setAttribute('data-src', `https://player.vimeo.com/video/${portraitVideo}?autoplay=1&loop=1&autopause=0&background=1`)
          fallbackVideo.setAttribute('src', `https://player.vimeo.com/video/${portraitVideo}?autoplay=1&loop=1&autopause=0&background=1`)
        }

        // move byline 
        let byline = document.querySelector('.post-subheader__byline')
        let headerText = document.querySelector('.post-header__text')
        headerText.insertAdjacentElement('beforeend', byline)
        // add play button
        headerText.insertAdjacentHTML('beforeend', '<div class="play_button"><svg xmlns="http://www.w3.org/2000/svg" width="63" height="79" viewBox="0 0 63 79" fill="none"><path d="M63 39.5L3.99968e-06 78.0381L7.36879e-06 0.961866L63 39.5Z" fill="white"/></svg></div>')
        let playBtn = headerText.querySelector('.play_button')
        //add x button
        let closeBtn = document.createElement('div')
        closeBtn.classList.add('closeBtn')
        closeBtn.innerHTML = '<svg aria-label="Close"><use xlink:href="#X"></use></svg>'
        let embed = document.querySelector('.embed--vimeo')
        embed.insertAdjacentElement('afterbegin', closeBtn)

        playBtn.addEventListener('click', function () {
          player.play().then(function () {
            document.body.classList.add('playing')
          })
        })

        closeBtn.addEventListener('click', function () {
          player.pause().then(function () {
            document.body.classList.remove('playing')
          })
        })
      }
    }
  }

  VimeoFullscreen.init()
}())