import { defineQuery } from "next-sanity";

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project"] | order(coalesce(displayOrder, 999999) asc, _createdAt desc) {
    "id": _id,
    "slug": slug.current,
    title,
    category,
    location,
    year,
    status,
    summary,
    featured,
    displayOrder,
    coverImage {
      asset-> {
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          },
          lqip
        }
      },
      hotspot,
      crop,
      alt
    },
    gallery[] {
      asset-> {
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          },
          lqip
        }
      },
      hotspot,
      crop,
      alt,
      caption
    }
  }
`);
