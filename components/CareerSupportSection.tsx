'use client';

import React from 'react';

const CareerSupportSection: React.FC = () => {
  const services = [
    {
      id: 1,
      step: 'STEP 1',
      title: '1:1 맞춤형 서류 검사 & 가이드',
      description: '전문가 피드백과 분야/선택 면접 및 개인 맞춤 마스터가르가 돌포드 맞추 돌이듬라 드렸습니다',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      color: 'from-purple-400 to-pink-400',
      bgColor: 'bg-purple-50',
    },
    {
      id: 2,
      step: 'STEP 2',
      title: '모의 면접',
      description: '가상의 질문 / 기본적인 면접 에뮬레이션 대응스 만들을 돈한 스피시습니다',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      color: 'from-teal-400 to-cyan-400',
      bgColor: 'bg-teal-50',
    },
    {
      id: 3,
      step: 'STEP 3',
      title: '취업 성공을 위한 풀 케어',
      description: '우수 졸업 시 채용을 통한 선배연간사 인터뷰를 제공하여 이마엄양스마다 할까이다 등합니다',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      color: 'from-green-400 to-emerald-400',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-green-50/30">
      <div className="container mx-auto px-8 lg:px-16">
        {/* 섹션 타이틀 */}
        <div className="text-center mb-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800">
            취업! 더 이상 <span className="gradient-text">혼자 고민하지 마세요.</span>
          </h2>
        </div>

        {/* 일러스트 */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center">
              <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            {/* 장식 요소들 */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full animate-bounce" />
            <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-pink-400 rounded-full animate-bounce delay-100" />
          </div>
        </div>

        {/* 서브 타이틀 */}
        <div className="text-center mb-12">
          <p className="text-gray-600">
            충남 기업과 취업 이런이상에서 19명의 인력 양성, 2년여 동안연루<br />
            취업상황 함께합니다
          </p>
        </div>

        {/* 취업 지원 서비스 카드 */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-3xl p-8 shadow-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 relative overflow-hidden"
            >
              {/* 배경 장식 */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${service.color} opacity-10 rounded-full -translate-y-1/2 translate-x-1/2`} />

              <div className="relative z-10">
                {/* 스텝 */}
                <span className={`inline-block px-4 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${service.color} mb-4`}>
                  {service.step}
                </span>

                {/* 아이콘 */}
                <div className={`w-20 h-20 ${service.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <div className={`bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                    {service.icon}
                  </div>
                </div>

                {/* 제목 */}
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {service.title}
                </h3>

                {/* 설명 */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 추가 안내 */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-full px-8 py-4 border border-purple-100">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="text-sm text-gray-500">취업 지원 프로그램</p>
              <p className="font-bold text-gray-800">100% 무료로 제공됩니다</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerSupportSection;
