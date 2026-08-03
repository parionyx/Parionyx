export default {
  name: 'contactPage',
  title: 'Contact Page Settings',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Contact Page',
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
      name: 'forms',
      title: 'Form Configurations',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'formId', title: 'Form ID identifier', type: 'string', description: 'e.g. contact-form, wizard-form' },
            { name: 'title', title: 'Form Title', type: 'string' },
            { name: 'destinationEmail', title: 'Destination Email', type: 'string', initialValue: 'info@parionyx.com' },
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
