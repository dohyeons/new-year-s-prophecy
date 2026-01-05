# 📚 2026년, 책과 예언

> 책과 함께 알아보는 당신의 2026년

2025년을 돌아보며 가장 많이 했던 생각과 감정을 바탕으로, AI가 당신에게 어울리는 책을 추천하고 2026년을 예언해드립니다.

## ✨ 주요 기능

- **감정 기반 책 추천**: 사용자의 감정에 맞는 실제 책을 알라딘 API로 검색
- **AI 예언 생성**: OpenAI를 활용한 맞춤형 2026년 예언
- **책 커버 이미지**: 추천된 책의 커버 이미지 표시
- **공유하기**: Web Share API + 클립보드 복사 지원

## 🛠 기술 스택

| 분류              | 기술                    |
| ----------------- | ----------------------- |
| **Framework**     | Next.js 16 (App Router) |
| **Language**      | TypeScript              |
| **Styling**       | Tailwind CSS 4          |
| **UI Components** | shadcn/ui, Radix UI     |
| **Animation**     | Motion (Framer Motion)  |
| **AI**            | OpenAI API              |
| **Book Data**     | 알라딘 오픈 API         |

## 🚀 시작하기

### 1. 저장소 클론

```bash
git clone https://github.com/your-username/new-years-prophecy.git
cd new-years-prophecy
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 환경 변수 설정

프로젝트 루트에 `.env` 파일을 생성하고 다음 내용을 추가하세요:

```env
# OpenAI API Key
OPENAI_API_KEY=your_openai_api_key

# 알라딘 오픈 API TTB Key
# https://www.aladin.co.kr/ttb/wblog_manage.aspx 에서 발급
ALADIN_TTB_KEY=your_aladin_ttb_key
```

### 4. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) 에서 확인하세요.

## 📁 프로젝트 구조

```
src/
├── app/
│   ├── page.tsx              # 메인 페이지
│   ├── questions/
│   │   └── page.tsx          # 질문 페이지 (감정/생각 입력)
│   ├── result/
│   │   └── page.tsx          # 결과 페이지 (예언 표시)
│   └── api/
│       └── generate-prophecy/
│           └── route.ts      # 예언 생성 API
├── components/
│   └── ui/                   # shadcn/ui 컴포넌트
└── lib/
    └── utils.ts              # 유틸리티 함수
```

## 🔧 환경 변수

| 변수명           | 설명                   | 필수 |
| ---------------- | ---------------------- | ---- |
| `OPENAI_API_KEY` | OpenAI API 키          | ✅   |
| `ALADIN_TTB_KEY` | 알라딘 오픈 API TTB 키 | ✅   |

## 📱 스크린샷

| 메인           | 질문           | 결과           |
| -------------- | -------------- | -------------- |
| 예언 받기 시작 | 생각/감정 입력 | 책 추천 + 예언 |

## 🚢 배포

Vercel에서 쉽게 배포할 수 있습니다:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/new-years-prophecy)

환경 변수를 Vercel 프로젝트 설정에서 추가하는 것을 잊지 마세요.

## 📄 라이선스

MIT License
