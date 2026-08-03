export default {
  name: 'testimonial',
  title: 'Testimonials',
  type: 'document',
  fields: [
    {
      name: 'client',
      title: 'Client Name',
      type: 'string',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Role / Title',
      type: 'string',
      description: 'e.g. Founder, CMO, CEO',
    },
    {
      name: 'company',
      title: 'Company',
      type: 'string',
    },
    {
      name: 'city',
      title: 'City / Location',
      type: 'string',
      description: 'e.g. Gurgaon, Noida, New Delhi',
    },
    {
      name: 'industry',
      title: 'Industry',
      type: 'string',
      description: 'e.g. Real Estate, Healthcare, E-Commerce',
    },
    {
      name: 'rating',
      title: 'Rating (1-5)',
      type: 'number',
      validation: (Rule: any) => Rule.required().min(1).max(5),
      initialValue: 5,
    },
    {
      name: 'quote',
      title: 'Testimonial Quote',
      type: 'text',
      rows: 4,
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Client Avatar',
      type: 'image',
      options: { hotspot: true },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        },
      ],
    },
  ],
};
