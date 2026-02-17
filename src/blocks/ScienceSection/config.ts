import type { Block } from 'payload'

export const ScienceSection: Block = {
  slug: 'scienceSection',
  interfaceName: 'ScienceSectionBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Unapologetic Science',
    },
    {
      name: 'tagline',
      type: 'text',
      required: true,
      defaultValue: 'Hope is a poor strategy. Engineering offers certainty.',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      defaultValue: 'Surface treatments fade. Cellular architecture endures. We utilize Super-Exo Technology to shield delicate peptides from enzymatic destruction. The payload arrives intact. Real repair starts deep.',
    },
    {
      name: 'ctaText',
      type: 'text',
      defaultValue: 'Unlock your biological potential',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
  ],
  labels: {
    plural: 'Science Sections',
    singular: 'Science Section',
  },
}