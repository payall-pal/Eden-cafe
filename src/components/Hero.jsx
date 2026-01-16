import React from 'react'

const Hero = () => {
  return (
    <div className='text-black h-[60vh] w-screen flex gap-8  my-[5vw] py-6 px-5 bg-gray-50 mx-[10vw]'>

        <div className='flex flex-col gap-3 h-full w-1/2 ' >
            <h4 className='text-4xl text-green-500 ml-2.5'>Have a taste</h4>
            <h1 className='text-8xl'>That feels Good</h1>
            <p className='text-xl text-wrap w-[90%]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit atq Lorem ipsum dolor sit amet consectetur adipisiciue Lorem ipsum dolor sit amet consectetur adipisici  corrupti rem tempore? Voluptas, dicta ea vel alias hic officia odit libero sint iusto?</p>
            <div className='flex gap-7 mt-6'>
                
                <button className='bg-green-600 active:scale-95 text-white rounded-4xl text-[1vw] p-1.5 px-7'>Create Account</button>
                
                <button className=' text-black active:scale-95 bg-white rounded-4xl text-[1vw] border-2 p-1.5 px-7'>Order Now</button>
                
            </div>
        </div>

        <div className=' h-[23vw] w-[25vw] rounded-2xl'> 
            <img className='rounded-4xl' src="https://i.pinimg.com/1200x/5e/74/5a/5e745a438af5b05bab35663dbcb2c1e2.jpg" alt="" />
        </div>
        
      
    </div>
  )
}

export default Hero

// 