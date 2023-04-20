// https://restofworld.org/2020/meet-the-influencers/

import Templates from './templates'
import social from '../../shared/social'

import ajax from '../../shared/utils/ajax'
import '../../shared/utils/template'

(function() {
  const Influencers = {
    loadData() {
      this.key = 'influencer'
      if (window.mtiConfig && mtiConfig.key) {
        this.key = mtiConfig.key
      }
      const indexData = `/wp-content/projects/data/${this.key}/index.json`
      ajax(indexData, this.init.bind(this), this.redirect404 )
    },

    init(data) {
      this.container = document.getElementById('blue-sky')
      this.data = {
        influencers: {},
        socialBtns: { social }
      }
      this.html = {}
      this.hed = document.querySelector('.post-header__text__title').innerText || 'Meet the influencers'
      this.mtiRecirc = this.setMTIRecirc()

      try {
        this.tidyInfluencerData(JSON.parse(data))
      } catch(e) {
        this.redirect404()
      }

      this.loadPage()
      window.addEventListener('popstate', () => this.loadPage())
    },

    tidyInfluencerData(data) {
      data = data.filter(inf => {
        return (
          inf.handle                      !== '' &&
          inf.link                        !== '' &&
          inf.platform                    !== '' &&
          inf.name                        !== '' &&
          inf.followers                   !== '' &&
          inf['intro-bio']                !== '' &&
          inf['profile-image']            !== '' &&
          inf['profile-image-thumbnail']  !== '' &&
          inf['profile-image-preload']    !== '' &&
          (inf.city !== '' || inf.country !== '')
        )
      })
      data.map(inf => inf.websafeHandle = inf.handle.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())

      this.data.influencers = data
    },

    loadPage() {
      if (!window.location.hash) {
        this.showLanding(false)
      } else {
        const influencer = this.getHashParam()
        influencer ? this.loadInfluencer(influencer, false) : this.showLanding(true)
      }
    },

    loadInfluencer(influencer, updateHistory) {
      if (this.html[influencer]) {
        // TO DO: create data cache
      } else {
        const influencerData = `/wp-content/projects/data/${this.key}/${influencer}.json`
        ajax(influencerData, this.showInfluencer.bind(this, influencer, updateHistory), () => this.showLanding(true))
      }
    },

    showLanding(updateHistory) {
      if (this.html.landingPage) {
        this.container.innerHTML = this.html.landingPage
      } else {
        const emojiClass = window.mtiConfig && mtiConfig.emoji ? mtiConfig.emoji : 'hearts'
        const data = {
          hed: this.hed,
          dek: document.querySelector('.post-header__text__dek').innerText,
          byline: document.querySelector('.post-subheader__byline').innerHTML,
          influencers: this.data.influencers,
          mtiRecirc: this.mtiRecirc,
          socialBtns: { social: this.updateSocialLinks(this.hed) },
          emojiClass
        }
        const landingPageHTML = template(Templates.landingPage, data)

        this.container.innerHTML = landingPageHTML
        this.html.landingPage = landingPageHTML.replace('emoji animate', 'emoji') // this means the emoji will only animate on the first visit to the landing page
      }

      const linksSelector = '.landing-index__item'
      this.initPage('landing', linksSelector)

      if (updateHistory) {
        const title = 'Meet the Influencer'
        const hash = ' '
        this.updateHistory(title, hash)
      }
    },

    showInfluencer(influencer, updateHistory, response) {
      const content = JSON.parse(response)
      const info = this.data.influencers.filter(i => i.websafeHandle === influencer)[0]
      const qTotal = content.filter(i => i.type.toLowerCase() === 'question').length
      const data = {
        index: this.data.influencers,
        socialBtns:  { social: this.updateSocialLinks(`${influencer} | ${this.hed}`) },
        influencer: {
          content,
          info,
          qTotal
        }
      }

      this.container.innerHTML = template(Templates.influencerPage, data)

      const linksSelector = '.influencer-nav__list-item'
      this.initPage('influencer', linksSelector)

      if (updateHistory) {
        const title = `Meet the Influencer - ${data.influencer.info.name}`
        const hash = `#/influencer/${data.influencer.info.websafeHandle}`
        this.updateHistory(title, hash)
      }

      // set active influencer in nav
      document.querySelector(`.influencer-nav__list-item[data-id="${influencer}"]`).classList.add('active')
    },

    removeMastheadElements() {
        // remove masthead logo on influencer page
        let a = document.getElementsByClassName('masthead-branding')
        if (a.length >= 1) {
          a[0].style='display:none;'
        } 
        // remove masthead eyebrow mobile
        if (r.isMobile() === true) { 
          let a = document.getElementsByClassName('masthead-eyebrow');
            if (a.length >= 1) {
            a[0].style='display:none;'
          }
        }
      },

    displayMastheadElements() {
        //Display masthead logo  
        let a = document.getElementsByClassName('masthead-branding')
        if (a.length >= 1) {
          a[0].style='display:true;'
        } 
        // Display masthead eyebrow mobile
        if (r.isMobile() === true) { 
          let a = document.getElementsByClassName('masthead-eyebrow');
            if (a.length >= 1) {
            a[0].style='display:true;'
          }
        }
      },  

    initPage(pageType, linksSelector) {
      if (pageType === 'landing') {
        // initiate newsletter signup form
        const newsletterForm = document.querySelector('.landing-footer__newsletter-form')

        this.displayMastheadElements()
        if (window.NewsletterSignup) {
          new NewsletterSignup(newsletterForm)
        } else {
          window.addEventListener('newslettersReady', () => new NewsletterSignup(newsletterForm))
        }
      } else if (pageType === 'influencer') {
        this.removeMastheadElements()
        // add event listener for link back to landing page
        document.querySelector('.influencer__landing-link').addEventListener('click', () => this.showLanding(true))
      }

      document.documentElement.scrollTop = 0

      this.addInfluencerLinkListeners(linksSelector)

      if (window.LazyLoad) {
        LazyLoad.observe()
      } else {
        window.addEventListener('lazyloadReady', () => LazyLoad.observe())
      }

      if (window.Sharing) {
				Sharing.customize()
			} else {
				window.addEventListener('sharingReady', () => Sharing.customize())
			}
    },

    updateHistory(title, hash) {
      history.pushState(null, title, hash)
    },

    addInfluencerLinkListeners(selector) {
      const infLinks = document.querySelectorAll(selector)
      for (let i = 0, l = infLinks.length; i < l; i++) {
        const inf = infLinks[i]
        inf.addEventListener('click', (e) => this.loadInfluencer(e.currentTarget.dataset.id, true))
      }
    },

    updateSocialLinks(headline) {
      const link = location.href + '?utm-source=sharing'
      const linkEncoded = encodeURIComponent(link)
      const headEncoded = encodeURIComponent(headline)
      const social = []

      this.data.socialBtns.social.forEach(platform => {
        let href = platform.link
        href = href.replace(/_LINK_/g, link)
        href = href.replace(/_ENCODEDLINK_/g, linkEncoded)
        href = href.replace(/_HEAD_/g, headEncoded)
        social.push({ medium: platform.medium, link: href })
      })

      return social
    },

    setMTIRecirc() {
      let recircs = []
      const mtiRecirc = {
        'influencer': {
          text: 'Meet our first round of influencers',
          link: '/2020/meet-the-influencers/'
        },
        'influencer-activists': {
          text: 'Meet our second round of influencers - activists',
          link: '/2020/meet-the-influencers-activists'
        }
      }
      delete mtiRecirc[this.key]
      for (const mti in mtiRecirc) {
        if (mtiRecirc.hasOwnProperty(mti)) {
          recircs.push(mtiRecirc[mti])
        }
      }
      return recircs
    },

    getHashParam() {
      const hash = window.location.hash.substring(1)
      const matches = hash.match(/influencer\/([\w-_]+)/)
      return matches ? matches[1] : false
    },

    redirect404() {
      document.getElementById('blue-sky').style.display = 'none'
      document.querySelector('.post-container').style.display = 'block'
    }
  }

  Influencers.loadData()
}())