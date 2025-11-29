(function() {
	const Common = {
		$doc: $(document),
		playList: [],
		menuList: [
			'.section00',
			'.section01',
			'.section02',
			'.section03',
			'.section04',
			'.section05'
		],
		pLoad: false,
		mPlay_list: null,
		gnbWrap: null,
		logo: null,
		mobileMenuBtn: null,
		mobileCloseBtn: null,
		isMobile: function() {
			const userAgent = navigator.userAgent.toLowerCase();
			const mobileDevices = ['iphone', 'ipod', 'blackberry', 'android', 'windows ce', 'lg', 'mot', 'samsung', 'sonyericsson'];
			return mobileDevices.some(device => userAgent.includes(device));
		},
		resize: function() {
			const width = $(document).width();
			Common.gnbWrap && Common.gnbWrap.toggle(width >= 996);
		},
		scrollEvent: function() {
			const elems = $('.on-scroll-down');
			$(elems).each((idx, elem) => {
				const $obj = $(elem);
				if (Common.isScrollDown($obj, -20)) {
					$obj.addClass("play-mo");
				} else {
					$obj.removeClass("play-mo");
				}
			});
			const upElems = $('.on-scroll-up');
			$(upElems).each((idx, elem) => {
				const $obj = $(elem);
				if (Common.isScrollUp($obj, 100)) {
					$obj.addClass("play-mo");
				} else {
					$obj.removeClass("play-mo");
				}
			});
			Common.setMenu();
		},
		setMenu: function() {
			const scrollTop = $(document).scrollTop() + $("header").height();
			$.each(Common.menuList, (idx) => {
				const $menuItem = $(Common.menuList[idx]);
				if ($menuItem.offset()) {
					const menuTop = $menuItem.offset().top;
					const menuBottom = menuTop + $menuItem.height();
					if (menuTop <= scrollTop && menuBottom >= scrollTop) {
						$("header ul li").removeClass("active");
						$("header ul li a").eq(idx).parent().addClass("active");
					}
				}
			});
			$("header").toggleClass("fixed", $(document).scrollTop() > $("header").height());
		},
		mmPlay_init: function(code, auto) {
			Common.mPlay_list = new YT.Player("move_player_ifr", {
				height: $(".movieFrame").height(),
				width: $(".movieFrame").width(),
				videoId: code,
				playerVars: {
					'playsinline': 1,
					'autoplay': auto,
					'mute': 0,
					'rel': 0,
					'wmode': 'opaque'
				},
				events: {
					'onReady': (event) => {
						if (auto === 1) {
							event.target.playVideo();
						}
					},
					'onStateChange': (event) => {
						// 필요한 경우 상태 변경 처리
					}
				}
			});
		},
		isScrollDown: function(elem, triggerDiff) {
			const top = elem.offset().top;
			const innerHeight = $(window).height() + $(document).scrollTop();
			return top < (innerHeight + triggerDiff);
		},
		isScrollUp: function(elem, triggerDiff) {
			const top = elem.offset().top + elem.height();
			const innerHeight = $(window).height() + $(document).scrollTop();
			return top > (innerHeight - $(window).height() / 2);
		},
		metaData: function(callback) {
			const data = {
				'S_TITLE': $('meta[property="og:title"]').attr('content'),
				'S_DESC': $('meta[property="og:description"]').attr('content'),
				'S_IMAGE': $('meta[property="og:image"]').attr('content')
			};
			if (data['S_TITLE'] === data['S_DESC']) {
				data['S_DESC'] = "";
			}
			if ($.isFunction(callback)) {
				callback.call($(this), data);
			}
		},
		copy_share: function(data) {
			const text = `${data['S_TITLE']}\n${data['S_DESC']}\n${location.href}`;
			Common.copyToClipboard(text);
		},
		copyToClipboard: function(val) {
			const textarea = document.createElement("textarea");
			document.body.appendChild(textarea);
			textarea.value = val;
			textarea.select();
			document.execCommand('copy');
			document.body.removeChild(textarea);
			alert("복사되었습니다.");
		},
		CountDownTimer: function(dt) {
			const timerElements = document.querySelectorAll('[data-timer]');
			const countdown = setInterval(() => {
				const now = new Date().getTime();
				timerElements.forEach(timerEl => {
					const deadline = new Date(timerEl.dataset.timer).getTime();
					const distance = deadline - now;
					const days = Math.floor(distance / (1000 * 60 * 60 * 24));
					const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
					const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
					const seconds = Math.floor((distance % (1000 * 60)) / 1000);
					if (distance < 0) {
						timerEl.querySelector('.days').innerText = '00';
						timerEl.querySelector('.hours').innerText = '00';
						timerEl.querySelector('.minutes').innerText = '00';
						timerEl.querySelector('.seconds').innerText = '00';
					} else {
						timerEl.querySelector('.days').innerText = String(days).padStart(2, '0');
						timerEl.querySelector('.hours').innerText = String(hours).padStart(2, '0');
						timerEl.querySelector('.minutes').innerText = String(minutes).padStart(2, '0');
						timerEl.querySelector('.seconds').innerText = String(seconds).padStart(2, '0');
					}
				});
			}, 1000);
		},
		init: function() {
			// 자주 쓰는 DOM 요소 캐싱
			Common.gnbWrap = $(".gnb-wrap");
			Common.logo = $(".logo");
			Common.mobileMenuBtn = $(".m_btn_menu");
			Common.mobileCloseBtn = $(".m_btn_close");

			Common.CountDownTimer();
			//layer popup
			// Common.$doc.on("click", ".pop_view", (e) => {
			// 	e.preventDefault();
			// 	const view = $(e.currentTarget).data("val");
			// 	$(`.${view}`).bPopup({
			// 		onOpen: () => {},
			// 		onClose: () => {},
			// 		closeClass: 'btn_popClose',
			// 		speed: 200,
			// 		modalClose: true,
			// 		transition: 'fadeIn',
			// 		transitionClose: 'fadeOut'
			// 	});
			// });
			// 아코디언 스타일 / FAQ 등
			Common.$doc.on('click', '.accord-list li .list-header', (e) => {
				const $item = $(e.currentTarget).parent();
				const $content = $item.find('.list-content');
				const isActive = $item.hasClass('active');
				const $allItems = $(e.currentTarget).closest('.accord-list').find('li');
				$allItems.not($item)
					.removeClass('active')
					.find('.list-content')
					.stop()
					.slideUp(300);
				if (!isActive) {
					$content.stop().slideDown(300, () => {
						$item.addClass('active');
					});
				} else {
					$content.stop().slideUp(300, () => {
						$item.removeClass('active');
					});
				}
			});
			// 메뉴
			$('header .gnb-menu-link').each(function() {
				$(this).on('click', (e) => {
					try {
						const idx = $('header .gnb-menu-link').index(this);
						const targetSection = $(Common.menuList[idx]);
						const header = $('header');
						if (!targetSection.length || !header.length) return;
						const scrollPosition = targetSection.offset().top
							- header.outerHeight()
							- parseInt(header.css('paddingTop'))
							+ (parseInt($(this).data('margin')) || 0);
						$('html, body').animate({
							scrollTop: scrollPosition
						}, 500);
						if (Common.mobileMenuBtn.is(':visible')) {
							Common.gnbWrap.hide();
							Common.logo.removeClass('mo');
						}
					} catch (error) {
						console.error('메뉴 클릭 처리 중 오류 발생:', error);
					}
				});
			});
			// 메뉴 링크 클릭
			$('[data-menulink]').on('click', function(e) {
				e.preventDefault();
				const targetSelector = $(this).data('menulink');
				$(targetSelector).find('a').trigger('click');
			});
			// 스크롤 이동
			$('.scroll_move').on('click', function(e) {
				e.preventDefault();
				const targetId = this.hash;
				const targetElement = $(targetId);
				if (targetElement.length) {
					$('html, body').animate({
						scrollTop: targetElement.offset().top
					}, 500);
				}
			});
			// 상단 이동
			$('.topLink').on('click', function(e) {
				e.preventDefault();
				$('html, body').animate({
					scrollTop: 0
				}, 500);
			});
			// 모바일 메뉴 토글
			const toggleMobileMenu = (show) => {
				Common.gnbWrap.toggle(show);
				Common.logo.toggleClass('mo', show);
			};
			Common.mobileMenuBtn.on('click', function(e) {
				e.preventDefault();
				toggleMobileMenu(!Common.gnbWrap.is(':visible'));
			});
			Common.mobileCloseBtn.on('click', function(e) {
				e.preventDefault();
				toggleMobileMenu(!Common.gnbWrap.is(':visible'));
			});
			// 공유하기
			$('.link_share').on('click', function(e) {
				e.preventDefault();
				Common.metaData(Common.copy_share);
			});
			// 공통 탭 구현
			$('.tabUI[data-tab-group] .tab-item').on('click', function() {
				const tabGroup = $(this).closest('[data-tab-group]').data('tab-group');
				const tabId = $(this).data('tab');
				$(this).closest('[data-tab-group]').find('.tab-item').removeClass('active');
				$(this).addClass('active');
				const contentGroup = $(`.tab-content[data-tab-group="${tabGroup}"]`);
				if (contentGroup.length) {
					contentGroup.find('.tab-pane').removeClass('active');
					const targetPane = $(`#${tabId}`);
					if (targetPane.length) {
						targetPane.addClass('active');
						const stabId = targetPane.find('.tab-item.active').data('tab');
						const stargetPane = $(`#${stabId}`);
						if (stargetPane.length) {
							stargetPane.addClass('active');
						}
					}
				}
			});
			// window load 이벤트
			$(window).on('load', function() {
				$(".on-load").addClass("play-mo");
				
				// main__titleArea 애니메이션 트리거
				setTimeout(() => {
					$(".main__titleArea").addClass("play-mo");
				}, 500);
				
				$(window).bind("scroll", (e) => {
					Common.scrollEvent();
				});
				$(window).resize(() => {
					Common.resize();
				});
				Common.scrollEvent();
				const go_url = location.hash;
				if (go_url !== "") {
					const selector = go_url.replace("#", ".");
					const offset = $(selector).offset().top;
					if (!Common.isMobile()) {
						offset -= $("header").height();
					}
					setTimeout(() => {
						$('html,body').animate({scrollTop: offset}, 500, "easeOutQuint");
					}, 1000);
				}
			});
		}
	};
	window.Common = Common;
})();

$(function() {
	Common.init();
});

