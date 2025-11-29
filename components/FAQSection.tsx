'use client';

import React, { useState } from 'react';

const FAQSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('application');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const categories = [
    { id: 'application', label: '신청방법 안내' },
    { id: 'course', label: '수강 안내' },
    { id: 'kdt', label: 'KDT 관련' },
    { id: 'card', label: '내일배움카드' },
  ];

  const faqs: Record<string, { question: string; answer: string }[]> = {
    application: [
      {
        question: '지원 시 필요한 자격 조건이 뭐 있나요?',
        answer: '만 15세 이상의 구직자로서 국민내일배움카드를 발급받은 분이라면 누구나 지원 가능합니다. 비전공자도 환영하며, IT 분야에 관심과 열정이 있는 분이라면 지원해 주세요.',
      },
      {
        question: '취업 안받이 중복해 맞습아 있나요?',
        answer: '현재 재직 중이시거나 다른 훈련 과정을 수강 중인 경우에는 지원이 어려울 수 있습니다. 자세한 사항은 문의해 주시기 바랍니다.',
      },
      {
        question: '물입 배움카드는 신청이 가는 여기있?',
        answer: '국민내일배움카드는 고용노동부 HRD-Net에서 온라인으로 신청하실 수 있습니다. 발급까지 약 2~3주 정도 소요되므로 미리 신청해 주시기 바랍니다.',
      },
    ],
    course: [
      {
        question: '현직 재직 중이라면 혹시 예외적정, 교육 시작 전에 피직시켜면 신청이 가능한가요?',
        answer: '교육 시작 전에 퇴직 예정이시라면 지원 가능합니다. 다만, 교육 시작일 기준으로 재직 상태가 아니어야 하며, 관련 서류 제출이 필요할 수 있습니다.',
      },
      {
        question: '나이 제한이 있나요?',
        answer: '만 15세 이상이라면 연령 제한 없이 지원 가능합니다. 다양한 연령대의 수강생들이 함께 교육을 받고 있습니다.',
      },
    ],
    kdt: [
      {
        question: '타신용카드도 지원 가능한가요?',
        answer: 'K-디지털 트레이닝 과정은 국민내일배움카드 소지자만 지원 가능합니다. 기존 내일배움카드(실업자/재직자용)와는 다르므로 확인해 주시기 바랍니다.',
      },
      {
        question: 'DTSchool은 어떻게 신청하나요?',
        answer: '본 웹사이트에서 "과정신청" 버튼을 클릭하여 지원서를 작성해 주시면 됩니다. 서류 전형 후 면접을 통해 최종 선발됩니다.',
      },
    ],
    card: [
      {
        question: '내일배움카드 발급은 어디서 하나요?',
        answer: '고용노동부 HRD-Net(www.hrd.go.kr)에서 온라인으로 신청하거나, 가까운 고용센터를 방문하여 신청하실 수 있습니다.',
      },
      {
        question: '내일배움카드 발급 기간은 얼마나 걸리나요?',
        answer: '일반적으로 신청 후 2~3주 정도 소요됩니다. 교육 시작일 전까지 발급받으셔야 하므로 미리 신청해 주시기 바랍니다.',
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
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-button'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-purple-300'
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
                  <span className="font-medium text-gray-800">{faq.question}</span>
                </span>
                <svg
                  className={`w-5 h-5 text-gray-400 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <div className="pl-8 pt-3 border-t border-gray-100">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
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
