"use client";

import React, { useState } from "react";

const CourseSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"cloud" | "fullstack">("cloud");

  const courses = {
    cloud: {
      title: "클라우드 엔지니어 양성 과정",
      recruitment: "모집마감",
      fee: "모집마감",
      period: "2025.11.17(월) ~ 2026.05.12(화)",
      time: "09:30 ~ 17:30 (총 810시간)",
      format: "100% 오프라인 교육",
      location:
        "서울특별시 서대문구 연세로 8-1, GSC 신촌센터 (버티고 빌딩 11층)",
      requirements: [
        "졸업 후 미취업자 및 졸업예정자 (‘26년 2월)",
        "내일배움카드 보유 또는 발급 가능한 자",
        "전공무관",
      ],
    },
    fullstack: {
      title: "JAVA 풀스택 개발자 양성 과정",
      recruitment: "모집마감",
      fee: "모집마감",
      period: "2025.11.17.(월) ~ 2026.05.12.(화)",
      time: "09:00 ~ 18:00 (총 960시간)",
      format: "100% 오프라인 교육",
      location:
        "서울특별시 서대문구 연세로 8-1, GSC 신촌센터 (버티고 빌딩 11층)",
      requirements: [
        "졸업 후 미취업자 및 졸업예정자 (‘26년 2월)",
        "내일배움카드 보유 또는 발급 가능한 자",
        "전공무관",
      ],
    },
  };

  const videos = [
    {
      id: 1,
      title: "디지털세계의 K-Digital Tra...",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtube: "https://www.youtube.com/embed/nDxf3qygSG4?si=brZs6fU10Dq7STtI",
    },
    {
      id: 2,
      title: "교보DTS 클라우드 엔지니어...",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtube: "https://www.youtube.com/embed/VyUat4lfqQo?si=pZVxx0pyXjh1aQOT",
    },
    {
      id: 3,
      title: "디지털세계의K디지털트레...",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtube: "https://youtube.com/embed/KlJ4BL0Py0k?si=tWdcHSkD2v9V-VPE",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-pink-50/30">
      <div className="container mx-auto px-8 lg:px-16">
        {/* 섹션 타이틀 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="gradient-text">교보DTS 교육 과정</span>이
            궁금하신가요?
          </h2>
          <p className="mt-4 text-gray-600">
            교보DTS의 DTSchool에서 진행하는 다양한 교육 과정을 영상을 통해
            확인해주세요!
          </p>
        </div>

        {/* 영상 섹션 */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {videos.map((video) => (
            <div
              key={video.id}
              className="group relative rounded-2xl overflow-hidden shadow-card hover-card cursor-pointer"
            >
              <div className=" aspect-video flex items-center justify-center">
                <iframe
                  src={video.youtube}
                  width="100%"
                  height="100%"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  // referrerpolicy="strict-origin-when-cross-origin"
                  // allowfullscreen
                ></iframe>
              </div>
              {/* <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                <p className="text-white text-sm font-medium truncate">
                  {video.title}
                </p>
              </div> */}
            </div>
          ))}
        </div>

        {/* DTSchool 모집 개요 */}
        <div className="text-center mb-10">
          <h3 className="text-2xl lg:text-3xl font-bold">
            <span className="gradient-text">DTSchool</span> 모집 개요
          </h3>
          {/* <div className="flex items-center justify-center gap-2 mt-3">
            <svg
              className="w-5 h-5 text-green-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            <span className="text-green-600 font-medium">현재 모집중</span>
          </div> */}
        </div>

        {/* 과정 선택 탭 */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab("cloud")}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === "cloud"
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-button"
                : "bg-white text-gray-600 border border-gray-200 hover:border-purple-300"
            }`}
          >
            클라우드 엔지니어 양성 과정
          </button>
          <button
            onClick={() => setActiveTab("fullstack")}
            className={`px-6 py-3 rounded-full font-semibold transition-all ${
              activeTab === "fullstack"
                ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg"
                : "bg-white text-gray-600 border border-gray-200 hover:border-teal-300"
            }`}
          >
            JAVA 풀스택 개발자 양성 과정
          </button>
        </div>

        {/* 과정 상세 카드 */}
        <div className="max-w-2xl mx-auto">
          <div
            className={`p-8 rounded-3xl shadow-xl ${
              activeTab === "cloud"
                ? "bg-gradient-to-br from-white to-purple-50 border-2 border-purple-100"
                : "bg-gradient-to-br from-white to-teal-50 border-2 border-teal-100"
            }`}
          >
            {/* 상단 바 */}
            <div
              className={`h-2 rounded-full mb-6 ${
                activeTab === "cloud"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500"
                  : "bg-gradient-to-r from-teal-500 to-cyan-500"
              }`}
            />

            <h4 className="text-2xl font-bold text-gray-800 mb-6">
              {courses[activeTab].title}
            </h4>

            <div className="space-y-4">
              {/* 교육비 */}
              {/* <div className="flex items-center gap-4 p-4 bg-white/70 rounded-xl">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  activeTab === 'cloud' ? 'bg-purple-100' : 'bg-teal-100'
                }`}>
                  <svg className={`w-6 h-6 ${activeTab === 'cloud' ? 'text-purple-500' : 'text-teal-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">교육비</p>
                  <p className="font-bold text-gray-800">{courses[activeTab].fee}</p>
                </div>
              </div> */}
              {/* 모집기간 */}
              <div className="flex items-center gap-4 p-4 bg-white/70 rounded-xl">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    activeTab === "cloud" ? "bg-purple-100" : "bg-teal-100"
                  }`}
                >
                  <svg
                    className={`w-6 h-6 ${
                      activeTab === "cloud"
                        ? "text-purple-500"
                        : "text-teal-500"
                    }`}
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
                </div>
                <div>
                  <p className="text-sm text-gray-500">모집기간</p>
                  <p className="font-bold text-gray-800">
                    {courses[activeTab].fee}
                  </p>
                </div>
              </div>
              {/* 교육기간 */}
              <div className="flex items-center gap-4 p-4 bg-white/70 rounded-xl">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    activeTab === "cloud" ? "bg-purple-100" : "bg-teal-100"
                  }`}
                >
                  <svg
                    className={`w-6 h-6 ${
                      activeTab === "cloud"
                        ? "text-purple-500"
                        : "text-teal-500"
                    }`}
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
                  <p className="text-sm text-gray-500">교육기간</p>
                  <p className="font-bold text-gray-800">
                    {courses[activeTab].period}
                  </p>
                </div>
              </div>

              {/* 교육시간 */}
              <div className="flex items-center gap-4 p-4 bg-white/70 rounded-xl">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    activeTab === "cloud" ? "bg-purple-100" : "bg-teal-100"
                  }`}
                >
                  <svg
                    className={`w-6 h-6 ${
                      activeTab === "cloud"
                        ? "text-purple-500"
                        : "text-teal-500"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">교육시간</p>
                  <p className="font-bold text-gray-800">
                    {courses[activeTab].time}
                  </p>
                  <p className="text-sm text-gray-500">
                    {courses[activeTab].format}
                  </p>
                </div>
              </div>

              {/* 교육장소 */}
              <div className="flex items-center gap-4 p-4 bg-white/70 rounded-xl">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    activeTab === "cloud" ? "bg-purple-100" : "bg-teal-100"
                  }`}
                >
                  <svg
                    className={`w-6 h-6 ${
                      activeTab === "cloud"
                        ? "text-purple-500"
                        : "text-teal-500"
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">교육장소</p>
                  <p className="font-bold text-gray-800">
                    {courses[activeTab].location}
                  </p>
                </div>
              </div>

              {/* 지원자격 */}
              <div className="p-4 bg-white/70 rounded-xl">
                <p className="text-sm text-gray-500 mb-3">지원자격</p>
                <ul className="space-y-2">
                  {courses[activeTab].requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <svg
                        className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA 버튼 */}
            <button
              className={`w-full mt-6 py-4 rounded-xl text-white font-bold text-lg transition-all hover:opacity-90 ${
                activeTab === "cloud"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500"
                  : "bg-gradient-to-r from-teal-500 to-cyan-500"
              }`}
            >
              커리큘럼 보기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseSection;
