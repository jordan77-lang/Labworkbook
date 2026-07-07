class ChemFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    const year = new Date().getFullYear();

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          --edge: #d4dce8;
          --ink-2: #44536b;
          --ink-3: #7b8aa0;
          --accent: #0369a1;
          --surface: #ffffff;
          --mono: "Cascadia Code","Consolas","SF Mono",ui-monospace,monospace;
        }

        footer {
          background: var(--surface);
          color: var(--ink-3);
          padding: 1.6rem 1rem;
          margin-top: 3rem;
          border-top: 1px solid var(--edge);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.2rem;
        }

        .logo-section {
          text-align: center;
        }

        .logo {
          font-family: var(--mono);
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: .14em;
          color: var(--ink-2);
          margin-bottom: 0.3rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .sigil {
          width: 24px;
          height: 24px;
          border: 2px solid var(--accent);
          border-radius: 6px;
          display: inline-grid;
          place-items: center;
          color: var(--accent);
          font-size: 0.55rem;
          letter-spacing: .05em;
          flex: none;
        }

        .tagline {
          font-family: var(--mono);
          font-size: 0.68rem;
          letter-spacing: .16em;
          color: var(--ink-3);
          text-transform: uppercase;
        }

        .links {
          display: flex;
          gap: 1.2rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        a {
          color: var(--ink-2);
          text-decoration: none;
          font-family: var(--mono);
          font-size: 0.78rem;
          transition: color 0.15s ease;
          padding: 0.25rem 0;
        }

        a:hover {
          color: var(--accent);
          text-decoration: underline;
        }

        a:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 1px;
        }

        .copyright {
          font-family: var(--mono);
          font-size: 0.68rem;
          color: var(--ink-3);
        }

        @media (min-width: 768px) {
          .container {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }
      </style>

      <footer>
        <div class="container">
          <div class="logo-section">
            <div class="logo">
              <span class="sigil" aria-hidden="true">ITE</span>
              <span>ITE MISSION TRAINING</span>
            </div>
            <div class="tagline">Institute for Tele-present Exploration</div>
          </div>

          <div class="links">
            <a href="../index.html">Mission Archive</a>
            <a href="index.html">Introduction</a>
            <a href="practice.html">Practice</a>
            <a href="summary.html">Summary</a>
          </div>

          <div class="copyright">© ${year} · proof of concept</div>
        </div>
      </footer>
    `;
  }
}

customElements.define('chem-footer', ChemFooter);
