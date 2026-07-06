import { useParams, useNavigate, Navigate } from 'react-router';
import { PROJECTS } from '@/sections/Work';
import ProjectDetail from '@/sections/ProjectDetail';

export default function ProjectPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const index = PROJECTS.findIndex(
    (p) => p.name.toLowerCase().replace(/\s+/g, '-') === slug
  );

  if (index === -1) return <Navigate to="/" replace />;

  return (
    <div style={{ padding: '140px 24px' }}>
      <ProjectDetail index={index} onBack={() => navigate('/#work')} />
    </div>
  );
}
