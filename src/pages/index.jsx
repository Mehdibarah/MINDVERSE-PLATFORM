import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";

import Workers from "./Workers";

import Tasks from "./Tasks";

import Arbitration from "./Arbitration";

import Modules from "./Modules";

import Migration from "./Migration";

import Governance from "./Governance";

import Home from "./Home";

import Whitepaper from "./Whitepaper";
import Documentation from "./Documentation";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

const PAGES = {
  Home: Home,
  Dashboard: Dashboard,
  Workers: Workers,
  Tasks: Tasks,
  Arbitration: Arbitration,
  Modules: Modules,
  Migration: Migration,
  Governance: Governance,
  Whitepaper: Whitepaper,
  Documentation: Documentation,
};

function _getCurrentPage(url) {
  if (url.endsWith("/")) {
    url = url.slice(0, -1);
  }
  let urlLastPart = url.split("/").pop() || "";
  if (urlLastPart.includes("?")) {
    urlLastPart = urlLastPart.split("?")[0];
  }

  // If empty or root, return Home
  if (!urlLastPart || urlLastPart === "") {
    return "Home";
  }

  const pageName = Object.keys(PAGES).find(
    (page) => page.toLowerCase() === urlLastPart.toLowerCase()
  );
  return pageName || "Home";
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
  const location = useLocation();
  const currentPage = _getCurrentPage(location.pathname);

  return (
    <Layout currentPageName={currentPage}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/workers" element={<Workers />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/arbitration" element={<Arbitration />} />
        <Route path="/modules" element={<Modules />} />
        <Route path="/migration" element={<Migration />} />
        <Route path="/governance" element={<Governance />} />
        <Route path="/whitepaper" element={<Whitepaper />} />
        <Route path="/documentation" element={<Documentation />} />
      </Routes>
    </Layout>
  );
}

export default function Pages() {
  return (
    <Router>
      <PagesContent />
    </Router>
  );
}
