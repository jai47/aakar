import type { Block } from 'payload'

export const WhiteSection: Block = {
  slug: 'whiteSection',
  interfaceName: 'WhiteSectionBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'White Paper',
    },
    {
      name: 'papers',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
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
    plural: 'White Sections',
    singular: 'White Section',
  },
}