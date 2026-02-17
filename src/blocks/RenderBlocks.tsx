import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { HeaderHeroBlock } from '@/blocks/HeaderHero/Component'
import { ScienceSectionBlock } from '@/blocks/ScienceSection/Component'
import { SystemsSectionBlock } from '@/blocks/SystemsSection/Component'
import { TrustSectionBlock } from '@/blocks/TrustSection/Component'
import { UncompromiseSectionBlock } from '@/blocks/UncompromiseSection/Component'
import { UnseenSectionBlock } from '@/blocks/UnseenSection/Component'
import { ClinicalSectionBlock } from '@/blocks/ClinicalSection/Component'
import { WhiteSectionBlock } from '@/blocks/WhiteSection/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  headerHero: HeaderHeroBlock,
  scienceSection: ScienceSectionBlock,
  systemsSection: SystemsSectionBlock,
  trustSection: TrustSectionBlock,
  uncompromiseSection: UncompromiseSectionBlock,
  unseenSection: UnseenSectionBlock,
  clinicalSection: ClinicalSectionBlock,
  whiteSection: WhiteSectionBlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              return (
                <div className="my-0" key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
