import type { Block } from 'payload'

export const UncompromiseSection: Block = {
  slug: 'uncompromiseSection',
  interfaceName: 'UncompromiseSectionBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Uncompromising Quality',
    },
    {
      name: 'features',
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
      ],
      minRows: 1,
      maxRows: 5,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
  ],
  labels: {
    plural: 'Uncompromise Sections',
    singular: 'Uncompromise Section',
  },
}