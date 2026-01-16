import React from 'react'

const Navbar = () => {
    return (
        <div className='flex justify-between items-center text-black text-xl mt-[3vw] m-4 ml-7 pl-[14vw] pr-[12vw]'>
            <div className='font-bold text-2xl'>
                Eden
            </div>
            <div className='flex gap-7 items-center'>
                <a href="#">Home</a>
                <a href="#">Menu</a>
                <a href="#">About</a>
                <a href="#">Contact</a>
                <button className='bg-green-600 text-white rounded-4xl text-[1vw] p-1.5 px-7'>Order</button>
            </div>
        </div>
    )
}

export default Navbar
