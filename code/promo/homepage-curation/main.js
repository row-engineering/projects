const mainCC = document.querySelector('.curated-collection')
if (mainCC) {
    const stubLink = mainCC.querySelector('a[href*="/support-global-journalism"]')

    if (stubLink) {
        const stub = stubLink.parentElement
        let darkMode = document.body.classList.contains('dark-mode')
        if (darkMode) { darkMode = 'false' }    
        stub.classList.add('promo__container')
     
        stub.innerHTML = `<div class="promo">
            <iframe src="/wp-content/projects/code/promo/audio-promo.html?location=homepage" height="156" title="Long Reads Audio Articles Promo"></iframe>
        </div>`

        const iframe = document.querySelector('.promo__container .promo iframe')
        window.addEventListener('message', e => {
            if (e.origin === location.origin) {
                let data = JSON.parse(e.data);
				if (iframe && data.placement === 'homepage') {
					iframe.height = `${data.height}px`
				}
            }
        })
    }
}
