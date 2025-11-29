#!/bin/bash

# 교보DTS DTSchool Next.js 프로젝트 설정 스크립트

echo "🚀 교보DTS DTSchool 프로젝트 설정을 시작합니다..."

# 폴더 생성
mkdir -p app components

echo "📦 의존성 설치 중..."
npm install

echo "✅ 설정 완료!"
echo ""
echo "개발 서버를 시작하려면:"
echo "  npm run dev"
echo ""
echo "브라우저에서 http://localhost:3000 접속"
