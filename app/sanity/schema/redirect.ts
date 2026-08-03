export default {
  name: 'redirect',
  title: 'SEO Redirects',
  type: 'document',
  fields: [
    {
      name: 'fromPath',
      title: 'Old Path (From)',
      type: 'string',
      description: 'e.g. /old-services-page (must start with /)',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'toPath',
      title: 'New Path (To)',
      type: 'string',
      description: 'e.g. /services/website-development (must start with / or be external URL)',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'statusCode',
      title: 'Redirect Type',
      type: 'number',
      options: {
        list: [
          { title: '301 Permanent', value: 301 },
          { title: '302 Temporary', value: 302 },
        ],
      },
      initialValue: 301,
      validation: (Rule: any) => Rule.required(),
    },
  ],
};
