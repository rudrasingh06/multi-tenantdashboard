import { useAuth} from "../context/authcontext";

const RoleGuard = ({ allowedRoles, children }) => {
  const { role } = useAuth();
  if (!allowedRoles.includes(role)) return null;
  return children;
};

export default RoleGuard;
