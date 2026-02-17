import type { Block } from 'payload'

export const HeaderHero: Block = {
  slug: 'headerHero',
  interfaceName: 'HeaderHeroBlock',
  fields: [
    {
      name: 'mainHeading',
      type: 'text',
      required: true,
      defaultValue: 'Unlock the\nArchitect Within',
    },
    {
      name: 'subtitle',
      type: 'text',
      required: true,
      defaultValue: 'Italian Bio-Engineering. Indian Aesthetics.',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      defaultValue: 'Engineering the cellular narrative. Aakaar brings the world\'s most precise synthetic exosome technology to India.',
    },
    {
      name: 'ctaText',
      type: 'text',
      defaultValue: 'Discover the Systems',
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'logoImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
  ],
  labels: {
    plural: 'Header Heroes',
    singular: 'Header Hero',
  },
}