import { Routes, Route, Navigate } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import ProtectedRoute from "./ProtectedRoute";

import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Skills from "../components/Skills/Skills";
import SectionDivider from "../components/SectionDivider/SectionDivider";
import Projects from "../components/Projects/Projects";
import Journey from "../components/Journey/Journey";
import Contact from "../components/Contact/Contact";

// Temporary page components.
// We'll replace these with the actual pages as we build them.
function Home() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Journey />
      <SectionDivider />
      <Contact />
    </>
  );
}

function AdminLogin() {
  return <div>Admin Login Page</div>;
}

function AdminDashboard() {
  return <div>Admin Dashboard</div>;
}

function ManageProjects() {
  return <div>Manage Projects</div>;
}

function ManageMessages() {
  return <div>Manage Messages</div>;
}

function NotFound() {
  return <div>404 - Page Not Found</div>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public portfolio */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
      </Route>

      {/* Admin login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected admin pages */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/projects" element={<ManageProjects />} />
        <Route path="/admin/messages" element={<ManageMessages />} />
      </Route>

      {/* Redirect unknown routes */}
      <Route path="/404" element={<NotFound />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

export default AppRoutes;
