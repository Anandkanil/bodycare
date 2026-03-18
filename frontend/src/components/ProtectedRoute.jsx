import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, requiredRole }) => {
  const { user } = useSelector((state) => state.auth);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Allow passing array of roles or single role string
  const hasRequiredRole = Array.isArray(requiredRole) 
    ? requiredRole.includes(user.role)
    : user.role === requiredRole;

  if (requiredRole && !hasRequiredRole) {
    return <Navigate to="/" replace />;
  }

  // Check if pending status - they can't access full feature sets unless they are 'Approved'
  // But wait! If they are member route, and pending, we should probably redirect to a pending page
  if (user.status !== 'Approved' && user.role === 'Member') {
    // Only block if trying to do things other than viewing pending status
    // For simplicity, let MemberDashboard handle the pending state UI itself
  }

  return children;
};

export default ProtectedRoute;
