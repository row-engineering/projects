/**
 * elastiStack.js v1.0.0
 * http://www.codrops.com
 *
 * Licensed under the MIT license.
 * http://www.opensource.org/licenses/mit-license.php
 *
 * Copyright 2013, Codrops
 * http://www.codrops.com
 */
function initElastiStack() {

	'use strict';

	function extend( a, b ) {
		for( var key in b ) {
			if( b.hasOwnProperty( key ) ) {
				a[key] = b[key];
			}
		}
		return a;
	}

	function setTransformStyle( el, tval ) {
		el.style.WebkitTransform = tval;
		el.style.msTransform = tval;
		el.style.transform = tval;
	}

	// support
	var is3d = !!getStyleProperty( 'perspective' ),
		supportTransitions = Modernizr.csstransitions,
		// transition end event name
		transEndEventNames = {
			'WebkitTransition': 'webkitTransitionEnd',
			'MozTransition': 'transitionend',
			'OTransition': 'oTransitionEnd',
			'msTransition': 'MSTransitionEnd',
			'transition': 'transitionend'
		},
		transEndEventName = transEndEventNames[ Modernizr.prefixed( 'transition' ) ];

	function ElastiStack( el, options ) {
		this.container = el;
		extend( this.options, options );
		this._init();
	}

	ElastiStack.prototype.options = {
		// distDragBack: if the user stops dragging the image in a area that does not exceed [distDragBack]px for either x or y then the image goes back to the stack
		distDragBack : 200,
		// distDragMax: if the user drags the image in a area that exceeds [distDragMax]px for either x or y then the image moves away from the stack
		distDragMax : 450,
		// callback
		onUpdateStack : function( current ) { return false; }
	};

	ElastiStack.prototype._init = function() {
		// items
		this.items = [].slice.call( this.container.children );
		// total items
		this.itemsCount = this.items.length;
		// current item's index (the one on the top of the stack)
		this.current = 0;
		// set initial styles
		this._setStackStyle();
		// return if fewer than 2 items
		if( this.itemsCount < 2 ) return;
		// add dragging capability
		this._initDragg();
		// init drag events
		this._initEvents();
	};

	ElastiStack.prototype._initEvents = function() {
		var self = this;
		this.draggie.on( 'dragStart', function( i, e, p ) { self._onDragStart( i, e, p ); } );
		this.draggie.on( 'dragMove', function( i, e, p ) { self._onDragMove( i, e, p ); } );
		this.draggie.on( 'dragEnd', function( i, e, p ) { self._onDragEnd( i, e, p ); } );
	};

	ElastiStack.prototype._setStackStyle = function() {
		var items = [this._firstItem(), this._secondItem(), this._thirdItem()];
		for (var i = 0, l = items.length; i < l; i++) {
			this._setCardStyle( items[i], i );
		}
	};

	ElastiStack.prototype._setCardStyle = function( item, idx ) {
		var zTransform = idx * -60;	// 0 => 0px; 1 => -60px; 2 => -120px;
		item.style.opacity = 1;
		item.style.zIndex = 4 - idx;										// 0 => 4; 1 => 3; 2 => 2;
		this._setTranslateVal( item, 0, 0, zTransform );
	};

	ElastiStack.prototype._moveBack = function( instance ) {
		var item2 = this._secondItem(), item3 = this._thirdItem();

		this._addClasses( [instance.element, item2, item3], ['move-back', 'animate'] );
		this._removeClasses( [instance.element, item2, item3], ['drag-along'] );

		this._setTranslateVal( instance.element, 0, 0, 0 );
		instance.element.style.left = '0px';
		instance.element.style.top = '0px';

		this._setTranslateVal( item2, 0, 0, -60 );
		this._setTranslateVal( item3, 0, 0, -120 );
	};

	ElastiStack.prototype._moveAway = function( instance ) {
		// disable drag
		this._disableDragg();

		// add class "animate"
		classie.add( instance.element, 'animate' );

		// calculate how much to translate in the x and y axis
		var tVal = this._getTranslateVal( instance );

		// apply it
		this._setTranslateVal( instance.element, tVal.x, tVal.y, 0 );

		// item also fades out
		instance.element.style.opacity = 0;

		// update stack with new order
		this._updateStackOrder()

		// after transition ends..
		var self = this;
		var transCallback = function() {
			instance.element.removeEventListener( transEndEventName, transCallback );
			self._onEndTransFn( instance );
		}
		supportTransitions ? instance.element.addEventListener( transEndEventName, transCallback ) :  transCallback.call();
	};

	ElastiStack.prototype._updateStackOrder = function() {
		// other items move back to the front of stack
		var item2 = this._secondItem(), item3 = this._thirdItem();

		this._addClasses( [item2, item3], ['move-back', 'animate'] );
		this._setTranslateVal( item2, 0, 0, -60 );
		this._setTranslateVal( item3, 0, 0, -120 );
	};

	ElastiStack.prototype._onEndTransFn = function(instance) {
		// move top card to the back of the stack
		this._setTranslateVal( instance.element, 0, 0, -180 );
		instance.element.style.left = instance.element.style.top = '0px';
		instance.element.style.zIndex = -1;
		this._removeClasses( [instance.element], ['top-card', 'animate'] );

		// remove in-motion classes
		var item2 = this._secondItem(), item3 = this._thirdItem();
		this._removeClasses( [instance.element, item2, item3], ['drag-along', 'move-back'] );

		// reorder stack
		this.current = this.current < this.itemsCount - 1 ? this.current + 1 : 0;
		classie.add( this._firstItem(), 'top-card' );

		// move the next card into place at position #3
		var self = this
		setTimeout( function() {
			classie.add( self._lastItem(), 'animate' );
			self._setStackStyle();
		}, 25 );

		// init drag on new current item
		this._initDragg();
		this._initEvents();

		// callback
		this.options.onUpdateStack( this._firstItem() );
	};

	ElastiStack.prototype._onDragStart = function( instance, event, pointer ) {
		// remove transition classes if any
		var item2 = this._secondItem(), item3 = this._thirdItem();
		this._removeClasses( [instance.element, item2, item3], ['move-back', 'animate'] );
	};

	ElastiStack.prototype._onDragMove = function( instance, event, pointer ) {
		if( this._outOfBounds( instance ) ) {
			this._moveAway( instance );
		} else {
			// the second and third items drag along behind the first
			var item2 = this._secondItem(), item3 = this._thirdItem();
			var posX, posY;

			this._addClasses( [instance.element, item2, item3], ['drag-along'] );

			posX = instance.position.x * .6;
			posY = instance.position.y * .6;
			this._setTranslateVal( item2, posX, posY, -60 );

			posX = instance.position.x * .3;
			posY = instance.position.y * .3;
			this._setTranslateVal( item3, posX, posY, -120 );
		}
	};

	ElastiStack.prototype._onDragEnd = function( instance, event, pointer ) {
		if( this._outOfBounds( instance ) ) return;
		this._outOfSight(instance) ? this._moveAway( instance ) : this._moveBack( instance );
	};

	ElastiStack.prototype._addClasses = function( els = [], classes = [] ) {
		for ( var i = 0, l = els.length; i < l; i++ ) {
			for ( var i2 = 0, l2 = classes.length; i2 < l2; i2++ ) {
				if ( els[i] ) {
					classie.add( els[i], classes[i2] );
				}
			}
		}
	};

	ElastiStack.prototype._removeClasses = function( els = [], classes = [] ) {
		for ( var i = 0, l = els.length; i < l; i++ ) {
			for ( var i2 = 0, l2 = classes.length; i2 < l2; i2++ ) {
				if ( els[i] ) {
					classie.remove( els[i], classes[i2] );
				}
			}
		}
	};

	ElastiStack.prototype._getTranslateVal = function( el ) {
		var h = Math.sqrt( Math.pow( el.position.x, 2 ) + Math.pow( el.position.y, 2 ) ),
			a = Math.asin( Math.abs( el.position.y ) / h ) / ( Math.PI / 180 ),
			hL = h + this.options.distDragBack,
			dx = Math.cos( a * ( Math.PI / 180 ) ) * hL,
			dy = Math.sin( a * ( Math.PI / 180 ) ) * hL,
			tx = dx - Math.abs( el.position.x ),
			ty = dy - Math.abs( el.position.y );

		return {
			x : el.position.x > 0 ? tx : tx * -1,
			y : el.position.y > 0 ? ty : ty * -1
		}
	};

	ElastiStack.prototype._setTranslateVal = function( item, x = 0, y = 0, z = 0 ) {
		if (item) {
			x += 'px'; y += 'px'; z += 'px';
			var transVal = is3d ? 'translate3d(' + x + ',' + y + ',' + z + ')' : 'translate(' + x + ',' + y + ')'
			setTransformStyle( item, transVal );
		}
	};

	ElastiStack.prototype._initDragg = function() {
		this.draggie = new Draggabilly( this.items[ this.current ] );
	};

	ElastiStack.prototype._disableDragg = function() {
		this.draggie.disable();
	};

	// returns true if x or y is bigger than distDragMax
	ElastiStack.prototype._outOfBounds = function( el ) {
		return Math.abs( el.position.x ) > this.options.distDragMax || Math.abs( el.position.y ) > this.options.distDragMax;
	};

	// returns true if x or y is bigger than distDragBack
	ElastiStack.prototype._outOfSight = function( el ) {
		return Math.abs( el.position.x ) > this.options.distDragBack || Math.abs( el.position.y ) > this.options.distDragBack;
	};

	// returns the first item in the stack
	ElastiStack.prototype._firstItem = function() {
		return this.items[ this.current ];
	};

	// returns the second item in the stack
	ElastiStack.prototype._secondItem = function() {
		if( this.itemsCount >= 2 ) {
			var index2 = this.current + 1;
			return index2 < this.itemsCount ? this.items[index2] : this.items[ Math.abs(this.itemsCount - (index2)) ];
		}
	};

	// returns the third item in the stack
	ElastiStack.prototype._thirdItem = function() {
		if( this.itemsCount >= 3 ) {
			var index3 = this.current + 2;
			return index3 < this.itemsCount ? this.items[index3] : this.items[ Math.abs(this.itemsCount - (index3)) ];
		}
	};

	// returns the last item (of the first three) in the stack
	ElastiStack.prototype._lastItem = function() {
		return this.itemsCount >= 3 ? this._thirdItem() : this._secondItem();
	};

	// add to global namespace
	window.ElastiStack = ElastiStack;
}

document.readyState !== 'loading' ? initElastiStack() : window.addEventListener('DOMContentLoaded', initElastiStack);