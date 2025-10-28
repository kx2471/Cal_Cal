import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { calculateCalories, ACTIVITY_LEVELS } from '../utils/bmrCalculator';
import { searchMultipleCalories, calculateTotalCalories } from '../utils/calorieSearch';
import { suggestExercises, formatExerciseTime } from '../utils/exerciseCalculator';
import AdSlot from '../components/AdSlot';

export default function Home() {
  // 사용자 정보 상태
  const [userInfo, setUserInfo] = useState({
    gender: 'male',
    age: '',
    height: '',
    weight: '',
    activityLevel: 'moderate'
  });

  // 음식 목록 상태
  const [foods, setFoods] = useState([{ name: '', quantity: 1 }]);

  // 계산 결과 상태
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // 사용자 정보 변경 핸들러
  const handleUserInfoChange = (e) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // 음식 추가
  const addFood = () => {
    setFoods([...foods, { name: '', quantity: 1 }]);
  };

  // 음식 업데이트
  const updateFood = (index, field, value) => {
    const newFoods = [...foods];
    newFoods[index][field] = value;
    setFoods(newFoods);
  };

  // 음식 삭제
  const removeFood = (index) => {
    if (foods.length > 1) {
      setFoods(foods.filter((_, i) => i !== index));
    }
  };

  // 사용자 정보가 입력되었는지 확인
  const hasUserInfo = () => {
    return userInfo.age && userInfo.height && userInfo.weight;
  };

  // 유효성 검사
  const validate = () => {
    const newErrors = {};

    // 사용자 정보가 일부만 입력된 경우 검증
    const hasAnyUserInfo = userInfo.age || userInfo.height || userInfo.weight;
    if (hasAnyUserInfo) {
      if (!userInfo.age || userInfo.age <= 0) {
        newErrors.age = '올바른 나이를 입력해주세요.';
      }
      if (!userInfo.height || userInfo.height <= 0) {
        newErrors.height = '올바른 키를 입력해주세요.';
      }
      if (!userInfo.weight || userInfo.weight <= 0) {
        newErrors.weight = '올바른 몸무게를 입력해주세요.';
      }
    }

    // 음식은 필수
    const emptyFoods = foods.filter(food => !food.name.trim());
    if (emptyFoods.length > 0) {
      newErrors.foods = '모든 음식의 이름을 입력해주세요.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 계산하기
  const handleCalculate = async () => {
    if (!validate()) {
      return;
    }

    setIsLoading(true);

    try {
      let calorieResult = null;

      // 사용자 정보가 모두 입력된 경우에만 BMR 계산
      if (hasUserInfo()) {
        calorieResult = calculateCalories({
          gender: userInfo.gender,
          age: parseInt(userInfo.age),
          height: parseInt(userInfo.height),
          weight: parseInt(userInfo.weight),
          activityLevel: userInfo.activityLevel
        });
      }

      // 음식 칼로리 검색
      const foodResults = await searchMultipleCalories(foods);
      const totalCalories = calculateTotalCalories(foodResults);

      // 운동량 제안
      const exercises = totalCalories > 0 ? suggestExercises(totalCalories, 3) : [];

      setResult({
        bmr: calorieResult?.bmr || null,
        recommendedCalories: calorieResult?.recommendedCalories || null,
        foods: foodResults,
        totalCalories,
        exercises
      });

      // 결과로 스크롤
      setTimeout(() => {
        document.getElementById('result')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error('계산 오류:', error);
      alert('계산 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  // 초기화
  const handleReset = () => {
    setUserInfo({
      gender: 'male',
      age: '',
      height: '',
      weight: '',
      activityLevel: 'moderate'
    });
    setFoods([{ name: '', quantity: 1 }]);
    setResult(null);
    setErrors({});
  };

  return (
    <>
      <Helmet>
        <title>칼로리 계산기 - 음식 칼로리 계산 및 운동량 제안</title>
        <meta name="description" content="음식의 칼로리를 자동으로 계산하고 맞춤형 운동량을 제안해주는 무료 칼로리 계산기입니다." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* 타이틀 */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            칼로리 계산기
          </h1>
          <p className="text-gray-600">
            음식 칼로리 자동 계산 및 맞춤형 운동량 제안
          </p>
        </div>

        {/* 상단 광고 */}
        <AdSlot slot="header-banner" />

        {/* 메인 입력 영역 - 2단 레이아웃 */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* 왼쪽: 사용자 정보 입력 */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              사용자 정보 <span className="text-sm text-gray-500 font-normal">(선택사항)</span>
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              기초대사량과 권장 칼로리를 확인하려면 입력하세요.
            </p>

            <div className="space-y-4">
              {/* 성별 */}
              <div>
                <label className="label">성별</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value="male"
                      checked={userInfo.gender === 'male'}
                      onChange={handleUserInfoChange}
                      className="mr-2 text-primary-600 focus:ring-primary-500"
                    />
                    <span>남성</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value="female"
                      checked={userInfo.gender === 'female'}
                      onChange={handleUserInfoChange}
                      className="mr-2 text-primary-600 focus:ring-primary-500"
                    />
                    <span>여성</span>
                  </label>
                </div>
              </div>

              {/* 나이 */}
              <div>
                <label className="label">나이</label>
                <input
                  type="number"
                  name="age"
                  value={userInfo.age}
                  onChange={handleUserInfoChange}
                  placeholder="예: 25"
                  className={`input-field ${errors.age ? 'border-red-500' : ''}`}
                />
                {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
              </div>

              {/* 키 */}
              <div>
                <label className="label">키 (cm)</label>
                <input
                  type="number"
                  name="height"
                  value={userInfo.height}
                  onChange={handleUserInfoChange}
                  placeholder="예: 170"
                  className={`input-field ${errors.height ? 'border-red-500' : ''}`}
                />
                {errors.height && <p className="text-red-500 text-sm mt-1">{errors.height}</p>}
              </div>

              {/* 몸무게 */}
              <div>
                <label className="label">몸무게 (kg)</label>
                <input
                  type="number"
                  name="weight"
                  value={userInfo.weight}
                  onChange={handleUserInfoChange}
                  placeholder="예: 65"
                  className={`input-field ${errors.weight ? 'border-red-500' : ''}`}
                />
                {errors.weight && <p className="text-red-500 text-sm mt-1">{errors.weight}</p>}
              </div>

              {/* 활동량 */}
              <div>
                <label className="label">활동량</label>
                <select
                  name="activityLevel"
                  value={userInfo.activityLevel}
                  onChange={handleUserInfoChange}
                  className="input-field"
                >
                  {Object.entries(ACTIVITY_LEVELS).map(([key, { label }]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* 오른쪽: 음식 입력 */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              섭취 음식
            </h2>

            <div className="space-y-3 mb-4">
              {foods.map((food, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={food.name}
                    onChange={(e) => updateFood(index, 'name', e.target.value)}
                    placeholder="음식 이름"
                    className="input-field flex-1"
                  />
                  <input
                    type="number"
                    min="1"
                    max="30"
                    value={food.quantity}
                    onChange={(e) => updateFood(index, 'quantity', parseInt(e.target.value))}
                    className="input-field w-20 text-center"
                  />
                  <span className="text-gray-600 text-sm">개</span>
                  {foods.length > 1 && (
                    <button
                      onClick={() => removeFood(index)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>

            {errors.foods && <p className="text-red-500 text-sm mb-4">{errors.foods}</p>}

            <button
              onClick={addFood}
              className="btn-secondary w-full mb-4 flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>음식 추가</span>
            </button>

            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">
                💡 음식 이름만 입력하면 자동으로 칼로리를 찾아드립니다.
              </p>
            </div>
          </div>
        </div>

        {/* 중간 광고 */}
        <AdSlot slot="middle-banner" />

        {/* 계산 버튼 */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={handleCalculate}
            disabled={isLoading}
            className="btn-primary flex-1 flex items-center justify-center space-x-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>계산 중...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <span>계산하기</span>
              </>
            )}
          </button>
          <button onClick={handleReset} className="btn-secondary">
            초기화
          </button>
        </div>

        {/* 로딩 메시지 */}
        {isLoading && (
          <div className="mb-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800 text-sm text-center">
              음식 칼로리를 검색 중입니다. 잠시만 기다려주세요...
              <br />
              <span className="text-xs text-blue-600">
                (로컬 DB → Google 검색 → AI 추정 순서로 진행됩니다)
              </span>
            </p>
          </div>
        )}

        {/* 계산 결과 */}
        {result && (
          <div id="result" className="space-y-6">
            {/* 광고 */}
            <AdSlot slot="top-banner" />

            {/* 사용자 정보 요약 - 사용자 정보가 있을 때만 표시 */}
            {result.bmr && result.recommendedCalories && (
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4">기초대사량 & 권장 칼로리</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">나이</p>
                    <p className="text-lg font-bold">{userInfo.age}세</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">키</p>
                    <p className="text-lg font-bold">{userInfo.height}cm</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">몸무게</p>
                    <p className="text-lg font-bold">{userInfo.weight}kg</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">성별</p>
                    <p className="text-lg font-bold">{userInfo.gender === 'male' ? '남성' : '여성'}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <p className="text-sm text-blue-600 mb-1">기초대사량 (BMR)</p>
                    <p className="text-3xl font-bold text-blue-700">{result.bmr.toLocaleString()}<span className="text-xl">kcal</span></p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-600 mb-1">권장 칼로리</p>
                    <p className="text-3xl font-bold text-green-700">{result.recommendedCalories.toLocaleString()}<span className="text-xl">kcal</span></p>
                  </div>
                </div>
              </div>
            )}

            {/* 섭취한 음식 */}
            <div className="card">
              <h3 className="text-xl font-bold text-gray-900 mb-4">섭취한 음식</h3>
              <div className="space-y-3 mb-6">
                {result.foods.map((food, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{food.foodName}</h4>
                      <div className="flex items-center space-x-2 mt-1">
                        {food.serving && (
                          <span className="text-sm text-gray-500">{food.serving}</span>
                        )}
                        <span className="text-sm text-gray-500">× {food.quantity}</span>
                        {food.source && (
                          <span className={`text-xs px-2 py-1 rounded ${
                            food.source === 'local' ? 'bg-green-100 text-green-700' :
                            food.source === 'google' ? 'bg-blue-100 text-blue-700' :
                            'bg-purple-100 text-purple-700'
                          }`}>
                            {food.source === 'local' ? '식약처DB' :
                             food.source === 'google' ? 'Google' : 'AI추정'}
                          </span>
                        )}
                        {food.error && (
                          <span className="text-xs px-2 py-1 rounded bg-red-100 text-red-700">
                            검색 실패
                          </span>
                        )}
                      </div>
                      {food.error && (
                        <p className="text-xs text-red-600 mt-1">{food.error}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-primary-600">
                        {food.totalCalories ? food.totalCalories.toLocaleString() : '?'}
                        <span className="text-sm">kcal</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 총 칼로리 */}
              <div className="p-6 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg border-2 border-primary-200">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-bold text-gray-900">총 섭취 칼로리</h4>
                  <p className="text-4xl font-bold text-primary-700">
                    {result.totalCalories.toLocaleString()}
                    <span className="text-2xl">kcal</span>
                  </p>
                </div>

                {/* 권장 칼로리 비교 - 사용자 정보가 있을 때만 표시 */}
                {result.recommendedCalories && (
                  <div className="pt-4 border-t border-primary-200">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">권장 칼로리 대비</span>
                      <span className={`text-lg font-bold ${
                        result.totalCalories > result.recommendedCalories ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {result.totalCalories > result.recommendedCalories ? '+' : ''}
                        {(result.totalCalories - result.recommendedCalories).toLocaleString()}kcal
                        <span className="text-sm ml-2">
                          ({result.totalCalories > result.recommendedCalories ? '초과' : '여유'})
                        </span>
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 운동량 제안 */}
            {result.totalCalories > 0 && (
              <div className="card">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🏃</span>
                  운동량 제안
                </h3>
                <p className="text-gray-600 mb-6">
                  섭취한 <span className="font-bold text-primary-600">{result.totalCalories.toLocaleString()}kcal</span>를
                  소모하기 위한 운동량입니다.
                </p>
                <div className="space-y-4">
                  {result.exercises.map((exercise, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-primary-50 to-white rounded-lg border border-primary-100"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-3xl">{exercise.icon}</span>
                        <div>
                          <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
                          <p className="text-sm text-gray-500">
                            {exercise.caloriesPerMinute}kcal/분
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary-600">
                          {formatExerciseTime(exercise.minutes)}
                        </p>
                        <p className="text-sm text-gray-500">
                          약 {exercise.minutes}분
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 광고 */}
            <AdSlot slot="bottom-banner" />
          </div>
        )}

        {/* 하단 광고 */}
        {!result && <AdSlot slot="footer-banner" />}
      </div>
    </>
  );
}
