import groq from "groq";

// 1. Post Queries
export const allPostsQuery = groq`
  *[_type == "post" && status == "published"] | order(publishedAt desc) {
    title,
    "slug": slug.current,
    excerpt,
    featuredImage {
      asset->{
        _id,
        url
      },
      alt,
      caption
    },
    publishedAt,
    readingTime,
    category->{
      title,
      "slug": slug.current
    }
  }
`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug && status == "published"][0] {
    title,
    "slug": slug.current,
    excerpt,
    featuredImage {
      asset->{
        _id,
        url
      },
      alt,
      caption
    },
    author->{
      name,
      designation,
      photo {
        asset->{
          _id,
          url
        },
        alt
      },
      bio,
      socials
    },
    publishedAt,
    updatedAt,
    category->{
      title,
      "slug": slug.current
    },
    tags[]->{
      title,
      "slug": slug.current
    },
    readingTime,
    featured,
    relatedPosts[]->{
      title,
      "slug": slug.current,
      excerpt
    },
    seo,
    body
  }
`;

// 2. Singleton Page Queries
export const homepageQuery = groq`
  *[_type == "homepage"][0] {
    title,
    hero,
    process,
    seo
  }
`;

export const aboutPageQuery = groq`
  *[_type == "aboutPage"][0] {
    title,
    hero,
    narrative,
    values,
    team[] {
      name,
      role,
      image {
        asset->{
          _id,
          url
        },
        alt
      }
    },
    seo
  }
`;

export const pricingPageQuery = groq`
  *[_type == "pricingPage"][0] {
    title,
    hero,
    packages,
    seo
  }
`;

export const contactPageQuery = groq`
  *[_type == "contactPage"][0] {
    title,
    hero,
    forms,
    seo
  }
`;

// 3. Relational Modules
export const allServicesQuery = groq`
  *[_type == "service"] | order(title asc) {
    title,
    "slug": slug.current,
    icon,
    tagline,
    description,
    features,
    cta,
    seo
  }
`;

export const serviceBySlugQuery = groq`
  *[_type == "service" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    icon,
    tagline,
    description,
    features,
    cta,
    seo
  }
`;

export const allTestimonialsQuery = groq`
  *[_type == "testimonial"] | order(client asc) {
    client,
    role,
    company,
    city,
    industry,
    rating,
    quote,
    image {
      asset->{
        _id,
        url
      },
      alt
    }
  }
`;

export const allFaqsQuery = groq`
  *[_type == "faq"] | order(category asc) {
    question,
    answer,
    category,
    city
  }
`;

export const globalSettingsQuery = groq`
  *[_type == "settings"][0] {
    companyName,
    phone,
    email,
    address,
    whatsapp,
    socialLinks,
    googleMaps,
    businessHours,
    defaultSeo,
    theme {
      logoLight {
        asset->{
          _id,
          url
        }
      },
      logoDark {
        asset->{
          _id,
          url
        }
      },
      favicon {
        asset->{
          _id,
          url
        }
      }
    }
  }
`;

export const navigationQuery = groq`
  *[_type == "navigation"][0] {
    mainMenu,
    footerMenu,
    legalMenu
  }
`;

export const announcementQuery = groq`
  *[_type == "announcement" && active == true][0] {
    text,
    link
  }
`;
