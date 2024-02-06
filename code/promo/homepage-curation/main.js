const mainCC = document.querySelector('.curated-collection')
if (mainCC) {
    const stubLink = mainCC.querySelector('a[href*="/support-global-journalism"]')

    if (stubLink) {
        const stub = stubLink.parentElement
        let darkMode = document.body.classList.contains('dark-mode')
        if (darkMode) { darkMode = 'false' }    
        stub.classList.add('promo__container')
     
        stub.innerHTML = `<div  class="promo">
        <iframe src="/wp-content/projects/code/promo/audio-promo.html?dark=${darkMode}&palette=orange" height="183" width="${stub.clientWidth}" title="Long Reads Audio Articles Promo"></iframe>
    </div>`
    }
}
