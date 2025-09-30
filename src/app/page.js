import React from 'react'
import HeroPage from './Components/Home/HomePage'
import Logos from './Components/Logos/Logos'
import ArtsAbout from './Components/Arts/ArtsAbout'
import NewArrivals from './Components/NewArraivls/NewArraivls'
import Services from './Components/Sevices/Services'
import Testimonials from './Components/Tesimonials/Testimonials'
// import Catagories from './Components/Catagories/Catagories';

const Home = () => {
  return (
    <>
      <HeroPage />
      <ArtsAbout />
       <Logos />
        <NewArrivals/>
      <Services />
     <Testimonials />
       {/* <Catagories /> */}
     
    </>
  )
}

export default Home