import type { Block } from 'payload'

export const ClinicalSection: Block = {
  slug: 'clinicalSection',
  interfaceName: 'ClinicalSectionBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Clinical Intelligence',
    },
    {
      name: 'articles',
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
      ],
      minRows: 1,
    },
  ],
  labels: {
    plural: 'Clinical Sections',
    singular: 'Clinical Section',
  },
}