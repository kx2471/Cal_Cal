/**
 * 운동별 칼로리 소모량을 계산합니다.
 */

// 운동별 분당 칼로리 소모량 (kcal/분)
export const EXERCISES = [
  { name: '러닝', caloriesPerMinute: 10, icon: '🏃' },
  { name: '줄넘기', caloriesPerMinute: 15, icon: '🪢' },
  { name: '자전거', caloriesPerMinute: 8, icon: '🚴' },
  { name: '수영', caloriesPerMinute: 12, icon: '🏊' },
  { name: '걷기', caloriesPerMinute: 4, icon: '🚶' },
  { name: '등산', caloriesPerMinute: 9, icon: '⛰️' }
];

/**
 * 특정 칼로리를 소모하기 위해 필요한 운동 시간 계산
 * @param {number} calories - 소모할 칼로리
 * @param {number} caloriesPerMinute - 운동의 분당 칼로리 소모량
 * @returns {number} 필요한 운동 시간 (분)
 */
export function calculateExerciseTime(calories, caloriesPerMinute) {
  return Math.ceil(calories / caloriesPerMinute);
}

/**
 * 섭취한 칼로리를 소모하기 위한 운동 제안 목록 생성
 * @param {number} calories - 섭취한 칼로리
 * @param {number} count - 제안할 운동 개수 (기본값: 3)
 * @returns {Array} 운동 제안 목록
 */
export function suggestExercises(calories, count = 3) {
  // 운동 목록에서 랜덤으로 선택 (중복 없이)
  const shuffled = [...EXERCISES].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);

  return selected.map(exercise => ({
    name: exercise.name,
    icon: exercise.icon,
    caloriesPerMinute: exercise.caloriesPerMinute,
    minutes: calculateExerciseTime(calories, exercise.caloriesPerMinute),
    totalCalories: calories
  }));
}

/**
 * 운동 시간을 "시간 분" 형식으로 포맷
 * @param {number} minutes - 운동 시간 (분)
 * @returns {string} 포맷된 문자열 (예: "2시간 30분" 또는 "45분")
 */
export function formatExerciseTime(minutes) {
  if (minutes < 60) {
    return `${minutes}분`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours}시간`;
  }

  return `${hours}시간 ${remainingMinutes}분`;
}
