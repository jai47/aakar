import type { Block } from 'payload'

export const TrustSection: Block = {
  slug: 'trustSection',
  interfaceName: 'TrustSectionBlock',
  fields: [
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Trusted by the Elite',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      defaultValue: 'Your skin deserves precision. Aakaar partners exclusively with India\'s premier dermatologists and aesthetic practitioners. Ask your doctor about the Exovea portfolio.',
    },
    {
      name: 'ctaText',
      type: 'text',
      defaultValue: 'Find a Partner Clinic',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
  ],
  labels: {
    plural: 'Trust Sections',
    singular: 'Trust Section',
  },
}