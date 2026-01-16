import { useTenant } from "../context/tenantcontext";

const TenantSwitcher = () => {
  const { tenant, setTenant } = useTenant();

  return (
    <select value={tenant} onChange={(e) => setTenant(e.target.value)}>
      <option value="ORG_A">Organization A</option>
      <option value="ORG_B">Organization B</option>
    </select>
  );
};

export default TenantSwitcher;