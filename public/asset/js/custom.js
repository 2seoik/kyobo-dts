(function() {

	var me = window.jsBuilder = {

		build: function() {
			me.setVars && me.setVars();
			me.setEvents && me.setEvents();
			me.initialize();
		},
		initialize: function() {
			//타이머
			me.initGSAP();
			// me.load();
		},
		
		initGSAP: function() {
			gsap.registerPlugin(ScrollTrigger);

			// Motion Area Animation - 요소들이 위에서 아래로 떨어지는 효과
			const motionAreas = document.querySelectorAll('.motion__area');
			
			motionAreas.forEach((motionArea, areaIndex) => {
				const animatedElements = motionArea.querySelectorAll('.ani');
				
				// 초기 상태 설정 - 각 요소를 다른 높이에서 시작하도록 설정
				animatedElements.forEach((element, index) => {
					const randomHeight = -120 - (Math.random() * 100); // -120 ~ -220px 랜덤 높이
					const randomRotation = -45 + (Math.random() * 90); // -45 ~ 45도 랜덤 회전
					const randomX = -30 + (Math.random() * 60); // -30 ~ 30px 랜덤 X 위치
					
					gsap.set(element, { 
						y: randomHeight, 
						x: randomX,
						opacity: 0,
						rotation: randomRotation,
						scale: 0.6,
						filter: "blur(2px)"
					});
				});
				
				// 각 요소별로 애니메이션 설정
				animatedElements.forEach((element, index) => {
					const tl = gsap.timeline({
						scrollTrigger: {
							trigger: motionArea,
							start: "top bottom-=100",
							end: "bottom top+=150",
							toggleActions: "play none none reverse",
							markers: false, // 디버깅용 마커 (필요시 true로 변경)
							scrub: false // 스크롤과 연동 (필요시 true로 변경)
						}
					});
					
					// 떨어지는 효과 - 각 요소마다 다른 지연시간과 바운스 강도
					const delay = index * 0.1; // 각 요소마다 0.1초씩 지연
					const bounceStrength = 0.6 + (Math.random() * 0.8); // 0.6 ~ 1.4 랜덤 바운스 강도
					const finalRotation = -8 + (Math.random() * 16); // -8 ~ 8도 최종 회전
					
					tl.to(element, {
						y: 0,
						x: 0,
						opacity: 1,
						rotation: finalRotation,
						scale: 1,
						filter: "blur(0px)",
						duration: 1.6,
						delay: delay,
						ease: `bounce.out(${bounceStrength})`, // 랜덤 바운스 효과
						onComplete: function() {
							// 떨어진 후 부드러운 정착 효과
							gsap.to(element, {
								rotation: finalRotation + "random(-0.5, 0.5)",
								duration: 0.6,
								ease: "power2.out",
								yoyo: true,
								repeat: 1
							});
						}
					});
				});
				
				// benefitWrap의 motion__area에서 pass와 arrow에 추가 애니메이션
				if (motionArea.closest('.benefitWrap')) {
					const passElement = motionArea.querySelector('.pass');
					const arrowElement = motionArea.querySelector('.arrow');
					const plusElements = motionArea.querySelectorAll('.plus');
					
					// pass 요소 - 커졌다 작아졌다 하는 애니메이션
					if (passElement) {
						gsap.to(passElement, {
							scale: 1.1,
							duration: 1.5,
							ease: "power2.inOut",
							yoyo: true,
							repeat: -1,
							delay: 2 // 떨어지는 애니메이션 완료 후 시작
						});
					}
					
					// arrow 요소 - 커졌다 작아졌다 하는 애니메이션 (pass와 다른 타이밍)
					if (arrowElement) {
						gsap.to(arrowElement, {
							scale: 1.1,
							transformOrigin: "bottom right",
							duration: 1.2,
							ease: "power2.inOut",
							yoyo: true,
							repeat: -1,
							delay: 2.5 // pass보다 조금 늦게 시작
						});
					}
					
					// plus 요소들 - 회전 애니메이션
					plusElements.forEach((plusElement, index) => {
						// 각 plus 요소마다 다른 회전 속도와 방향
						const rotationSpeed = 3 + (index * 0.5); // 3초, 3.5초, 4초
						const rotationDirection = index % 2 === 0 ? 360 : -360; // 짝수는 시계방향, 홀수는 반시계방향
						
						gsap.to(plusElement, {
							rotation: rotationDirection,
							duration: rotationSpeed,
							ease: "none", // 선형 회전
							repeat: -1,
							delay: 1.5 + (index * 0.3) // 떨어지는 애니메이션 완료 후 순차적으로 시작
						});
					});
				}
			});

		},
 		scroll: function($obj) {
			var offset = $obj.offset().top;
			if (!isMobile()) {
				offset -= $("header").height();
			}
			$('html,body').animate({scrollTop: offset}, 500, "easeOutQuint", () => {
			}).dequeue();
		},
 		nothing: null
	};
	
})();

document.addEventListener('DOMContentLoaded', () => {
	jsBuilder.build();
	
	const linkApply = document.querySelector('.link_apply');
	const dropdownLinks = document.querySelectorAll('.dropdown__link');
	
	linkApply.addEventListener('click', (e) => {
		e.preventDefault();
		dropdownLinks.forEach(link => link.classList.toggle('active'));
	});
	
	dropdownLinks.forEach(link => {
		link.addEventListener('click', (e) => {
			dropdownLinks.forEach(dropdownLink => dropdownLink.classList.remove('active'));
		});
	});
});


