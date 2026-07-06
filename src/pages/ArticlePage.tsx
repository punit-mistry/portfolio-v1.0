import { useParams, useNavigate, Navigate } from 'react-router';
import { ARTICLES } from '@/sections/Blog';
import BlogDetail from '@/sections/BlogDetail';

export default function ArticlePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const article = ARTICLES.find((a) => a.id === slug);

  if (!article) return <Navigate to="/" replace />;

  return (
    <div style={{ padding: '140px 24px' }}>
      <BlogDetail article={article} onBack={() => navigate('/#articles')} />
    </div>
  );
}
