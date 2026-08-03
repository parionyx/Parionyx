export default {
  name: 'pricingPage',
  title: 'Pricing Page Settings',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Pricing Page',
      readOnly: true,
    },
    {
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        { name: 'heading', title: 'Heading', type: 'string' },
        { name: 'subheading', title: 'Subheading', type: 'text', rows: 3 },
      ],
    },
    {
      name: 'packages',
      title: 'Pricing Packages',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Package Name', type: 'string' },
            { name: 'price', title: 'Price String', type: 'string', description: 'e.g. ₹9,999' },
            { name: 'period', title: 'Billing Period', type: 'string', description: 'e.g. one-time, per month' },
            { name: 'description', title: 'Package Description', type: 'text', rows: 2 },
            { name: 'features', title: 'Features List', type: 'array', of: [{ type: 'string' }] },
            { name: 'popular', title: 'Most Popular Highlight', type: 'boolean', initialValue: false },
            {
              name: 'cta',
              title: 'Call to Action Override',
              type: 'object',
              fields: [
                { name: 'label', title: 'Label', type: 'string' },
                { name: 'url', title: 'URL', type: 'string' },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'seo',
      title: 'SEO Metadata',
      type: 'seo',
    },
  ],
};
