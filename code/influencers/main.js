import Templates from './templates'
import social from '../../shared/social'

import ajax from '../../shared/utils/ajax'
import '../../shared/utils/template'

(function() {
  const Influencers = {
    loadData() {
      const indexData = '/wp-content/projects/data/influencer/index.json'
      ajax(indexData, this.init.bind(this), this.redirect404 )
    },

    init(data) {
      this.container = document.getElementById('blue-sky')
      this.data = {
        influencers: {},
        socialBtns: { social }
      }
      this.html = {}

      try {
        this.data.influencers = this.tidyInfluencerData(JSON.parse(data))
      } catch(e) {
        this.redirect404()
      }
      
      this.loadPage()
      window.addEventListener('hashchange', this.loadPage.bind(this))
    },

    tidyInfluencerData(data) {
      data = data.filter(inf => {
        return (
          inf.publish.toLowerCase()[0]    === 'y' &&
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
      
      return data
    },

    loadPage() {
      if (!window.location.hash) {
        this.showLanding(false)
      } else {
        const influencer = this.getHashParam()
        influencer ? this.loadInfluencer(influencer) : this.showLanding(true)
      }
    },

    getHashParam() {
      const hash = window.location.hash.substring(1)
      const matches = hash.match(/influencer\/([\w-_]+)/)
      return matches ? matches[1] : false
    },

    loadInfluencer(influencer) {
      if (this.html[influencer]) {
        // TO DO: create data cache
      } else {
        const influencerData = `/wp-content/projects/data/influencer/${influencer}.json`
        ajax(influencerData, this.showInfluencer.bind(this, influencer), () => { this.showLanding(true) })
      }
    },

    showLanding(redirect) {
      if (this.html.landingPage) {
        this.container.innerHTML = this.html.landingPage
      } else {
        const data = {
          influencers: this.data.influencers,
          socialBtns: { social: this.updateSocialLinks('Meet the Influencer') }
        }
        const landingPageHTML = template(Templates.landingPage, data)
        
        this.container.innerHTML = landingPageHTML
        this.html.landingPage = landingPageHTML.replace('hearts animate', 'hearts') // this means the hearts will only animate on the first visit to the landing page
      }
      
      document.documentElement.scrollTop = 0
      
      LazyLoad.observe()
      Sharing.customize()
      
      const newsletterForm = document.querySelector('.landing-footer__newsletter-form')
      new NewsletterSignup(newsletterForm)

      if (redirect) history.pushState(null, 'Meet the Influencer', ' ')
    },

    showInfluencer(influencer, response) {
      const content = JSON.parse(response)
      const info = this.data.influencers.filter(i => i.websafeHandle === influencer)[0]
      const qTotal = content.filter(i => i.type.toLowerCase() === 'question').length
      const data = {
        index: this.data.influencers,
        socialBtns:  { social: this.updateSocialLinks(`${influencer} | Meet the Influencer`) },
        influencer: {
          content,
          info,
          qTotal
        }
      }

      this.container.innerHTML = template(Templates.influencerPage, data)
      document.querySelector(`.influencer-nav__list-item[data-id="${influencer}"]`).classList.add('active')
      
      // const influencerIndex = document.querySelector('.influencer-nav__list')
      // const influencerIndexItem = document.querySelector(`.influencer-nav__list-item[data-id="${influencer}"]`)
      // influencerIndexItem.classList.add('active')
      // influencerIndex.removeChild(influencerIndexItem)
      // influencerIndex.insertAdjacentElement('afterbegin', influencerIndexItem)      

      document.documentElement.scrollTop = 0
      
      LazyLoad.observe()
      Sharing.customize()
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

    redirect404() {
      // window.location.hash = ''
      // window.location.pathname = '/404'
      document.getElementById('blue-sky').style.display = 'none'
      document.querySelector('.post-container').style.display = 'block'
    }
  }

  Influencers.loadData()
}())