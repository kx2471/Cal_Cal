/**
 * Harris-Benedict 공식을 사용하여 기초대사량(BMR)과 권장 칼로리를 계산합니다.
 */

// 활동량 계수
export const ACTIVITY_LEVELS = {
  sedentary: { label: '거의 안함 (주로 앉아서 생활)', multiplier: 1.2 },
  light: { label: '가벼운 활동 (주 1-3회 운동)', multiplier: 1.375 },
  moderate: { label: '보통 활동 (주 3-5회 운동)', multiplier: 1.55 },
  active: { label: '활발한 활동 (주 6-7회 운동)', multiplier: 1.725 },
  veryActive: { label: '매우 활발 (하루 2회 이상 운동)', multiplier: 1.9 }
};

/**
 * Harris-Benedict 공식으로 BMR(기초대사량) 계산
 * @param {string} gender - 성별 ('male' 또는 'female')
 * @param {number} age - 나이
 * @param {number} height - 키 (cm)
 * @param {number} weight - 몸무게 (kg)
 * @returns {number} BMR (kcal/day)
 */
export function calculateBMR(gender, age, height, weight) {
  if (gender === 'male') {
    // 남성: 66.47 + (13.75 × 체중kg) + (5.0 × 키cm) - (6.76 × 나이)
    return 66.47 + (13.75 * weight) + (5.0 * height) - (6.76 * age);
  } else {
    // 여성: 655.1 + (9.56 × 체중kg) + (1.85 × 키cm) - (4.68 × 나이)
    return 655.1 + (9.56 * weight) + (1.85 * height) - (4.68 * age);
  }
}

/**
 * 활동량을 고려한 권장 칼로리 계산
 * @param {number} bmr - 기초대사량
 * @param {string} activityLevel - 활동량 레벨 키 (sedentary, light, moderate, active, veryActive)
 * @returns {number} 권장 칼로리 (kcal/day)
 */
export function calculateRecommendedCalories(bmr, activityLevel) {
  const multiplier = ACTIVITY_LEVELS[activityLevel]?.multiplier || 1.2;
  return bmr * multiplier;
}

/**
 * 사용자 정보로부터 BMR과 권장 칼로리를 모두 계산
 * @param {Object} userInfo - 사용자 정보
 * @returns {Object} { bmr, recommendedCalories }
 */
export function calculateCalories(userInfo) {
  const { gender, age, height, weight, activityLevel } = userInfo;

  // 입력값 검증
  if (!gender || !age || !height || !weight || !activityLevel) {
    throw new Error('모든 정보를 입력해주세요.');
  }

  const bmr = calculateBMR(gender, age, height, weight);
  const recommendedCalories = calculateRecommendedCalories(bmr, activityLevel);

  return {
    bmr: Math.round(bmr),
    recommendedCalories: Math.round(recommendedCalories)
  };
}
