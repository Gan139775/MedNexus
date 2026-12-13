import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import CompareToolsPage from './pages/CompareToolsPage';
import ExploreTools from './pages/ExploreTools';
import HomeDashboard from './pages/HomeDashboard';
import HowMedicalAIWorksPage from './pages/HowMedicalAIWorksPage';
import InteractiveDemosPage from './pages/InteractiveDemosPage';
import SafetyDisclaimerPage from './pages/SafetyDisclaimerPage';
import ToolLaunchPage from './pages/ToolLaunchPage';
import ToolDetailPage from './pages/ToolDetailPage';

export default function App() {
  const [resetSignal, setResetSignal] = useState(0);

  const handleResetVisitorSession = () => {
    setResetSignal((prev) => prev + 1);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout onResetVisitorSession={handleResetVisitorSession} />}>
          <Route path="/" element={<HomeDashboard />} />
          <Route path="/dashboard" element={<HomeDashboard />} />
          <Route path="/original-tools" element={<ToolLaunchPage />} />
          <Route path="/explore" element={<ExploreTools />} />
          <Route path="/tools/:toolId" element={<ToolDetailPage />} />
          <Route path="/demos" element={<InteractiveDemosPage resetSignal={resetSignal} />} />
          <Route path="/compare" element={<CompareToolsPage />} />
          <Route path="/how-it-works" element={<HowMedicalAIWorksPage />} />
          <Route path="/safety" element={<SafetyDisclaimerPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
