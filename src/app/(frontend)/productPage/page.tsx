'use client'
import React from 'react'
import WhiteHeader from '../component/ClinicalIntelligence/WhiteHeader'
import ExosignalHair from "../component/Product/ProductPage1/ExosignalHair";
import KeyHighlights from "../component/Product/ProductPage1/KeyHighlights";
import HairWorks from "../component/Product/ProductPage1/HairWorks";
import Indications from "../component/Product/ProductPage1/Indications";
import ProtocolItem from "../component/Product/ProductPage1/ProtocolItem";
import Specification from "../component/Product/ProductPage1/Specification";
import KeyBenefits from "../component/Product/ProductPage1/KeyBenefits";
import FAQs from "../component/Product/ProductPage1/FAQs";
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
