import { useTenant} from "../../context/tenantcontext";
import { leadsData} from "../../data/mockData";
import RoleGuard from "../../components/RoleGuard";

const Leads = () => {
  const { tenant } = useTenant();
  const leads = leadsData[tenant];

  return (
    <div>
      <h3>Leads</h3>

      {leads.length === 0 && <p>No leads found</p>}

      {leads.map((lead) => (
        <div key={lead.id} className="card">
          <p>Name: {lead.name}</p>
          <p>Phone: {lead.phone}</p>
          <p>Status: {lead.status}</p>

          <RoleGuard allowedRoles={["Admin"]}>
            <button>Edit Status</button>
          </RoleGuard>
        </div>
      ))}
    </div>
  );
};

export default Leads;
