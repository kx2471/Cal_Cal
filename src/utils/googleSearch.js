/**
 * Google Custom Search API를 사용하여 음식 칼로리 정보를 검색합니다.
 */

const API_KEY = import.meta.env.VITE_GOOGLE_SEARCH_API_KEY;
const SEARCH_ENGINE_ID = import.meta.env.VITE_GOOGLE_SEARCH_ENGINE_ID;

/**
 * Google Custom Search API로 음식 칼로리 검색
 * @param {string} foodName - 검색할 음식 이름
 * @returns {Promise<number|null>} 칼로리 값 또는 null
 */
export async function searchCaloriesWithGoogle(foodName) {
  // API 키가 설정되지 않은 경우
  if (!API_KEY || !SEARCH_ENGINE_ID) {
    console.warn('Google Search API 키가 설정되지 않았습니다.');
    return null;
  }

  try {
    // 검색 쿼리 생성
    const queries = [
      `${foodName} 칼로리`,
      `${foodName} 1인분 칼로리`,
      `${foodName} calories`
    ];

    // 각 쿼리로 순차적으로 검색 시도
    for (const query of queries) {
      const url = `https://www.googleapis.com/customsearch/v1?key=${API_KEY}&cx=${SEARCH_ENGINE_ID}&q=${encodeURIComponent(query)}`;

      const response = await fetch(url);

      if (!response.ok) {
        console.error(`Google Search API 오류: ${response.status}`);
        continue;
      }

      const data = await response.json();

      // 검색 결과에서 칼로리 정보 추출
      if (data.items && data.items.length > 0) {
        const calories = extractCaloriesFromResults(data.items);
        if (calories) {
          return calories;
        }
      }
    }

    return null;
  } catch (error) {
    console.error('Google Search API 호출 실패:', error);
    return null;
  }
}

/**
 * 검색 결과에서 칼로리 숫자 추출
 * @param {Array} items - Google 검색 결과 아이템들
 * @returns {number|null} 칼로리 값 또는 null
 */
function extractCaloriesFromResults(items) {
  // 칼로리 패턴: 숫자 + kcal/칼로리
  const patterns = [
    /(\d+)\s*kcal/i,
    /(\d+)\s*칼로리/i,
    /(\d+)\s*cal/i,
    /칼로리[:\s]*(\d+)/i,
    /열량[:\s]*(\d+)/i,
    /에너지[:\s]*(\d+)/i
  ];

  for (const item of items) {
    const text = `${item.title} ${item.snippet}`;

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match && match[1]) {
        const calories = parseInt(match[1]);
        // 합리적인 범위의 칼로리인지 확인 (10~5000kcal)
        if (calories >= 10 && calories <= 5000) {
          return calories;
        }
      }
    }
  }

  return null;
}
