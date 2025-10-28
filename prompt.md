# 칼로리 계산 웹사이트 프로젝트 - Claude Code용 프롬프트

## 프로젝트 개요
음식 이름과 개수를 입력하면 칼로리를 자동 계산하고, 사용자의 기초대사량/권장칼로리와 비교하여 운동량까지 제시해주는 웹사이트를 만들어주세요.

## 핵심 요구사항
- **100% 무료로 운영 가능**해야 함
- **세상의 모든 음식**의 칼로리를 계산할 수 있어야 함
- **Google AdSense 승인 및 수익화**가 최종 목표
- React + Vercel 조합으로 완전 무료 호스팅

## 기술 스택
- **프론트엔드**: React (Vite 사용)
- **스타일링**: Tailwind CSS (반응형, 깔끔한 UI)
- **데이터베이스**: 로컬 JSON 파일 (식약처 전체 데이터)
- **호스팅**: Vercel (무료)
- **칼로리 검색 시스템** (3단계 Fallback 구현 필수):
  - 1순위: 로컬 식약처 전체 DB 검색
  - 2순위: Google Custom Search API로 웹에서 칼로리 정보 검색
  - 3순위: 무료 AI API (Google Gemini 무료 버전 또는 HuggingFace) 사용

## 상세 기능 요구사항

### 1. 사용자 정보 입력 페이지 (첫 화면)
- 성별 선택 (남/여 라디오 버튼)
- 나이 입력 (숫자)
- 키 입력 (cm)
- 몸무게 입력 (kg)
- 활동량 선택 (드롭다운: 거의 안함/가벼운 활동/보통/활발/매우 활발)
- 계산 버튼 클릭 시:
  - Harris-Benedict 공식으로 기초대사량(BMR) 계산
  - BMR × 활동량 계수로 권장 칼로리 계산
  - 결과를 로컬스토리지에 저장
  - 음식 입력 페이지로 자동 이동

### 2. 음식 입력 폼
- 음식 이름 입력 텍스트 필드
- 개수 입력 필드:
  - type="number" 사용
  - 위/아래 화살표로 조정 가능
  - 최소값: 1
  - 최대값: 30
  - 기본값: 1
- "음식 추가" 버튼: 여러 음식을 동적으로 추가 가능
- "계산하기" 버튼: 모든 음식의 총 칼로리 계산
- 각 음식 행마다 삭제 버튼 제공

### 3. 칼로리 검색 시스템 (핵심 기능!)
**3단계 Fallback 로직을 반드시 구현할 것:**

**1단계: 로컬 식약처 DB 검색**
- 식품의약품안전처 공공데이터에서 전체 음식 데이터베이스 다운로드
- JSON 파일로 변환하여 `/src/data/foods.json`에 저장
- 음식명으로 빠른 검색이 가능하도록 인덱싱
- 로컬 DB에서 음식을 찾으면 즉시 반환

**2단계: Google Custom Search API**
- 로컬 DB에 없는 음식은 Google Custom Search API 사용
- 검색 쿼리: "{음식명} 칼로리" 또는 "{음식명} 1인분 칼로리"
- API 응답에서 칼로리 숫자 파싱 (정규식 사용)
- 무료 할당량: 하루 100회
- 환경변수로 API 키 관리

**3단계: 무료 AI API**
- Google Search에서도 못 찾으면 무료 AI API 사용
- Google Gemini 무료 버전 또는 HuggingFace 무료 모델
- 프롬프트: "{음식명}의 1인분 칼로리를 숫자만 알려주세요"
- AI 응답 파싱 후 반환
- "AI 추정치" 라벨 표시

**각 단계에서 실패하면 다음 단계로 자동 진행**

### 4. 식약처 데이터베이스 구성
- 식품의약품안전처 식품영양성분 DB 전체 다운로드
  - 공공데이터포털 또는 식약처 API 활용
  - CSV/Excel을 JSON으로 변환
- 최대한 많은 음식 데이터 포함 (수천~수만 개)
- JSON 구조:
```json
{
  "밥": { 
    "serving": "1공기(210g)", 
    "calories": 300 
  },
  "짜장면": { 
    "serving": "1그릇(450g)", 
    "calories": 700 
  }
}
```
- 대표 음식의 정량 기준: 밥 1공기, 사과 1개, 포도 1송이, 짜장면 1그릇 등

### 5. 계산 결과 페이지
다음 정보를 표시:
- 사용자 정보 섹션:
  - 기초대사량 (BMR)
  - 권장 칼로리
- 섭취한 음식 목록:
  - 각 음식명, 개수, 칼로리
  - 총 섭취 칼로리 합계
- 운동량 제안 섹션:
  - 섭취한 칼로리를 소모하기 위한 운동 예시 3가지
  - 예: "러닝 170분", "줄넘기 113분", "자전거 213분"
  - 운동별 분당 칼로리 소모량으로 계산
- AdSense 광고 영역 (플레이스홀더)
- "다시 계산하기" 버튼
- "정보 수정하기" 버튼

### 6. 운동 칼로리 소모량 데이터
다음 운동 중 3가지를 결과 페이지에 표시:
- 러닝: 10kcal/분
- 줄넘기: 15kcal/분
- 자전거: 8kcal/분
- 수영: 12kcal/분
- 걷기: 4kcal/분
- 등산: 9kcal/분

## 프로젝트 구조
```
calorie-calculator/
├── public/
│   ├── ads.txt                   # AdSense용 (나중에 추가)
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── UserInfoForm.jsx      # 사용자 정보 입력
│   │   ├── FoodInputForm.jsx     # 음식 입력 폼
│   │   ├── FoodItem.jsx          # 개별 음식 입력 행
│   │   ├── ResultDisplay.jsx     # 계산 결과 표시
│   │   ├── ExerciseSuggestion.jsx # 운동량 제안
│   │   ├── Header.jsx            # 헤더 (로고, 네비게이션)
│   │   └── AdSlot.jsx            # AdSense 광고 컴포넌트 (플레이스홀더)
│   ├── data/
│   │   └── foods.json            # 식약처 전체 음식 DB
│   ├── utils/
│   │   ├── bmrCalculator.js      # 기초대사량 계산
│   │   ├── calorieSearch.js      # 3단계 칼로리 검색 로직
│   │   ├── exerciseCalculator.js # 운동량 계산
│   │   ├── googleSearch.js       # Google Custom Search API
│   │   └── aiSearch.js           # 무료 AI API 호출
│   ├── pages/
│   │   ├── Home.jsx              # 사용자 정보 입력
│   │   ├── FoodInput.jsx         # 음식 입력
│   │   ├── Result.jsx            # 결과 페이지
│   │   ├── About.jsx             # 사이트 소개
│   │   ├── FAQ.jsx               # 자주 묻는 질문
│   │   ├── Privacy.jsx           # 개인정보처리방침
│   │   └── Terms.jsx             # 이용약관
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── .gitignore
├── package.json
├── tailwind.config.js
├── vite.config.js
├── vercel.json
└── README.md
```

## Google AdSense 준비사항

### 광고 배치 계획
- 헤더 하단: 상단 배너 광고
- 결과 페이지 중간: 중형 광고
- 사이드바 (데스크톱): 사이드 광고
- 하단: 하단 배너 광고

### 필수 추가 페이지 (AdSense 승인용)
다음 페이지를 반드시 만들 것:
- `/about` - 사이트 소개 (500자 이상)
- `/faq` - 자주 묻는 질문 (10개 이상 Q&A)
- `/privacy` - 개인정보처리방침 (법적 요구사항)
- `/terms` - 이용약관
- `/contact` - 문의하기

### SEO 최적화
- React Helmet 사용하여 각 페이지 메타 태그 설정
- 의미있는 페이지 제목과 설명
- sitemap.xml 생성
- robots.txt 생성
- Open Graph 태그 추가

### 컨텐츠 품질
- 각 페이지마다 충분한 텍스트 컨텐츠 (최소 300자)
- 음식 칼로리 관련 유용한 정보 제공
- 건강 팁, 다이어트 조언 등 부가 컨텐츠

## 무료 API 설정

### Google Custom Search API
- Google Cloud Console에서 API 키 발급
- Custom Search Engine 생성
- 무료 할당량: 하루 100회
- 환경변수에 API 키 저장

### Google Gemini API (무료)
- Google AI Studio에서 무료 API 키 발급
- 무료 할당량: 분당 15회, 일일 1500회
- 환경변수에 API 키 저장

### 환경변수 (.env.example)
```
VITE_GOOGLE_SEARCH_API_KEY=your_google_search_api_key
VITE_GOOGLE_SEARCH_ENGINE_ID=your_search_engine_id
VITE_GEMINI_API_KEY=your_gemini_api_key
```

## Vercel 배포 설정
- vercel.json 파일 생성
- SPA 라우팅 설정
- 환경변수를 Vercel 대시보드에 등록
- 커스텀 도메인 연결 준비 (AdSense 승인 위해 필요)

## 개발 우선순위
1. 사용자 정보 입력 페이지 + BMR/권장칼로리 계산
2. 음식 입력 폼 (개수 조정 포함)
3. 로컬 식약처 DB 검색 기능
4. 결과 페이지 + 운동량 계산
5. Google Custom Search API 연동
6. 무료 AI API 연동
7. 3단계 Fallback 로직 완성
8. AdSense 준비 페이지들 (about, faq, privacy, terms)
9. SEO 최적화
10. 디자인 개선 및 반응형 작업
11. AdSense 스크립트 통합 (승인 후)

## 중요 구현 사항
- 모든 API 키는 환경변수로 관리, 절대 하드코딩 금지
- .gitignore에 .env 파일 추가
- 3단계 칼로리 검색 로직을 정확히 구현할 것
- 로컬 DB에 최대한 많은 음식 데이터 포함 (식약처 전체 DB)
- 각 음식의 정량 기준 명확히 표시 (1공기, 1개, 1그릇 등)
- 로딩 상태 표시 (API 호출 중)
- 에러 처리 (API 실패, 음식 못 찾음 등)
- 모바일 반응형 디자인 필수
- 코드 주석 충분히 작성
- README에 설치, 실행, 배포 방법 상세히 작성

## 최종 목표 체크리스트
- [ ] README.md 파일 작성
- [ ] 완전 무료로 운영 가능
- [ ] 세상의 모든 음식 칼로리 계산 가능 (3단계 시스템)
- [ ] Google AdSense 승인 가능한 품질
- [ ] 사용자 정보 기반 BMR/권장칼로리 계산
- [ ] 음식 개수 1~30 조정 가능
- [ ] 운동량 제안 기능
- [ ] 모바일 반응형
- [ ] SEO 최적화
- [ ] Vercel 무료 호스팅

위 요구사항을 모두 만족하는 완전한 프로젝트를 만들어주세요!