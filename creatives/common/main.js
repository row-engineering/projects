let container = '';
document.addEventListener('DOMContentLoaded', function () {
  const params = new URLSearchParams(location.search);
  const darkMode = params.get('dark');

  let body = document.documentElement
  if (darkMode === 'true') {
    body.classList.add('dark-mode')
  }

  const viewFrom = params.get('placement');
	const promo = params.get('promo')
  container = document.querySelector('body > *'); // searches for first child / container element of iframe
  let data = { width: container.clientWidth, height: container.clientHeight + 15, placement: viewFrom, promo: promo };
  window.parent.postMessage(JSON.stringify(data), location.origin);
});

window.addEventListener('resize', () => {
  const params = new URLSearchParams(location.search)
  const viewFrom = params.get('placement')
  const promo = params.get('promo')
  let data = { width: container.clientWidth, height: container.clientHeight + 15, placement: viewFrom, promo: promo };
  window.parent.postMessage(JSON.stringify(data), location.origin);
});

window.addEventListener('message', (e) => {
  if (e.origin !== location.origin || !e.data) return;
  
  let msg
  if (e.data.constructor === Object) {
    msg = e.data
  } else {
    try {
      msg = JSON.parse(e.data)
    } catch (e) {}
  }

  if (msg && msg.type === 'palette' && msg.colors) {
    for (const [variable, color] of Object.entries(msg.colors)) {
      document.body.style.setProperty(`--${variable}`, color);
    }
  }
})