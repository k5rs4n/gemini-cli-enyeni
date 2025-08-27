import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import KeysPage from './pages/KeysPage'
import WorkflowsPage from './pages/WorkflowsPage'
import VerifiedMCPPage from './pages/VerifiedMCPPage'
import CustomMCPPage from './pages/CustomMCPPage'
import PreviewPage from './pages/PreviewPage'
import ExportImportPage from './pages/ExportImportPage'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/keys" element={<KeysPage />} />
          <Route path="/workflows" element={<WorkflowsPage />} />
          <Route path="/mcp/verified" element={<VerifiedMCPPage />} />
          <Route path="/mcp/custom" element={<CustomMCPPage />} />
          <Route path="/preview" element={<PreviewPage />} />
          <Route path="/settings" element={<ExportImportPage />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App