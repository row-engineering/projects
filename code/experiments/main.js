var labs = {
	experiments: {
		'dark-mode': {
			'name': 'Darkmode',
			'description': 'Light-on-dark color scheme',
			'status': 'active',
			'id': 'dm'
		},
		'article-recirc': {
			'name': 'Recirculation: Preload Story',
			'description': 'New alternative recirculation treatment',
			'status': 'development',
			'id': 'recirc-preload'
		},
		// 'infinite-scroll': {
		// 	'name': 'Infinite Scroll',
		// 	'description': 'As you reach the end of the current article, we\'ll automatically load a new article underneath (active only on Reports)',
		// 	'status': 'development',
		// 	'id': 'dpv'
		// },
		'text-to-speech': {
			'name': 'Text to Speech',
			'description': 'Sandbox to use browsers text-to-speech API to allow articles to be read',
			'status': 'hold',
			'id': 'tts'
		},
	},

	labels: {
		'most-popular-articles': 'Snapshot of most popular story data to display faster as you go from page to page',
		'_palette': 'When a palette color is assigned, it is stored so we can use it consistently',
		'most-popular-cachetime': 'Notes the last time Most Popular story data was requested. If older than 10 minutes we make a new request',
		'nl': 'We don\'t want to ask you to sign-up for our newsletter of we happen to know that you already did or declined to do so',
		'dark-mode': 'Dark mode setting',
		'list-hotspot-pulse': 'Article experience setting',
	},

	init: function(){
		this.render();
		this.addEvents();
	},

	render: function() {
		this.renderExperimentsList();
		this.renderLocalStorageList();
	},

	renderExperimentsList: function(){
		var html = '';
		for (var key in this.experiments) {
			if (this.experiments.hasOwnProperty(key)) {
				html += this.addItem(key)
			}
		}

		var div = document.createElement('DIV');
		div.id = 'lab-experiments';
		div.innerHTML = html;
		document.querySelector('article .page-content').appendChild( div );

		if (window.DarkModeToggle) {
			var dmToggle = document.querySelector('.lab-item .dm-select')
			if (dmToggle) {
				DarkModeToggle.trackToggle(dmToggle)
			}
		}
	},

	addItem: function( key ) {
		var html = '';
		var item = this.experiments[key];

		var setting = key === 'dark-mode' ? this.getDarkModeToggle() : this.getCheckbox( key )

		if (item.status === 'active' || item.status === 'development' ) {
			html = `
				<div class="lab-item" id="lab-${key}">
					<div class="lab-item-text">
						<label for="${item.name}">${item.name}</label>
						<p>${item.description}</p>
						<span>${item.status}</span>
					</div>
					<div class="lab-item-switch">
						${setting}
					</div>
				</div>
			`
		}

		return html;
	},

	getCheckbox: function ( key ) {
		var c = ''
		var status = localStorage.getItem( key );
		if (status) {
			c = ' checked';
		}

		return `<input type="checkbox" name="${key}"${c}>`
	},

	getDarkModeToggle: function() {
		return `
			<div class="dm-select" data-selected="auto">
				<input type="radio" name="dark-mode" value="off">
				<input type="radio" name="dark-mode" value="auto" checked>
				<input type="radio" name="dark-mode" value="on">
				<div class="dm-select__slider">
					<span class="dm-select__toggle">
						<svg data-icon="daymode" aria-label="Turn night mode off"><use xlink:href="#daymode"></use></svg>
						<svg data-icon="automode" aria-label="Turn night mode to auto"><use xlink:href="#automode"></use></svg>
						<svg data-icon="nightmode" aria-label="Turn night mode on"><use xlink:href="#nightmode"></use></svg>
					</span>
				</div>
			</div>
		`
	},

	renderLocalStorageList: function() {
		var tables = '';
		if (window.localStorage) {
			var deleteBtnHTML = '<button class="ls-delete" title="Delete">&times;</button>';
			for (var i = 0; i < localStorage.length; i++){
				var k = localStorage.key( i );
				var v = localStorage.getItem( k );

				if (k.startsWith('WP_')) {
					continue;
				}

				var label = this.labels[k] || false

				var desc = (label) ? `
					<tr>
						<td>Explanation</td>
						<td class="lab-ls-desc">${label}</td>
					</tr>
				` : ''

				if (v.length > 199 ) {
					v = `<span class="truncate" contenteditable="true" data-key="${k}">${v}</span>${deleteBtnHTML}<button class="ls-toggle down">&raquo;</button>`;
				} else {
					v = `<span contenteditable="true" data-key="${k}">${v}</span>${deleteBtnHTML}`;
				}

				var cleanKey = k.replace(/[\W_]+/g,'');

				tables += `
					<table id="key-${cleanKey}">
						<tr>
							<td>Name</td>
							<td class="lab-ls-val">${k}</td>
						</tr>
						<tr>
							<td>Value</td>
							<td class="lab-ls-val">${v}</td>
						</tr>
						${desc}
					</table>
				`;
			}
		}

		var html = `
			<hr>
			<h3>Device Settings</h3>
			<p>We save <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank" title="Learn more about localStorage">state</a> information on your device to provide a better site experience. None of this information is collected or shared.</p><p>You can delete or modify it. Nothing terrible will happen.</p>
			${tables}
		`;

		var div = document.querySelector('#lab-ls') || false;
		if (!div) {
			var div = document.createElement('DIV');
			div.id = 'lab-ls';
			div.innerHTML = html;
			document.querySelector('article .page-content').appendChild( div );
		}
		div.innerHTML = html;
	},

	addEvents: function() {

		/* Check box to enable/disable experiemnts */
		var checboxes = document.querySelectorAll('article .lab-item-switch input');
		for (var i=0; i<checboxes.length; i++) {
			checboxes[i].addEventListener('click', this.toggleExperiment.bind(this));
		}

		/* Toggle truncated view */
		var buttons = document.querySelectorAll('article button.ls-toggle');
		for (var i=0; i<buttons.length; i++) {
			buttons[i].addEventListener('click', this.toggleTruncatedView.bind(this));
		}

		/* Delete items */
		buttons = document.querySelectorAll('article button.ls-delete');
		for (var i=0; i<buttons.length; i++) {
			buttons[i].addEventListener('click', this.deleteItem.bind(this));
		}

		/* Save edits to localtorage */
		var textareas = document.querySelectorAll('.lab-ls-val span');
		for (var i=0; i<textareas.length; i++) {
			textareas[i].addEventListener('keyup', this.saveValueUpdates.bind(this));
		}

	},

	toggleExperiment: function (e) {
		var key = e.target.name;
		if (this.experiments[key]) {
			if (e.target.checked === true) {
				localStorage.setItem( key, '1');
			} else {
				localStorage.removeItem( key );
			}
		}
	},

	toggleTruncatedView: function (e) {
		var el = e.target.parentNode.querySelector('span') || false;
		if (!el) {
			return;
		}
		if (el.className.indexOf('truncate') === -1) {
			el.className = 'truncate';
			e.target.className = e.target.className.replace('up').trim();
		} else {
			el.className = '';
			e.target.className += ' up';
		}
	},

	saveValueUpdates: function (e) {
		var el = e.target;
		var key = el.getAttribute( 'data-key' ) || false;
		if (key) {
			var text = el.innerText;
			localStorage.setItem( key, text );
		}
	},

	deleteItem: function (e) {
		var el = e.target.parentNode.querySelector('span') || false;
		if (!el) {
			return;
		}
		var key = el.getAttribute( 'data-key' ) || false;
		var cleanKey = key.replace(/[\W_]+/g,'');
		if (key) {
			localStorage.removeItem( key );
			var table = document.querySelector('#key-' + cleanKey) || false;
			if (table) {
				table.innerHTML = `
					<tr>
						<td>&nbsp;</td>
						<td>Deleted</td>
					</tr>
				`
			}
		}
	}
};
labs.init();