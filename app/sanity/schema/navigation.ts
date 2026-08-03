export default {
  name: 'navigation',
  title: 'Navigation Settings',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Navigation Configuration',
      readOnly: true,
    },
    {
      name: 'mainMenu',
      title: 'Main Navigation Menu',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Link Label', type: 'string', validation: (Rule: any) => Rule.required() },
            { name: 'url', title: 'Target Path/URL', type: 'string', description: 'e.g. /pricing, /work, /services/website-development', validation: (Rule: any) => Rule.required() },
          ],
        },
      ],
    },
    {
      name: 'footerMenu',
      title: 'Footer Services Menu',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Link Label', type: 'string', validation: (Rule: any) => Rule.required() },
            { name: 'url', title: 'Target Path/URL', type: 'string', validation: (Rule: any) => Rule.required() },
          ],
        },
      ],
    },
    {
      name: 'legalMenu',
      title: 'Footer Legal Menu',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Link Label', type: 'string', validation: (Rule: any) => Rule.required() },
            { name: 'url', title: 'Target Path/URL', type: 'string', validation: (Rule: any) => Rule.required() },
          ],
        },
      ],
    },
  ],
};
