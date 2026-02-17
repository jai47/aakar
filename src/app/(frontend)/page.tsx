'use client'
// import PageTemplate, { generateMetadata } from './[slug]/page'
import Header from './component/HomePage/Header'
import Trust from './component/HomePage/Trust'
import White from './component/HomePage/White'
import Science from './component/HomePage/Science'
import Unseen from './component/HomePage/Unseen'
import Systems from './component/HomePage/Systems'
import Uncompromise from './component/HomePage/Uncompromise'
import Clinical from './component/HomePage/Clinical'
export default function PageTemplate() {
  return (
    <>
      <Header />
      <Science />
      <Systems />
      <Unseen />
      <Uncompromise />
      <Clinical />
      <White />
      <Trust />
    </>
  )
}

// export { generateMetadata }
