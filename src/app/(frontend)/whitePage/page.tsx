'use client';
import React from 'react'
import WhiteHeader from "../component/ClinicalIntelligence/WhiteHeader";
import WhatsInside from "../component/WhitePage/WhatsInside";
import FindUseful from "../component/WhitePage/FindUseful";
import WhitePaperPage from "../component/WhitePage/WhitePaperPage";
import Trust from "../component/HomePage/Trust"
function page() {
  return (
    <>
    <WhiteHeader/>
      <WhitePaperPage/>
      <WhatsInside/>
      <FindUseful/> 
      <Trust/>
    </>
  )
}

export default page
