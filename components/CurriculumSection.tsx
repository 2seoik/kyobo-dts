"use client";

import React, { useState } from "react";

const CurriculumSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"cloud" | "fullstack">("cloud");

  const curriculumData = {
    cloud: [
      {
        subject: "소프트웨어 공학 및 서버운영 기초",
        tools: ["Linux", "MySQL"],
        toolIcons: [],
        description: [
          "소프트웨어 공학을배우며 엔지니어로서의 기초를 단단히 합니다.",
          "리눅스의 쉘 스크립트를 학습하며, 리눅스 서버 환경을 이해할 수 있습니다.",
        ],
      },
      {
        subject: "네트워크 및 서비스 운영, Python",
        tools: ["Python"],
        toolIcons: [],
        description: [
          "데이터베이스 시스템과 아키텍처를 학습하고, 클라우드 스토리지 및 서비스 연동을 심화 실습합니다.",
          "Ansible 기반의 서버 자동화 및 보안 관리를 학습합니다.",
          "Python의 기초와 활용법을 배웁니다.",
        ],
      },
      {
        subject: "Docker & Kubernetes",
        tools: ["Docker", "Kubernetes"],
        toolIcons: [],
        description: [
          "컨테이너의 개념을 이해하고, 도커와 쿠버네티스의 다양한 기능들을 배웁니다.",
          "실무형 Cloud Native 환경 구축과 서비스를 관측해 봅니다.",
        ],
      },
      {
        subject: "클라우드 네이티브 환경에서의 AWS",
        tools: ["AWS", "CI/CD"],
        toolIcons: [],
        description: [
          "AWS의 주요 서비스들을 활용해보고, 모니터링, 로드 밸런싱을 이해해 봅니다.",
          "멀티 클라우드 기술 비교 및 클라우드를 이해해 봅니다.",
          "CI/CD 기반의 클라우드 인프라 프로비저닝을 실습해 봅니다.",
        ],
      },
      {
        subject: "교보DTS현직자 특강",
        tools: [],
        toolIcons: [],
        description: [
          "최신 클라우드 기술과 클라우드 서비스 업체의 동향을 파악해 봅니다.",
          "코드를 활용한 인프라 운영 자동화(laC 관점)에 관한 특강을 진행합니다.",
          "리더십과 소통, 조직문화 교육을 통해 조직생활에 빠르게 적응할 수 있는 Soft Skill 역량을 갖출 수 있는 특강을 진행합니다.",
          "교보DTS 현직자 멘토와 함께 유통&금융 서비스의 클라우드 인프라 구축 사례들을 연구합니다.",
        ],
      },
      {
        subject: "멀티클라우드 아키텍쳐 설계 및 구현 (최종 프로젝트)",
        tools: [],
        toolIcons: [],
        description: [
          "교보DTS에서 사용하는 프로젝트 요구사항 정의서, 산출물 가이드와 교보DTS 현직자의 프로젝트 멘토링을 제공하여 프로젝트가 원활히 진행될 수 있도록 지원합니다.",
          "다양한 분야에서 클라우드 서비스를 적용한 사례들을 분석 및 연구하여 얻은 인사이트를 활용해 프로젝트에 적용할 수 있도록 지원합니다.",
          "그동안 배운 내용들을 바탕으로 프로젝트를 진행합니다.",
        ],
      },
    ],
    fullstack: [
      {
        subject: "풀스택 기초 프로그래밍",
        tools: ["Java", "MySQL"],
        toolIcons: [],
        description: [
          "Java를 학습하며 프로그래밍의 개념과 객체지향 프로그래밍의 원리를 학습합니다.",
          "데이터의 논리적 관계를 설정하고 물리적으로 구축하며, SQL을 이용하여 데이터를 구현하는 역량을 습득합니다.",
        ],
      },
      {
        subject: "풀스택 심화 프로그래밍",
        tools: ["HTML", "CSS", "JS", "React", "Git", "Spring"],
        toolIcons: [],
        description: [
          "백엔드 및 외부 API와 연동하여 데이터를 효과적으로 가져오고 화면에 나타낼 수 있습니다.",
          "Spring Framework를 사용하여 더욱 안정적이고 효율적인 서버를 구축합니다.",
        ],
      },
      {
        subject: "서비스 배포를 위한 클라우드",
        tools: ["AWS", "Docker", "Kubernetes"],
        toolIcons: [],
        description: [
          "서비스 아키텍처를 설계하고 클라우드 환경을 구성해 봅니다.",
          "AWS 환경에서 애플리케이션을 배포하고 운영해 봅니다.",
          "Docker와 Kubernetes를 사용하여 서비스를 컨테이너화하고, 서비스를 배포합니다.",
        ],
      },
      {
        subject: "교보DTS현직자 특강",
        tools: [],
        toolIcons: [],
        description: [
          "교보DTS의 내부 교육체계를 활용하여 조직 구성원으로서의 역할과 업무를 담당할 수 있도록 특강을 진행합니다.",
          "프로젝트에 참여하는 다양한 이해관계자들을 이해하고, 함께 업무를 진행할 수 있는 협업 능력을 기를 수 있는 특강이 진행됩니다.",
          "프로젝트 관리법을 주제로 연구세미나를 진행하며, 프로젝트 범위, 일정, 원가 관리, 환경 구축 등을 연구하여 프로젝트 관리 방법을 연구해 봅니다.",
        ],
      },
      {
        subject: "실전 SI 프로젝트(최종 프로젝트)",
        tools: [],
        toolIcons: [],
        description: [
          "교보DTS에서 실제로 사용하는 프로젝트 요구사항 정의서, 산출물 가이드와 교보DTS 현직자의 프로젝트 멘토링을 제공하여 프로젝트가 원활히 진행될 수 있도록 지원합니다.",
          "교보DTS가 진행했던 프로젝트를 기반으로 선정된 주제들 중 하나를 선택하여 프로젝트를 진행합니다.",
          "그동안 배운 내용들을 바탕으로 프로젝트를 진행합니다.",
        ],
      },
    ],
  };

  const currentCurriculum = curriculumData[activeTab];

  return (
    <section className="py-20 bg-gradient-to-b from-pink-50/30 to-white">
      <div className="container mx-auto px-8 lg:px-16">
        {/* 수료생 인터뷰 영상 */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
              <span className="text-sm text-gray-600">
                수료생의 교보DTS 합격 후기 인터뷰
              </span>
            </div>
            <p className="text-gray-500">
              교육부터 취업까지 한 번에!
              <br />
              DTSchool 수료 후 교보DTS에 입사한 후기를 확인해 보세요.
            </p>
          </div>

          {/* 영상 플레이어 */}
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/j03Z9fc9jzc?si=lMvZl7sHCqW4ycSq"
                  title="YouTube video player"
                  // frameborder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  // referrerpolicy="strict-origin-when-cross-origin"
                  // allowfullscreen
                ></iframe>
              </div>
              {/* <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white/30 transition-colors">
                    <svg
                      className="w-10 h-10 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-white/80 text-lg font-medium">
                    교보DTS 합격자 인터뷰
                  </p>
                  <p className="text-white/60 text-sm mt-1">
                    교보DTS CDA 1기 수료생
                  </p>
                </div>
              </div> */}
              {/* YouTube 라벨 */}
              {/* <div className="absolute bottom-4 right-4">
                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <svg
                    className="w-5 h-5 text-red-500"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <span className="text-white text-sm">YouTube</span>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        {/* 커리큘럼 섹션 */}
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="gradient-text">DTSchool</span> 교육과정별 커리큘럼
          </h2>
          <p className="mt-4 text-gray-600">
            ※ 과정명을 클릭해서 커리큘럼을 확인해 보세요!
          </p>
        </div>

        {/* 탭 버튼 */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab("cloud")}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${
              activeTab === "cloud"
                ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-button"
                : "bg-white text-gray-600 border-2 border-gray-200 hover:border-purple-300"
            }`}
          >
            클라우드 엔지니어 양성 과정
          </button>
          <button
            onClick={() => setActiveTab("fullstack")}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${
              activeTab === "fullstack"
                ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg"
                : "bg-white text-gray-600 border-2 border-gray-200 hover:border-teal-300"
            }`}
          >
            JAVA 풀스택 개발자 양성 과정
          </button>
        </div>

        {/* 커리큘럼 설명 */}
        <div className="text-center mb-8">
          <p className="text-gray-600 text-sm">
            {activeTab === "cloud" ? (
              <span>
                많은 기업들이 클라우드를 도입하면서, 제대로 된 클라우드
                엔지니어를 요구하고 있습니다.
                <br />
                교보DTS 현직자가 직접 설계한 커리큘럼을 통해 진짜 클라우드
                엔지니어로 성장해 보세요.
              </span>
            ) : (
              <span>
                하나의 웹 서비스를 처음부터 끝까지 개발해보는 풀스택 과정입니다.
                <br />
                Spring, React, 클라우드 서비스 등 교보DTS에서 실제로 사용하는
                기술 스택을 익히며, 실무에 강한 개발자로 성장해 보세요.
              </span>
            )}
          </p>
        </div>

        {/* 커리큘럼 테이블 */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* 테이블 헤더 */}
            <div
              className={`grid grid-cols-12 text-white font-semibold ${
                activeTab === "cloud"
                  ? "bg-gradient-to-r from-purple-500 to-pink-500"
                  : "bg-gradient-to-r from-teal-500 to-cyan-500"
              }`}
            >
              <div className="col-span-3 p-4 border-r border-white/20">
                과목
              </div>
              <div className="col-span-3 p-4 border-r border-white/20 text-center">
                활용 프로그램
              </div>
              <div className="col-span-6 p-4">내용</div>
            </div>

            {/* 테이블 바디 */}
            {currentCurriculum.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-12 border-b border-gray-100 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                }`}
              >
                <div
                  className={`col-span-3 p-4 border-r border-gray-100 font-medium ${
                    activeTab === "cloud" ? "bg-purple-50/50" : "bg-teal-50/50"
                  }`}
                >
                  {item.subject}
                </div>
                <div className="col-span-3 p-4 border-r border-gray-100 flex items-center justify-center gap-2">
                  {item.toolIcons.map((icon, i) => (
                    <span key={i} className="text-2xl">
                      {icon}
                    </span>
                  ))}
                  {item.tools.length > 0 && (
                    <span className="text-sm text-gray-600">
                      {item.tools.join(", ")}
                    </span>
                  )}
                </div>
                <div className="col-span-6 p-4">
                  <ul className="space-y-1">
                    {item.description.map((desc, i) => (
                      <li
                        key={i}
                        className="text-sm text-gray-600 flex items-start gap-2"
                      >
                        <span className="text-purple-400 mt-1">•</span>
                        {desc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CurriculumSection;
