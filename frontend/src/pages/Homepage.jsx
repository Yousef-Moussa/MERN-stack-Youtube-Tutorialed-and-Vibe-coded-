import React from 'react'
import Hero from '../components/Hero'
import CourtsList from '../components/courtsList'
import Facility from '../components/Facility'

const Homepage = () => {
  return (
    <div>
      <Hero />
      <CourtsList />
      <Facility />
    </div>
  )
}

export default Homepage