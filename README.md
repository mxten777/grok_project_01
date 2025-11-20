# VibeRadar - 트렌드 레이더 & MVP 추천 플랫폼

React 19, TypeScript, TailwindCSS로 구축된 현대적인 반응형 웹 플랫폼으로, 트렌드 기술 발견과 AI 기반 MVP 추천을 제공합니다.

## 🚀 주요 기능

### 핵심 기능
- **트렌드 분석**: 실시간 트렌드 키워드와 감성 분석
- **MVP 추천**: AI 기반 스타트업 아이디어 생성 및 상세 기능 제공
- **인터랙티브 차트**: Recharts를 활용한 시각적 감성 분포
- **카테고리 탐색**: 시각적 구분을 위한 컬러 코딩된 카테고리 그리드

### 사용자 경험
- **반응형 디자인**: 모바일과 데스크톱 최적화
- **다크 모드**: 시스템 인식 테마 전환
- **PWA 지원**: 오프라인 기능이 있는 설치 가능한 웹 앱
- **부드러운 애니메이션**: Framer Motion 기반 인터랙션
- **피드백 시스템**: 내장된 사용자 피드백 모달

### 기술적 특징
- **현대적 스택**: React 19 + TypeScript + Vite
- **성능**: 코드 분할, 지연 로딩, 최적화된 빌드
- **접근성**: 시맨틱 HTML과 키보드 네비게이션
- **SEO 준비**: 메타 태그와 구조화된 데이터

## 🛠️ 기술 스택

- **프론트엔드**: React 19, TypeScript, TailwindCSS
- **라우팅**: React Router v7
- **차트**: Recharts
- **애니메이션**: Framer Motion
- **빌드 도구**: Rollup이 포함된 Vite
- **PWA**: Vite PWA 플러그인
- **백엔드 준비**: Firebase + OpenAI API 통합 포인트

## 📦 설치 방법

1. **저장소 클론**
   ```bash
   git clone https://github.com/yourusername/viberadar.git
   cd viberadar
   ```

2. **의존성 설치**
   ```bash
   npm install
   ```

3. **환경 설정** (API 통합용)
   ```bash
   cp .env.example .env
   # API 키 추가:
   # VITE_OPENAI_API_KEY=your_openai_key
   # VITE_FIREBASE_CONFIG=your_firebase_config
   ```

4. **개발 서버 실행**
   ```bash
   npm run dev
   ```

5. **프로덕션 빌드**
   ```bash
   npm run build
   ```

## 🎯 사용 방법

### 네비게이션
- **홈**: 트렌드 토픽과 MVP 카테고리 보기
- **트렌드 상세**: 트렌드 카드 클릭으로 상세 분석
- **MVP 상세**: MVP 카드 클릭으로 구현 상세

### 기능
- **검색 & 필터**: 검색창과 필터로 특정 MVP 찾기
- **데이터 내보내기**: 필터링된 MVP 목록을 CSV로 다운로드
- **피드백**: 모달을 통해 피드백 제공 (데스크톱 우상단, 모바일 메뉴)

## 🏗️ 프로젝트 구조

```
src/
├── components/          # 재사용 가능한 UI 컴포넌트
│   ├── DarkModeToggle.tsx
│   ├── FeedbackModal.tsx
│   ├── FerrisWheel.tsx   # 카테고리 그리드 컴포넌트
│   ├── MobileMenu.tsx
│   ├── SearchFilter.tsx
│   ├── TrendCard.tsx
│   ├── TrendsSentimentChart.tsx
│   └── ...
├── pages/              # 라우트 컴포넌트
│   ├── Home.tsx
│   ├── MVPDetail.tsx
│   └── TrendDetail.tsx
├── hooks/              # 커스텀 React 훅
│   ├── useTrend.ts
│   └── useRecommend.ts
├── lib/                # 유틸리티와 API 클라이언트
│   ├── ai.ts           # OpenAI 통합
│   └── firebase.ts     # Firebase 설정
├── data/               # 정적 데이터
│   └── mvpList.ts
├── styles/             # 글로벌 스타일
└── main.tsx           # 앱 진입점
```

## 🔧 설정

### 환경 변수
```env
VITE_OPENAI_API_KEY=your_openai_api_key
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
```

### 빌드 설정
- **Vite**: React 19와 TypeScript 최적화
- **PWA**: 프리캐싱이 포함된 서비스 워커
- **코드 분할**: 라우트 기반 및 컴포넌트 기반 분할

## 🎨 디자인 시스템

### 색상
- **기본**: 바이칼 블루 (#1e40af)
- **강조**: 네온 그린 (#00ff88)
- **카테고리**: 시각적 구분을 위한 8가지 색상

### 타이포그래피
- **폰트**: 프리텐다드 (한국어 친화적)
- **계층**: 일관된 제목 스케일
- **반응형**: Tailwind의 유동적 타이포그래피

### 컴포넌트
- **카드**: 둥근 모서리, 그림자, 호버 효과
- **버튼**: 일관된 크기와 색상 체계
- **모달**: 중앙 정렬, 배경 블러 효과

## 🚀 배포

### Vercel (권장)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Netlify에 dist/ 폴더 업로드
```

### 수동
```bash
npm run build
# 정적 서버로 dist/ 제공
```

## 🤝 기여 방법

1. 저장소 포크
2. 기능 브랜치 생성 (`git checkout -b feature/amazing-feature`)
3. 변경사항 커밋 (`git commit -m 'Add amazing feature'`)
4. 브랜치에 푸시 (`git push origin feature/amazing-feature`)
5. Pull Request 열기

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 라이선스됩니다 - 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 🙏 감사의 말

- **React 팀**에게 놀라운 프레임워크를 만들어주셔서
- **TailwindCSS**에게 유틸리티 우선 스타일링을 제공해주셔서
- **Recharts**에게 아름다운 데이터 시각화를 제공해주셔서
- **Framer Motion**에게 부드러운 애니메이션을 제공해주셔서

## 📞 연락처

질문이나 제안사항이 있으시면 이슈를 열거나 유지관리자에게 연락해주세요.

---

**VibeRadar** - 트렌드를 발견하고, MVP를 구축하고, 더 빠르게 혁신하세요! 🚀
