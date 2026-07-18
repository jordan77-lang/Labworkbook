class ChemHeader extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    let current = (typeof window !== 'undefined') ? (window.location.pathname.split('/').filter(Boolean).pop() || 'index.html') : 'index.html';
    if (!current.endsWith('.html')) current = current === 'training-frequency' ? 'index.html' : (current + '.html');
    const progress = this.getAttribute('progress') || '0';
    const training = this.getAttribute('training') || 'Interpreting Distributions';

    const steps = ['index.html', 'step1.html', 'step2.html', 'step3.html', 'practice.html', 'summary.html'];
    const currentStep = Math.max(1, steps.indexOf(current) + 1);
    const totalSteps = steps.length;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          margin-bottom: 2rem;
          --edge: #d4dce8;
          --ink: #152238;
          --ink-2: #44536b;
          --accent: #0369a1;
          --accent-dim: rgba(3,105,161,.10);
          --surface: #ffffff;
          --surface-2: #f4f7fb;
          --mono: "Cascadia Code","Consolas","SF Mono",ui-monospace,monospace;
        }

        header {
          background: var(--surface);
          color: var(--ink);
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--edge);
          box-shadow: 0 1px 3px rgba(16,24,40,.06);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
        }

        .left-section {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }

        .title-row {
          display: flex;
          align-items: center;
          gap: 0.7rem;
        }

        .sigil {
          width: 34px;
          height: 34px;
          border: 2px solid var(--accent);
          border-radius: 8px;
          display: grid;
          place-items: center;
          color: var(--accent);
          font-family: var(--mono);
          font-weight: 700;
          font-size: 0.8rem;
          letter-spacing: .05em;
          flex: none;
        }

        .titles small {
          display: block;
          font-family: var(--mono);
          font-size: 0.62rem;
          letter-spacing: .2em;
          color: var(--ink-2);
          text-transform: uppercase;
        }

        h1 {
          margin: 0;
          font-family: var(--mono);
          font-size: 1.05rem;
          font-weight: 700;
          letter-spacing: .04em;
        }

        .progress-container {
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }

        .progress-bar {
          width: 200px;
          height: 8px;
          background-color: var(--surface-2);
          border: 1px solid var(--edge);
          border-radius: 99px;
          overflow: hidden;
        }

        .progress {
          height: 100%;
          background: var(--accent);
          width: ${progress}%;
          transition: width 0.5s ease;
          border-radius: 99px;
        }

        .progress-text {
          font-family: var(--mono);
          font-size: 0.72rem;
          color: var(--ink-2);
          font-weight: 600;
          white-space: nowrap;
        }

        .step-indicator {
          font-family: var(--mono);
          font-size: 0.68rem;
          color: var(--accent);
          font-weight: 600;
          background: var(--accent-dim);
          padding: 0.2rem 0.7rem;
          border-radius: 999px;
          border: 1px solid var(--accent);
          white-space: nowrap;
        }

        .right-section {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.6rem;
        }

        nav {
          display: flex;
          gap: 0.35rem;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        a {
          color: var(--ink-2);
          text-decoration: none;
          font-family: var(--mono);
          font-weight: 500;
          font-size: 0.78rem;
          letter-spacing: .04em;
          padding: 0.45rem 0.8rem;
          border-radius: 8px;
          border: 1px solid transparent;
          transition: all 0.15s ease;
        }

        a:hover {
          color: var(--accent);
          border-color: var(--accent);
        }

        a:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 1px;
        }

        .active {
          color: var(--accent);
          background: var(--accent-dim);
          border: 1px solid var(--accent);
        }

        .archive {
          background: var(--surface-2);
          border: 1px solid var(--edge);
        }

        @media (max-width: 900px) {
          .container {
            flex-direction: column;
            align-items: stretch;
          }

          .right-section {
            align-items: stretch;
          }

          nav {
            justify-content: center;
          }

          a {
            font-size: 0.72rem;
            padding: 0.4rem 0.6rem;
          }

          .progress-bar {
            width: 150px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .progress { transition: none; }
        }
      </style>

      <header>
        <div class="container">
          <div class="left-section">
            <div class="title-row">
              <span class="sigil" aria-hidden="true">ITE</span>
              <span class="titles">
                <small>ITE Mission Training</small>
                <h1>${training}</h1>
              </span>
            </div>
            <div class="progress-container">
              <div class="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress}" aria-label="Training progress">
                <div class="progress"></div>
              </div>
              <span class="progress-text">${progress}% complete</span>
              <span class="step-indicator">MODULE ${currentStep} / ${totalSteps}</span>
            </div>
          </div>

          <div class="right-section">
            <nav aria-label="Training sections">
              <a href="../index.html" class="archive">&#9666; Mission Archive</a>
              <a href="index.html" class="${current === '' || current === 'index.html' ? 'active' : ''}" ${current === '' || current === 'index.html' ? 'aria-current="page"' : ''}>Intro</a>
              <a href="step1.html" class="${current === 'step1.html' ? 'active' : ''}" ${current === 'step1.html' ? 'aria-current="page"' : ''}>Distributions</a>
              <a href="step2.html" class="${current === 'step2.html' ? 'active' : ''}" ${current === 'step2.html' ? 'aria-current="page"' : ''}>Peaks</a>
              <a href="step3.html" class="${current === 'step3.html' ? 'active' : ''}" ${current === 'step3.html' ? 'aria-current="page"' : ''}>Shape</a>
              <a href="practice.html" class="${current === 'practice.html' ? 'active' : ''}" ${current === 'practice.html' ? 'aria-current="page"' : ''}>Practice</a>
              <a href="summary.html" class="${current === 'summary.html' ? 'active' : ''}" ${current === 'summary.html' ? 'aria-current="page"' : ''}>Summary</a>
            </nav>
          </div>
        </div>
      </header>
    `;
  }
}

customElements.define('chem-header', ChemHeader);
