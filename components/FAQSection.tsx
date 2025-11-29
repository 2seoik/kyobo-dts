"use client";

import React, { useState } from "react";

const FAQSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("application");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = [
    { id: "application", label: "신청방법 안내" },
    { id: "course", label: "수강 안내" },
    { id: "kdt", label: "KDT 관련" },
    { id: "card", label: "내일배움카드" },
  ];

  const faqs: Record<string, { question: string; answer: string }[]> = {
    application: [
      {
        question: "지원 시 필요한 자격 조건이 뭐 있나요?",
        answer:
          "국민내일배움카드 보유자 또는 신규 발급 대상자이며, 교육 기간 내 모든 교육에 참여하실 수 있다면 누구나 지원 가능합니다.",
      },
      {
        question: "모집 인원이 정해져 있나요?",
        answer: "30명 정원입니다.",
      },
      {
        question: "졸업 예정자도 신청이 가능한가요?",
        answer: "졸업 이수 학점을 다 채우셨다면 신청이 가능합니다.",
      },
      {
        question:
          "현재 재직 중이지만 퇴사 예정인데, 교육 시작 전에 퇴사하면 신청이 가능한가요?",
        answer:
          "교육 시작일 이전에 국민내일배움카드를 발급받아야 하며, 고용 보험 해지가 되어 있어야 합니다.",
      },
      {
        question: "나이 제한이 있나요?",
        answer:
          "나이 제한은 없습니다. 고등학교 졸업자, 현재 미취업자 및 졸업 예정자라면 지원 가능합니다.",
      },
      {
        question: "비전공자도 지원 가능한가요?",
        answer:
          "네, 지원 가능합니다. 성장하겠다는 의지만 있다면 따라오실 수 있도록 커리큘럼이 구성되어 있습니다.",
      },
      {
        question: "DTSchool은 어떻게 신청하나요?",
        answer:
          "홈페이지에서 신청서를 작성한 후, 필요한 서류를 제출하면 완료됩니다.",
      },
    ],
    course: [
      {
        question: "노트북은 별도로 준비해야 하나요?",
        answer: "교육 기간동안 노트북을 무료로 제공합니다.",
      },
      {
        question: "온라인으로 진행되나요? 오프라인으로 진행되나요?",
        answer: "100% 오프라인 수업입니다.",
      },
      {
        question: "교재는 제공되나요?",
        answer: "교육에 필요한 교재는 무료로 제공합니다..",
      },
      {
        question: "수료 기준이 어떻게 되나요?",
        answer: "전체 교육일의 80% 이상 출석 시 수료가 가능합니다.",
      },
      {
        question: "교육 비용이 따로 있나요?",
        answer:
          "교육비는 전액 지원됩니다. (5년 이내에 KDT 수강이력이 없으면 전액 지원 받을 수 있습니다.)",
      },
      {
        question: "일일 교육 시간은 어떻게 되나요?",
        answer:
          "CDA 과정은 오전 9시 30분부터 오후 5시 30분까지, Java 풀스택 과정은 오전 9시부터 오후 6시까지 수업이 진행됩니다.",
      },
    ],
    kdt: [
      {
        question: "대상자는 어디서 확인이 가능한가요?",
        answer:
          "고용노동부 고객상담센터 (1350)으로 전화 또는 거주지 관할 고용센터에서 확인하실 수 있습니다.",
      },
      {
        question: "교육 입과 시 훈련 장려금을 받을 수 있나요?",
        answer: "매 월 최대 316,000원의 훈련 장려금이 지급됩니다.",
      },
      {
        question: "현재 국민취업지원제도에 참여하고 있습니다. 신청 가능한가요?",
        answer:
          "국민취업지원제도 참여자의 수강 가능여부는 관할 고용센터에서 확인 가능합니다.",
      },
    ],
    card: [
      {
        question: "내일배움카드가 있어야만 지원이 가능한가요?",
        answer:
          "그렇습니다. 그러나 현재 카드를 보유하고 있지 않더라도 신규 발급 대상자이고, KDT 교육 등록 가능자이신 경우 KDT 전형으로 지원할 수 있습니다.",
      },
      {
        question: "언제까지 내일배움카드를발급받아야 하나요?",
        answer:
          "교육 시작 1주일 전까지는 내일배움카드를 발급받으셔야 원활한 교육 진행이 가능합니다.",
      },
    ],
  };

  const currentFaqs = faqs[activeCategory] || [];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-purple-50/30">
      <div className="container mx-auto px-8 lg:px-16">
        {/* 섹션 타이틀 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="gradient-text">자주 묻는 질문</span>
          </h2>
        </div>

        {/* 카테고리 탭 */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                setOpenIndex(null);
              }}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-button"
                  : "bg-white text-gray-600 border border-gray-200 hover:border-purple-300"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* FAQ 아코디언 */}
        <div className="max-w-3xl mx-auto space-y-4">
          {currentFaqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <span className="text-purple-500 font-bold">Q.</span>
                  <span className="font-medium text-gray-800">
                    {faq.question}
                  </span>
                </span>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5">
                  <div className="pl-8 pt-3 border-t border-gray-100">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
