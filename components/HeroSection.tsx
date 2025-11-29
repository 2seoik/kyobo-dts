"use client";

import React from "react";

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-hero-gradient overflow-hidden p-3">
      {/* 배경 장식 요소들 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* 그라데이션 원형 장식 */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-pink-300/30 to-purple-300/30 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-40 right-20 w-96 h-96 bg-gradient-to-br from-purple-300/20 to-blue-300/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-gradient-to-br from-mint-300/20 to-cyan-300/20 rounded-full blur-3xl animate-pulse-slow" />

        {/* 별 장식 */}
        <svg
          className="absolute top-32 right-1/4 w-8 h-8 text-purple-400 animate-float"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
        <svg
          className="absolute top-1/2 left-20 w-6 h-6 text-pink-400 animate-float-delayed"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
        <svg
          className="absolute bottom-40 right-1/3 w-10 h-10 text-secondary-400 animate-float"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>

        {/* 홀로그램 효과 사각형 */}
        <div className="absolute top-1/4 right-10 w-32 h-32 bg-gradient-to-br from-pink-200/40 via-purple-200/40 to-blue-200/40 rounded-2xl rotate-12 backdrop-blur-sm" />
        <div className="absolute bottom-1/4 left-10 w-24 h-24 bg-gradient-to-br from-mint-200/40 via-cyan-200/40 to-purple-200/40 rounded-xl -rotate-12 backdrop-blur-sm" />
      </div>

      {/* 네비게이션 */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 lg:px-16">
        {/* 로고 */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">K</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            교보DTS
          </span>
        </div>

        {/* 메뉴 */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
          >
            모집요강
          </a>
          <a
            href="#"
            className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
          >
            교육혜택
          </a>
          <a
            href="#"
            className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
          >
            교육소개
          </a>
          {/* <a
            href="#"
            className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
          >
            커리큘럼
          </a> */}
          <a
            href="#"
            className="text-gray-700 hover:text-purple-600 transition-colors font-medium"
          >
            문의하기
          </a>
        </div>

        {/* CTA 버튼들 */}
        {/* <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-full border-2 border-gray-800 text-gray-800 font-semibold hover:bg-gray-800 hover:text-white transition-all duration-300">
            모집요강
          </button>
          <button className="px-5 py-2.5 rounded-full bg-gray-900 text-white font-semibold hover:bg-gray-700 transition-all duration-300">
            과정신청
          </button>
        </div> */}
      </nav>

      {/* 히어로 콘텐츠 */}
      <div className="relative z-10 container mx-auto px-8 lg:px-16 pt-12 lg:pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 왼쪽: 텍스트 콘텐츠 */}
          <div className="space-y-8">
            {/* 메인 타이틀 */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-black tracking-tight">
                <span className="block text-gray-900">교보DTS</span>
                <span className="block bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                  DTSchool
                </span>
              </h1>

              <p className="text-xl lg:text-2xl text-gray-600 font-medium">
                K-디지털 트레이닝 첨단산업 디지털 선도기업 아카데미
              </p>
            </div>

            {/* 서브 헤드라인 */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-sm font-medium text-purple-700 border border-purple-200">
                K-디지털 트레이닝
              </span>
              <span className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-sm font-medium text-pink-700 border border-pink-200">
                첨단산업 디지털 선도기업
              </span>
              <span className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-sm font-medium text-secondary-700 border border-secondary-200">
                아카데미
              </span>
            </div>

            {/* CTA 버튼 */}
            {/* <div className="pt-4">
              <button className="group relative px-10 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full text-white font-bold text-lg shadow-button hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                <span className="relative z-10">지원하기</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              </button>
            </div> */}

            {/* 모집 정보 */}
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/70 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-card">
                  <svg
                    className="w-6 h-6 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">모집기간</p>
                  <p className="font-bold text-gray-800">모집 마감</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/70 backdrop-blur-sm rounded-xl flex items-center justify-center shadow-card">
                  <svg
                    className="w-6 h-6 text-pink-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">모집분야</p>
                  <p className="font-bold text-gray-800">클라우드, 풀스택</p>
                </div>
              </div>
            </div>
          </div>

          {/* 오른쪽: 과정 카드들 */}
          <div className="relative">
            {/* 메인 일러스트 영역 (실제로는 이미지나 3D 모델이 들어갈 수 있음) */}
            <div className="absolute -top-10 -right-10 w-80 h-80 bg-gradient-to-br from-purple-200/50 to-pink-200/50 rounded-full blur-3xl" />

            {/* 과정 카드들 */}
            <div className="relative space-y-4">
              {/* 카드 1: 클라우드 */}
              <div className="group ml-0 lg:ml-12 p-6 bg-white/80 backdrop-blur-md rounded-2xl shadow-card border border-white/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                      Courses
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-gray-800">
                      클라우드 엔지니어
                      <br />
                      양성 과정
                    </h3>
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3].map((star) => (
                        <svg
                          key={star}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                      트렌디한 학습 경험
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-purple-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                      />
                    </svg>
                  </div>
                </div>
                <button className="mt-4 w-full py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                  자세히 보기
                </button>
              </div>

              {/* 카드 2: 풀스택 */}
              <div className="group ml-8 lg:ml-24 p-6 bg-gradient-to-br from-mint-100/90 to-cyan-100/90 backdrop-blur-md rounded-2xl shadow-card border border-white/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold text-teal-600 bg-teal-100 px-3 py-1 rounded-full">
                      트렌디한 학습 경험
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-gray-800">
                      JAVA 풀스택
                      <br />
                      개발자 양성 과정
                    </h3>
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3, 4].map((star) => (
                        <svg
                          key={star}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                      풀스택 커리큘럼
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-100 to-cyan-100 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-teal-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                  </div>
                </div>
                <button className="mt-4 w-full py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                  자세히 보기
                </button>
              </div>

              {/* 카드 3: 글로벌 */}
              {/* <div className="group ml-4 lg:ml-16 p-6 bg-gradient-to-br from-purple-100/90 to-pink-100/90 backdrop-blur-md rounded-2xl shadow-card border border-white/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-xs font-semibold text-pink-600 bg-pink-100 px-3 py-1 rounded-full">
                      트렌디한 학습 경험
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-gray-800">
                      글로벌 스탠다드
                      <br />
                      교육 리딩
                    </h3>
                    <div className="flex items-center gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          className="w-5 h-5 text-yellow-400"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="mt-2 text-sm text-gray-500">
                      K-캔이컬 커뮤니라이크
                    </p>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-pink-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      />
                    </svg>
                  </div>
                </div>
                <button className="mt-4 w-full py-2.5 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                  자세히 보기
                </button>
              </div> */}
            </div>

            {/* 플로팅 별 장식 */}
            <div className="absolute -bottom-4 right-10 animate-float">
              <svg className="w-16 h-16" viewBox="0 0 100 100" fill="none">
                <defs>
                  <linearGradient
                    id="starGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="50%" stopColor="#f472b6" />
                    <stop offset="100%" stopColor="#67e8f9" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 5L61 39H97L68 61L79 95L50 73L21 95L32 61L3 39H39L50 5Z"
                  fill="url(#starGradient)"
                  opacity="0.6"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* 하단 우수 수료생 배지 */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex items-center gap-3 px-6 py-3 bg-white/70 backdrop-blur-md rounded-full shadow-card border border-white/50">
          <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
            <svg
              className="w-4 h-4 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="font-semibold text-gray-700">
            우수 수료생 교보DTS 채용 우대
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
