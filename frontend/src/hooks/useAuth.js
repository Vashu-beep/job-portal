import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/features/authSlice';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isLoading, isError, message } = useSelector((state) => state.auth);

  const isAuthenticated = !!user;
  const isJobSeeker = user?.role === 'jobseeker';
  const isEmployer = user?.role === 'employer';
  const isAdmin = user?.role === 'admin';

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const requireAuth = (allowedRoles = []) => {
    if (!isAuthenticated) {
      navigate('/login');
      return false;
    }

    if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
      navigate('/');
      return false;
    }

    return true;
  };

  return {
    user,
    isLoading,
    isError,
    message,
    isAuthenticated,
    isJobSeeker,
    isEmployer,
    isAdmin,
    handleLogout,
    requireAuth,
  };
};