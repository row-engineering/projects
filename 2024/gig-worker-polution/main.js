(function () {
  const Pollution = {
    init() {
			this.smoggyText()
			this.videoStyling()
    },

		smoggyText() {
			this.saveHeaderVars()
      this.styleHeadline()
      this.blurHeader()
      this.blurHeadings()
      this.blurHeaderOnScroll()
		},

		saveHeaderVars() {
      this.title = document.querySelector('.post-header__text__title')
      this.header = document.querySelector('.post-header__text')
      this.conveyor = document.querySelector('.conveyor')
			if (this.conveyor) {
				this.lastScreen = this.conveyor.querySelector('.conveyor .conveyor-screen:last-child')
				this.conveyorHeight = this.conveyor.clientHeight
			}
		},

    styleHeadline() {
      let words = this.title.innerText.split(' ')
      let lastWord = words.pop()
      this.title.innerHTML = words.join(' ') + ' <span class="highlight">' + lastWord + '</span>'
    },

    blurHeaderOnScroll() {		
      //let isFixed = document.querySelector('.conveyor--fixed')
      //if (isFixed) {
      //  this.header.classList.add('fixed')
      //}

      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          if (mutation.attributeName === 'class' && mutation.target.classList.contains('conveyor--fixed')) {
            this.header.classList.add('fixed')
          } else {
            this.header.classList.remove('fixed')
          }
        });
      });

      //const config = { attributes: true, childList: false, subtree: false };
      //observer.observe(this.conveyor, config)
      window.addEventListener('scroll', () =>  this.blurHeader())
    },

    blurHeader() {
      let bottom = this.lastScreen.getBoundingClientRect().bottom
      if (bottom > 0) {
        let percent = 10 - ((this.lastScreen.getBoundingClientRect().bottom / this.conveyorHeight) * 10)
        this.header.setAttribute('style', `--blur: ${percent}px; --opacity: calc(1 - ${percent}/10);`)
      }

	  // fix bug where if user scrolls up to quickly, conveyor isn't fixed
	  let conveyor = this.conveyor.getBoundingClientRect()
	  if (conveyor.top <= 0 && conveyor.bottom >= window.innerHeight) {
		this.header.classList.add('fixed')
	  } else {
		this.header.classList.remove('fixed')
	  }
    },

    blurHeadings() {
      let headings = document.querySelectorAll('.post-content h1, .post-content h2, .post-content h3')
      let that = this
      const blurOut = function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            function scrollFade() {
              let element = entry.target
              let totalHeight = window.innerHeight
              if (element === that.title) {
                totalHeight = (totalHeight / 2) - that.title.getBoundingClientRect().height
              }

              let percent = 5 - ((element.getBoundingClientRect().y / totalHeight) * 5)
              element.setAttribute('style', `--blur: ${percent}px; --opacity: calc(1 - ${percent}/10);`)
              if (element.getBoundingClientRect().y < 0) {
                window.removeEventListener('scroll', scrollFade);
              }
            }
            window.addEventListener('scroll', scrollFade);
          }
        })
      }

      const headerObserver = new IntersectionObserver((entries) => blurOut(entries), { threshold: [0, .5, 1] })
      headings.forEach((heading) => {
        headerObserver.observe(heading)
      })
    },

		videoStyling() {
			this.videos = {
				orientation: this.getVideoOrientation(),
				containers: this.getVideoContainers()
			}

			this.videos.containers.forEach(contObj => {
				this.insertVideo(contObj)
				this.styleHeading(contObj.el)
			})

			window.addEventListener('debouncedresize', () => this.setVideoOrientation())
		},

		getVideoContainers() {
			return [...document.querySelectorAll('.smog-video')].map(el => {
				return { el }
			})
		},

		insertVideo(contObj) {
			const landscapeVideoClass = contObj.el.className.match(/smog-video-landscape-([\d]+)/)
			if (landscapeVideoClass) {
				contObj.landscapeID = landscapeVideoClass[1]

				const portraitVideoClass = contObj.el.className.match(/smog-video-portrait-([\d]+)/)
				if (portraitVideoClass) {
					contObj.portraitID = portraitVideoClass[1]
				}

				const container = contObj.el.querySelector('.image__container')
				if (container) {
					const videoHTML = '<iframe width="100%" height="100%" scrolling="no" frameborder="0"></iframe>'
					container.insertAdjacentHTML('beforeend', videoHTML)
					
					contObj.iframe = container.querySelector('iframe')

					if (this.videos.orientation === 'portrait' && contObj.portraitID) {
						contObj.iframe.dataset.src = this.getVimeoURL(contObj.portraitID)
						contObj.iframe.className = 'video-portrait'
					} else {
						contObj.iframe.dataset.src = this.getVimeoURL(contObj.landscapeID)
						contObj.iframe.className = 'video-landscape'
					}

				}
			}
		},

		getVimeoURL(vimeoID) {
			return `https://player.vimeo.com/video/${vimeoID}?loop=1&playsinline=1&autoplay=1&autopause=0&background=1`
		},

		getVideoOrientation() {
			return window.matchMedia('(orientation: portrait) and (max-width: 600px)').matches ? 'portrait' : 'landscape'
		},

		setVideoOrientation() {
			const orientation = this.getVideoOrientation()
			if (this.videos.orientation !== orientation) {
				this.videos.containers.forEach(contObj => {
					if (contObj.iframe && contObj.portraitID) {	// if no portrait ID, then it's not responsive anyway so we skip
						const newURL = orientation === 'portrait' ? this.getVimeoURL(contObj.portraitID) : this.getVimeoURL(contObj.landscapeID)
						contObj.iframe.className = `video-${orientation}`
						if (contObj.iframe.src) {
							contObj.iframe.src = newURL
						} else {
							contObj.iframe.dataset.src = newURL
						}
					}
				})
				this.videos.orientation = orientation
			}
		},

		styleHeading(el) {
			const placeTime = el.querySelector('.figcaption__caption strong')
			if (placeTime) {
				const bits = placeTime.innerText.split(', ')
				if (bits.length >= 3) {
					const time = bits.pop()
					const place = bits.join(', ')
					
					const headingHTML = `
						<h5 class="smog-video__heading">
							<span class="video-place">${place}</span>
							<span class="video-time">${time}</span>
						</h5>
					`
					el.insertAdjacentHTML('beforebegin', headingHTML)

					placeTime.parentElement.removeChild(placeTime)
				}
			}
		},
  }

  Pollution.init()
}())