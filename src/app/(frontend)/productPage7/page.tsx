'use client'
import React from 'react'
import WhiteHeader from '../component/ClinicalIntelligence/WhiteHeader'
import ExosignalHair from "../component/Product/ProductPage7/ExosignalHair";
import ProductComponent from "../component/Product/ProductPage7/ProductComponent"
import KeyHighlights from "../component/Product/ProductPage7/KeyHighlights";
import HairWorks from "../component/Product/ProductPage7/HairWorks";
import Indications from "../component/Product/ProductPage7/Indications";
import ProtocolItem from "../component/Product/ProductPage7/ProtocolItem";
import Specification from "../component/Product/ProductPage7/Specification";
import KeyBenefits from "../component/Product/ProductPage7/KeyBenefits";
import FAQs from "../component/Product/ProductPage7/FAQs";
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
