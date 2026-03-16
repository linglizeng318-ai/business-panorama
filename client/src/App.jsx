import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import AppLayout from './components/AppLayout'
import Home from './pages/Home'
import Knowledge from './pages/Knowledge'
import Models from './pages/Models'
import Panorama from './pages/Panorama'
import PanoramaTest from './pages/PanoramaTest'
import InvestmentModel from './pages/InvestmentModel'
import ProjectEvaluationScorecard from './pages/ProjectEvaluationScorecard'
import OpportunityPool from './pages/OpportunityPool'
import ProjectFollowUp from './pages/ProjectFollowUp'
import ExportHistory from './pages/ExportHistory'
import Login from './pages/Login'
import DarkThemeExample from './components/DarkThemeExample'
import DarkThemeShowcase from './components/DarkThemeShowcase'
import './App.css'
import './styles/darkTheme.css'
import './styles/unifiedDarkTheme.css'

function AppContent() {
  const { isAuthenticated } = useAuth()

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <BrowserRouter>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/opportunity" element={<OpportunityPool />} />
          <Route path="/follow-up" element={<ProjectFollowUp />} />
          <Route path="/knowledge" element={<Knowledge />} />
          <Route path="/models" element={<Models />} />
          <Route path="/analysis" element={<InvestmentModel />} />
          <Route path="/panorama" element={<Panorama />} />
          <Route path="/panorama-test" element={<PanoramaTest />} />
          <Route path="/evaluation" element={<ProjectEvaluationScorecard />} />
          <Route path="/history" element={<ExportHistory />} />
          <Route path="/dark-theme-demo" element={<DarkThemeExample />} />
          <Route path="/dark-theme-showcase" element={<DarkThemeShowcase />} />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  )
}

function App() {
  return (
    <ConfigProvider locale={zhCN}>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ConfigProvider>
  )
}

export default App
