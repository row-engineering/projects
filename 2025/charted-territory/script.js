


window.addEventListener('DOMContentLoaded', function() {

	const isReduced = window.matchMedia(`(prefers-reduced-motion: reduce)`) === true || window.matchMedia(`(prefers-reduced-motion: reduce)`).matches === true;

	if (!!isReduced) {
		// noop
	} else {
		const wrapperImage = document.querySelector('article .post-main figure.post-header__image div.image__wrapper');
		if (wrapperImage) {
			const img = wrapperImage.querySelector('img');
			if (img) {
				const iframe = document.createElement('iframe');
				iframe.src = '/wp-content/projects/2025/charted-territory/index.html';
				iframe.width = img.width || img.clientWidth || '100%';
				iframe.height = img.height || img.clientHeight || '100%';
				iframe.style.border = '0';
				iframe.scrolling = 'no';
				iframe.frameborder = '0';
				iframe.style.display = 'block';
				wrapperImage.replaceChild(iframe, img);
			}
		}

		const wrapperVideo = document.querySelector('article .post-content figure div.image__wrapper');
		if (wrapperVideo) {
			const img = wrapperVideo.querySelector('img');
			if (img) {
				const observer = new IntersectionObserver(entries => {
					entries.forEach(entry => {
						if (!entry.isIntersecting) return;
						const video = document.createElement('video');
						video.src = '/wp-content/projects/2025/charted-territory/all-those-charts-roy-blade-runner.mp4';
						video.autoplay = true;
						video.loop = true;
						video.muted = true;
						video.controls = true;
						video.playsInline = true;
						video.style.width = '100%';
						video.style.height = 'auto';
						video.style.display = 'block';
						wrapperVideo.replaceChild(video, img);
						observer.disconnect();
					});
				}, {
					threshold: 0.1
				});
				observer.observe(wrapperVideo);
			}
		}
	}
});