
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Bridges Community House',
  tagline: 'Building community, confidence, and connection through mental health support in San Diego.',
  favicon: 'img/favicon.ico',

  url: 'https://bridgescommunityhouse.org',
  baseUrl: '/',

  organizationName: 'bchsd',
  projectName: 'bch',

  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  presets: [
    [
      'classic',
      {
        docs: false,
        blog: false,
        pages: {
          routeBasePath: '/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    metadata: [
      {
        name: 'description',
        content: 'Bridges Community House - Community-based mental health support for adults (18+) in San Diego, CA. We provide welcoming spaces, life skills training, and programs that reduce isolation and build confidence.',
      },
      {
        name: 'keywords',
        content: 'Bridges Community House, Clubhouse, mental health support for adults, community mental health programs, life skills training, San Diego mental health, reducing isolation',
      },
      {
        name: 'geo.region',
        content: 'US-CA',
      },
      {
        name: 'geo.placename',
        content: 'San Diego',
      },
      {
        property: 'og:title',
        content: 'Bridges Community House - Mental Health Support for Adults in San Diego, CA',
      },
      {
        property: 'og:description',
        content: 'Bridges Community House - Supporting adults through community-based mental health programs, life skills training, and relationship-building.',
      },
      {
        property: 'og:type',
        content: 'website',
      },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Bridges Community House',
      logo: {
        alt: 'Bridges Community House',
        src: 'img/favicon.ico',
        width: 32,
        height: 32,
      },
      items: [
        { to: '/about-us', label: 'About Us', position: 'right' },
        { to: '/services', label: 'Services', position: 'right' },
        { to: '/donation', label: 'Donation', position: 'right' },
        { to: '/schedule', label: 'Our Schedule', position: 'right' },
        { to: '/contact-us', label: 'Contact Us', position: 'right' },
      ],
    },

    footer: {
      style: 'light',
      links: [
        {
          title: 'Legal',
          items: [
            {
              label: 'Terms of Use',
              to: '/terms-of-use',
            },
            {
              label: 'Privacy Policy',
              to: '/privacy-policy',
            },
          ],
        },
      ],
      copyright: `
        Copyright © ${new Date().getFullYear()} Bridges Community House.
        All Rights Reserved.
        <br />
        Website designed and developed by Parker Nguyen.
      `,
    },
  },
};

export default config;
