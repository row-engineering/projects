
(function(){
	console.log('tech-hubs');
	var app = {
		run: function() {
			var el = document.querySelector('article .post-content') || false;
			if (el) {
				this.insertButton( el )
			}
		},

		insertButton: function( el ) {
			var html = [
				'<div id="dynamic-load">',
					'<button ',
						'data-path="/2020/faladdin-ai-app-coffee-fortune/" ',
						'style="border: 1px solid red; padding: 4px 21px; margin: 5px; border-radius: 9px;">',
						'Load',
					'</button>',
				'</div>',
				'<div id="dynamic-load-content"></div>'
			].join('');

			var div = document.createElement( 'DIV' );
			div.innerHTML = html;
			el.appendChild(div);
			// el.parentNode.insertBefore(div, el.nextSibling);

			var self = this;
			div.querySelector('button').addEventListener('click', function(){
				self.insertArticle( this );
			})
		},

		insertArticle( el ) {
			console.log('el', el, this);
			var path = el.getAttribute('data-path') || '';
			var self = this;
			if (path) {
				this.loadArticle( path, function(){
					console.log('this', this);
					var html = this.responseText;
					self.processArticle( html );
				});
			}
		},

		loadArticle: function( url, callback ){

			var oReq = new XMLHttpRequest();
			oReq.addEventListener('load', callback);
			oReq.open('GET', url);
			oReq.send();
		},

		processArticle( html ) {
			var div = document.createElement('DIV');
			div.innerHTML = html;
			var articleEl = div.querySelector('article') || false;
			if (articleEl) {
				var targetEl = document.querySelector('#dynamic-load-content') || false;
				if (targetEl) {
					targetEl.appendChild( articleEl );
				}
			}
		}
	}
	app.run();
})();
