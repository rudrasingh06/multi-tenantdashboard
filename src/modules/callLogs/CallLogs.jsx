import { useTenant } from "../../context/tenantcontext"
import { callLogsData } from "../../data/mockData"

const CallLogs = () => {
  const { tenant } = useTenant();
  const logs = callLogsData[tenant];

  return (
    <div>
      <h3>Call Logs</h3>

      {logs.length === 0 && <p>No call logs found</p>}

      {logs.map((log) => (
        <div key={log.id} className="card">
          <p>Lead: {log.lead}</p>
          <p>Time: {log.time}</p>
          <p>Duration: {log.duration}</p>
          <p>Outcome: {log.outcome}</p>
        </div>
      ))}
    </div>
  );
};

export default CallLogs;