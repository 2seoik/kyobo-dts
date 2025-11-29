# 교보DTS DTSchool 랜딩 페이지

K-디지털 트레이닝 첨단산업 디지털 선도기업 아카데미 랜딩 페이지입니다.

## 🎨 디자인 스타일

K-TECH ACADEMY 스타일을 적용한 모던하고 트렌디한 디자인:
- **컬러 팔레트**: 핑크/퍼플 그라데이션 기반 + 그린/민트 포인트
- **글래스모피즘**: 반투명 카드 및 배경 효과
- **애니메이션**: 플로팅, 홀로그램, 쉬머 효과
- **반응형**: 모바일, 태블릿, 데스크톱 지원

## 🛠 기술 스택

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3.3
- **Language**: TypeScript
- **Font**: Pretendard

## 📁 프로젝트 구조

```
nextjs-kyobo-dtschool/
├── app/
│   ├── globals.css          # 글로벌 스타일 및 Tailwind 설정
│   ├── layout.tsx           # 루트 레이아웃
│   └── page.tsx             # 메인 페이지
├── components/
│   ├── HeroSection.tsx      # 섹션 1: 히어로 섹션
│   ├── CourseSection.tsx    # 섹션 2: 교육 과정 소개 + 모집 개요
│   ├── BenefitsSection.tsx  # 섹션 3: 교육 혜택
│   ├── CurriculumSection.tsx # 섹션 4: 수료생 인터뷰 + 커리큘럼
│   ├── ProjectSection.tsx   # 섹션 5: 최종 프로젝트 + 프로그램 소개
│   ├── SelectionSection.tsx # 섹션 6: 선발 과정 + 수강생 후기
│   ├── CareerSupportSection.tsx # 섹션 7: 취업 지원 서비스
│   ├── LocationSection.tsx  # 섹션 8: 교육 장소
│   ├── FAQSection.tsx       # 섹션 9: FAQ
│   ├── ContactSection.tsx   # 섹션 10: 문의하기
│   └── Footer.tsx           # 푸터
├── package.json
├── tailwind.config.ts       # Tailwind 커스텀 설정
├── tsconfig.json
├── postcss.config.js
└── next.config.js
```

## 🚀 시작하기

### 1. 의존성 설치

```bash
cd nextjs-kyobo-dtschool
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 3. 프로덕션 빌드

```bash
npm run build
npm start
```

## ✅ 구현 완료 섹션

### 섹션 1: 히어로 섹션
- ✅ 네비게이션 바 (로고, 메뉴, CTA 버튼)
- ✅ 메인 타이틀 및 서브 헤드라인
- ✅ 태그 배지 (K-디지털 트레이닝, 첨단산업 등)
- ✅ CTA 버튼 (지원하기)
- ✅ 모집 정보 (모집기간, 모집분야)
- ✅ 과정 카드 3개 (클라우드, 풀스택, 글로벌)
- ✅ 배경 장식 (그라데이션 원, 별, 사각형)

### 섹션 2: 교육 과정 소개 + 모집 개요
- ✅ 소개 영상 3개 (YouTube 썸네일)
- ✅ 과정 선택 탭 (클라우드/풀스택)
- ✅ 과정 상세 정보 카드 (교육비, 기간, 시간, 장소, 자격)
- ✅ 커리큘럼 보기 버튼

### 섹션 3: 교육 혜택
- ✅ 9가지 혜택 카드 그리드
- ✅ 아이콘 및 설명
- ✅ 그린 그라데이션 배경

### 섹션 4: 수료생 인터뷰 + 커리큘럼
- ✅ 수료생 인터뷰 영상
- ✅ 과정별 커리큘럼 탭
- ✅ 커리큘럼 테이블 (과목, 툴, 내용)

### 섹션 5: 최종 프로젝트 + 프로그램 소개
- ✅ 프로젝트 카드 4개
- ✅ 프로그램 카드 4개 (직무특강, 연구세미나 등)

### 섹션 6: 선발 과정 + 수강생 후기
- ✅ 4단계 선발 프로세스
- ✅ 참고사항 안내
- ✅ 수강생 후기 카드 3개

### 섹션 7: 취업 지원 서비스
- ✅ 3단계 취업 지원 서비스 카드
- ✅ 무료 제공 안내 배지

### 섹션 8: 교육 장소
- ✅ 시설 이미지 갤러리 3개
- ✅ 지도 영역
- ✅ 위치 정보 (주소, 전화, 이메일)
- ✅ 길찾기 버튼

### 섹션 9: FAQ
- ✅ 카테고리 탭 (신청방법, 수강안내, KDT, 내일배움카드)
- ✅ 아코디언 형식 FAQ

### 섹션 10: 문의하기
- ✅ 교육신청 문의 카드
- ✅ 내일배움카드 문의 카드
- ✅ 소셜 미디어 링크 (Instagram, 카카오톡)

### 푸터
- ✅ 로고 및 소개
- ✅ 빠른 링크
- ✅ 연락처 정보
- ✅ 저작권 및 법적 링크

## 🎯 Tailwind CSS 커스텀 설정

### 커스텀 컬러
```ts
primary: '#ec4899'     // 핑크
secondary: '#a855f7'   // 퍼플
mint: '#14b8a6'        // 민트
kyobo.green: '#8BC34A' // 교보 그린
```

### 커스텀 애니메이션
- `animate-float`: 부유하는 효과
- `animate-pulse-slow`: 느린 펄스
- `animate-shimmer`: 빛나는 효과

### 커스텀 컴포넌트 클래스
- `.glass-card`: 글래스모피즘 카드
- `.gradient-text`: 그라데이션 텍스트
- `.btn-primary`: 프라이머리 버튼
- `.btn-secondary`: 세컨더리 버튼
- `.hover-card`: 호버 카드 효과

## 📝 라이선스

Private - 교보DTS 내부 프로젝트

---

개발 문의: kyobodtsschool@gscompany.net
