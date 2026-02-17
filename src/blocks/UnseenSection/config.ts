import type { Block } from 'payload'

export const UnseenSection: Block = {
  slug: 'unseenSection',
  interfaceName: 'UnseenSectionBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Unseen Engineering',
    },
    {
      name: 'solutions',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'ctaText',
          type: 'text',
          defaultValue: 'READ THE SCIENCE',
        },
      ],
      minRows: 1,
    },
  ],
  labels: {
    plural: 'Unseen Sections',
    singular: 'Unseen Section',
  },
}