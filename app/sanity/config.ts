import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './schema';

const projectId = process.env.SANITY_PROJECT_ID || 'y8h7k7p6'; // Standard fallback or placeholder
const dataset = process.env.SANITY_DATASET || 'production';

// Filter out singletons from default creation templates
const singletonTypes = new Set(['homepage', 'aboutPage', 'pricingPage', 'contactPage', 'settings', 'navigation', 'announcement']);

export const config = defineConfig({
  name: 'default',
  title: 'Parionyx CMS',

  projectId,
  dataset,

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content Manager')
          .items([
            // Singletons
            S.listItem()
              .title('Global Settings')
              .id('settings')
              .child(S.document().schemaType('settings').documentId('settings')),
            S.listItem()
              .title('Navigation Configuration')
              .id('navigation')
              .child(S.document().schemaType('navigation').documentId('navigation')),
            S.listItem()
              .title('Announcement Bar')
              .id('announcement')
              .child(S.document().schemaType('announcement').documentId('announcement')),
            
            S.divider(),
            
            S.listItem()
              .title('Pages (Singletons)')
              .child(
                S.list()
                  .title('Pages')
                  .items([
                    S.listItem()
                      .title('Homepage')
                      .child(S.document().schemaType('homepage').documentId('homepage')),
                    S.listItem()
                      .title('About Page')
                      .child(S.document().schemaType('aboutPage').documentId('aboutPage')),
                    S.listItem()
                      .title('Pricing Page')
                      .child(S.document().schemaType('pricingPage').documentId('pricingPage')),
                    S.listItem()
                      .title('Contact Page')
                      .child(S.document().schemaType('contactPage').documentId('contactPage')),
                  ])
              ),
            
            S.divider(),
            
            // Standard Documents
            S.documentTypeListItem('post').title('Blog Posts'),
            S.documentTypeListItem('author').title('Authors'),
            S.documentTypeListItem('category').title('Categories'),
            S.documentTypeListItem('tag').title('Tags'),
            S.documentTypeListItem('service').title('Services'),
            S.documentTypeListItem('testimonial').title('Testimonials'),
            S.documentTypeListItem('faq').title('FAQ Pool'),
            S.documentTypeListItem('redirect').title('SEO Redirects'),
            S.documentTypeListItem('mediaLibrary').title('Media Wrapper Library'),
          ]),
    }),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
    // Filter templates to disable singleton creation
    templates: (templates) =>
      templates.filter((template) => !singletonTypes.has(template.schemaType)),
  },

  document: {
    // For singletons, lock creation/deletion actions
    actions: (input, context) => {
      return singletonTypes.has(context.schemaType)
        ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input;
    },
  },
});
