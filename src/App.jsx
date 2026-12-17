import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PageLayout from './components/layout/PageLayout';
import ScrollToTop from './components/layout/ScrollToTop';
import Home from './pages/Home';
import Simulator from './pages/Simulator';
import HTTPMethods from './pages/HTTPMethods';
import RequestBuilderPage from './pages/RequestBuilder';
import JSONPlayground from './pages/JSONPlayground';
import IntegrationLab from './pages/IntegrationLab';
import ErrorPlayground from './pages/ErrorPlayground';
import AuthenticationLab from './pages/AuthenticationLab';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/playground" element={<Simulator />} />
          <Route path="/http-methods" element={<HTTPMethods />} />
          <Route path="/request-builder" element={<RequestBuilderPage />} />
          <Route path="/json-lab" element={<JSONPlayground />} />
          <Route path="/integration-lab" element={<IntegrationLab />} />
          <Route path="/errors" element={<ErrorPlayground />} />
          <Route path="/auth-lab" element={<AuthenticationLab />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </PageLayout>
    </BrowserRouter>
  );
}
