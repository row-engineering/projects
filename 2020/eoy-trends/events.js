WF_Config = WF_Config || {};

WF_Config.Events = {
	add: function() {
		var buttons = document.querySelectorAll('.carrot_wrapper');
		var l = buttons.length;
		var self = this;

		for (var i=0; i<l; i++) {
			buttons[i].addEventListener('click', function(e){
				var itemParentEl = this.parentNode;
				if (itemParentEl.className.indexOf('open_item') > -1) {
					itemParentEl.className = itemParentEl.className.replace('open_item', '').trim();
				} else {
					itemParentEl.className = itemParentEl.className + ' ' + 'open_item';
				}
			}, true);
		}
	}
};

WF_Config.Events.add();
