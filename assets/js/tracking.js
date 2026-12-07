/* global ptftTracking */
( function () {
	'use strict';

	if ( typeof ptftTracking === 'undefined' ) {
		return;
	}

	function message( result, text ) {
		var box = document.createElement( 'div' );
		var span = document.createElement( 'span' );

		box.className = 'ptft-notice';
		span.textContent = text;
		box.appendChild( span );
		result.replaceChildren( box );
	}

	function track( wrapper, number ) {
		var result = wrapper.querySelector( '.ptft-result' );
		var button = wrapper.querySelector( '.ptft-button' );

		if ( ! number ) {
			message( result, ptftTracking.i18n.empty );
			return;
		}

		var loading = document.createElement( 'p' );
		loading.className = 'ptft-loading';
		loading.textContent = ptftTracking.i18n.working;
		result.replaceChildren( loading );

		wrapper.classList.add( 'is-loading' );
		button.disabled = true;

		var body = new FormData();
		body.append( 'action', 'ptft_track' );
		body.append( 'nonce', ptftTracking.nonce );
		body.append( 'cn', number );

		fetch( ptftTracking.ajaxUrl, { method: 'POST', body: body, credentials: 'same-origin' } )
			.then( function ( response ) {
				return response.json();
			} )
			.then( function ( json ) {
				// The server builds the card and escapes every value in it.
				if ( json && json.data && json.data.html ) {
					result.innerHTML = json.data.html;
				} else {
					message( result, ptftTracking.i18n.error );
				}
			} )
			.catch( function () {
				message( result, ptftTracking.i18n.error );
			} )
			.finally( function () {
				wrapper.classList.remove( 'is-loading' );
				button.disabled = false;
			} );
	}

	document.addEventListener( 'submit', function ( event ) {
		var form = event.target.closest ? event.target.closest( '.ptft-form' ) : null;

		if ( ! form ) {
			return;
		}

		event.preventDefault();

		var number = form.querySelector( 'input[name="cn"]' ).value.trim();

		if ( number && window.history && window.history.replaceState ) {
			var url = new URL( window.location.href );
			url.searchParams.set( 'cn', number );
			window.history.replaceState( {}, '', url.toString() );
		}

		track( form.closest( '.ptft' ), number );
	} );

	// A shared link with ?cn= arrives pre-filled: run that search straight away.
	document.querySelectorAll( '.ptft' ).forEach( function ( wrapper ) {
		var input = wrapper.querySelector( 'input[name="cn"]' );

		if ( input && input.value.trim() ) {
			track( wrapper, input.value.trim() );
		}
	} );
}() );
