'use client'
import React from 'react'
import WhiteHeader from '../component/ClinicalIntelligence/WhiteHeader'
import ExosignalHair from "../component/Product/ProductPage5/ExosignalHair";
import ProductComponent from "../component/Product/ProductPage5/ProductComponent"
import KeyHighlights from "../component/Product/ProductPage5/KeyHighlights";
import HairWorks from "../component/Product/ProductPage5/HairWorks";
import Indications from "../component/Product/ProductPage5/Indications";
import ProtocolItem from "../component/Product/ProductPage5/ProtocolItem";
import Specification from "../component/Product/ProductPage5/Specification";
import KeyBenefits from "../component/Product/ProductPage5/KeyBenefits";
import FAQs from "../component/Product/ProductPage5/FAQs";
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
