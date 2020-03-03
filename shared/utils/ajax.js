function ajax(url, success, failure, method = 'GET', async = true) {
  if (!success) {
    success = function() { return }
  }
  if (!failure) {
    failure = function() { console.log('request to ' + url + ' failed') }
  }

  const xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (xhr.readyState === XMLHttpRequest.DONE) {
      if (xhr.status === 200) {
        success(xhr.response)
      } else {
        failure()
      }
    }
  };

  xhr.open(method, url, async);
  xhr.send();
}

export default ajax