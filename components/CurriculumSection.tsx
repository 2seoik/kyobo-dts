'use client';

import React, { useState } from 'react';

const CurriculumSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cloud' | 'fullstack'>('cloud');

  const curriculumData = {
    cloud: [
      {
        subject: '소프트웨어 공학 및 자바/알고리즘 기초',
        tools: ['MySQL'],
        toolIcons: ['🐬'],
        description: [
          '소프트웨어 공학에서부터 자바 프로그래밍',
          '자바스크립트 코딩 실습',
          '지능고 스마트 제작과 관련할 수 있습니다'
        ]
      },
      {
        subject: '네트워크 및 자바/서버 활용, Python',
        tools: ['Linux', 'Python'],
        toolIcons: ['🐧', '🐍'],
        description: [
          '빌트인 시스템으로 네트워크와 완전히 연결됩니다',
          '맥아이 자바와 및 리눅스 연결할 수 있습니다',
          'Ansible 적용 방법 대신 딥 러닝 공부의 여유를 더',
          'Python으로 추가 앱을통을 해보세요'
        ]
      },
      {
        subject: 'Docker & Kubernetes',
        tools: ['Docker'],
        toolIcons: ['🐳'],
        description: [
          '컨테이너에 대한 이해부터 쿠버네티스 전문가가 되까지',
          '도커에 가능한것부터 해보세요',
          '또투 Cloud Native 분석 관리자 서버 스킬을 갖출거에요'
        ]
      },
      {
        subject: '클라우드 (퍼블릭 & 프라이빗) 트레이닝: AWS',
        tools: ['AWS'],
        toolIcons: ['☁️'],
        description: [
          'AWS가 무엇 서비스인지 활용하고 다루어보고',
          '다루어서 완전 발전하면 쉬워집니다 사용하보시고',
          '양식, 전제메서 리뷰 후 복어 연장한 상대라인트리들의 연계도 해 두는'
        ]
      },
      {
        subject: '공정작업, 인프라 미션',
        tools: [],
        toolIcons: [],
        description: [
          '실 구축처럼 할 수 있게 해줄 방법은 귀려운것기라며',
          'RT 검출 별미로 감독 보람드로운것들뿐세트로 지원 수 있는 SARA 자체 뺏인일 검색 수 있는 책입니다',
          '솔루션의 추가는 공장관 조건 접근 가능하답안트롯네트워크 계략 수 하이 서버소프트 컨파입니다'
        ]
      },
      {
        subject: '협업프로젝트 매니저, 현장 맞춤 강화 (PBL 프로젝트)',
        tools: [],
        toolIcons: [],
        description: [
          '교보DTS에서 마크리한스 프로젝트 요구가 나를 지키고이랑 교보DTS 방비우스 프로젝트 앱단으로 단하아서',
          '필러라고 가능한하지 않거리요',
          '지원한 사람에 교육생들 함께의 파티클를 함께 프로젝트 팀별 작업 수',
          '업로드 수 있습니다',
          '* 팀별로 서비스 교육생들이 파티클을 함께로 전직담합니다'
        ]
      }
    ],
    fullstack: [
      {
        subject: 'JAVA 기초 및 객체지향 프로그래밍',
        tools: ['Java'],
        toolIcons: ['☕'],
        description: [
          'JAVA 언어 기초부터 객체지향 개념 마스터',
          '클래스, 인터페이스, 상속 등 핵심 개념 학습',
          '실무에서 사용하는 디자인 패턴 적용'
        ]
      },
      {
        subject: '데이터베이스 및 SQL',
        tools: ['MySQL', 'Oracle'],
        toolIcons: ['🐬', '🔶'],
        description: [
          'SQL 기초부터 고급 쿼리 작성',
          '데이터베이스 설계 및 정규화',
          'JPA/Hibernate를 활용한 ORM 학습'
        ]
      },
      {
        subject: 'Spring Framework',
        tools: ['Spring Boot'],
        toolIcons: ['🌱'],
        description: [
          'Spring Boot를 활용한 웹 애플리케이션 개발',
          'RESTful API 설계 및 구현',
          'Spring Security를 활용한 인증/인가'
        ]
      },
      {
        subject: 'Frontend 개발',
        tools: ['React', 'JavaScript'],
        toolIcons: ['⚛️', '📜'],
        description: [
          'HTML/CSS/JavaScript 기초',
          'React를 활용한 SPA 개발',
          '상태 관리 및 컴포넌트 설계'
        ]
      },
      {
        subject: 'DevOps & 배포',
        tools: ['Docker', 'Git'],
        toolIcons: ['🐳', '📦'],
        description: [
          'Git을 활용한 버전 관리',
          'Docker 컨테이너화',
          'CI/CD 파이프라인 구축'
        ]
      },
      {
        subject: '최종 프로젝트',
        tools: [],
        toolIcons: [],
        description: [
          '팀 프로젝트를 통한 실무 경험',
          '기획부터 배포까지 전체 개발 사이클 경험',
          '포트폴리오 완성'
        ]
      }
    ]
  };

  const currentCurriculum = curriculumData[activeTab];

  return (
    <section className="py-20 bg-gradient-to-b from-pink-50/30 to-white">
      <div className="container mx-auto px-8 lg:px-16">
        {/* 수료생 인터뷰 영상 */}
        <div className="mb-20">
          <div className="text-center mb-8">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-4">
              <span className="text-sm text-gray-600">••• 수료생의 교보DTS 합격 후기 인터뷰</span>
            </div>
            <p className="text-gray-500">
              교보DTS에 합격한건 갑자요<br />
              DTSchool을 수강 후, 교보DTS에 입사한 수료생 박영민 사원
            </p>
          </div>

          {/* 영상 플레이어 */}
          <div className="max-w-3xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-white/30 transition-colors">
                    <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  <p className="text-white/80 text-lg font-medium">교보DTS 합격자 인터뷰</p>
                  <p className="text-white/60 text-sm mt-1">교보DTS CDA 1기 수료생</p>
                </div>
              </div>
              {/* YouTube 라벨 */}
              <div className="absolute bottom-4 right-4">
                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                  <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                  <span className="text-white text-sm">YouTube</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 커리큘럼 섹션 */}
        <div className="text-center mb-10">
          <h2 className="text-3xl lg:text-4xl font-bold">
            <span className="gradient-text">DTSchool</span> 교육과정별 커리큘럼
          </h2>
          <p className="mt-4 text-gray-600">
            ★ 교육력있는 훌바에서 직무 실무중심 트레이닝 고시생
          </p>
        </div>

        {/* 탭 버튼 */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
          <button
            onClick={() => setActiveTab('cloud')}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${
              activeTab === 'cloud'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-button'
                : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-purple-300'
            }`}
          >
            클라우드 엔지니어 양성 과정
          </button>
          <button
            onClick={() => setActiveTab('fullstack')}
            className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${
              activeTab === 'fullstack'
                ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg'
                : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-teal-300'
            }`}
          >
            JAVA 풀스택 개발자 양성 과정
          </button>
        </div>

        {/* 커리큘럼 설명 */}
        <div className="text-center mb-8">
          <p className="text-gray-600 text-sm">
            {activeTab === 'cloud' 
              ? '인프 시플렛 클라우드 전문 디지털시니어 배출과 한 클라우드 각 인력교육을 제공하고 있습니다.'
              : 'JAVA 기반 풀스택 개발자 양성을 위한 체계적인 커리큘럼을 제공합니다.'}
            <br />
            교보DTS 훈련기관의 각의 워라 이사 연계와을 통한 측 출발순사이스 부분 수정 인탈계됩니다.
          </p>
        </div>

        {/* 커리큘럼 테이블 */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* 테이블 헤더 */}
            <div className={`grid grid-cols-12 text-white font-semibold ${
              activeTab === 'cloud' 
                ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                : 'bg-gradient-to-r from-teal-500 to-cyan-500'
            }`}>
              <div className="col-span-3 p-4 border-r border-white/20">과목</div>
              <div className="col-span-3 p-4 border-r border-white/20 text-center">활용 기술/툴</div>
              <div className="col-span-6 p-4">내용</div>
            </div>

            {/* 테이블 바디 */}
            {currentCurriculum.map((item, index) => (
              <div 
                key={index} 
                className={`grid grid-cols-12 border-b border-gray-100 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                }`}
              >
                <div className={`col-span-3 p-4 border-r border-gray-100 font-medium ${
                  activeTab === 'cloud' ? 'bg-purple-50/50' : 'bg-teal-50/50'
                }`}>
                  {item.subject}
                </div>
                <div className="col-span-3 p-4 border-r border-gray-100 flex items-center justify-center gap-2">
                  {item.toolIcons.map((icon, i) => (
                    <span key={i} className="text-2xl">{icon}</span>
                  ))}
                  {item.tools.length > 0 && (
                    <span className="text-sm text-gray-600">{item.tools.join(', ')}</span>
                  )}
                </div>
                <div className="col-span-6 p-4">
                  <ul className="space-y-1">
                    {item.description.map((desc, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-start gap-2">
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
