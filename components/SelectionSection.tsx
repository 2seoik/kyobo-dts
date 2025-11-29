"use client";

import React from "react";

const SelectionSection: React.FC = () => {
  const steps = [
    {
      id: 1,
      title: "지원서 제출",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      title: "서류 합격 발표",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          />
        </svg>
      ),
    },
    {
      id: 3,
      title: "면접",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
          />
        </svg>
      ),
    },
    {
      id: 4,
      title: "최종 합격 발표",
      icon: (
        <svg
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },
  ];

  const reviews = [
    {
      id: 1,
      content:
        "시간이 아깝지 않았고, 과거로 돌아가도무조건 들었을 교육과정이었습니다. 교육생을 위해 끊임없이 노력하시는 강사님과 매니저님들까지! 너무 소중한 시간이었습니다!",
      author: "1기 수료생 김OO",
      rating: 5,
    },
    {
      id: 2,
      content:
        "비전공자도 기초부터 이해할 수 있게 구성된 과정이라 큰 도움이 되었습니다. 특히, 프로젝트를 진행하면서 많은 것을 배우고 성장할 수 있는 값진 교육이였다고 생각합니다.",
      author: "2기 수료생 이OO",
      rating: 5,
    },
    {
      id: 3,
      content:
        "강사님이 실무에 바로 도움이 되는 피드백을 꼼꼼하게 해주셔서 많이 성장했습니다. 특히 실제 현업 기반의 프로젝트를 통해 프로젝트의 전 과정을 경험할 수 있었던 점이 너무 좋았습니다!",
      author: "1기 수료생 홍OO",
      rating: 5,
    },
    {
      id: 4,
      content:
        "교보DTS 현직자분들이 진행한 직무특강과 멘토링 덕분에 실무에서 필요한 기술과 업무 흐름을 직접 배울 수 있었고, 궁금한 점을 편하게 물어보며 앞으로 어떤 역량을 키워야 할지 감을 잡을 수 있었습니다.",
      author: "2기 수료생 유OO",
      rating: 5,
    },
    {
      id: 5,
      content:
        "전공 수업과 자격증 공부만으로는 부족했던 부분을 프로젝트를 통해 채웠습니다. 직무특강, 프로젝트 멘토링, TIL 이벤트 등 다양한 활동을 하면서 많은 도움이 되었습니다.",
      author: "3기 수료생 박OO",
      rating: 5,
    },
    {
      id: 6,
      content:
        "실제 현업과 비슷한 환경의 프로젝트를 진행하면서 실무 역량을 키울 수 있었고, 현직자분들에게 생생한 업무 현장 이야기를 들을 수 있어서 취업에 대한 동기부여를 자주 받았습니다.",
      author: "2기 수료생 조OO",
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
            최고의 동료를 만나기 위한 준비 과정이에요.
          </p>

          {/* 아이콘 */}
          {/* <div className="flex justify-center mt-6">
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg">
              <svg
                className="w-10 h-10 text-white"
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
          </div> */}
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
                  {/* <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      •••
                    </span>
                  </div> */}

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
                서류 전형 30% + 면접 전형 70% 합산하여 최종 평가를 진행합니다.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                서류 전형은 합격 여부와 관계없이 결과를 안내해 드립니다.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                면접에 대한 세부 사항(시간, 장소 등)은 서류 전형 합격자에게
                개별로 안내해 드립니다.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-1">•</span>
                면접은 대면으로 진행됩니다.
              </li>
            </ul>
            <p className="text-xs text-gray-400 mt-4 text-right">
              * 상세한 일정은 서류 합격자에 한해 안내드립니다.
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
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* 후기 내용 */}
              <p className="text-gray-600 text-sm mb-5 line-clamp-8">
                "{review.content}"
              </p>

              {/* 작성자 */}
              <p className="text-xs text-gray-400 font-medium">
                {review.author}
              </p>

              {/* 더보기 버튼 */}
              {/* <button className="mt-4 w-full py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity">
                전체보기
              </button> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SelectionSection;
