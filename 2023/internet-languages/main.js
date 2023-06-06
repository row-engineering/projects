(function () {
  const InternetLangs = {
    init() {
			this.fixEmbedWidth()
      this.setEmbedFallbackImgs()
      this.addEventListeners()
    },

		fixEmbedWidth() {
			// wordpress bug resets the embed to inline every time the article is saved; this is a failsafe
			const embed = document.querySelector('.embed--restofworld')
			if (embed && !embed.classList.contains('embed--fullwidth')) {
				embed.classList.add('embed--fullwidth')
			}
		},

    setEmbedFallbackImgs() {
      this.embeds = document.querySelectorAll('.embed--restofworld')
      this.embeds.forEach(embed => {
        if (embed.classList.contains('embed--fallback')) {
          this.setEmbedFallbackImg(embed)
        }
      })

      if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
      }
    },

    setEmbedFallbackImg(embed) {
      const image = embed.querySelector('.image')
      if (image) {
        const imageWrapper = image.querySelector('.image__wrapper')
        const embedWrapper = embed.querySelector('.embed__wrapper')
        const embedId = embedWrapper.id.replace('-index', '')
        const img = imageWrapper.querySelector('img')
        const loaded = !image.classList.contains('unloaded')
        const imgDir = `/wp-content/projects/2023/internet-languages/embeds/${embedId}/fallbacks`

        let src, srcset
        if (!loaded) {
          src = 'data-src'
          srcset = 'data-srcset'
        } else {
          src = 'src'
          srcset = 'srcset'
        }

        imageWrapper.innerHTML = `
          <picture>
            <source ${srcset}="${imgDir}/desktop.jpg" media="(min-width: 768px)">
            <source ${srcset}="${imgDir}/mobile.jpg" media="(max-width: 768px)">
            <img sizes="${img.sizes}" ${src}="${imgDir}/mobile.jpg">
          </picture>
        `
      }
    },

    addEventListeners() {
      window.addEventListener('message', e => {
        if (e.origin === location.origin) {
          this.embeds.forEach(embed => {
            const iframe = embed.querySelector('iframe')
            if (iframe.contentWindow === e.source) {
              const height = JSON.parse(e.data)
              iframe.height = `${height}px`
            }
          })
        }
      })

			document.body.addEventListener('click', e => {
				if ( !e.target.closest('.embed--restofworld') ) {
					this.embeds.forEach(e => {
						const iframe = e.querySelector('iframe')
						if (iframe) {
							iframe.contentWindow.postMessage('outside-click')
						}
					})
				}
			})
    }
  }

  InternetLangs.init()
}())