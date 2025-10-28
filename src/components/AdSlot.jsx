/**
 * Google AdSense 광고 컴포넌트 (플레이스홀더)
 * AdSense 승인 후 실제 광고 코드로 교체 필요
 */
export default function AdSlot({ slot = 'banner' }) {
  // 개발 환경에서는 플레이스홀더 표시
  const isDev = import.meta.env.DEV;

  if (!isDev) {
    // 프로덕션 환경에서는 실제 AdSense 코드 삽입
    return (
      <div className="my-6">
        {/* TODO: AdSense 승인 후 아래 코드 활성화 */}
        {/* <ins className="adsbygoogle"
             style={{ display: 'block' }}
             data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
             data-ad-slot={slot}
             data-ad-format="auto"
             data-full-width-responsive="true"></ins> */}
      </div>
    );
  }

  // 개발 환경 플레이스홀더
  return (
    <div className="my-6 p-8 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg text-center">
      <p className="text-gray-500 font-medium">광고 영역 ({slot})</p>
      <p className="text-sm text-gray-400 mt-2">AdSense 승인 후 광고가 표시됩니다</p>
    </div>
  );
}
