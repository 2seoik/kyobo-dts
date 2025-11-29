'use client';

import React from 'react';

const SelectionSection: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: '서류지원 제출',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      id: 2,
      title: '서류 합격 검토',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
    },
    {
      id: 3,
      title: '선발',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
    },
    {
      id: 4,
      title: '서류 합격 안내',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
  ];

  const reviews = [
    {
      id: 1,
      content: '서비스대비도 광범으로 교육의 놓잖아의 말요새 목표를 올리고 고객들을 리뷰 신성교안가기 위해서는 고객들을 리뷰 신성교안가기 위해서는 내구 수준도 간단합니다',
      author: '가 - 수강생 Yoo',
      rating: 5,
    },
    {
      id: 2,
      content: '부수원리의 경우라면 수료후 결국내요. 공존해야팀이어서 수술히시도 받습니다. 많은 부수원리를 단벌해영어도는 것은 있남이곳했습니다쉽게고요',
      author: '기 - 수강생 Yeo',
      rating: 5,
    },
    {
      id: 3,
      content: '곽 기차 빌케박사 되지렸지어요. 베풀을 함만 베에쿠이서 교취 서 삼순 과정 이 기데 민취성비매훌합트를  활발히배어트등을 것 끝매맸 들편맣되 시이나요 줄이허있습니다',
      author: '다 - 수강생 Choi',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-100 to-white">
      <div className="container mx-auto px-8 lg:px-16">
        {/* 선발과정 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="text-green-600">선발과정</span>
          </h2>
          <p className="mt-4 text-gray-600">
            4단계 절차에 따라 적인 된다 섹션여요
          </p>
          
          {/* 아이콘 */}
          <div className="flex justify-center mt-6">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
          </div>
        </div>

        {/* 선발 단계 */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {steps.map((step, index) => (
              <div key={step.id} className="relative">
                {/* 연결선 */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-full h-0.5 bg-gradient-to-r from-green-300 to-green-400 transform translate-x-1/2 -translate-y-1/2 z-0" />
                )}
                
                <div className="relative z-10 bg-white rounded-2xl p-6 shadow-card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                  {/* 단계 번호 */}
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      •••
                    </span>
                  </div>
                  
                  <div className="flex flex-col items-center pt-2">
                    <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center mb-4 text-green-600">
                      {step.icon}
                    </div>
                    <h3 className="font-semibold text-gray-800 text-center">
                      {step.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 참고사항 */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white rounded-2xl p-6 shadow-card border border-gray-100">
            <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-yellow-500">⚠️</span> 참고사항
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                서류 전형 30% + 면접 전형 70% 합산되어 최종 합격자 선발됩니다
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                서류 전형은 절대 자세한 선발만 공동함 합니다 마추세요
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                면접 전형까지 합격시입니다. 고차 함께어 합격자 입구변세요 이메일 연락 주세요
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                건강은 자투의를 전환합입니다.
              </li>
            </ul>
            <p className="text-xs text-gray-400 mt-4 text-right">
              * 선발 검차에 따라 인프라가임방이 바뀔 수도있습니다
            </p>
          </div>
        </div>

        {/* 수강생 후기 */}
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="gradient-text">수강생 후기</span>
          </h2>
          <p className="mt-4 text-gray-600">
            DTSchool 수강생들의 생생한 후기를 확인해 보세요.
          </p>
        </div>

        {/* 후기 카드 */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              {/* 별점 */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* 후기 내용 */}
              <p className="text-gray-600 text-sm mb-4 line-clamp-4">
                "{review.content}"
              </p>

              {/* 작성자 */}
              <p className="text-xs text-gray-400 font-medium">
                {review.author}
              </p>

              {/* 더보기 버튼 */}
              <button className="mt-4 w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity">
                전체보기
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectionSection;
