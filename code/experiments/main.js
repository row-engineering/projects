var labs = {
	experiments: {
		"dark-mode": {
			"name": "Darkmode",
			"description": "Light-on-dark color scheme",
			"status": "active",
			"id": "dm"
		},
		"article-recirc": {
			"name": "'Featured Story' Recirculation",
			"description": "New alternative recirculation treatment for bottom of Articles",
			"status": "development",
			"id": "recirc"
		},
		"newsletter-signup": {
			"name": "Newsletter Inline Module",
			"description": "Preview inline version of the newsletter sign-up module for Articles",
			"status": "development",
			"id": "ns"
		},
		"text-to-speech": {
			"name": "Text to Speech",
			"description": "Sandbox to use browsers text-to-speech API to allow articles to be read",
			"status": "hold",
			"id": "tts"
		},
	},

    labels: {
        "most-popular-articles": "Snapshot of most popular story data to display faster as you go from page to page",
        "_palette": "When a palette color is assigned, it is stored so we can use it consistently",
        "most-popular-cachetime": "Notes the last time Most Popular story data was requested. If older than 10 minutes we make a new request",
        "nl": "We don't want to ask you to sign-up for our newsletter of we happen to know that you already did or declined to do so",
        "darkmode": "Dark mode setting",
        "list-hotspot-pulse": "Article experience setting",
    },
 
	init: function(){
		console.log('Labs');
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
				console.log(`${key}: ${this.experiments[key]}`);
				html += this.addItem(key)
			}
		}

		var div = document.createElement('DIV');
		div.id = 'lab-experiments';
		div.innerHTML = html;
		document.querySelector('article .page-content').appendChild( div );
	},

	addItem: function( key ) {
		var html = '';
		var item = this.experiments[key];
		
		var c = ''
		var status = localStorage.getItem( key );
		if (status) {
			c = ' checked';
		}

        if (item.status === 'active' || item.status === 'development' ) {
            html = [
                '<div class="lab-item" id="lab-' + key + '">',
                    '<div class="lab-item-text">',
                        '<label for="' + item.name + '">' + item.name + '</label>',
                        '<p>' + item.description + '</p>',
                        '<span>' + item.status + '</span>',
                    '</div>',
                    '<div class="lab-item-switch">',
                        '<input type="checkbox" name="' + key + '"' + c + '>',
                    '</div>',
                '</div>'
            ].join('');
        }

		return html;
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

				var desc = (label) ? [
					'<tr>',
						'<td>Explanation</td>',
						'<td class="lab-ls-desc">' + label + '</td>',
					'</tr>',
				].join('') : '' 

				if (v.length > 199 ) {
					v = '<span class="truncate" contenteditable="true" data-key="' + k + '">' + v + '</span>' + deleteBtnHTML + '<button class="ls-toggle down">&raquo;</button>';
				} else {
					v = '<span contenteditable="true" data-key="' + k + '">' + v + '</span>' + deleteBtnHTML;
				}

				var cleanKey = k.replace(/[\W_]+/g,"");

				tables += [
					'<table id="key-' + cleanKey + '">',
						'<tr>',
							'<td>Name</td>',
							'<td class="lab-ls-val">' + k + '</td>',
						'</tr>',
						'<tr>',
							'<td>Value</td>',
							'<td class="lab-ls-val">' + v + '</td>',
						'</tr>',
						desc,
					'</table>'
				].join('');
			}
		}

		var html = [
			'<hr>',
            '<h3>Device Settings</h3>',
			'<p>We save <a href="https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage" target="_blank" title="Learn more about localStorage">state</a> information on your device to provide a better site experience. None of this information is collected or shared.</p><p>You can delete or modify it. Nothing terrible will happen.</p>',
			tables,
		].join('');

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
		console.log('toggle', this, e.target.name);
		var key = e.target.name;
		if (this.experiments[key]) {
			console.log('value', e.target.checked )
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
			console.log('updated');
		}
	},

	deleteItem: function (e) {
		var el = e.target.parentNode.querySelector('span') || false;
		if (!el) {
			return;
		}
		var key = el.getAttribute( 'data-key' ) || false;
		var cleanKey = key.replace(/[\W_]+/g,"");
		console.log('key', cleanKey, key);
		if (key) {
			localStorage.removeItem( key );
			var table = document.querySelector('#key-' + cleanKey) || false;
			if (table) {
				table.innerHTML = [
					'<tr>',
					'<td>&nbsp;</td>',
					'<td>Deleted</td>',
				'</tr>',
				].join('');
			}
		}
	}
};
labs.init();