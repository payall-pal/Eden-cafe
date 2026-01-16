import React from 'react'
import Offer from './Offer'


const Offers = () => {
  return (
    <div className='flex gap-[6vw] mx-[12vw] '>
      <Offer itemname='discount'/>
      <Offer itemname='Combo'/>
      <Offer itemname='fupizza'/>
      <Offer itemname='Margherita'/>
    </div>
  )
}

export default Offers
