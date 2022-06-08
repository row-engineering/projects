function loadScript(script, callback) {
  const el = document.createElement('script')
  const self = this
  el.src = '/wp-content/projects/vendor/' + script
  el.onerror = () => console.log('A required script failed to load')
  el.onload = function(){
    callback.bind(self).call()
  }
  document.body.insertAdjacentElement('beforeend', el)
}

export default loadScript