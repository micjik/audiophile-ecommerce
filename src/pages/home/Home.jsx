import React from 'react'
import Hero from '../../components/Hero/Hero'
import Display from '../../components/Display/Display'
import Feature from '../../components/Feature/Feature'
import About from "../../components/About/About"
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div>
      <Hero/>
      <Display/>
      <Feature/>
      <About/>
      <Footer/>
    </div>
  )
}

export default Home
