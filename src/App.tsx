import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import HomePage from '@/pages/Home';
import FarmersPage from '@/pages/Farmers';
import MattersPage from '@/pages/Matters';
import IndustryPage from '@/pages/Industry';
import NoticesPage from '@/pages/Notices';

const pageTitles: Record<string, string> = {
  '/': '首页地图',
  '/farmers': '农户档案',
  '/matters': '事项办理',
  '/industry': '产业台账',
  '/notices': '通知统计',
};

function PageWrapper() {
  const location = useLocation();
  const title = pageTitles[location.pathname] || '数字乡村';

  return (
    <Layout title={title}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/farmers" element={<FarmersPage />} />
        <Route path="/matters" element={<MattersPage />} />
        <Route path="/industry" element={<IndustryPage />} />
        <Route path="/notices" element={<NoticesPage />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <Router>
      <PageWrapper />
    </Router>
  );
}
