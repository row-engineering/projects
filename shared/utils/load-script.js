function loadScript(script, callback) {
  const el = document.createElement('script')
  const self = this
  el.src = '/wp-content/projects/vendor/' + script
  el.onload = function(){
    callback.bind(self).call()
  }
  document.body.insertAdjacentElement('beforeend', el)
}

export default loadScript