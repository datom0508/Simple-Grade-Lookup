import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import GradeDistribution from './pages/GradeDistribution';
import Top10GroupA from './pages/Top10GroupA';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/pho-diem" element={<GradeDistribution />} />
      <Route path="/top-10" element={<Top10GroupA />} />
    </Routes>
  );
}

export default App;
