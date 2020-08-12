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

function extend( a, b ) {
	for ( var key in b ) {
		if ( b.hasOwnProperty( key ) ) {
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

export default class ElastiStack {
	constructor( el, options ) {
		this.options = {
			// stackSize: how many cards to drag along, including the top one [1 - 4]
			stackSize: 3,
			// distDragBack: if the user stops dragging the card in an area that does not exceed [distDragBack]px for either x or y then the card goes back to the stack
			distDragBackMobile : 50,
			distDragBackDesktop : 200,
			// distDragMax: if the user drags the card in a area that exceeds [distDragMax]px for either x or y then the card moves away from the stack
			distDragMaxMobile : 100,
			distDragMaxDesktop : 400,
			// itemsClassName: optional className for selecting stack cards
			itemsClassName : false,
			// callback
			onUpdateStack : function( current ) { return false; }
		}
		if (options.stackSize) {
			options.stackSize = options.stackSize < 1 ? 1 : options.stackSize > 4 ? 4 : options.stackSize
		}
		extend( this.options, options );

		this.container = el;
		this.items = this.options.itemsClassName ? el.getElementsByClassName(this.options.itemsClassName) : [].slice.call( el.children );
		this.itemsCount = this.items.length;
		this.current = 0;

		if ( this.itemsCount > 1 ) this.init();
	}

	init() {
		// set drag distances based on breakpoint
		this.setDragDists()
		// set browser support for transitions & 3D transform
		this.setSupportVars();
		// set initial styles
		this.setStackStyle();
		// add dragging capability
		this.initDragg();
		// init drag events
		this.initEvents();

		// add to global namespace
		window.ElastiStack = this;
	}

	setDragDists() {
		var isMobile = window.matchMedia('(max-width: 768px)').matches
		this.options.distDragBack = isMobile ? this.options.distDragBackMobile : this.options.distDragBackDesktop
		this.options.distDragMax = isMobile ? this.options.distDragMaxMobile : this.options.distDragMaxDesktop
	}

	setSupportVars() {
		const transEndEventNames = {
			'WebkitTransition': 'webkitTransitionEnd',
			'MozTransition': 'transitionend',
			'OTransition': 'oTransitionEnd',
			'msTransition': 'MSTransitionEnd',
			'transition': 'transitionend'
		}
		this.transEndEventName = transEndEventNames[ Modernizr.prefixed( 'transition' ) ];
		this.supportTransitions = Modernizr.csstransitions;
		this.is3d = !!getStyleProperty( 'perspective' );
	}

	initEvents() {
		var self = this;
		this.draggie.on( 'dragStart', function( i, e, p ) { self.onDragStart( i, e, p ); } );
		this.draggie.on( 'dragMove', function( i, e, p ) { self.onDragMove( i, e, p ); } );
		this.draggie.on( 'dragEnd', function( i, e, p ) { self.onDragEnd( i, e, p ); } );
	}

	setStackStyle() {
		var items = [this.firstItem(), this.getItem(2), this.getItem(3), this.getItem(4)];
		for (var i = 0, l = items.length; i < l; i++) {
			this.setCardStyle( items[i], i );
		}
	}

	setCardStyle( item, idx ) {
		if (item) {
			var zTransform = idx * -60;	// 0 => 0px; 1 => -60px; 2 => -120px;
			item.style.opacity = 1;
			item.style.zIndex = 4 - idx;										// 0 => 4; 1 => 3; 2 => 2;
			this.setTranslateVal( item, 0, 0, zTransform );
		}
	}

	moveBack( instance ) {
		var item2 = this.getItem(2), item3 = this.getItem(3), item4 = this.getItem(4);

		this.addClasses( [instance.element, item2, item3, item4], ['move-back', 'animate'] );
		this.removeClasses( [instance.element, item2, item3, item4], ['drag-along'] );

		this.setTranslateVal( instance.element, 0, 0, 0 );
		instance.element.style.left = '0px';
		instance.element.style.top = '0px';

		this.setTranslateVal( item2, 0, 0, -60 );
		this.setTranslateVal( item3, 0, 0, -120 );
		this.setTranslateVal( item4, 0, 0, -180 );
	}

	moveAway( instance ) {
		// disable drag
		this.disableDragg();

		// add class "animate"
		classie.add( instance.element, 'animate' );

		// calculate how much to translate in the x and y axis
		var tVal = this.getTranslateVal( instance );

		// apply it
		this.setTranslateVal( instance.element, tVal.x, tVal.y, 0 );

		// item also fades out
		instance.element.style.opacity = 0;

		// update stack with new order
		this.updateStackOrder()

		// after transition ends..
		var self = this;
		var transCallback = function() {
			instance.element.removeEventListener( self.transEndEventName, transCallback );
			self.onEndTransFn( instance );
		}
		this.supportTransitions ? instance.element.addEventListener( this.transEndEventName, transCallback ) :  transCallback.call();
	}

	updateStackOrder() {
		// other items move back to the front of stack
		var item2 = this.getItem(2), item3 = this.getItem(3), item4 = this.getItem(4);

		this.addClasses( [item2, item3, item4], ['move-back', 'animate'] );
		this.setTranslateVal( item2, 0, 0, -60 );
		this.setTranslateVal( item3, 0, 0, -120 );
		this.setTranslateVal( item4, 0, 0, -180 );
	}

	onEndTransFn(instance) {
		// move top card to the back of the stack
		this.setTranslateVal( instance.element, 0, 0, -180 );
		instance.element.style.left = instance.element.style.top = '0px';
		instance.element.style.zIndex = -1;
		this.removeClasses( [instance.element], ['top-card', 'animate'] );

		// remove in-motion classes
		var item2 = this.getItem(2), item3 = this.getItem(3), item4 = this.getItem(4);
		this.removeClasses( [instance.element, item2, item3, item4], ['drag-along', 'move-back'] );

		// update 'previous card' class
		classie.remove( this.prevItem(), 'prev-card' )
		classie.add( instance.element, 'prev-card' );

		// reorder stack
		this.current = this.current < this.itemsCount - 1 ? this.current + 1 : 0;
		classie.add( this.firstItem(), 'top-card' );

		// move the next card into place
		var self = this
		setTimeout( function() {
			classie.add( self.lastItem(), 'animate' );
			self.setStackStyle();
		}, 25 );

		// init drag on new current item
		this.initDragg();
		this.initEvents();

		// callback
		this.options.onUpdateStack( this.firstItem() );
	}

	onDragStart( instance, event, pointer ) {
		// remove transition classes if any
		var item2 = this.getItem(2), item3 = this.getItem(3), item4 = this.getItem(4);
		this.removeClasses( [instance.element, item2, item3, item4], ['move-back', 'animate'] );
	}

	onDragMove( instance, event, pointer ) {
		if ( this.outOfBounds( instance ) ) {
			this.moveAway( instance );
		} else {
			// the second and third items drag along behind the first
			var item2 = this.getItem(2), item3 = this.getItem(3), item4 = this.getItem(4);
			var posX, posY;

			this.addClasses( [instance.element, item2, item3, item4], ['drag-along'] );

			posX = instance.position.x * .8;
			posY = instance.position.y * .8;
			this.setTranslateVal( item2, posX, posY, -60 );

			posX = instance.position.x * .6;
			posY = instance.position.y * .6;
			this.setTranslateVal( item3, posX, posY, -120 );

			posX = instance.position.x * .4;
			posY = instance.position.y * .4;
			this.setTranslateVal( item4, posX, posY, -180 );
		}
	}

	onDragEnd( instance, event, pointer ) {
		if ( this.outOfBounds( instance ) ) return;
		this.outOfSight(instance) ? this.moveAway( instance ) : this.moveBack( instance );
	}

	addClasses( els = [], classes = [] ) {
		for ( var i = 0, l = els.length; i < l; i++ ) {
			for ( var i2 = 0, l2 = classes.length; i2 < l2; i2++ ) {
				if ( els[i] ) {
					classie.add( els[i], classes[i2] );
				}
			}
		}
	}

	removeClasses( els = [], classes = [] ) {
		for ( var i = 0, l = els.length; i < l; i++ ) {
			for ( var i2 = 0, l2 = classes.length; i2 < l2; i2++ ) {
				if ( els[i] ) {
					classie.remove( els[i], classes[i2] );
				}
			}
		}
	}

	getTranslateVal( el ) {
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
	}

	setTranslateVal( item, x = 0, y = 0, z = 0 ) {
		if (item) {
			x += 'px'; y += 'px'; z += 'px';
			var transVal = this.is3d ? 'translate3d(' + x + ',' + y + ',' + z + ')' : 'translate(' + x + ',' + y + ')'
			setTransformStyle( item, transVal );
		}
	}

	initDragg() {
		this.draggie = new Draggabilly( this.items[ this.current ] );
	}

	disableDragg() {
		this.draggie.disable();
	}

	// return true if x or y is bigger than distDragMax
	outOfBounds( el ) {
		return Math.abs( el.position.x ) > this.options.distDragMax || Math.abs( el.position.y ) > this.options.distDragMax;
	}

	// returns true if x or y is bigger than distDragBack
	outOfSight( el ) {
		return Math.abs( el.position.x ) > this.options.distDragBack || Math.abs( el.position.y ) > this.options.distDragBack;
	}

	// returns the first item in the stack
	firstItem() {
		return this.items[ this.current ];
	}

	// returns one of the drag-along items in the stack
	getItem( pos ) {
		if ( this.itemsCount >= pos && this.options.stackSize >= pos ) {
			var idx = this.current + pos - 1;
			return idx < this.itemsCount ? this.items[idx] : this.items[ Math.abs(this.itemsCount - (idx)) ];
		}
	}

	// returns the previous top card
	prevItem() {
		var idx = this.current - 1;
		return idx >= 0 ? this.items[idx] : this.items[ this.itemsCount - 1 ];
	}

	// returns the last draggable item in the stack
	lastItem() {
		var stackSize = this.options.stackSize
		return this.itemsCount >= stackSize ? this.getItem( stackSize ) : this.items[this.items.length - 1];
	}
}