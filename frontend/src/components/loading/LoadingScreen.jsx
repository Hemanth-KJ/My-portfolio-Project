
import { useEffect, useState } from "react";

import {
  Terminal,
  Activity,
  GitBranch,
  ArrowUpRight,
  LoaderCircle,
} from "lucide-react";

import TechNews from "./TechNews";

import "./LoadingScreen.css";

const terminalCommands = [
  {
    command: "whoami",
    output: "Hemanth K J — Software Developer",
  },
  {
    command: "skills --list",
    output:
      "Java | Spring Boot | React | Node.js | PostgreSQL",
  },
  {
    command: "current_focus",
    output:
      "Backend Engineering & Distributed Systems",
  },
  {
    command: "education --status",
    output:
      "Computer Science Engineering | Class of 2027",
  },
  {
    command: "learning --now",
    output:
      "Data Structures, Algorithms & System Design",
  },
  {
    command: "availability",
    output:
      "Open to Software Engineering Internships",
  },
  {
    command: "interests --list",
    output:
      "Full Stack | Distributed Systems | Applied AI",
  },
  {
    command: "server --status",
    output:
      "Awaiting portfolio API response...",
  },
];

function LoadingScreen() {
  const [elapsed, setElapsed] = useState(0);
  const [commandIndex, setCommandIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(0);

  const currentCommand = terminalCommands[commandIndex];

  const typedCommand = currentCommand.command.slice(
    0,
    typedLength
  );

  // =========================================
  // ACTUAL ELAPSED LOADING TIME
  // =========================================

  useEffect(() => {
    const startedAt = Date.now();

    const timer = setInterval(() => {
      setElapsed(
        Math.floor((Date.now() - startedAt) / 1000)
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // =========================================
  // ROTATE TERMINAL COMMANDS
  // =========================================

  useEffect(() => {
    const timer = setInterval(() => {
      setTypedLength(0);

      setCommandIndex(
        (previous) =>
          (previous + 1) % terminalCommands.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  // =========================================
  // TERMINAL TYPING ANIMATION
  // =========================================

  useEffect(() => {
    let index = 0;

    const timer = setInterval(() => {
      index++;

      setTypedLength(index);

      if (index >= currentCommand.command.length) {
        clearInterval(timer);
      }
    }, 65);

    return () => clearInterval(timer);
  }, [currentCommand]);

  return (
    <section
      className="boot-screen"
      aria-label="Portfolio loading dashboard"
    >

      {/* =========================================
          HEADER
      ========================================= */}

      <header className="boot-header">

        <div className="boot-brand">
          HEMANTH<span>.DEV</span>
        </div>

        <div className="boot-connection">
          <span className="boot-status-dot" />
          SYSTEM INITIALIZING
        </div>

      </header>

      {/* =========================================
          INTRODUCTION
      ========================================= */}

      <div className="boot-intro">

        <div className="boot-intro-meta">
          <span className="boot-eyebrow">
            SYSTEM / INITIALIZATION
          </span>

          <span className="boot-section-number">
            00 / 07
          </span>
        </div>

        <h1>
          DEVELOPER
          <br />
          <span>BOOT SEQUENCE.</span>
        </h1>

        <p>
          Explore my digital workspace while the
          portfolio establishes a connection.
        </p>

      </div>

      {/* =========================================
          TERMINAL
      ========================================= */}

      <div className="boot-terminal">

        <div className="boot-terminal-header">

          <div className="boot-terminal-dots">
            <span />
            <span />
            <span />
          </div>

          <span className="boot-terminal-title">
            hemanth@portfolio:~
          </span>

          <Terminal size={17} />

        </div>

        <div className="boot-terminal-body">

          <p className="boot-terminal-success">
            <strong>[OK]</strong> Frontend initialized
          </p>

          <p className="boot-terminal-wait">
            <strong>[WAIT]</strong> Connecting to
            portfolio API
          </p>

          <div className="boot-terminal-command">

            <span className="boot-terminal-prompt">
              $
            </span>

            {" "}{typedCommand}

            <span className="boot-cursor">
              ▋
            </span>

          </div>

          {typedCommand === currentCommand.command && (
            <p className="boot-terminal-output">
              {currentCommand.output}
            </p>
          )}

        </div>

        <div className="boot-terminal-bottom">

          <span>SESSION / ACTIVE</span>

          <span>
            COMMAND /{" "}
            {String(commandIndex + 1).padStart(2, "0")}
          </span>

        </div>

      </div>

      {/* =========================================
          DASHBOARD
      ========================================= */}

      <div className="boot-dashboard">

        {/* CURRENT STATUS */}

        <article className="boot-card boot-status-card">

          <div className="boot-card-index">

            <span>01 / DEVELOPER STATUS</span>

            <Activity size={19} />

          </div>

          <div className="boot-card-heading">
            <h2>Current Status.</h2>
          </div>

          <div className="boot-status-details">

            <div className="boot-status-item">

              <span className="boot-card-label">
                CURRENT FOCUS
              </span>

              <p>
                System Design & Data Structures
              </p>

            </div>

            <div className="boot-status-item">

              <span className="boot-card-label">
                TECHNICAL INTERESTS
              </span>

              <p>
                Backend Engineering, Distributed
                Systems & Applied AI
              </p>

            </div>

            <div className="boot-status-item">

              <span className="boot-card-label">
                EDUCATION
              </span>

              <p>
                Computer Science Engineering — 2027
              </p>

            </div>

            <div className="boot-status-item">

              <span className="boot-card-label">
                AVAILABILITY
              </span>

              <p className="boot-available">

                <span className="boot-available-dot" />

                Open to software engineering
                internships

              </p>

            </div>

          </div>

          {/* GITHUB PROFILE */}

          <div className="boot-github-section">

            <div className="boot-github-info">

              <GitBranch size={20} />

              <div>
                <h3>GitHub</h3>
                <span>@Hemanth-KJ</span>
              </div>

            </div>

            <a
              href="https://github.com/Hemanth-KJ"
              target="_blank"
              rel="noopener noreferrer"
              className="boot-github-button"
              aria-label="Explore my GitHub profile"
            >
              Explore
              <ArrowUpRight size={16} />
            </a>

          </div>

        </article>

        {/* LIVE TECHNOLOGY NEWS */}

        <TechNews />

      </div>

      {/* =========================================
          FOOTER
      ========================================= */}

      <footer className="boot-footer">

        <div
          className="boot-loading-message"
          role="status"
        >

          <LoaderCircle
            size={18}
            className="boot-spinner"
          />

          <span>
            {elapsed < 15
              ? "Establishing backend connection..."
              : elapsed < 30
                ? "Still waiting for the backend..."
                : "The server is taking longer than usual..."}
          </span>

        </div>

        <span className="boot-timer">

          ELAPSED /{" "}

          {String(elapsed).padStart(2, "0")}s

        </span>

      </footer>

      {/* INDETERMINATE LOADING INDICATOR */}

      <div
        className="boot-progress"
        role="progressbar"
        aria-label="Connecting to portfolio backend"
      >
        <div className="boot-progress-indicator" />
      </div>

      <div className="boot-bottom-meta">

        <span>PORTFOLIO / INITIALIZATION</span>

        <span>DESIGNED & BUILT BY HEMANTH K J</span>

      </div>

    </section>
  );
}

export default LoadingScreen;
