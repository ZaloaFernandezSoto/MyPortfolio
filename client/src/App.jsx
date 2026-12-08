// Root component: shared layout (navigation + footer) and the route table.
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import Crud from "./components/Crud.jsx";

// Pages are downloaded only when visited (code splitting).
const About = lazy(() => import("./pages/About.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const Education = lazy(() => import("./pages/Education.jsx"));
const Services = lazy(() => import("./pages/Services.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const AuthForm = lazy(() => import("./pages/AuthForm.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <ScrollToTop />
      <NavBar />
      <main id="main-content">
        <Suspense fallback={<p className="container">Loading...</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<AuthForm key="in" />} />
          <Route path="/signup" element={<AuthForm key="up" isSignup />} />
          <Route path="/messages" element={<Crud resource="contacts" heading="Contact messages" fields={["firstname", "lastname", "email", "contactNumber", "message"]} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
