export default {
  name: 'announcement',
  title: 'Announcement Bar',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Announcement Bar Configuration',
      readOnly: true,
    },
    {
      name: 'text',
      title: 'Announcement Text',
      type: 'string',
      description: 'e.g. 50% Off Website Development this week!',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'link',
      title: 'Target Link (Optional)',
      type: 'string',
      description: 'e.g. /pricing or /contact',
    },
    {
      name: 'active',
      title: 'Active Banner',
      type: 'boolean',
      initialValue: false,
    },
  ],
};
