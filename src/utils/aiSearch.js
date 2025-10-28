/**
 * Google Gemini 무료 API를 사용하여 음식 칼로리를 추정합니다.
 */

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

/**
 * Google Gemini API로 음식 칼로리 추정
 * @param {string} foodName - 음식 이름
 * @returns {Promise<{calories: number, isEstimate: boolean}|null>} 칼로리 정보 또는 null
 */
export async function estimateCaloriesWithAI(foodName) {
  // API 키가 설정되지 않은 경우
  if (!GEMINI_API_KEY) {
    console.warn('Gemini API 키가 설정되지 않았습니다.');
    return null;
  }

  try {
    // 프롬프트 생성
    const prompt = `"${foodName}"의 1인분 평균 칼로리를 숫자만 알려주세요.
단위는 kcal이고, 설명 없이 숫자만 답변해주세요.
예를 들어 "300" 형식으로만 답변하세요.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      })
    });

    if (!response.ok) {
      console.error(`Gemini API 오류: ${response.status}`);
      return null;
    }

    const data = await response.json();

    // 응답에서 텍스트 추출
    if (data.candidates && data.candidates.length > 0) {
      const text = data.candidates[0].content.parts[0].text;
      const calories = extractCaloriesFromText(text);

      if (calories) {
        return {
          calories,
          isEstimate: true // AI 추정치임을 표시
        };
      }
    }

    return null;
  } catch (error) {
    console.error('Gemini API 호출 실패:', error);
    return null;
  }
}

/**
 * AI 응답 텍스트에서 칼로리 숫자 추출
 * @param {string} text - AI 응답 텍스트
 * @returns {number|null} 칼로리 값 또는 null
 */
function extractCaloriesFromText(text) {
  // 숫자만 추출하는 패턴
  const patterns = [
    /^(\d+)$/,  // 숫자만 있는 경우
    /(\d+)\s*kcal/i,
    /(\d+)\s*칼로리/i,
    /(\d+)\s*cal/i,
    /약?\s*(\d+)/,
    /대략\s*(\d+)/,
  ];

  for (const pattern of patterns) {
    const match = text.trim().match(pattern);
    if (match && match[1]) {
      const calories = parseInt(match[1]);
      // 합리적인 범위의 칼로리인지 확인 (10~5000kcal)
      if (calories >= 10 && calories <= 5000) {
        return calories;
      }
    }
  }

  return null;
}

/**
 * HuggingFace 무료 모델을 대체 옵션으로 사용 (Gemini 실패 시)
 * 참고: 실제 구현 시 적절한 무료 모델 선택 필요
 */
export async function estimateCaloriesWithHuggingFace(foodName) {
  // 여기에 HuggingFace API 구현
  // 무료 텍스트 생성 모델 활용 가능
  console.warn('HuggingFace API는 아직 구현되지 않았습니다.');
  return null;
}
