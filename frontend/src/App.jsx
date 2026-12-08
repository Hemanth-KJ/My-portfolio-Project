
import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Cursor from "./components/Cursor";
import ScrollProgress from "./components/ScrollProgress";
import Robot3DBackground from "./components/Robot3DBackground";

import LoadingScreen from "./components/loading/LoadingScreen";
import ConnectionSuccess from "./components/loading/ConnectionSuccess";

import api from "./services/api";

import { PortfolioContext } from "./context/PortfolioContext";

import Portfolio from "./pages/Portfolio";

import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";

import ProtectedAdminRoute from "./pages/admin/ProtectedAdminRoute";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

import AdminHome from "./pages/admin/adminpages/AdminHome";
import AdminAbout from "./pages/admin/adminpages/AdminAbout";
import AdminEducation from "./pages/admin/adminpages/AdminEducation";
import AdminSkills from "./pages/admin/adminpages/AdminSkills";
import AdminProjects from "./pages/admin/adminpages/AdminProjects";
import AdminResume from "./pages/admin/adminpages/AdminResume";
import AdminContact from "./pages/admin/adminpages/AdminContact";

import "./components/GlassPanel.css";
import "./App.css";


// =========================================
// MAIN PORTFOLIO APPLICATION
// =========================================

function PortfolioApp() {
  return (
    <BrowserRouter>

      <div className="app">

        {/* NAVIGATION */}

        <Navbar />

        {/* 3D ROBOT BACKGROUND */}

        <Robot3DBackground />

        {/* GLOBAL CURSOR */}

        <Cursor />

        {/* SCROLL PROGRESS */}

        <ScrollProgress />

        {/* PAGE CONTENT */}

        <main className="main-content">

          <Routes>

            {/* =========================================
                SCROLLING PORTFOLIO
            ========================================= */}

            <Route
              path="/"
              element={<Portfolio />}
            />

            {/* =========================================
                INDIVIDUAL PAGES
            ========================================= */}

            <Route
              path="/home"
              element={<Home />}
            />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/education"
              element={<Education />}
            />

            <Route
              path="/skills"
              element={<Skills />}
            />

            <Route
              path="/projects"
              element={<Projects />}
            />

            <Route
              path="/resume"
              element={<Resume />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            {/* =========================================
                ADMIN LOGIN
            ========================================= */}

            <Route
              path="/admin"
              element={<AdminLogin />}
            />

            {/* =========================================
                PROTECTED ADMIN ROUTES
            ========================================= */}

            <Route element={<ProtectedAdminRoute />}>

              <Route
                path="/admin/dashboard"
                element={<AdminDashboard />}
              />

              <Route
                path="/admin/home"
                element={<AdminHome />}
              />

              <Route
                path="/admin/about"
                element={<AdminAbout />}
              />

              <Route
                path="/admin/education"
                element={<AdminEducation />}
              />

              <Route
                path="/admin/skills"
                element={<AdminSkills />}
              />

              <Route
                path="/admin/projects"
                element={<AdminProjects />}
              />

              <Route
                path="/admin/resume"
                element={<AdminResume />}
              />

              <Route
                path="/admin/contact"
                element={<AdminContact />}
              />

            </Route>

          </Routes>

        </main>

      </div>

    </BrowserRouter>
  );
}


// =========================================
// GLOBAL APPLICATION INITIALIZATION
// =========================================


function App() {
  const [backendReady, setBackendReady] = useState(false);

  const [portfolioEntered, setPortfolioEntered] =
    useState(false);

  const [connectionError, setConnectionError] =
    useState(null);

  const [retryCount, setRetryCount] = useState(0);

  const [initialHomeData, setInitialHomeData] =
    useState(null);

  // =========================================
  // INITIALIZE BACKEND
  // =========================================

  useEffect(() => {
    const controller = new AbortController();

    let active = true;

    const initializeBackend = async () => {
      try {
        console.log(
          "[Portfolio] Connecting to backend..."
        );

        const startedAt = Date.now();

        const response = await api.get("/home", {
          signal: controller.signal,
          timeout: 20000,
        });

        if (!response.data?.data) {
          throw new Error(
            "Invalid portfolio API response"
          );
        }

        if (!active) {
          return;
        }

        // Save initial portfolio data

        setInitialHomeData(response.data.data);

        // Show successful connection screen

        setBackendReady(true);

        console.log(
          `[Portfolio] Connection established in ${
            ((Date.now() - startedAt) / 1000).toFixed(2)
          } seconds`
        );

      } catch (error) {

        if (!active || controller.signal.aborted) {
          return;
        }

        console.error(
          "[Portfolio] Connection failed:",
          error
        );

        setConnectionError(
          "Unable to connect to the portfolio server."
        );
      }
    };

    initializeBackend();

    return () => {
      active = false;
      controller.abort();
    };

  }, [retryCount]);

  // =========================================
  // AUTOMATICALLY ENTER PORTFOLIO
  // =========================================

  useEffect(() => {

    if (!backendReady || portfolioEntered) {
      return;
    }

    const timer = setTimeout(() => {

      setPortfolioEntered(true);

      console.log(
        "[Portfolio] Entering portfolio..."
      );

    }, 2000);

    return () => clearTimeout(timer);

  }, [backendReady, portfolioEntered]);

  // =========================================
  // MANUAL ENTER PORTFOLIO
  // =========================================

  const enterPortfolio = () => {
    setPortfolioEntered(true);
  };

  // =========================================
  // RETRY CONNECTION
  // =========================================

  const retryConnection = () => {

    setConnectionError(null);

    setBackendReady(false);

    setPortfolioEntered(false);

    setInitialHomeData(null);

    setRetryCount(
      (previous) => previous + 1
    );

  };

  // =========================================
  // CONNECTION FAILED
  // =========================================

  if (connectionError) {

    return (
      <section className="boot-error-screen">

        <span className="boot-error-label">
          SYSTEM / CONNECTION FAILED
        </span>

        <h1>
          Connection
          <br />
          <span>Interrupted.</span>
        </h1>

        <p>{connectionError}</p>

        <p>
          The backend may be waking up or
          temporarily unavailable.
          Please try again.
        </p>

        <button
          type="button"
          className="boot-retry-button"
          onClick={retryConnection}
        >
          Retry Connection ↗
        </button>

      </section>
    );

  }

  // =========================================
  // STAGE 1 — CONNECTING
  // =========================================

  if (!backendReady) {

    return (
      <LoadingScreen key={retryCount} />
    );

  }

  // =========================================
  // STAGE 2 — CONNECTION ESTABLISHED
  // =========================================

  if (!portfolioEntered) {

    return (
      <ConnectionSuccess
        onEnter={enterPortfolio}
      />
    );

  }

  // =========================================
  // STAGE 3 — ENTER PORTFOLIO
  // =========================================

  return (

    <PortfolioContext.Provider
      value={{
        initialHomeData,
        setInitialHomeData,
      }}
    >

      <PortfolioApp />

    </PortfolioContext.Provider>

  );
}

export default App;



