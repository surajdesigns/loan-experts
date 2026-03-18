import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import BusinessLoan from './pages/BusinessLoan';
import HomeLoan from './pages/HomeLoan';
import LAP from './pages/LAP';
import WorkingCapital from './pages/WorkingCapital';
import ProjectFinance from './pages/ProjectFinance';
import GovtSchemes from './pages/GovtSchemes';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/business-loan" element={<BusinessLoan />} />
          <Route path="/home-loan" element={<HomeLoan />} />
          <Route path="/loan-against-property" element={<LAP />} />
          <Route path="/working-capital" element={<WorkingCapital />} />
          <Route path="/project-finance" element={<ProjectFinance />} />
          <Route path="/government-schemes" element={<GovtSchemes />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
