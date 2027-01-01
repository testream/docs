import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {useState, type MouseEvent} from 'react';
import ProductScreenshot from '../components/ProductScreenshot';
import styles from './index.module.css';

const MARKETPLACE_URL = 'https://marketplace.atlassian.com/apps/3048460704';

const reporters = [
  {name: 'Playwright', packageName: '@testream/playwright-reporter', link: '/reporters/playwright', icon: 'https://ctrf.io/img/playwright.svg'},
  {name: 'Jest', packageName: '@testream/jest-reporter', link: '/reporters/jest', icon: 'https://ctrf.io/img/jest.svg'},
  {name: 'Vitest', packageName: '@testream/vitest-reporter', link: '/reporters/vitest', icon: 'https://ctrf.io/img/vitest.svg'},
  {name: 'Cypress', packageName: '@testream/cypress-reporter', link: '/reporters/cypress', icon: 'https://ctrf.io/img/cypress.svg'},
  {name: 'JUnit', packageName: '@testream/junit-reporter', link: '/reporters/junit', icon: 'https://ctrf.io/img/junit.svg'},
  {name: '.NET', packageName: '@testream/dotnet-reporter', link: '/reporters/dotnet', icon: 'https://ctrf.io/img/dotnet.svg'},
  {name: 'WebdriverIO', packageName: '@testream/webdriverio-reporter', link: '/reporters/webdriverio', icon: 'https://ctrf.io/img/wdio.svg'},
  {name: 'Mocha', packageName: '@testream/mocha-reporter', link: '/reporters/mocha', icon: 'https://ctrf.io/img/mochajs.svg'},
  {name: 'Pytest', packageName: '@testream/pytest-reporter', link: '/reporters/pytest', icon: 'https://ctrf.io/img/pytest.svg'},
  {name: 'Go', packageName: '@testream/go-reporter', link: '/reporters/go', icon: 'https://ctrf.io/img/go.svg'},
  {name: 'Jasmine', packageName: '@testream/jasmine-reporter', link: '/reporters/jasmine', icon: 'https://ctrf.io/img/jasmine.svg'},
  {name: 'CLI', packageName: '@testream/cli', link: '/reporters/cli', icon: '/img/command-line-icon.png'},
] as const;

const capabilities = [
  {
    eyebrow: 'Automated evidence',
    title: 'Make every run useful in Jira',
    text: 'Bring pass rates, failures, branch and commit context, artifacts, and suite changes into the issues and releases your team already owns.',
    link: '/features/overview',
    linkLabel: 'Explore automated evidence',
  },
  {
    eyebrow: 'BDD & Rovo',
    title: 'Connect behavior to proof',
    text: 'Write reusable BDD behaviors, assess Jira scenarios against captured evidence, and keep reviewers in control of the final decision.',
    link: '/features/bdd-coverage-agent',
    linkLabel: 'Explore BDD coverage',
  },
  {
    eyebrow: 'Manual QA',
    title: 'Keep focused manual coverage',
    text: 'Turn reusable behaviors into lean Test Cycles for exploratory, regression, or release checks without building a second test-management universe.',
    link: '/features/test-cycles',
    linkLabel: 'Explore Test Cycles',
  },
  {
    eyebrow: 'Release intelligence',
    title: 'Review what still needs validation',
    text: 'Link runs, cycles, behaviors, and Jira issues to releases so delivery conversations start from current evidence and visible gaps.',
    link: '/features/release-visibility',
    linkLabel: 'Explore Release Visibility',
  },
  {
    eyebrow: 'MCP & AI agents',
    title: 'Bring AI clients into the evidence loop',
    text: 'Connect Claude Code, OpenCode, Cursor, or VS Code to Testream MCP so AI agents can read runs, releases, and BDD context with Jira permissions applied.',
    link: '/mcp/overview',
    linkLabel: 'Explore MCP & AI Agents',
  },
];

function CopyButton({command}: Readonly<{command: string}>) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(`npm i -D ${command}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button className={styles.copyButton} onClick={handleCopy} type="button">
      <code>npm i -D {command}</code>
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>Release evidence for Jira</p>
        <h1>Know what your Jira release still needs.</h1>
        <p className={styles.heroSubtitle}>
          Testream connects CI runs, Jira issues, BDD behavior, and focused Test Cycles in one release view. See what passed, what failed, and what still needs validation before you ship.
        </p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} to={MARKETPLACE_URL}>Install Testream for Jira</Link>
          <Link className={styles.secondaryButton} to="/getting-started/quick-start">Quick start</Link>
        </div>
        <div className={styles.promiseRow}>
          <span>Keep tests in code</span>
          <span>Start with one Jira project</span>
          <span>Reviewer-controlled coverage</span>
          <span>Project-based pricing</span>
          <span>MCP for AI agents</span>
        </div>
      </div>
    </section>
  );
}

function ProofSection() {
  return (
    <section className={styles.proofSection} aria-labelledby="proof-heading">
      <div className={styles.sectionIntro}>
        <p className={styles.eyebrow}>Connect the evidence behind the release</p>
        <h2 id="proof-heading">Publish a run. Connect the context. Review the gaps.</h2>
        <p>Start with the results your CI already produces, then add the Jira workflows your team needs as coverage grows.</p>
      </div>
      <div className={styles.proofGrid}>
        <Link className={styles.proofCard} to="/features/overview">
          <ProductScreenshot src="/img/product/testream-dashboard-overview.png" alt="Testream Overview showing release readiness, review queue, latest run, and quality trend" width={1600} height={1314} priority />
          <span><strong>Inspect the run</strong> across projects, failures, artifacts, and trends.</span>
        </Link>
        <Link className={styles.proofCard} to="/features/bdd-coverage-agent">
          <ProductScreenshot src="/img/product/testream-bdd-specs.png" alt="BDD Specs panel showing a saved scenario and assessment details" width={1600} height={1686} />
          <span><strong>Check behavior coverage</strong> against captured test evidence.</span>
        </Link>
        <Link className={styles.proofCard} to="/features/release-visibility">
          <ProductScreenshot src="/img/product/testream-release-visibility.png" alt="Testream Release detail showing readiness, issue coverage, linked cycles, and unreviewed agent evidence" width={1600} height={1257} />
          <span><strong>Review the gaps</strong> before the release review.</span>
        </Link>
      </div>
    </section>
  );
}

function McpSection() {
  return (
    <section className={styles.capabilitySection} aria-labelledby="mcp-heading">
      <div className={styles.sectionIntro}>
        <p className={styles.eyebrow}>MCP & AI agents</p>
        <h2 id="mcp-heading">Bring your AI client into the evidence loop.</h2>
        <p>Connect Claude Code, OpenCode, Cursor, VS Code, or another remote HTTP MCP client to Testream. Production exposes 50 tools across 5 capability groups with Jira permissions applied underneath.</p>
      </div>
      <div className={styles.mcpPanel}>
        <pre className={styles.mcpCode}><code>claude mcp add --transport http testream &lt;MCP_URL_FROM_SETTINGS&gt;</code></pre>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} to="/mcp/overview">Explore MCP &amp; AI agents</Link>
          <Link className={styles.secondaryButton} to="/mcp/connect-ai-client">Connect an AI client</Link>
        </div>
      </div>
    </section>
  );
}

function CapabilitySection() {
  return (
    <section className={styles.capabilitySection} aria-labelledby="capabilities-heading">
      <div className={styles.sectionIntro}>
        <p className={styles.eyebrow}>Built for automation-led QA</p>
        <h2 id="capabilities-heading">One release view for runs, behavior coverage, manual checks, and AI agents via MCP.</h2>
      </div>
      <div className={styles.capabilityGrid}>
        {capabilities.map((capability) => (
          <article className={styles.capabilityCard} key={capability.title}>
            <p className={styles.cardEyebrow}>{capability.eyebrow}</p>
            <h3>{capability.title}</h3>
            <p>{capability.text}</p>
            <Link to={capability.link}>{capability.linkLabel} <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function ReporterSection() {
  return (
    <section className={styles.reporterSection} aria-labelledby="reporters-heading">
      <div className={styles.sectionIntro}>
        <p className={styles.eyebrow}>Keep the frameworks. Publish the evidence.</p>
        <h2 id="reporters-heading">Choose the reporter that matches your tests</h2>
        <p>Install a native reporter or use the CLI when your tool already produces CTRF or JUnit output.</p>
      </div>
      <div className={styles.reporterGrid}>
        {reporters.map((reporter) => (
          <article className={styles.reporterCard} key={reporter.name}>
            <Link to={reporter.link} aria-label={`Open ${reporter.name} reporter guide`}>
              <span className={styles.reporterIdentity}>
                <img className={styles.reporterLogo} src={reporter.icon} alt="" width={32} height={32} loading="lazy" decoding="async" aria-hidden="true" />
                <h3>{reporter.name}</h3>
              </span>
              <span className={styles.reporterGuide}>Open guide →</span>
            </Link>
            <CopyButton command={reporter.packageName} />
          </article>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className={styles.finalCta}>
      <p className={styles.eyebrow}>Start with one Jira project</p>
      <h2>Publish one real run before the release review.</h2>
      <p>Use the Quick Start to prove the flow with one project, one reporter, and one real run.</p>
      <Link className={styles.ctaButton} to="/getting-started/quick-start">Open Quick Start →</Link>
    </section>
  );
}

export default function Home() {
  return (
            <Layout title="Testream Documentation" description="Publish automated runs, inspect failures, map BDD behavior, connect AI clients with Testream MCP, and review what each Jira release still needs to ship.">
      <Head>
        <meta name="keywords" content="Testream documentation, Jira test reporting, Jira MCP server, Testream MCP, AI agents for Jira, BDD coverage" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@testream" />
        <meta name="twitter:title" content="Testream Documentation | Release evidence for Jira" />
        <meta name="twitter:description" content="Publish automated runs, inspect failures, map BDD behavior, connect AI clients with Testream MCP, and review what each Jira release still needs to ship." />
        <link rel="canonical" href="https://docs.testream.app/" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'Testream Documentation',
            url: 'https://docs.testream.app/',
            publisher: {
              '@type': 'Organization',
              name: 'Testream',
              url: 'https://testream.app/',
              sameAs: ['https://github.com/testream', MARKETPLACE_URL],
            },
          })}
        </script>
      </Head>
      <main>
        <Hero />
        <ReporterSection />
        <ProofSection />
        <McpSection />
        <CapabilitySection />
        <FinalCTA />
      </main>
    </Layout>
  );
}
