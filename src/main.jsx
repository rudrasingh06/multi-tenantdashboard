import React from 'react'
import ReactDOM from 'react-dom/client'
import {AuthProvider} from "./context/authcontext.jsx"
import {TenantProvider} from "./context/tenantcontext.jsx"
import "./style.css"
import './index.css'
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <TenantProvider>
        <App />
      </TenantProvider>
    </AuthProvider>  
  </React.StrictMode>
)
