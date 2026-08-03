export default {
  name: 'faq',
  title: 'FAQ Pool',
  type: 'document',
  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'FAQ Category Tag',
      type: 'string',
      options: {
        list: [
          { title: 'General', value: 'general' },
          { title: 'Web Development', value: 'website-development' },
          { title: 'AI Automation', value: 'ai-automation' },
          { title: 'CRM Solutions', value: 'custom-crm' },
          { title: 'Branding', value: 'branding' },
        ],
      },
      initialValue: 'general',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'city',
      title: 'City Override',
      type: 'string',
      description: 'Used for local-specific FAQs (e.g. Gurgaon). Leave blank for generic.',
    },
  ],
};
