import React from 'react'

const Offer = (props) => {
  return (
    <div className='flex items-center gap-[2vw] nth-[4]:border-x-0 border-r-2 pr-[6vw]'>

      <div>
        <img className='h-20 w-20 rounded-b-full rounded-t-full' src="https://i.pinimg.com/1200x/02/a2/bd/02a2bdc825c816b150d972d42b4eed4c.jpg" alt="" />
        <h2 className='text-xl'>{props.itemname}</h2>
      </div>


      <div>
        <h3 className='text-2xl'>50%off</h3>
      <h5>~$500</h5>
      </div>

    </div>
  )
}

export default Offer
