import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </main>

      {/* 푸터 */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h3 className="text-lg font-bold mb-3">칼로리 계산기</h3>
            <p className="text-gray-400 text-sm mb-4">
              무료 칼로리 계산 및 운동량 제안 서비스
            </p>
            <p className="text-gray-400 text-sm mb-2">
              문의: <a href="mailto:kx2471@gmail.com" className="text-primary-400 hover:text-primary-300 transition-colors">kx2471@gmail.com</a>
            </p>
          </div>

          <div className="border-t border-gray-700 mt-6 pt-6 text-center text-sm text-gray-400">
            <p>&copy; 2024 칼로리 계산기. All rights reserved.</p>
            <p className="mt-2 text-xs">
              본 서비스는 건강 관리를 위한 참고 도구이며, 의학적 조언을 대체할 수 없습니다.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
