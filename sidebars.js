// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Getting started',
      collapsed: false,
      items: ['getting-started/install', 'getting-started/sign-in'],
    },
    {
      type: 'category',
      label: 'Using lugh',
      collapsed: false,
      items: [
        'using/jobs',
        'using/accounts',
        'using/messages',
        'using/invitations',
        'using/your-profile',
        'using/posts',
        'using/resume',
        'using/scripting',
      ],
    },
    'safety',
    'troubleshooting',
  ],
};

export default sidebars;
