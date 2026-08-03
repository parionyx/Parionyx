export default {
  name: 'mediaLibrary',
  title: 'Media Assets Wrapper',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Asset Title / Identifier',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'imageAsset',
      title: 'Image File',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'alt',
      title: 'Alternative Text (SEO)',
      type: 'string',
      validation: (Rule: any) => Rule.required().warning('ALT text is highly critical for search engines.'),
    },
    {
      name: 'caption',
      title: 'Caption',
      type: 'string',
    },
    {
      name: 'credit',
      title: 'Image Credit / License',
      type: 'string',
    },
    {
      name: 'tags',
      title: 'Tags / Categories',
      type: 'array',
      of: [{ type: 'string' }],
    },
  ],
};
