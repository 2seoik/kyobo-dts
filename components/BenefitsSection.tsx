"use client";

import React from "react";

const BenefitsSection: React.FC = () => {
  const benefits = [
    {
      id: 1,
      icon: "benefit_icon_01.png",
      title: "우수 수료생 교보DTS 채용 우대",
      description: "(서류 전형 면제)",
      color: "from-purple-400 to-pink-400",
      bgColor: "bg-purple-50",
    },
    {
      id: 2,
      icon: "benefit_icon_02.png",
      title: `교보DTS가 제공하는 다양한 현직자의 특강 & 멘토링`,
      description: "",
      color: "from-teal-400 to-cyan-400",
      bgColor: "bg-teal-50",
    },
    {
      id: 3,
      icon: "benefit_icon_03.png",
      title: "1:1 취업 컨설팅",
      description: "",
      color: "from-orange-400 to-yellow-400",
      bgColor: "bg-orange-50",
    },
    {
      id: 4,
      icon: "benefit_icon_04.png",
      title: "교보DTS 협력사 채용 추천",
      description: "",
      color: "from-green-400 to-emerald-400",
      bgColor: "bg-green-50",
    },
    {
      id: 5,
      icon: "benefit_icon_05.png",
      title: "자격증 응시료 지원",
      description: "(IT 관련 자격증, 인당 50,000원 지원)",
      color: "from-blue-400 to-indigo-400",
      bgColor: "bg-blue-50",
    },
    {
      id: 6,
      icon: "benefit_icon_06.png",
      title: "훈련장려금 지급",
      description: "(월 최대 316,000원)",
      color: "from-pink-400 to-rose-400",
      bgColor: "bg-pink-50",
    },
    {
      id: 7,
      icon: "benefit_icon_07.png",
      title: "교육에만 집중할 수 있는 최고의 환경",
      description: "(노트북, AWS 사용료 지원, 강의장 야간 개방)",
      color: "from-violet-400 to-purple-400",
      bgColor: "bg-violet-50",
    },
    {
      id: 8,
      icon: "benefit_icon_08.png",
      title: "전액 무료 교육",
      description: "(내일배움카드 발급 필수)",
      color: "from-cyan-400 to-teal-400",
      bgColor: "bg-cyan-50",
    },
    {
      id: 9,
      icon: "benefit_icon_09.png",
      title: "웰컴 키트 제공",
      description: "",
      color: "from-amber-400 to-orange-400",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 relative overflow-hidden">
      {/* 배경 장식 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <svg
          className="absolute top-20 right-20 w-12 h-12 text-white/20"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
        <svg
          className="absolute bottom-40 left-20 w-8 h-8 text-white/20"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
        </svg>
      </div>

      <div className="container mx-auto px-8 lg:px-16 relative z-10">
        {/* 섹션 타이틀 */}
        <div className="text-center mb-6">
          <h2 className="text-3xl lg:text-4xl font-bold text-white">
            우수 수료생 교보DTS 채용 우대
          </h2>
        </div>

        {/* 패스 아이콘 */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center">
            <div className="text-center">
              <span className="block text-xs text-gray-500">PASS</span>
              <svg
                className="w-10 h-10 text-green-500 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* 서브 타이틀 */}
        <div className="text-center mb-12">
          <h3 className="text-xl lg:text-2xl font-semibold text-white">
            DTSchool 훈련생만 받을 수 있는{" "}
            <span className="text-yellow-300">특별한 혜택!</span>
          </h3>
          <p className="text-white/70 mt-2">
            공부에만 집중할 수 있도록 지원해 드려요.
          </p>
        </div>

        {/* 혜택 그리드 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto text-center">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.id}
              className="group bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* 혜택 번호 */}
              <div className="flex items-start justify-between mb-4">
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r ${benefit.color} text-white`}
                >
                  혜택 {benefit.id}
                </span>
              </div>

              {/* 아이콘 */}
              <div className="flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <div
                  className={`bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`}
                >
                  <img
                    src={`/asset/images/${benefit.icon}`}
                    alt={benefit.title}
                    width={100}
                    height={100}
                  />
                  {/* {benefit.icon} */}
                </div>
              </div>

              {/* 텍스트 */}
              <h4 className="text-lg font-bold text-gray-800 mb-2">
                {benefit.title}
              </h4>
              <p className="text-gray-600 text-sm">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
