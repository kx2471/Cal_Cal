# 🍽️ 칼로리 계산기

음식의 칼로리를 자동으로 계산하고 맞춤형 운동량을 제안해주는 무료 웹 서비스입니다.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kx2471/Cal_Cal)

## ✨ 주요 기능

### 🔍 3단계 칼로리 검색 시스템
- **1단계**: 식품의약품안전처 공식 데이터베이스 검색 (300+ 음식)
- **2단계**: Google Custom Search API로 웹에서 검색
- **3단계**: Google Gemini AI로 칼로리 추정

### ⚡ 기초대사량(BMR) 계산
- Harris-Benedict 공식 사용
- 나이, 성별, 키, 몸무게 기반 정확한 계산
- 활동량을 고려한 개인별 권장 칼로리 제시

### 🏃 맞춤형 운동량 제안
- 섭취한 칼로리를 소모하기 위한 운동 시간 계산
- 러닝, 줄넘기, 자전거, 수영, 걷기, 등산 등 다양한 운동 옵션

### 📱 반응형 디자인
- PC, 태블릿, 스마트폰 모든 기기 지원
- 깔끔하고 직관적인 UI/UX

## 🛠️ 기술 스택

- **프론트엔드**: React 18 + Vite
- **스타일링**: Tailwind CSS
- **라우팅**: React Router v6
- **SEO**: React Helmet Async
- **데이터베이스**: 로컬 JSON (식약처 데이터)
- **API**:
  - Google Custom Search API
  - Google Gemini API
- **호스팅**: Vercel (무료)

## 📁 프로젝트 구조

```
calorie-calculator/
├── public/
│   ├── robots.txt              # SEO용 robots.txt
│   └── sitemap.xml             # 사이트맵
├── src/
│   ├── components/             # React 컴포넌트
│   │   ├── Header.jsx          # 헤더
│   │   ├── UserInfoForm.jsx    # 사용자 정보 입력 폼
│   │   ├── FoodInputForm.jsx   # 음식 입력 폼
│   │   ├── FoodItem.jsx        # 개별 음식 아이템
│   │   ├── ResultDisplay.jsx   # 결과 표시
│   │   ├── ExerciseSuggestion.jsx # 운동량 제안
│   │   └── AdSlot.jsx          # AdSense 광고 슬롯
│   ├── data/
│   │   └── foods.json          # 식약처 음식 데이터베이스
│   ├── utils/                  # 유틸리티 함수
│   │   ├── bmrCalculator.js    # BMR 계산
│   │   ├── calorieSearch.js    # 3단계 칼로리 검색
│   │   ├── exerciseCalculator.js # 운동량 계산
│   │   ├── googleSearch.js     # Google 검색 API
│   │   └── aiSearch.js         # AI 추정 API
│   ├── pages/                  # 페이지 컴포넌트
│   │   ├── Home.jsx            # 홈 (사용자 정보 입력)
│   │   ├── FoodInput.jsx       # 음식 입력
│   │   ├── Result.jsx          # 결과 페이지
│   │   ├── About.jsx           # 사이트 소개
│   │   ├── FAQ.jsx             # 자주 묻는 질문
│   │   ├── Privacy.jsx         # 개인정보처리방침
│   │   └── Terms.jsx           # 이용약관
│   ├── App.jsx                 # 메인 App 컴포넌트
│   ├── main.jsx                # 엔트리 포인트
│   └── index.css               # 글로벌 스타일
├── .env.example                # 환경변수 예시
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
├── vercel.json                 # Vercel 배포 설정
└── README.md
```

## 🚀 시작하기

### 필수 조건

- Node.js 18.0.0 이상
- npm 또는 yarn

### 설치

1. 저장소 클론

```bash
git clone https://github.com/kx2471/Cal_Cal.git
cd Cal_Cal
```

2. 의존성 설치

```bash
npm install
```

3. 환경변수 설정

`.env.example` 파일을 `.env`로 복사하고 API 키를 입력하세요.

```bash
cp .env.example .env
```

`.env` 파일을 열어 다음 값들을 설정하세요:

```env
# Google Custom Search API
VITE_GOOGLE_SEARCH_API_KEY=your_google_search_api_key
VITE_GOOGLE_SEARCH_ENGINE_ID=your_search_engine_id

# Google Gemini API
VITE_GEMINI_API_KEY=your_gemini_api_key
```

### API 키 발급 방법

#### Google Custom Search API

1. [Google Cloud Console](https://console.cloud.google.com/)에 접속
2. 새 프로젝트 생성
3. "API 및 서비스" > "라이브러리"로 이동
4. "Custom Search API" 검색 후 사용 설정
5. "사용자 인증 정보"에서 API 키 생성
6. [Programmable Search Engine](https://programmablesearchengine.google.com/)에서 검색 엔진 생성
7. 검색 엔진 ID 복사

**무료 할당량**: 하루 100회

#### Google Gemini API

1. [Google AI Studio](https://makersuite.google.com/app/apikey) 접속
2. "Get API key" 클릭
3. API 키 생성 및 복사

**무료 할당량**: 분당 15회, 일일 1500회

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 빌드

```bash
npm run build
```

빌드된 파일은 `dist` 폴더에 생성됩니다.

### 프리뷰

```bash
npm run preview
```

빌드된 앱을 로컬에서 미리 볼 수 있습니다.

## 🌐 Vercel 배포

### 방법 1: Vercel CLI 사용

1. Vercel CLI 설치

```bash
npm install -g vercel
```

2. 배포

```bash
vercel
```

3. 환경변수 설정

Vercel 대시보드에서 프로젝트 설정 > Environment Variables로 이동하여 `.env` 파일의 변수들을 추가하세요.

### 방법 2: GitHub 연동

1. GitHub에 저장소 푸시
2. [Vercel](https://vercel.com/)에 로그인
3. "New Project" 클릭
4. GitHub 저장소 선택
5. 환경변수 추가
6. "Deploy" 클릭

### 환경변수 설정 (Vercel)

Vercel 대시보드에서 다음 환경변수를 설정하세요:

- `VITE_GOOGLE_SEARCH_API_KEY`
- `VITE_GOOGLE_SEARCH_ENGINE_ID`
- `VITE_GEMINI_API_KEY`

## 📊 데이터베이스

### 식약처 음식 데이터베이스

`src/data/foods.json` 파일에는 300개 이상의 한국 음식과 일반적인 음식의 칼로리 정보가 포함되어 있습니다.

데이터 구조:
```json
{
  "밥": {
    "serving": "1공기(210g)",
    "calories": 300
  }
}
```

### 데이터 추가 방법

`src/data/foods.json` 파일을 열어 새로운 음식을 추가할 수 있습니다:

```json
{
  "새음식": {
    "serving": "1인분(100g)",
    "calories": 200
  }
}
```

## 🎯 Google AdSense 승인 준비

### 필수 페이지 (완료)

- ✅ 홈페이지 (/)
- ✅ 사이트 소개 (/about)
- ✅ FAQ (/faq)
- ✅ 개인정보처리방침 (/privacy)
- ✅ 이용약관 (/terms)

### SEO 최적화 (완료)

- ✅ 각 페이지별 메타 태그 설정
- ✅ sitemap.xml 생성
- ✅ robots.txt 생성
- ✅ 반응형 디자인

### AdSense 승인 후 작업

1. `src/components/AdSlot.jsx`에서 AdSense 코드 활성화
2. `public/ads.txt` 파일 생성 (AdSense에서 제공)
3. AdSense 클라이언트 ID 환경변수에 추가

## 🔒 개인정보 보호

- 사용자 데이터는 브라우저의 로컬스토리지에만 저장됩니다
- 서버로 개인정보가 전송되지 않습니다
- API 호출 시 음식 이름만 전송됩니다

## 🤝 기여하기

기여는 언제나 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이선스

이 프로젝트는 MIT 라이선스를 따릅니다.

## 📧 문의

프로젝트 관련 문의사항은 [Issues](https://github.com/kx2471/Cal_Cal/issues)에 남겨주세요.

## 🙏 감사의 말

- 식품의약품안전처 식품영양성분 데이터
- Google Custom Search API
- Google Gemini AI
- Vercel 호스팅

## ⚠️ 면책조항

본 서비스는 건강 관리를 위한 참고 도구이며, 의학적 조언이나 진단을 대체할 수 없습니다. 다이어트나 체중 관리를 계획하시는 경우 반드시 의사, 영양사 등 전문가와 상담하시기 바랍니다.

---

Made with ❤️ by Cal_Cal Team
