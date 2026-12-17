import {defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Name',
      type: 'string',
      description: 'The name shown on the website, e.g. "Chamundi Crest Villas".',
      validation: (rule) => rule.required().error('Please enter a project name.'),
    }),
    defineField({
      name: 'slug',
      title: 'Web Address (Slug)',
      type: 'slug',
      description: 'Click "Generate" after typing the project name. Used for unique links.',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required().error('Please generate a slug from the project name.'),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Choose the main type of work for this project.',
      options: {
        list: [
          {title: 'Residential', value: 'Residential'},
          {title: 'Commercial', value: 'Commercial'},
          {title: 'Interiors', value: 'Interiors'},
          {title: 'Renovation', value: 'Renovation'},
        ],
        layout: 'dropdown',
      },
      validation: (rule) => rule.required().error('Please select a category.'),
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
      description: 'Area or neighbourhood in Mysore, e.g. "Vijayanagar, Mysore".',
    }),
    defineField({
      name: 'year',
      title: 'Completion Year',
      type: 'number',
      description: 'Optional four-digit year, e.g. 2025.',
      validation: (rule) => rule.integer().min(1990).max(2100),
    }),
    defineField({
      name: 'status',
      title: 'Project Status',
      type: 'string',
      options: {
        list: [
          {title: 'Completed', value: 'Completed'},
          {title: 'Ongoing', value: 'Ongoing'},
        ],
        layout: 'radio',
      },
      initialValue: 'Completed',
    }),
    defineField({
      name: 'summary',
      title: 'Short Summary',
      type: 'text',
      rows: 3,
      description: 'One or two short sentences shown on the project card (maximum 220 characters).',
      validation: (rule) =>
        rule
          .required()
          .max(220)
          .error('Please enter a short summary of at most 220 characters.'),
    }),
    defineField({
      name: 'coverImage',
      title: 'Main Cover Photo',
      type: 'image',
      description: 'Use a landscape photo at least 1600px wide.',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alt Text',
          type: 'string',
          description:
            "Alt text describes the photo for screen readers and Google, e.g. 'Front view of a duplex in Vijayanagar'.",
          validation: (rule) => rule.required().error('Please add alt text for the cover photo.'),
        }),
      ],
      validation: (rule) => rule.required().error('Please upload a cover photo.'),
    }),
    defineField({
      name: 'gallery',
      title: 'Additional Photos (Optional)',
      type: 'array',
      description: 'Add up to 12 extra photos of this project.',
      options: {
        layout: 'grid',
      },
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description:
                "Alt text describes the photo for screen readers and Google, e.g. 'Front view of a duplex in Vijayanagar'.",
              validation: (rule) => rule.required().error('Please add alt text for this photo.'),
            }),
            defineField({
              name: 'caption',
              title: 'Caption (Optional)',
              type: 'string',
              description: 'Optional short note shown under the photo.',
            }),
          ],
        },
      ],
      validation: (rule) => rule.max(12).error('You can add up to 12 gallery photos.'),
    }),
    defineField({
      name: 'featured',
      title: 'Show on Home Page',
      type: 'boolean',
      description: 'Turn on to feature this project in the Home page Experience section.',
      initialValue: false,
    }),
    defineField({
      name: 'displayOrder',
      title: 'Display Order (Optional)',
      type: 'number',
      description: 'Optional number to control order. Lower numbers show first (e.g. 1 before 2).',
      validation: (rule) => rule.integer().min(0),
    }),
  ],
  orderings: [
    {
      title: 'Display Order, then Newest',
      name: 'displayOrderAsc',
      by: [
        {field: 'displayOrder', direction: 'asc'},
        {field: '_createdAt', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      location: 'location',
      media: 'coverImage',
    },
    prepare({title, category, location, media}) {
      const subtitle = [category, location].filter(Boolean).join(' · ')
      return {
        title: title || 'Untitled Project',
        subtitle,
        media,
      }
    },
  },
})
