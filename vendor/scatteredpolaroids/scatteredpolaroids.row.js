/**
 * photostack.js v1.0.0
 * http://www.codrops.com
 *
 * Licensed under the MIT license.
 * http://www.opensource.org/licenses/mit-license.php
 *
 * Copyright 2014, Codrops
 * http://www.codrops.com
 */

var transEndEventName, support

function extend( a, b ) {
	for( var key in b ) {
		if( b.hasOwnProperty( key ) ) {
			a[key] = b[key];
		}
	}
	return a;
}

function shuffleMArray( marray ) {
	var arr = [], marrlen = marray.length, inArrLen = marray[0].length;
	for(var i = 0; i < marrlen; i++) {
		arr = arr.concat( marray[i] );
	}
	// shuffle 2 d array
	arr = shuffleArr( arr );
	// to 2d
	var newmarr = [], pos = 0;
	for( var j = 0; j < marrlen; j++ ) {
		var tmparr = [];
		for( var k = 0; k < inArrLen; k++ ) {
			tmparr.push( arr[ pos ] );
			pos++;
		}
		newmarr.push( tmparr );
	}
	return newmarr;
}

function shuffleArr( array ) {
	var m = array.length, t, i;
	// While there remain elements to shuffle…
	while (m) {
		// Pick a remaining element…
		i = Math.floor(Math.random() * m--);
		// And swap it with the current element.
		t = array[m];
		array[m] = array[i];
		array[i] = t;
	}
	return array;
}

function ScatteredGallery( el, options ) {
	this.el = el;
	this.inner = this.el.querySelector( '.photostack-inner' );
	this.allItems = [].slice.call( this.inner.getElementsByTagName('figure') );
	this.allItemsCount = this.allItems.length;
	if( !this.allItemsCount ) return;
	this.items = [].slice.call( this.inner.querySelectorAll( 'figure:not([data-dummy])' ) );
	this.itemsCount = this.items.length;
	// index of the current photo
	this.current = 0;
	this.options = {
		callback: null,
		navArrows: false
	}

	extend( this.options, options );
	this._setupModernizr()
	this._init();
}

ScatteredGallery.prototype.options = {};

ScatteredGallery.prototype._setupModernizr = function() {
	var transEndEventNames = {
		'WebkitTransition': 'webkitTransitionEnd',
		'MozTransition': 'transitionend',
		'OTransition': 'oTransitionEnd',
		'msTransition': 'MSTransitionEnd',
		'transition': 'transitionend'
	}
	support = { 
		transitions : Modernizr.csstransitions
	};
	transEndEventName = transEndEventNames[ Modernizr.prefixed( 'transition' ) ];
}

ScatteredGallery.prototype._init = function() {
	this.currentItem = this.items[ this.current ];
	this.currentItem.classList.add( 'photostack-current' );
	this._addNavigation();
	this._getSizes();
	this._initEvents();
}

ScatteredGallery.prototype._addNavigation = function() {
	// add nav dots
	var nav = document.createElement( 'nav' )
	nav.classList.add('photostack-dots')
	var inner = '';
	for( var i = 0; i < this.itemsCount; ++i ) {
		inner += '<span></span>';
	}
	nav.innerHTML = inner;
	this.el.appendChild( nav );
	this.navDots = [].slice.call( nav.children );

	// add nav arrows, if applicable
	if (this.options.navArrows) {
		var nav2 = document.createElement( 'nav' )
		nav2.classList.add('photostack-arrows')
		var arrow = '<svg xmlns="http://www.w3.org/2000/svg" width="30" height="14" viewBox="0 0 30 14" fill="none"><path d="M29 0.999997L15.2154 13L0.999999 1"></path></svg>';
		nav2.innerHTML = `
			<button class="photostack-arrow photostack-arrow--prev" data-dir="prev">${arrow}</button>
			<button class="photostack-arrow photostack-arrow--next" data-dir="next">${arrow}</button>
		`
		this.el.appendChild( nav2 );
		this.navArrows = [].slice.call( nav2.children );
	}
}

ScatteredGallery.prototype._initEvents = function() {
	var self = this,
		beforeStep = this.el.classList.contains( 'photostack-start' ),
		open = function() {
			var setTransition = function() {
				if( support.transitions ) {
					self.el.classList.add( 'photostack-transition' );
				}
			}
			if( beforeStep ) {
				this.removeEventListener( 'click', open );
				self.el.classList.remove( 'photostack-start' );
				setTransition();
			}
			else {
				self.openDefault = true;
				setTimeout( setTransition, 25 );
			}
			self.started = true;
			self._showPhoto( self.current );
		};

	if( beforeStep ) {
		this._shuffle();
		this.el.addEventListener( 'click', open );
	}
	else {
		open();
	}

	this.navDots.forEach( function( dot, idx ) {
		dot.addEventListener( 'click', function() {
			// rotate the photo if clicking on the current dot
			if( idx === self.current ) {
				self._rotateItem();
			}
			else {
				var callback = function() { self._showPhoto( idx ); }
				if( self.flipped ) {
					// if the photo is flipped then rotate it back before shuffling again
					self._rotateItem( callback );
				}
				else {
					callback();
				}
			}
		} );
	} );

	this.navArrows.forEach( function( arrow ) {
		arrow.addEventListener( 'click', function(e) {
			var idx = self.current
			var dir = e.currentTarget.dataset.dir
			if (dir === 'prev') {
				idx = (self.current > 0 ? idx : self.itemsCount) - 1
			} else {
				idx = self.current < self.itemsCount - 1 ? idx + 1 : 0
			}
			var callback = function() { self._showPhoto( idx ); }
			if( self.flipped ) {
				// if the photo is flipped then rotate it back before shuffling again
				self._rotateItem( callback );
			}
			else {
				callback();
			}
		} );
	} );

	window.addEventListener( 'resize', function() { self._resizeHandler(); } );
}

ScatteredGallery.prototype._resizeHandler = function() {
	var self = this;
	function delayed() {
		self._resize();
		self._resizeTimeout = null;
	}
	if ( this._resizeTimeout ) {
		clearTimeout( this._resizeTimeout );
	}
	this._resizeTimeout = setTimeout( delayed, 100 );
}

ScatteredGallery.prototype._resize = function() {
	var self = this, callback = function() { self._shuffle( true ); }
	this._getSizes();
	if( this.started && this.flipped ) {
		this._rotateItem( callback );
	}
	else {
		callback();
	}
}

ScatteredGallery.prototype._showPhoto = function( pos ) {
	if( this.isShuffling ) {
		return false;
	}
	this.isShuffling = true;

	// if there is something behind..
	if( this.currentItem.classList.contains( 'photostack-flip' ) ) {
		this._removeItemPerspective();
		this.navDots[ this.current ].classList.remove( 'flippable' );
	}

	this.navDots[ this.current ].classList.remove( 'current' );
	this.currentItem.classList.remove( 'photostack-current' );

	// change current
	this.current = pos;
	this.currentItem = this.items[ this.current ];

	this.navDots[ this.current ].classList.add( 'current' );
	// if there is something behind..
	if( this.currentItem.querySelector( '.photostack-back' ) ) {
		// nav dot gets class flippable
		this.navDots[ pos ].classList.add( 'flippable' );
	}

	// shuffle a bit
	this._shuffle();
}

// display items (randomly)
ScatteredGallery.prototype._shuffle = function( resize ) {
	var iter = resize ? 1 : this.currentItem.getAttribute( 'data-shuffle-iteration' ) || 1;
	if( iter <= 0 || !this.started || this.openDefault ) { iter = 1; }
	// first item is open by default
	if( this.openDefault ) {
		// change transform-origin
		this.currentItem.classList.add( 'photostack-flip' );
		this.openDefault = false;
		this.isShuffling = false;
	}

	var overlapFactor = .5,
		// lines & columns
		lines = Math.ceil(this.sizes.inner.width / (this.sizes.item.width * overlapFactor) ),
		columns = Math.ceil(this.sizes.inner.height / (this.sizes.item.height * overlapFactor) ),
		// since we are rounding up the previous calcs we need to know how much more we are adding to the calcs for both x and y axis
		addX = lines * this.sizes.item.width * overlapFactor + this.sizes.item.width/2 - this.sizes.inner.width,
		addY = columns * this.sizes.item.height * overlapFactor + this.sizes.item.height/2 - this.sizes.inner.height,
		// we will want to center the grid
		extraX = addX / 2,
		extraY = addY / 2,
		// max and min rotation angles
		maxrot = 35, minrot = -35,
		self = this,
		// translate/rotate items
		moveItems = function() {
			--iter;
			// create a "grid" of possible positions
			var grid = [];
			// populate the positions grid
			for( var i = 0; i < columns; ++i ) {
				var col = grid[ i ] = [];
				for( var j = 0; j < lines; ++j ) {
					var xVal = j * (self.sizes.item.width * overlapFactor) - extraX,
						yVal = i * (self.sizes.item.height * overlapFactor) - extraY,
						olx = 0, oly = 0;

					if( self.started && iter === 0 ) {
						var ol = self._isOverlapping( { x : xVal, y : yVal } );
						if( ol.overlapping ) {
							olx = ol.noOverlap.x;
							oly = ol.noOverlap.y;
							var r = Math.floor( Math.random() * 3 );
							switch(r) {
								case 0 : olx = 0; break;
								case 1 : oly = 0; break;
							}
						}
					}

					col[ j ] = { x : xVal + olx, y : yVal + oly };
				}
			}
			// shuffle
			grid = shuffleMArray(grid);

			var l = 0, c = 0, cntItemsAnim = 0;
			self.allItems.forEach( function( item, i ) {
				// pick a random item from the grid
				if( l === lines - 1 ) {
					c = c === columns - 1 ? 0 : c + 1;
					l = 1;
				}
				else {
					++l
				}

				var randXPos = Math.floor( Math.random() * lines ),
					randYPos = Math.floor( Math.random() * columns ),
					gridVal = grid[c][l-1],
					translation = { x : gridVal.x, y : gridVal.y },
					onEndTransitionFn = function() {
						++cntItemsAnim;
						if( support.transitions ) {
							this.removeEventListener( transEndEventName, onEndTransitionFn );
						}
						if( cntItemsAnim === self.allItemsCount ) {
							if( iter > 0 ) {
								moveItems.call();
							}
							else {
								// change transform-origin
								self.currentItem.classList.add( 'photostack-flip' );
								// all done..
								self.isShuffling = false;
								if( typeof self.options.callback === 'function' ) {
									self.options.callback( self.currentItem );
								}
							}
						}
					};

				if(self.items.indexOf(item) === self.current && self.started && iter === 0) {
					self.currentItem.style.WebkitTransform = 'translate(' + self.centerItem.x + 'px,' + self.centerItem.y + 'px) rotate(0deg)';
					self.currentItem.style.msTransform = 'translate(' + self.centerItem.x + 'px,' + self.centerItem.y + 'px) rotate(0deg)';
					self.currentItem.style.transform = 'translate(' + self.centerItem.x + 'px,' + self.centerItem.y + 'px) rotate(0deg)';
					// if there is something behind..
					if( self.currentItem.querySelector( '.photostack-back' ) ) {
						self._addItemPerspective();
					}
					self.currentItem.classList.add( 'photostack-current' );
				}
				else {
					item.style.WebkitTransform = 'translate(' + translation.x + 'px,' + translation.y + 'px) rotate(' + Math.floor( Math.random() * (maxrot - minrot + 1) + minrot ) + 'deg)';
					item.style.msTransform = 'translate(' + translation.x + 'px,' + translation.y + 'px) rotate(' + Math.floor( Math.random() * (maxrot - minrot + 1) + minrot ) + 'deg)';
					item.style.transform = 'translate(' + translation.x + 'px,' + translation.y + 'px) rotate(' + Math.floor( Math.random() * (maxrot - minrot + 1) + minrot ) + 'deg)';
				}

				if( self.started ) {
					if( support.transitions ) {
						item.addEventListener( transEndEventName, onEndTransitionFn );
					}
					else {
						onEndTransitionFn();
					}
				}
			} );
		};

	moveItems.call();
}

ScatteredGallery.prototype._getSizes = function() {
	this.sizes = {
		inner : { width : this.inner.offsetWidth, height : this.inner.offsetHeight },
		item : { width : this.currentItem.offsetWidth, height : this.currentItem.offsetHeight }
	};

	// translation values to center an item
	this.centerItem = { x : this.sizes.inner.width / 2 - this.sizes.item.width / 2, y : this.sizes.inner.height / 2 - this.sizes.item.height / 2 };
}

ScatteredGallery.prototype._isOverlapping = function( itemVal ) {
	var dxArea = this.sizes.item.width + this.sizes.item.width / 3, // adding some extra avoids any rotated item to touch the central area
		dyArea = this.sizes.item.height + this.sizes.item.height / 3,
		areaVal = { x : this.sizes.inner.width / 2 - dxArea / 2, y : this.sizes.inner.height / 2 - dyArea / 2 },
		dxItem = this.sizes.item.width,
		dyItem = this.sizes.item.height;

	if( !(( itemVal.x + dxItem ) < areaVal.x ||
		itemVal.x > ( areaVal.x + dxArea ) ||
		( itemVal.y + dyItem ) < areaVal.y ||
		itemVal.y > ( areaVal.y + dyArea )) ) {
			// how much to move so it does not overlap?
			// move left / or move right
			var left = Math.random() < 0.5,
				randExtraX = Math.floor( Math.random() * (dxItem/4 + 1) ),
				randExtraY = Math.floor( Math.random() * (dyItem/4 + 1) ),
				noOverlapX = left ? (itemVal.x - areaVal.x + dxItem) * -1 - randExtraX : (areaVal.x + dxArea) - (itemVal.x + dxItem) + dxItem + randExtraX,
				noOverlapY = left ? (itemVal.y - areaVal.y + dyItem) * -1 - randExtraY : (areaVal.y + dyArea) - (itemVal.y + dyItem) + dyItem + randExtraY;

			return {
				overlapping : true,
				noOverlap : { x : noOverlapX, y : noOverlapY }
			}
	}
	return {
		overlapping : false
	}
}

ScatteredGallery.prototype._addItemPerspective = function() {
	this.el.classList.add( 'photostack-perspective' );
}

ScatteredGallery.prototype._removeItemPerspective = function() {
	this.el.classList.remove( 'photostack-perspective' );
	this.currentItem.classList.remove( 'photostack-flip' );
}

ScatteredGallery.prototype._rotateItem = function( callback ) {
	if( this.el.classList.contains( 'photostack-perspective' ) && !this.isRotating && !this.isShuffling ) {
		this.isRotating = true;

		var self = this, onEndTransitionFn = function() {
				if( support.transitions && support.preserve3d ) {
					this.removeEventListener( transEndEventName, onEndTransitionFn );
				}
				self.isRotating = false;
				if( typeof callback === 'function' ) {
					callback();
				}
			};

		if( this.flipped ) {
			this.navDots[ this.current ].classList.remove( 'flip' );
			if( support.preserve3d ) {
				this.currentItem.style.WebkitTransform = 'translate(' + this.centerItem.x + 'px,' + this.centerItem.y + 'px) rotateY(0deg)';
				this.currentItem.style.transform = 'translate(' + this.centerItem.x + 'px,' + this.centerItem.y + 'px) rotateY(0deg)';
			}
			else {
				this.currentItem.classList.remove( 'photostack-showback' );
			}
		}
		else {
			this.navDots[ this.current ].classList.add( 'flip' );
			if( support.preserve3d ) {
				this.currentItem.style.WebkitTransform = 'translate(' + this.centerItem.x + 'px,' + this.centerItem.y + 'px) translate(' + this.sizes.item.width + 'px) rotateY(-179.9deg)';
				this.currentItem.style.transform = 'translate(' + this.centerItem.x + 'px,' + this.centerItem.y + 'px) translate(' + this.sizes.item.width + 'px) rotateY(-179.9deg)';
			}
			else {
				this.currentItem.classList.add( 'photostack-showback' );
			}
		}

		this.flipped = !this.flipped;
		if( support.transitions && support.preserve3d ) {
			this.currentItem.addEventListener( transEndEventName, onEndTransitionFn );
		}
		else {
			onEndTransitionFn();
		}
	}
}

// add to global namespace
window.ScatteredGallery = ScatteredGallery;

export default ScatteredGallery