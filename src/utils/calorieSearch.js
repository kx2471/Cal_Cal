/**
 * 3단계 Fallback 시스템으로 음식 칼로리를 검색합니다.
 * 1단계: 로컬 식약처 DB 검색
 * 2단계: Google Custom Search API
 * 3단계: 무료 AI API (Google Gemini)
 */

import foodsData from '../data/foods.json';
import { searchCaloriesWithGoogle } from './googleSearch';
import { estimateCaloriesWithAI } from './aiSearch';

/**
 * 로컬 식약처 DB에서 음식 검색
 * @param {string} foodName - 음식 이름
 * @returns {Object|null} 음식 정보 또는 null
 */
function searchLocalDatabase(foodName) {
  // 정확한 매칭
  if (foodsData[foodName]) {
    return {
      ...foodsData[foodName],
      source: 'local',
      name: foodName
    };
  }

  // 부분 매칭 (음식 이름에 검색어가 포함된 경우)
  const normalizedSearch = foodName.toLowerCase().trim();
  for (const [key, value] of Object.entries(foodsData)) {
    if (key.toLowerCase().includes(normalizedSearch) ||
        normalizedSearch.includes(key.toLowerCase())) {
      return {
        ...value,
        source: 'local',
        name: key
      };
    }
  }

  return null;
}

/**
 * 3단계 Fallback 시스템으로 음식 칼로리 검색
 * @param {string} foodName - 음식 이름
 * @returns {Promise<Object>} 칼로리 정보
 */
export async function searchCalories(foodName) {
  const result = {
    foodName,
    calories: null,
    serving: null,
    source: null,
    isEstimate: false,
    error: null
  };

  try {
    // 1단계: 로컬 식약처 DB 검색
    console.log(`[1단계] 로컬 DB 검색: ${foodName}`);
    const localResult = searchLocalDatabase(foodName);

    if (localResult) {
      result.calories = localResult.calories;
      result.serving = localResult.serving;
      result.source = 'local';
      console.log(`✓ 로컬 DB에서 찾음: ${result.calories}kcal`);
      return result;
    }

    console.log('✗ 로컬 DB에 없음, Google 검색 시도...');

    // 2단계: Google Custom Search API
    console.log(`[2단계] Google 검색: ${foodName}`);
    const googleCalories = await searchCaloriesWithGoogle(foodName);

    if (googleCalories) {
      result.calories = googleCalories;
      result.serving = '1인분';
      result.source = 'google';
      console.log(`✓ Google에서 찾음: ${result.calories}kcal`);
      return result;
    }

    console.log('✗ Google에서 못 찾음, AI 추정 시도...');

    // 3단계: 무료 AI API (Google Gemini)
    console.log(`[3단계] AI 추정: ${foodName}`);
    const aiResult = await estimateCaloriesWithAI(foodName);

    if (aiResult) {
      result.calories = aiResult.calories;
      result.serving = '1인분 (추정)';
      result.source = 'ai';
      result.isEstimate = true;
      console.log(`✓ AI로 추정함: ${result.calories}kcal`);
      return result;
    }

    console.log('✗ AI 추정 실패');

    // 모든 단계 실패
    result.error = '칼로리 정보를 찾을 수 없습니다.';
    return result;

  } catch (error) {
    console.error('칼로리 검색 중 오류:', error);
    result.error = error.message || '검색 중 오류가 발생했습니다.';
    return result;
  }
}

/**
 * 여러 음식의 칼로리를 한 번에 검색
 * @param {Array} foodItems - 음식 목록 [{name, quantity}]
 * @returns {Promise<Array>} 칼로리 정보 목록
 */
export async function searchMultipleCalories(foodItems) {
  const results = [];

  for (const item of foodItems) {
    const calorieInfo = await searchCalories(item.name);
    results.push({
      ...calorieInfo,
      quantity: item.quantity,
      totalCalories: calorieInfo.calories ? calorieInfo.calories * item.quantity : 0
    });
  }

  return results;
}

/**
 * 검색 결과의 총 칼로리 계산
 * @param {Array} results - searchMultipleCalories의 결과
 * @returns {number} 총 칼로리
 */
export function calculateTotalCalories(results) {
  return results.reduce((total, item) => {
    return total + (item.totalCalories || 0);
  }, 0);
}
