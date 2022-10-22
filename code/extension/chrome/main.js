/* v0.1 */

var ಠ_ಠ = {
	init: function() {
		console.log("Editor Tools v1.0");
		if (window.location.pathname.indexOf('/wp-admin/') === 0) {
			return;
		}
		this.insertButton();
	},
	insertButton: function() {
		var div = document.createElement( 'div' )
		div.id = "extension-row"
		div.innerHTML = [
			'<div id="extension-row-menu">',
				'<span>&Rightarrow;</span>',
				// '<span>&#9432</span>',
				'<div id="extension-row-links">',
					'<span>' + this.getTemplate() + '</span>',
					'<span>' + this.getRegion() + '</span>',
					this.getCopyStatus(),
				'</div>',
			'</div>'
		].join('')
		document.body.appendChild( div );
		this.addEvents( div );
	},

	addEvents: function( el ) {
		// var self = this;
		// el.addEventListener( 'click' , function(){
		// 	self.openEditorLink();
		// })
	},

	openEditorLink: function(){
		var postId = this.getId();
		if (postId) {
			var url = '/wp-admin/post.php?post=' + postId + '&action=edit';
			var win = window.open(url, '_blank');
			win.focus();
		}
	},
	getId: function(){
		var id = false;
		if (window._row) {
			id = window._row.id;
		}
		var x = document.querySelector('article.post') || false;
		if (x) {
			id = parseInt( x.id.replace('post-', ''), 10);
		}
		return id;
	},

	getTemplate: function(){
		var pt = _row.pageType || '';
		var tpl = _row.template || false;

		if (!tpl) {
			var tpl = document.body.getAttribute('data-template') || false;
		}

		var postId = this.getId();
		var link = '/wp-admin/post.php?post=' + postId + '&action=edit';
		var text = '<a href="' + link + '" target="_blank">' + this.capitalize(pt) + '</a>';

		if (tpl){
			text += '&thinsp;/&thinsp;' + this.capitalize(tpl);
		}

		return text;
	},

	getRegion: function(){
		var html = '';
		var region = _row.region || '';
		if (region) {
			html = '<a href="/region/' + region[1] + '/" target="_blank">' + region[0] + '</a>';
		}
		return html;
	},

	getWordCount: function(){
		var t = document.body.getAttribute('data-template') || false;
		if (t) {
			return this.capitalize(t);
		}
		return 'Unknown'
	},

	getCopyStatus: function(){
		var dekEl= document.querySelector('article h3.post-header__text__dek') || false;
		if (dekEl) {
			var hedEl= document.querySelector('article h1') || false;
			var hed = hedEl.innerText;
			var dek = dekEl.innerText;

			var okSeo = true;
			var okSocial = true;

			var seoLabel = [];
			var socialLabel = [];

			var seoTitleEl = document.title || false;
			var seoTitle = '';
			if (seoTitleEl) {
				seoTitle  = seoTitleEl.split(' - ')[0].trim();
			}

			var seoDescEl  = document.querySelector('meta[name="description"]') || false;
			var seoDesc = '';
			if (seoDescEl) {
				seoDesc  = seoDescEl.getAttribute('content');
			}

			var socialTitleEl  = document.querySelector('meta[property="og:title"]') || false;
			var socialTitle = '';
			if (socialTitleEl) {
				socialTitle  = socialTitleEl.getAttribute('content');
			}

			var socialDescEl  = document.querySelector('meta[property="og:description"]') || false;
			var socialDesc = '';
			if (socialDescEl) {
				socialDesc  = socialDescEl.getAttribute('content');
			}

			if (seoTitle == hed) {
				seoLabel.push('SEO Title matches Display Headline');
				okSeo = false;
			}
			if (seoDesc == dek) {
				seoLabel.push('Description matches Dek');
				v = false;
			}

			if (socialTitle !== hed) {
				socialLabel.push('OG Title matches Display Headline');
				okSocial = false;
			}
			if (socialDesc == dek) {
				socialLabel.push('OG Description matches Dek');
				okSocial = false;
			}

			var seoHTML = '';
			var socialHTML = '';
			
			if (!okSeo) {
				seoHTML = '<span class="copy" title="' + seoLabel.join(', ') + '">SEO</span>';
			}

			if (!okSocial) {
				socialHTML = '<span class="copy" title="' + socialLabel.join(', ') + '">Social</span>';
			}

			var postId = this.getId();
			var link = '/wp-admin/post.php?post=' + postId + '&action=edit#tsf-inpost-box';

			if (seoHTML || socialHTML) {
				return '<a class="extension-row-red" href="' + link + '" target="_blank">' + (seoHTML + ' ' + socialHTML).trim() + '</a>';
			}
		}
		return '';
	},
	capitalize: function(text) {
		return text.charAt(0).toUpperCase() + text.slice(1);
	}
}

ಠ_ಠ.init();
