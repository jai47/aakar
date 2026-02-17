'use client'
import React from 'react'
import WhiteHeader from '../component/ClinicalIntelligence/WhiteHeader'
import ExosignalHair from "../component/Product/ProductPage4/ExosignalHair";
import KeyHighlights from "../component/Product/ProductPage4/KeyHighlights";
import HairWorks from "../component/Product/ProductPage4/HairWorks";
import Indications from "../component/Product/ProductPage4/Indications";
import ProtocolItem from "../component/Product/ProductPage4/ProtocolItem";
import Specification from "../component/Product/ProductPage4/Specification";
import KeyBenefits from "../component/Product/ProductPage4/KeyBenefits";
import FAQs from "../component/Product/ProductPage4/FAQs";
import Trust from '../component/HomePage/Trust'
function page() {
  return (
    <>
      <WhiteHeader />
      <ExosignalHair />
      <KeyHighlights />
      <HairWorks />
      <Indications />
      <ProtocolItem />
      <Specification />
      <KeyBenefits/>
      <FAQs />
      <Trust />
    </>
  )
}

export default page
