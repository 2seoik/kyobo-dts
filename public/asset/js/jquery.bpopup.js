/*===================================================================================================================
 * @name: bPopup
 * @type: jQuery
 * @author: (c) Bjoern Klinggaard - @bklinggaard
 * @demo: http://dinbror.dk/bpopup
 * @version: 0.11.0
 * @requires jQuery 1.4.3
 *==================================================================================================================*/
;(function($) {
	'use strict';
	
    $.fn.bPopup = function(options, callback) {
        
    	if ($.isFunction(options)) {
            callback 		= options;
            options 		= null;
        }

		// OPTIONS
        var o 				= $.extend({}, $.fn.bPopup.defaults, options);

		// HIDE SCROLLBAR?  
        if (!o.scrollBar)
            $('html').css('overflow', 'hidden');
        
		// VARIABLES	
        var $popup 			= this
          , d 				= $(document)
          , w 				= window
		  , $w				= $(w)
          , wH				= windowHeight()
		  , wW				= windowWidth()
          , prefix			= '__b-popup'
		  , isIOS6X			= (/OS 6(_\d)+/i).test(navigator.userAgent) // Used for a temporary fix for ios6 timer bug when using zoom/scroll 
          , buffer			= 200
		  , popups			= 0
          , id
          , inside
          , fixedVPos
          , fixedHPos
          , fixedPosStyle
		  , vPos
          , hPos
		  , height
		  , width
		  , debounce
		  , autoCloseTO
		  ,addStyle
		;

		////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // PUBLIC FUNCTION - call it: $(element).bPopup().close();
		////////////////////////////////////////////////////////////////////////////////////////////////////////////
        $popup.close = function() {
 			o=$popup.data('bPopup');
            close();
        };
		
        $popup.reposition = function(animateSpeed) {
            reposition(animateSpeed);
        };

        return $popup.each(function() {
            if ($(this).data('bPopup')) return; //POPUP already exists?
            init();
        });

        ////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // HELPER FUNCTIONS - PRIVATE
        ////////////////////////////////////////////////////////////////////////////////////////////////////////////
        function init() {
            triggerCall(o.onOpen);
			if(o.modal)
				o.positionStyle ='fixed';

			popups = ($w.data('bPopup') || 0) + 1, id = prefix + popups + '__',fixedVPos = o.position[1] !== 'auto', fixedHPos = o.position[0] !== 'auto', fixedPosStyle = o.positionStyle === 'fixed', height = $popup.outerHeight(true), width = $popup.outerWidth(true);
            o.loadUrl ? createContent() : open();


			if(!addStyle)
			{
				var KeyTime = (o.bgspeed / 1000);
			addStyle = $('<style type="text/css">'
			+ '@keyframes On { 0%{opacity: 0; } 100% {	 opacity: 1; }}'
			+ '@keyframes Off { 0%{opacity: 1; } 100% {	opacity: 0; }}'
			+ '.OnOpen {animation: On '+KeyTime+'s ;animation-fill-mode: both;} '
			+ '.OnClose {animation: Off '+KeyTime+'s ;animation-fill-mode: both;} '
			+ '@keyframes circleOn { 0%{clip-path: circle(0px at center); opacity: 0; } 100% {	clip-path: circle(2500px at center); opacity: 1; }}'
			+ '@keyframes circleOff { 0%{clip-path: circle(2500px at center); opacity: 1; } 100% {	clip-path: circle(0px at center); opacity: 0; }}'
			+ '.circleOnOpen { animation: circleOn '+KeyTime+'s ;animation-fill-mode: both;}'
			+ '.circleOnClose { animation: circleOff '+KeyTime+'s ;animation-fill-mode: both;}'
			+ '@keyframes scaleYOn { 0%{transform: scaleY(0); opacity: 0.1; } 100% {	transform: scaleY(1); opacity: 1; }}'
			+ '@keyframes scaleYOff { 0%{transform: scaleY(1); opacity: 1; } 100% {	transform: scaleY(0); opacity: 0.1; }}'
			+ '.scaleYOnOpen { animation: scaleYOn '+KeyTime+'s ease-in-out;animation-fill-mode: both;}'
			+ '.scaleYOnClose { animation: scaleYOff '+KeyTime+'s ease-in-out;animation-fill-mode: both;}'
			+ '@keyframes scaleXOn { 0%{transform: scaleX(0); opacity: 0.1; } 100% {	transform: scaleX(1); opacity: 1; }}'
			+ '@keyframes scaleXOff { 0%{transform: scaleX(1); opacity: 1; } 100% {	transform: scaleX(0); opacity: 0.1; }}'
			+ '.scaleXOnOpen { animation: scaleXOn '+KeyTime+'s ease-in-out;animation-fill-mode: both;}'
			+ '.scaleXOnClose { animation: scaleXOff '+KeyTime+'s ease-in-out;animation-fill-mode: both;}'
			+ '@keyframes scaleOn { 0%{transform: scale(0); opacity: 0.1; border-radius:50%;} 100% {	transform: scale(1); opacity: 1; border-radius:0; }}'
			+ '@keyframes scaleOff { 0%{transform: scale(1); opacity: 1;border-radius:0; } 100% {	transform: scale(0); opacity: 0.1; border-radius:50%;}}'
			+ '.scaleOnOpen { animation: scaleOn '+KeyTime+'s ease-in-out;animation-fill-mode: both;}'
			+ '.scaleOnClose { animation: scaleOff '+KeyTime+'s ease-in-out;animation-fill-mode: both;}'

			+'</div>')
			.appendTo('head');
			}
        };
		
		function createContent() {
            o.contentContainer = $(o.contentContainer || $popup);
            switch (o.content) {
                case ('iframe'):
					var iframe = $('<iframe class="b-iframe" ' + o.iframeAttr +'></iframe>');
					iframe.appendTo(o.contentContainer);
					height = $popup.outerHeight(true);
					width = $popup.outerWidth(true);
					open();
					iframe.attr('src', o.loadUrl); // setting iframe src after open due IE9 bug
					triggerCall(o.loadCallback);
                    break;
				case ('image'):
					var img = $('<img />').attr('src', o.loadUrl).load(function() {
						var obj =$(this)[0];
						o.contentContainer.css('width',obj.width);
						o.contentContainer.css('height',obj.height);
						width = obj.width;
						open();	 
						
						$('<img />').attr('src', o.loadUrl).appendTo(o.contentContainer).load(function() {

						    triggerCall(o.loadCallback);
							recenter(obj);
							//reposition();
 
					    });
					})

					break;
                default:
				   $.ajax({ 
						 type			: "post"												,
						 url			: o.loadUrl													,
						 data			: o.loadData													,
						 scriptCharset	: "utf-8"												,
						 contentType	: "application/x-www-form-urlencoded; charset=UTF-8"	,
						 success        : function(data,status){ 
							open();

							$('<div class="b-ajax-wrapper">'+data+'</div>').load(function(){

							}).appendTo(o.contentContainer);

							triggerCall(o.loadCallback, status);
							var obj = $(this);
							setTimeout(function(){recenter(obj);},100)

						 }					    ,
						 error			: function(data){ 
						 }
					});
	
                    break;
            }
        };

		function open(){
			// MODAL OVERLAY

            if (o.modal) {
				//if(o.scrollHold)
				//	$(document.body).css({"touch-action":"none","overflow-y":"hidden" });

                $('<div class="b-modal_bg '+id+'"></div>')
                .css({backgroundColor: o.modalColor, position: 'fixed', top: 0, right:0, bottom:0, left: 0,height:'100vh',width:'100vw',overflow:'hidden','display':'block','opacity':0, zIndex: o.zIndex + popups})
                .appendTo(o.appendTo)
				.addClass(o.bgtransition +"OnOpen")
				.one('webkitAnimationEnd onaimationend msAnimationEnd animationend', function(e) {
					
				})

                $('<div class="b-modal '+id+'"></div>')
                .css({position: 'fixed',height:'100vh',width:'100vw', top: 0, left: 0,'display':'block','overflow-y':'auto','padding-top':'10px','padding-bottom':'10px','overflow-x':'hidden', zIndex: o.zIndex + popups+1})
                .appendTo(o.appendTo)
                .fadeTo(o.speed, o.opacity);

				// POPUP
				calcPosition();

/*

				$popup
					.data('bPopup', o).data('id',id)
					.css({ 
						 'left':'50%'
						, 'position': 'relative'
						, 'top':'50%'
						, 'transform':'translate(-50%,-50%)'
						, 'display':'none'
					}).each(function() {
						if(o.appending) {
							$(this).appendTo('.b-modal.'+$popup.data('id'));
						}
					});
*/

				$popup
					.data('bPopup', o).data('id',id)
					.css({ 
						  'left': o.transition == 'slideIn' || o.transition == 'slideBack' ? (o.transition == 'slideBack' ?  $('.b-modal.'+$popup.data('id')).scrollLeft() + wW : (hPos + width) *-1) : getLeftPos(!(!o.follow[0] && fixedHPos || fixedPosStyle))
						, 'position':'relative'
						, 'top': o.transition == 'slideDown' || o.transition == 'slideUp' ? (o.transition == 'slideUp' ?   $('.b-modal.'+$popup.data('id')).scrollTop() + wH : vPos + height * -1) : getTopPos(false)
						, 'border-radius': o.transition == 'circle' ? '50%' : 'auto'
						, 'transform': o.transition == 'circle' ? 'scale(0)' : 'scale(1)'
						, 'z-index': o.zIndex + popups + 1 
					}).each(function() {
						if(o.appending) {
							$(this).appendTo('.b-modal.'+$popup.data('id'));
						}
					});
				doTransition(true);	
            }
			else
			{
				// POPUP
				calcPosition();
				$popup
					.data('bPopup', o).data('id',id)
					.css({ 
						  'left': o.transition == 'slideIn' || o.transition == 'slideBack' ? (o.transition == 'slideBack' ? d.scrollLeft() + wW : (hPos + width) *-1) : getLeftPos(!(!o.follow[0] && fixedHPos || fixedPosStyle))
						, 'position': o.positionStyle || 'absolute'
						, 'top': o.transition == 'slideDown' || o.transition == 'slideUp' ? (o.transition == 'slideUp' ? d.scrollTop() + wH : vPos + height * -1) : getTopPos(!(!o.follow[1] && fixedVPos || fixedPosStyle))
						, 'z-index': o.zIndex + popups + 1 
					}).each(function() {
						if(o.appending) {
							$(this).appendTo(o.appendTo);
						}
					});
				doTransition(true);	
			}
			
		};
		
        function close(e) {
 
            if (o.modal) {
				if(!$(e.target).hasClass('.bClose') && !$(e.target).hasClass(o.closeClass)  && !$(e.target).hasClass('b-modal')  )
					return;

				if(o.scrollHold)
				{
					 $(document.body).removeAttr('style');
				}


                $('.b-modal_bg.'+$popup.data('id'))
				.addClass(o.bgtransition +"OnClose" )
				.one('webkitAnimationEnd onaimationend msAnimationEnd animationend', function(e) {
					doTransition();
				
					setTimeout(function(){

						var pop = $('.b-modal.'+$popup.data('id')).children();
						pop.removeAttr('style').hide().appendTo(o.appendTo);
						$('.b-modal.'+$popup.data('id')).remove();
					},o.speed)
					$(this).remove();
				});

            }
			else
			{
					doTransition();
				
					setTimeout(function(){

						var pop = $('.b-modal.'+$popup.data('id')).children();
						pop.hide().appendTo(o.appendTo);
						$('.b-modal.'+$popup.data('id')).remove();
					},o.speed)
			}
			// Clean up
			unbindEvents();	
			clearTimeout(autoCloseTO);
			// Close trasition
            
			return false; // Prevent default
        };
		
		function reposition(animateSpeed){
            wH = windowHeight();
  		    wW = windowWidth();
			inside = insideWindow();
           	if(inside.x || inside.y){
				clearTimeout(debounce);
				debounce = setTimeout(function(){
					calcPosition();
					animateSpeed = animateSpeed || o.followSpeed;
					var css = {};
					if(inside.x)
						css.left = o.follow[0] ? getLeftPos(true) : 'auto';
					if(inside.y)
						css.top = o.follow[1] ? getTopPos(true) : 'auto';
					$popup
                       	.dequeue()
                       	.each(function() {
                           	if(fixedPosStyle) {
                            	$(this).css({ 'left': hPos, 'top': vPos });
                           	}
                           	else {
                               	$(this).animate(css, animateSpeed, o.followEasing);
                           	}
                       	});
				}, 50);					
           	}
		};
		
		//Eksperimental
		function recenter(content){
			var _width = content.width, _height = content.height, css = {};
			o.contentContainer.css({height:_height,width:_width});

			if (_height >= $popup.height()){
				css.height = $popup.height();
			}
			if(_width >= $popup.width()){
				css.width = $popup.width();
			}
			height = $popup.outerHeight(true)
			, width = $popup.outerWidth(true);
				
			calcPosition();
			//o.contentContainer.css({height:'auto',width:'auto'});		
			
			css.left = getLeftPos(!(!o.follow[0] && fixedHPos || fixedPosStyle)),
			css.top = getTopPos(!(!o.follow[1] && fixedVPos || fixedPosStyle));

			$popup
				.animate(
					css
					, 250
					, function() { 
						//content.show();
						inside = insideWindow();
					}
				);
		};
		
        function bindEvents() {
            $w.data('bPopup', popups);
			$popup.delegate('.bClose, .' + o.closeClass, 'click.'+id, close); // legacy, still supporting the close class bClose
            
            if (o.modalClose) {
                $('.b-modal.'+id).bind('click', close);
            }
			
			// Temporary disabling scroll/resize events on devices with IOS6+
			// due to a bug where events are dropped after pinch to zoom
            if (!isIOS6X && (o.follow[0] || o.follow[1])) {
               $w.bind('scroll.'+id, function() {
                	if(inside.x || inside.y){
						var css = {};
						if(inside.x)
							css.left =  o.follow[0] ? getLeftPos(!fixedPosStyle) : 'auto';
						if(inside.y)
							css.top = o.follow[1] ? getTopPos(!fixedPosStyle) : 'auto';
                    	$popup
                        	.dequeue()
                            .animate(css, o.followSpeed, o.followEasing);
					 }  
            	}).bind('resize.'+id, function() {
		            reposition();
                });
            }
            if (o.escClose) {
                d.bind('keydown.'+id, function(e) {
                    if (e.which == 27) {  //escape
                        close();
                    }
                });
            }
        };
		
        function unbindEvents() {
            if (!o.scrollBar) {
                $('html').css('overflow', 'auto');
            }
            $('.b-modal.'+id).unbind('click');
            d.unbind('keydown.'+id);
            $w.unbind('.'+id).data('bPopup', ($w.data('bPopup')-1 > 0) ? $w.data('bPopup')-1 : null);
            $popup.undelegate('.bClose, .' + o.closeClass, 'click.'+id, close).data('bPopup', null);
        };
		
		function doTransition(open) {
			
			switch (open ? o.transition : o.transitionClose || o.transition) {
			   case "slideIn":
				   	animate({
				   		left: open ? getLeftPos(!(!o.follow[0] && fixedHPos || fixedPosStyle)) : d.scrollLeft() - (width || $popup.outerWidth(true)) - buffer
				   	},{
						'animation': (open ? 'scaleOn' : 'scaleOff' ) + ' ' + (o.speed/1000)+'s ease'
						,'animation-fill-mode': 'both'
					});
			      	break;
			   case "slideBack":
				   	animate({
				   		left: open ? getLeftPos(!(!o.follow[0] && fixedHPos || fixedPosStyle)) : d.scrollLeft() + wW + buffer
				   	},{
						'animation': (open ? 'scaleOn' : 'scaleOff' ) + ' ' + (o.speed/1000)+'s ease'
						,'animation-fill-mode': 'both'
					});
			      	break;
			   case "slideDown":
				   	animate({
				   		top: open ? getTopPos(!(!o.follow[1] && fixedVPos || fixedPosStyle)) : d.scrollTop() - (height || $popup.outerHeight(true)) - buffer
				   	},{
						'animation': (open ? 'scaleOn' : 'scaleOff' ) + ' ' + (o.speed/1000)+'s ease'
						,'animation-fill-mode': 'both'
					});
			      	break;
		   		case "slideUp":
					animate({
						top: open ? getTopPos(!(!o.follow[1] && fixedVPos || fixedPosStyle)) : d.scrollTop() + wH + buffer
					},{
						'animation': (open ? 'scaleOn' : 'scaleOff' ) + ' ' + (o.speed/1000)+'s ease'
						,'animation-fill-mode': 'both'
					});
		      	  	break;
		   		case "circle":
					cssanimate({
						'animation': (open ? 'scaleOn' : 'scaleOff' ) + ' ' + (o.speed/1000)+'s ease-in'
						,'animation-fill-mode': 'both'
					},'');
		      	  	break;
		   		case "scaleY":
					cssanimate({
						'animation': (open ? 'scaleYOn' : 'scaleYOff' ) + ' ' + (o.speed/1000)+'s ease-in'
						,'animation-fill-mode': 'both'
					},'');
		      	  	break;

		   		case "scaleX":
					cssanimate({
						'animation': (open ? 'scaleXOn' : 'scaleXOff' ) + ' ' + (o.speed/1000)+'s ease-in'
						,'animation-fill-mode': 'both'
					},'');
		      	  	break;
		   		case "scale":
					cssanimate({
						'animation': (open ? 'scaleOn' : 'scaleOff' ) + ' ' + (o.speed/1000)+'s ease-in'
						,'animation-fill-mode': 'both'
					},'');
		      	  	break;
			   default:
			   	  	//Hardtyping 1 and 0 to ensure opacity 1 and not 0.9999998
				  	$popup.stop().fadeTo(o.speed, open ? 1 : 0, function(){onCompleteCallback(open);});
			}
			
			function animate(css,cls){
			  	$popup
					.css({display: 'block',opacity: 1})
					.css(cls)
					.animate(css, o.speed, o.easing, function(){ onCompleteCallback(open); });
			};
			function cssanimate(css){
			  	$popup
					.css({display: 'block',opacity: 1})
					.css(css)
					.one('webkitAnimationEnd onaimationend msAnimationEnd animationend', function(e) {
						onCompleteCallback(open); 
					})
			};
		};
		
		
		function onCompleteCallback(open){
			if(open){
				bindEvents();
	            triggerCall(callback);
				if(o.autoClose){
					autoCloseTO = setTimeout(close, o.autoClose);
				}
			} else {
				$popup.hide();

				triggerCall(o.onClose);
				if (o.loadUrl) {
                    o.contentContainer.empty();
					$popup.css({height: 'auto', width: 'auto'});
                }		
			}
		};
		
		function getLeftPos(includeScroll){
			return includeScroll ? hPos + d.scrollLeft() : hPos;
		};
		
		function getTopPos(includeScroll){
			return includeScroll ? vPos + d.scrollTop() : vPos;
		};
		
		function triggerCall(func, arg) {
			$.isFunction(func) && func.call($popup, arg);
		};
		
       	function calcPosition(){
			vPos 		= fixedVPos ? o.position[1] : Math.max(0, ((wH- $popup.outerHeight(true)) / 2) - o.amsl)
			, hPos 		= fixedHPos ? o.position[0] : (wW - $popup.outerWidth(true)) / 2
			, inside 	= insideWindow();
		};
		
        function insideWindow(){
            return {  
				x: wW > $popup.outerWidth(true),
				y: wH > $popup.outerHeight(true)	
			}
        };
		
		function windowHeight(){
			return $w.height();
		};
		
		function windowWidth(){
			return $w.width();
		};
    };

	////////////////////////////////////////////////////////////////////////////////////////////////////////////
	// DEFAULT VALUES
	////////////////////////////////////////////////////////////////////////////////////////////////////////////
    $.fn.bPopup.defaults = {
          amsl: 			50
        , appending: 		true
        , appendTo: 		'body'
		, autoClose:		false
        , closeClass: 		'b-close'
        , content: 			'ajax' // ajax, iframe or image
        , contentContainer: false
		, easing: 			'swing'
        , escClose: 		true
        , follow: 			[true, true] // x, y
		, followEasing: 	'swing'
        , followSpeed: 		500
		, iframeAttr: 		'scrolling="no" frameborder="0"'
		, loadCallback: 	false
		, loadData: 		false
        , loadUrl: 			false
        , modal: 			true
        , modalClose: 		true
        , modalColor: 		'rgb(0, 0, 0,0.6)'
        , onClose: 			false
        , onOpen: 			false
        , opacity: 			1
        , position: 		['auto', 'auto'] // x, y,
        , positionStyle: 	'absolute'// absolute or fixed
        , scrollBar: 		true
        , scrollHold: 		true
		, speed: 			250 // open & close speed
		, bgspeed: 			250 // open & close speed
		, transition:		'fadeIn' //transitions: fadeIn, slideDown, slideIn, slideBack,circle ,scaleY ,scaleX ,scale
		, transitionClose:	'fadeOut'
		, bgtransition	:	'' //circle ,scaleY ,scaleX ,scale
        , zIndex: 			9990// popup gets z-index 9999, modal overlay 9998
    };
})(jQuery);
