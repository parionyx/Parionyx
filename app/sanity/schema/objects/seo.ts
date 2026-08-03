export default {
  name: 'seo',
  title: 'SEO Settings',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Meta Title',
      type: 'string',
      validation: (Rule: any) => Rule.max(60).warning('Titles should be under 60 characters for best display on Google.'),
    },
    {
      name: 'description',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      validation: (Rule: any) => Rule.max(160).warning('Descriptions should be under 160 characters for best display on Google.'),
    },
    {
      name: 'canonicalUrl',
      title: 'Canonical URL',
      type: 'url',
      description: 'Leave blank to use the default page URL.',
    },
    {
      name: 'ogTitle',
      title: 'Open Graph Title',
      type: 'string',
    },
    {
      name: 'ogDescription',
      title: 'Open Graph Description',
      type: 'text',
      rows: 2,
    },
    {
      name: 'ogImage',
      title: 'Open Graph Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'twitterCard',
      title: 'Twitter Card Type',
      type: 'string',
      options: {
        list: [
          { title: 'Summary', value: 'summary' },
          { title: 'Summary with Large Image', value: 'summary_large_image' },
        ],
      },
      initialValue: 'summary_large_image',
    },
    {
      name: 'robots',
      title: 'Robots Directives',
      type: 'string',
      options: {
        list: [
          { title: 'Index, Follow', value: 'index, follow' },
          { title: 'Noindex, Nofollow', value: 'noindex, nofollow' },
          { title: 'Noindex, Follow', value: 'noindex, follow' },
        ],
      },
      initialValue: 'index, follow',
    },
    {
      name: 'schemaOverride',
      title: 'Structured Data JSON Override',
      type: 'text',
      description: 'Paste custom JSON-LD schema markup to override default generation.',
    },
  ],
};
