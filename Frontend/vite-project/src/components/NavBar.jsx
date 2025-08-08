import React from 'react'

const NavBar = () => {
    return (
        <>
            <div className='flex justify-between py-5 px-30 border-2 border-b-white'>
                <h1 className='text-xl cursor-pointer text-white font-semibold'>Word<span className='text-3xl text-green-400'>To</span>PDF</h1>
                <a href="" className='mt-2 text-xl cursor-pointer font-semibold text-zinc-500 
                hover:scale-125 hover:text-white duration-300'>Home</a>
            </div>
        </>
    )
}

export default NavBar