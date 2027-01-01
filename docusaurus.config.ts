import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Testream Documentation',
  tagline: 'Release evidence and reporter guides for Jira teams',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://docs.testream.app',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '',

  // Trailing slash behavior
  trailingSlash: false,

  // GitHub pages deployment config.
  organizationName: 'testream',
  projectName: 'docs',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/', // Serve docs at baseUrl root (/)
          sidebarPath: './sidebars.ts',
          // Keep local internal plans/specs in docs/superpowers out of the built site.
          exclude: ['**/superpowers/**'],
          showLastUpdateTime: true,
          breadcrumbs: true,
          // Please change this to your repo.
          editUrl: 'https://github.com/testream/docs/tree/main/',
        },
        blog: false,
        sitemap: {
          ignorePatterns: ['/search'],
          changefreq: 'weekly',
          priority: 0.5,
          createSitemapItems: async ({defaultCreateSitemapItems, ...params}) => {
            const items = await defaultCreateSitemapItems(params);
            const { statSync } = await import('node:fs');
            const { join, dirname } = await import('node:path');
            const { fileURLToPath } = await import('node:url');

            const docsDir = join(dirname(fileURLToPath(import.meta.url)), 'docs');

            return items
              .filter((item) => {
                const pathname = new URL(item.url).pathname.replace(/\/$/, '') || '/';
                return pathname !== '/search' && !pathname.startsWith('/superpowers/');
              })
              .map((item) => {
                const pathname = new URL(item.url).pathname.replace(/\/$/, '') || '/';

                let priority = 0.5;

                if (pathname === '/') {
                  priority = 1;
                } else if (pathname === '/intro') {
                  priority = 0.7;
                } else if (pathname.startsWith('/getting-started')) {
                  priority = 0.8;
                } else if (pathname.startsWith('/jira-integration')) {
                  priority = 0.7;
                } else if (pathname.startsWith('/reporters')) {
                  priority = 0.7;
                } else if (pathname === '/mcp/overview' || pathname === '/mcp/connect-ai-client') {
                  priority = 0.7;
                } else if (pathname.startsWith('/mcp/')) {
                  priority = 0.6;
                 } else if (
                  [
                    '/features/bdd-coverage-agent',
                    '/features/bdd-gherkin-specs',
                    '/features/bdd-library',
                    '/features/ci-context',
                    '/features/failure-inspection',
                    '/features/insights',
                    '/features/issue-creation',
                    '/features/overview',
                    '/features/pdf-reports',
                    '/features/release-management',
                    '/features/release-visibility',
                    '/features/test-cycle-execution',
                    '/features/test-cycle-review',
                    '/features/test-cycles',
                    '/features/test-run-details',
                    '/features/test-run-summaries-in-jira-issues',
                    '/features/test-suite-changes',
                    '/features/testream-setup-agent',
                    '/features/artifact-storage',
                  ].includes(pathname)
                 ) {
                  priority = 0.6;
                }

                // Compute lastmod from source .md file modification time
                let lastmod: string | undefined;
                try {
                  const mdPath = join(docsDir, pathname === '/' ? 'intro.md' : `${pathname}.md`);
                  const stats = statSync(mdPath);
                  lastmod = stats.mtime.toISOString();
                } catch {
                  // Fallback: use current timestamp if file not found (e.g. custom pages)
                  lastmod = new Date().toISOString();
                }

                return {
                  ...item,
                  priority,
                  lastmod,
                };
              });
          },
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/features/dashboard', to: '/features/overview'},
          {from: '/features/trends-analytics', to: '/features/insights'},
          {from: '/features/rovo-setup-agent', to: '/features/testream-setup-agent'},
        ],
      },
    ],
  ],

  themes: [
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        indexDocs: true,
        indexBlog: false,
        indexPages: true,
        docsRouteBasePath: "/",
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 8,
      },
    ],
  ],

  themeConfig: {
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    // Replace with your project's social card
    image: 'img/testream-docs-social.jpg',
    navbar: {
      title: 'Testream',
      logo: {
        alt: 'Testream Logo',
        src: 'img/logo-48.png',
        target: '_self',
        href: '/',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          href: 'https://testream.app',
          label: 'Website',
          position: 'right',
        },
        {
          href: 'https://github.com/testream',
          label: 'GitHub',
          position: 'right',
        },
        {
          href: 'https://marketplace.atlassian.com/apps/3048460704',
          label: 'Install for Jira',
          position: 'right',
          className: 'navbar__install-cta',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get started',
          items: [
            {
              label: 'Install on Jira Marketplace',
              href: 'https://marketplace.atlassian.com/apps/3048460704',
            },
            {
              label: 'Quick Start',
              to: '/getting-started/quick-start',
            },
            {
              label: 'Installation',
              to: '/getting-started/installation',
            },
            {
              label: 'Testream Setup Agent',
              to: '/features/testream-setup-agent',
            },
          ],
        },
        {
          title: 'Documentation',
          items: [
            {
              label: 'Introduction',
              to: '/intro',
            },
            {
              label: 'MCP & AI Agents',
              to: '/mcp/overview',
            },
            {
              label: 'Reporters',
              to: '/reporters/playwright',
            },
            {
              label: 'Automated Evidence',
              to: '/features/overview',
            },
            {
              label: 'BDD, Manual QA & Releases',
              to: '/features/bdd-gherkin-specs',
            },
            {
              label: 'Jira Integration',
              to: '/jira-integration/overview',
            },
          ],
        },
        {
          title: 'Popular guides',
          items: [
            {
              label: 'BDD Coverage Agent',
              to: '/features/bdd-coverage-agent',
            },
            {
              label: 'Release Visibility',
              to: '/features/release-visibility',
            },
            {
              label: 'Test Cycles',
              to: '/features/test-cycles',
            },
            {
              label: 'Failure Inspection',
              to: '/features/failure-inspection',
            },
          ],
        },
        {
          title: 'Resources',
          items: [
            {
              label: 'Testream website',
              href: 'https://testream.app',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/testream',
            },
            {
              label: 'npm packages',
              href: 'https://www.npmjs.com/org/testream',
            },
            {
              label: 'llms.txt',
              href: 'https://docs.testream.app/llms.txt',
            },
            {
              label: 'Contact support',
              href: 'mailto:contact@testream.app',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Testream. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'typescript', 'javascript', 'json', 'yaml', 'csharp'],
      magicComments: [
        {
          className: 'theme-code-block-highlighted-line',
          line: 'highlight-next-line',
          block: {start: 'highlight-start', end: 'highlight-end'},
        },
        {
          className: 'code-block-error-line',
          line: 'This will error',
        },
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
