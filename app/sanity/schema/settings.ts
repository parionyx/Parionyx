export default {
  name: 'settings',
  title: 'Global Settings',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Global Site Configuration',
      readOnly: true,
    },
    {
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      initialValue: 'Parionyx Tech Solutions',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'phone',
      title: 'Contact Phone Number',
      type: 'string',
    },
    {
      name: 'email',
      title: 'Contact Email Address',
      type: 'string',
      initialValue: 'info@parionyx.com',
    },
    {
      name: 'address',
      title: 'Physical Address',
      type: 'text',
      rows: 3,
    },
    {
      name: 'whatsapp',
      title: 'WhatsApp Contact Link / Number',
      type: 'string',
    },
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'platform', title: 'Platform Name', type: 'string' },
            { name: 'url', title: 'URL', type: 'url' },
          ],
        },
      ],
    },
    {
      name: 'googleMaps',
      title: 'Google Maps Embed URL',
      type: 'string',
      description: 'The src attribute of the google maps iframe.',
    },
    {
      name: 'businessHours',
      title: 'Business Hours',
      type: 'string',
      initialValue: 'Mon - Sat: 9:00 AM - 6:00 PM',
    },
    {
      name: 'defaultSeo',
      title: 'Default SEO Fallbacks',
      type: 'seo',
    },
    {
      name: 'theme',
      title: 'Theme Assets & Logos',
      type: 'object',
      fields: [
        {
          name: 'logoLight',
          title: 'Light Mode Logo',
          type: 'image',
          options: { hotspot: true },
        },
        {
          name: 'logoDark',
          title: 'Dark Mode Logo',
          type: 'image',
          options: { hotspot: true },
        },
        {
          name: 'favicon',
          title: 'Site Favicon (.ico / .png)',
          type: 'image',
        },
      ],
    },
  ],
};
