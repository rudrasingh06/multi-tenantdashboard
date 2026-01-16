import TenantSwitcher from "./TenantSwitcher"
import { useAuth } from "../context/authcontext"

const Layout = ({ children }) => {
  const { role } = useAuth();

  return (
    <div>
      <header>
        <h2>Multi-Tenant Sales Dashboard</h2>
        <p>Role: {role}</p>
        <TenantSwitcher />
      </header>
      <hr />
      {children}
    </div>
  );
};

export default Layout;