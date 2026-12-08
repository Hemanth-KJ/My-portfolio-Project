
import {
  CheckCircle2,
  Check,
  ArrowRight,
} from "lucide-react";

import "./ConnectionSuccess.css";

function ConnectionSuccess({ onEnter }) {
  return (
    <section className="connection-screen">

      {/* Header */}

      <header className="connection-header">

        <div className="connection-brand">
          HEMANTH<span>.DEV</span>
        </div>

        <div className="connection-status">
          <span className="connection-dot" />
          SYSTEM ONLINE
        </div>

      </header>

      {/* Main content */}

      <main className="connection-content">

        <div className="connection-icon">
          <CheckCircle2
            size={65}
            strokeWidth={1.2}
          />
        </div>

        <span className="connection-eyebrow">
          SYSTEM / INITIALIZATION COMPLETE
        </span>

        <h1>
          CONNECTION
          <br />
          <span>ESTABLISHED.</span>
        </h1>

        <p className="connection-description">
          Successfully connected to portfolio.
          Welcome to my digital workspace.
        </p>

        {/* System feedback */}

        <div className="connection-checklist">

          <div className="connection-check-item">
            <Check size={16} />
            <span>Backend connected</span>
            <strong>OK</strong>
          </div>

          <div className="connection-check-item">
            <Check size={16} />
            <span>Portfolio data received</span>
            <strong>OK</strong>
          </div>

          <div className="connection-check-item">
            <Check size={16} />
            <span>System ready</span>
            <strong>OK</strong>
          </div>

        </div>

        {/* Enter immediately if clicked */}

        <button
          type="button"
          className="connection-enter-button"
          onClick={onEnter}
        >
          Enter Portfolio
          <ArrowRight size={17} />
        </button>

        <span
          className="connection-entering"
          role="status"
        >
          ENTERING PORTFOLIO...
        </span>

      </main>

      {/* Footer */}

      <footer className="connection-footer">

        <div className="connection-progress">
          <div className="connection-progress-fill" />
        </div>

        <div className="connection-footer-meta">

          <span>PORTFOLIO / SYSTEM READY</span>

          <span>CONNECTION / SUCCESSFUL</span>

        </div>

      </footer>

    </section>
  );
}

export default ConnectionSuccess;
