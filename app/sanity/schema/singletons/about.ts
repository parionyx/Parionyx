export default {
  name: 'aboutPage',
  title: 'About Page Settings',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'About Page',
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
      name: 'narrative',
      title: 'Brand Narrative',
      type: 'object',
      fields: [
        { name: 'title', title: 'Narrative Title', type: 'string' },
        { name: 'body', title: 'Narrative Body', type: 'array', of: [{ type: 'block' }] },
      ],
    },
    {
      name: 'values',
      title: 'Core Values',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Value Title', type: 'string' },
            { name: 'description', title: 'Value Description', type: 'text', rows: 2 },
          ],
        },
      ],
    },
    {
      name: 'team',
      title: 'Team Members',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'name', title: 'Name', type: 'string', validation: (Rule: any) => Rule.required() },
            { name: 'role', title: 'Role / Position', type: 'string', validation: (Rule: any) => Rule.required() },
            {
              name: 'image',
              title: 'Photo',
              type: 'image',
              options: { hotspot: true },
              fields: [
                { name: 'alt', title: 'Alternative Text', type: 'string' },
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
