console.log('Playlists project v4.1');

const contentEl = document.getElementById('content') || false;
if (contentEl) {

	contentEl.innerHTML = [
	   ' <div id="main">',
			'<header>',
				'<img src="/wp-content/projects/pages/player/images/logo.svg">',
			'</header>',
			'<div id="video-frame">',
				'<div id="video"></div>',
			'</div>',
			'<img id="background" alt="" style="">',
			'<div id="crt"></div>',
			'<div id="vignette"></div>',
	   ' </div>',
	   ' <div id="page">',
			'<div id="frame">',
				'<div id="player-controls">',
					'<div id="info">',
						'<div class="inner">',
							'<div id="links">',
								'<a href="/" class="link-youtube">',
									// '<svg height="20" width="30" viewBox="-35.20005 -41.33325 305.0671 247.9995">',
									// 	'<path d="M229.763 25.817c-2.699-10.162-10.65-18.165-20.748-20.881C190.716 0 117.333 0 117.333 0S43.951 0 25.651 4.936C15.553 7.652 7.6 15.655 4.903 25.817 0 44.236 0 82.667 0 82.667s0 38.429 4.903 56.85C7.6 149.68 15.553 157.681 25.65 160.4c18.3 4.934 91.682 4.934 91.682 4.934s73.383 0 91.682-4.934c10.098-2.718 18.049-10.72 20.748-20.882 4.904-18.421 4.904-56.85 4.904-56.85s0-38.431-4.904-56.85" fill="red"/>',
									// 	'<path d="M93.333 117.559l61.333-34.89-61.333-34.894z"/>',
									// '</svg>',
									// '<svg width="30px" height="30px" viewBox="0 0 752 752">',
									// 	'<path d="m497.55 228.2c-80.746-13.418-163.15-13.418-243.89 0-46.176 9.6719-74.984 39.465-74.984 78.34v138.13c0 39.465 28.809 68.867 75.773 78.93 40.164 6.7617 80.82 10.195 121.55 10.262 40.859-0.011719 81.645-3.375 121.95-10.066 45.781-8.6836 75.379-39.465 75.379-78.93v-138.13c0-39.266-29.602-70.047-75.773-78.535zm-57.223 156.68-98.664 59.199c-1.543 0.94141-3.3242 1.4219-5.1328 1.3828-1.7109-0.015626-3.3984-0.41797-4.9336-1.1836-3.1562-1.918-5.043-5.3867-4.9297-9.0781v-118.39c0.027344-3.5547 1.8945-6.8398 4.9297-8.6836 3.1445-1.6836 6.9219-1.6836 10.066 0l98.664 59.199h-0.003906c2.8984 1.8477 4.6523 5.0469 4.6523 8.4844s-1.7539 6.6367-4.6523 8.4844z"/>',
									// '</svg>',
								'</a>',
								'<a href="/" class="link-spotify">',
									// '<svg height="30px" width="30px" viewBox="0 0 168 168">',
									// 	'<path d="m83.996 0.277c-46.249 0-83.743 37.493-83.743 83.742 0 46.251 37.494 83.741 83.743 83.741 46.254 0 83.744-37.49 83.744-83.741 0-46.246-37.49-83.738-83.745-83.738l0.001-0.004zm38.404 120.78c-1.5 2.46-4.72 3.24-7.18 1.73-19.662-12.01-44.414-14.73-73.564-8.07-2.809 0.64-5.609-1.12-6.249-3.93-0.643-2.81 1.11-5.61 3.926-6.25 31.9-7.291 59.263-4.15 81.337 9.34 2.46 1.51 3.24 4.72 1.73 7.18zm10.25-22.805c-1.89 3.075-5.91 4.045-8.98 2.155-22.51-13.839-56.823-17.846-83.448-9.764-3.453 1.043-7.1-0.903-8.148-4.35-1.04-3.453 0.907-7.093 4.354-8.143 30.413-9.228 68.222-4.758 94.072 11.127 3.07 1.89 4.04 5.91 2.15 8.976v-0.001zm0.88-23.744c-26.99-16.031-71.52-17.505-97.289-9.684-4.138 1.255-8.514-1.081-9.768-5.219-1.254-4.14 1.08-8.513 5.221-9.771 29.581-8.98 78.756-7.245 109.83 11.202 3.73 2.209 4.95 7.016 2.74 10.733-2.2 3.722-7.02 4.949-10.73 2.739z"/>',
									// '</svg>',
								'</a>',
							'</div>',
							'<h2>&nbsp;</h2>',
							'<h3>&nbsp;</h3>',
							'<div id="progress">',
								'<div id="bar"></div>',
								'<span id="time">0:00</span>',
							'</div>',
						'</div>',
					'</div>',

					'<div id="control">',
						'<button aria-label="Previous" id="button-skip-back">',
							'<svg role="img" viewBox="0 0 16 16"><path d="M3.3 1a.7.7 0 01.7.7v5.15l9.95-5.744a.7.7 0 011.05.606v12.575a.7.7 0 01-1.05.607L4 9.149V14.3a.7.7 0 01-.7.7H1.7a.7.7 0 01-.7-.7V1.7a.7.7 0 01.7-.7h1.6z"></path></svg>',
						'</button>',
						'<button aria-label="Play" id="button-playpause" class="play">',
							'<svg id="icon-play" role="img" viewBox="0 0 16 16"><path d="M3 1.713a.7.7 0 011.05-.607l10.89 6.288a.7.7 0 010 1.212L4.05 14.894A.7.7 0 013 14.288V1.713z"></path></svg>',
							'<svg id="icon-pause" role="img" viewBox="0 0 16 16"><path d="M2.7 1a.7.7 0 00-.7.7v12.6a.7.7 0 00.7.7h2.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7H2.7zm8 0a.7.7 0 00-.7.7v12.6a.7.7 0 00.7.7h2.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7h-2.6z"></path></svg>',
						'</button>',
						'<button aria-label="Next" id="button-skip-forward">',
							'<svg role="img" viewBox="0 0 16 16"><path d="M12.7 1a.7.7 0 00-.7.7v5.15L2.05 1.107A.7.7 0 001 1.712v12.575a.7.7 0 001.05.607L12 9.149V14.3a.7.7 0 00.7.7h1.6a.7.7 0 00.7-.7V1.7a.7.7 0 00-.7-.7h-1.6z"></path></svg>',
						'</button>',
					'</div>',

				'</div>',
				'<div id="list">',
					'<ol></ol>',
				'</div>',
			'</div>',
		'</div>',
	].join('').replace(	'', '')
}

const Playlist = {

	init() {
		console.log('Init player v10.00.01');

		window.onYouTubeIframeAPIReady = this.onYouTubeIframeAPIReady
		window.Playlist = Playlist

		this.path = '/wp-content/projects/pages/player/'
		this.playState = -1;
		this.trackNumber = 0;
		this.tracks = this.shuffle( window.tracks || {} );
		this.gifs = this.shuffle( window.gifs || {} );

		this.run()
	},

	run() {
		console.log('Run: Track 0:', this.tracks[0].name );
		this.setBackground()
		this.initiatePlayer();
		this.addEvents()
	},

	addEvents() {
		const self = this
		document.body.addEventListener('click', (event) => {
			self.setBackground( true )
		});

		document.getElementById('button-playpause').addEventListener('click', function(e) {
			self.managePlayback(this)
			e.stopPropagation()
		});

		// document.getElementById('button-playpause').addEventListener('click', (event) => {
		// 	self.managePlayback(event)
		// 	event.stopPropagation()
		// });
	},

	setBackground( x ) {
		console.log('setBackground')
		const self = Playlist
		if (self.gifs.length === 0) {
			self.gifs = self.shuffle( gifs )
		}

		const gif = self.gifs.shift()
		const bkgndEl = document.getElementById( 'background' )

		if (x) {
			bkgndEl.src = self.path + '/gifs/static/' + ((Math.random() < 0.5) ? 1 : 2)+ '.gif'
			setTimeout(function(){
				bkgndEl.src = self.path + '/gifs/' + gif
			}, 422)
		} else {
			bkgndEl.src = self.path + '/gifs/' + gif
		}
	},

	shuffle: function( array ) {
		let i = array.length
		let t, r;
		while (0 !== i) {
			r = Math.floor( Math.random() * i );
			i -= 1; t = array[i]; array[i] = array[r]; array[r] = t;
		}
		return array
	},

	initiatePlayer() {
		var tag = document.createElement('script');
		tag.src = location.protocol + '//www.youtube.com/iframe_api';
		var firstScriptTag = document.getElementsByTagName('script')[0];
		firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
	},

	updateTrackInformation() {
		var track = this.tracks[ this.trackNumber ];
		document.querySelector('#info h2').innerText = track.name;
		document.querySelector('#info h3').innerText = track.artist;
		document.querySelector('#info #time').innerText = track.duration;
		// document.querySelector('#links').innerHTML = [
		// 	'<a href="' + track.youtube + '" class="link-youtube" target="_blank">YT</a>',
		// 	'<a href="' + track.spotify + '" class="link-spotify" target="_blank">SP</a>'
		// ].join('');
		var el = document.querySelector('#links');
		el.querySelector('.link-youtube').href = track.youtube;
		el.querySelector('.link-spotify').href = track.spotify;
	},

	renderTrackList() {
		console.log('renderTrackList')
		var trackListEl = document.querySelector('#list ol') || false;
		var html = '';
		if (trackListEl) {
			var i = 0;
			this.tracks.forEach(track => {
				html += [
					'<li data-name="' + track.name + '" data-track-index="' + i + '">',
						'<span style="">' + track.duration + '</span>',
						'<h2>' + track.name + '</h2>',
						'<h3>' + track.artist + '</h3>',
					'</li>'
				].join('');
				i++;
			});

			trackListEl.innerHTML = html;
			Playlist.setActiveTrackInList();

			// Track from list of Tracks

			setTimeout(function(){
				var trackEls = trackListEl.querySelectorAll('li');
				for (var i = 0, l = trackEls.length; i < l; i++) {
					trackEls[i].addEventListener('click', function() {
						var trackIndex = this.getAttribute('data-track-index');
						Playlist.playTrack( trackIndex );
					});
				}
			}, 42);

		}
	},

	setActiveTrackInList(){
		var trackEls = document.querySelectorAll('#list ol li');
		if (trackEls.length) {
			for (var i = 0, l = trackEls.length; i < l; i++) {
				if (i === parseInt(Playlist.trackNumber, 10)) {
					trackEls[i].className = 'active';
				} else {
					trackEls[i].className = '';
				}
			}
		}
	},

	getVideoId( track ){
		return track.youtube.replace('https://www.youtube.com/watch?v=', '');
	},

	playTrack( trackIndex ) {
		var self = Playlist;
		var track = self.tracks[ trackIndex ];
		if (track) {
			self.trackNumber = trackIndex;
			var videoId = self.getVideoId( track );
			self.player.loadVideoById(videoId);
			self.updateTrackInformation();
			self.setActiveTrackInList();
		} else {
			console.warn('Unable to get track information');
		}
	},

	playCurrentTrack() {
		console.log('Play', Playlist.player);
		Playlist.player.playVideo();
		Playlist.setActiveTrackInList();
	},

	playNextTrack(){
		// Debug helpder: Playlist.player.seekTo( 60*3+40 );
		var self = Playlist;
		var numberOfTracks = self.tracks.length;

		var trackNumber = self.trackNumber + 1;
		if (trackNumber >= numberOfTracks) {
			trackNumber = 0; // Loop to beginning
		}

		self.playTrack( trackNumber )
		self.setActiveTrackInList();
	},

	pauseCurrentTrack() {
		console.log('pauseCurrentTrack');
		Playlist.player.pauseVideo();
	},

	renderPlayer() {
		console.log('renderPlayer', this.tracks)
		/* https://developers.google.com/youtube/player_parameters */
		var track = this.tracks[ 0 ];
		var videoId = Playlist.getVideoId( track );
		window.Playlist.player = new YT.Player('video', {
			height: '400',
			width:  '600',
			videoId: videoId,
			playerVars: {
				'fs': 0,
				'rel': 0,
				'controls': 0,
				'disablekb': 1,
				'playsinline': 1,
				'enablejsapi': 1,
				'modestbranding': 1,
				'iv_load_policy': 3,
			},
			events: {
				'onReady': this.onPlayerReady,
				'onStateChange': this.onPlayerStateChange
			}
		});

	},

	onPlayerReady(event) {
		Playlist.updateTrackInformation();
	},

	onPlayerStateChange(event) {
		var self = Playlist;
		const data = parseInt(event.data, 10)
		self.playState = data;
		if (data === YT.PlayerState.PLAYING) {
			// console.log('PLAYING')
			self.managePlayBackButton('pause');
			self.updateRemainingTime();
		}

		if (data === YT.PlayerState.PAUSED) {
			// console.log('PAUSED')
			self.managePlayBackButton('play');
		}

		if (data === YT.PlayerState.ENDED) {
			// console.log('ENDED')
			self.playNextTrack();
		}
	},

	managePlayback(el, x) {
		var action = el.className;
		if (action === 'play') {
			this.playCurrentTrack()
		} else {
			this.pauseCurrentTrack()
		}
	},

	managePlayBackButton( status ) {
		console.log('managePlayBackButton', status)
		var el = document.getElementById('button-playpause');
		var action = el.className;
		el.className = status;
	},

	updateRemainingTime(){
		if (this.playState === YT.PlayerState.PLAYING) {
			var self = this;
			setTimeout(function(){
				var duration = Playlist.player.getDuration();
				var current = Playlist.player.getCurrentTime();
				var diff = duration - current;
				var minutes = parseInt(diff / 60, 10);
				var seconds = parseInt(diff % 60, 10);
				seconds = (seconds <10) ? '0' + seconds : seconds;
				document.querySelector('#info #time').innerText = (minutes > 0) ? minutes + ':' + seconds : seconds;
				document.getElementById('bar').style.width = ((100 * current) / duration ).toFixed(2) + '%';
				self.updateRemainingTime()
			}, 1000);
		}
	},

	/* YouTube Callback */

	onYouTubeIframeAPIReady() {
		console.log('onYouTubeIframeAPIReady')
		Playlist.renderPlayer();
		Playlist.renderTrackList()
	}
};

Playlist.init()

