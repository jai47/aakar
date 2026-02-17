import type { Block } from 'payload'

export const SystemsSection: Block = {
  slug: 'systemsSection',
  interfaceName: 'SystemsSectionBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'The Systems',
    },
    {
      name: 'systems',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'hoverImage',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'link',
          type: 'text',
          defaultValue: '#',
        },
      ],
      minRows: 1,
    },
  ],
  labels: {
    plural: 'Systems Sections',
    singular: 'Systems Section',
  },
}