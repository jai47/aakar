'use client'
import React from 'react'
import WhiteHeader from '../component/ClinicalIntelligence/WhiteHeader'
import ExosignalHair from "../component/Product/ProductPage2/ExosignalHair";
import ProductComponent from "../component/Product/ProductPage2/ProductComponent"
import KeyHighlights from "../component/Product/ProductPage2/KeyHighlights";
import HairWorks from "../component/Product/ProductPage2/HairWorks";
import Indications from "../component/Product/ProductPage2/Indications";
import ProtocolItem from "../component/Product/ProductPage2/ProtocolItem";
import Specification from "../component/Product/ProductPage2/Specification";
import KeyBenefits from "../component/Product/ProductPage2/KeyBenefits";
import FAQs from "../component/Product/ProductPage2/FAQs";
import Trust from '../component/HomePage/Trust'
function page() {
  return (
    <>
      <WhiteHeader />
      <ExosignalHair />
      <ProductComponent/>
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
