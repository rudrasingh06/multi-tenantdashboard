import Layout from "./components/Layout"
import CallLogs from "./modules/callLogs/CallLogs"
import Leads from "./modules/leads/Leads"
import './App.css'

function App() {
  
  return (
    <Layout>
      <Leads/>
      <CallLogs/>
    </Layout>
  )
}

export default App
