export const siteSettings = {
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    { name: 'siteTitle', title: 'Site Title', type: 'string' },
    { name: 'siteTagline', title: 'Site Tagline', type: 'string' },
    {
      name: 'heroSection',
      title: 'Hero Section',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
        { name: 'heroTitle', title: 'Hero Title', type: 'string' },
        { name: 'heroSubtitle', title: 'Hero Subtitle', type: 'text' },
        { name: 'heroBackgroundImage', title: 'Hero Background Image', type: 'image' },
        { name: 'heroCTAButtonText', title: 'Hero CTA Button Text', type: 'string' },
        {
          name: 'heroFloatingCards',
          title: 'Hero Floating Cards',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'title', title: 'Title', type: 'string' },
                { name: 'subtitle', title: 'Subtitle', type: 'string' },
                {
                  name: 'position',
                  title: 'Position',
                  type: 'string',
                  options: {
                    list: [
                      { title: 'Top Right', value: 'topRight' },
                      { title: 'Middle Left', value: 'middleLeft' },
                      { title: 'Bottom Right', value: 'bottomRight' },
                      { title: 'Center', value: 'center' },
                    ],
                  },
                },
                { name: 'isEnabled', title: 'Is Enabled?', type: 'boolean', initialValue: true },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'navigationSection',
      title: 'Navigation Section',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
        { name: 'logo', title: 'Logo', type: 'image' },
        { name: 'logoTitle', title: 'Logo Title', type: 'string' },
        {
          name: 'navbarLinks',
          title: 'Navbar Links',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'label', title: 'Label', type: 'string' },
                { name: 'href', title: 'Link (href)', type: 'string' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'footerSection',
      title: 'Footer Section',
      type: 'object',
      options: { collapsible: true, collapsed: false },
      fields: [
        { name: 'footerText', title: 'Footer Text', type: 'string' },
        { name: 'footerLogo', title: 'Footer Logo', type: 'image' },
        {
          name: 'footerLinks',
          title: 'Footer Links',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'label', title: 'Label', type: 'string' },
                { name: 'href', title: 'Link (href)', type: 'string' },
              ],
            },
          ],
        },
      ],
    },
  ],
}
