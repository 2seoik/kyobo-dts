"use client";

import React from "react";

// TODO : 좌우 슬라이드로 변경필요
const ProjectSection: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "AWS를 활용한 식당 예약 서비스 기획 및 인프라 구축",
      description: "",
      icon: "🎤",
      color: "from-purple-400 to-pink-400",
      src: "project_1_new.png",
      href: "https://kyobodtschool.notion.site/AWS-245ce03d5314805386a8f0ad92c7edf5?pvs=143",
    },
    {
      id: 2,
      title: "AI 기반 맞춤형 취업 전략 서비스 “갠취스”",
      description: "",
      icon: "🏆",
      color: "from-yellow-400 to-orange-400",
      src: "project_2.png",
      href: "https://kyobodtschool.notion.site/AI-245ce03d531480e293e7d0abe562aff0?pvs=143",
    },
    {
      id: 3,
      title:
        "이용자의 여행 스타일을 고려해주는 맞춤형 AI 여행 플래너 “TravelFit”",
      description: "",
      icon: "🐾",
      color: "from-green-400 to-teal-400",
      src: "project_3.png",
      href: "https://kyobodtschool.notion.site/AI-TravelFit-245ce03d5314805788cacf1eaf01ddc8?pvs=143",
    },
    {
      id: 4,
      title: "AI 기반 맞춤형 취업 전략 서비스 “갠취스”",
      description: "",
      icon: "📱",
      color: "from-blue-400 to-indigo-400",
      src: "project_4_new.png",
      href: "https://kyobodtschool.notion.site/Easycruit-245ce03d53148059a960e36c081be58c?pvs=143",
    },
  ];

  const programs = [
    {
      id: 1,
      title: "직무특강",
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
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      ),
      src: "edu_icon_01.png",
      color: "from-purple-500 to-pink-500",
      href: "https://kyobodtschool.notion.site/DTSchool-245ce03d531480d68c45c77fdafe7b9f",
    },
    {
      id: 2,
      title: "연구세미나",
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
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
      src: "edu_icon_02.png",
      color: "from-teal-500 to-cyan-500",
      href: "https://kyobodtschool.notion.site/DTSchool-245ce03d5314806d9499d5c9f3fc064e",
    },
    {
      id: 3,
      title: "신입사원 체험",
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
      src: "edu_icon_03.png",
      color: "from-orange-500 to-amber-500",
      href: "https://kyobodtschool.notion.site/DTSchool-245ce03d531480619cbbe6c7d2ec6696",
    },
    {
      id: 4,
      title: "프로젝트 & 프로젝트 멘토링",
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
            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
          />
        </svg>
      ),
      src: "edu_icon_04.png",
      color: "from-indigo-500 to-purple-500",
      href: "https://kyobodtschool.notion.site/DTSchool-245ce03d5314807d978bd52ed0f9d203",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-purple-50/30">
      <div className="container mx-auto px-8 lg:px-16">
        {/* 최종 프로젝트 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="gradient-text">최종 프로젝트</span>
          </h2>
          <p className="mt-4 text-gray-600">
            ※ 프로젝트를 클릭하여 프로젝트를 확인해 보세요!
          </p>
        </div>

        {/* 프로젝트 카드 그리드 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {projects.map((project) => (
            <a href={project.href} target="_blank">
              <div
                key={project.id}
                className="group bg-white rounded-2xl p-6 shadow-card hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <img src={`/asset/images/${project.src}`} alt={project.title} />
                {/* <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}
              >
                {project.icon}
              </div>
              <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">
                {project.title}
              </h3>
              <p className="text-sm text-gray-500 line-clamp-3">
                {project.description}
              </p> */}
              </div>
            </a>
          ))}
        </div>

        {/* 프로그램 소개 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="gradient-text">프로그램 소개</span>
          </h2>
          <p className="mt-4 text-gray-600">
            ※ 클릭하여 상세 내용을 확인해 보세요!
          </p>
        </div>

        {/* 프로그램 카드 그리드 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program) => (
            <a target="_blank" href={program.href}>
              <div
                key={program.id}
                className={`group relative bg-gradient-to-br ${program.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden`}
              >
                {/* 배경 장식 */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="relative z-10 cursor-pointer">
                  <div className="flex items-center gap-3 mb-4 justify-center">
                    {/* <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                    {program.icon}
                  </div> */}
                    <img
                      src={`/asset/images/${program.src}`}
                      alt={program.title}
                      width={70}
                      height={70}
                    />
                    <h3 className="font-bold text-white text-xl">
                      {program.title}
                    </h3>
                  </div>

                  {/* 장식 이미지 영역 */}
                  {/* <div className="h-24 bg-white/10 rounded-xl flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-lg" />
                </div> */}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
