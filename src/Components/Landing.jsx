import React from 'react';
import img from '../assets/images.jpeg'

const Landing = () => {
    return (
        <div className='flex justify-between w-full px-20 mt-12 gap-10'>
            <div className='w-1/2'>
                <h2 className='text-6xl font-bold mb-10 leading-20'>Find the best <br /> fashion style <br /> for you</h2>
                <p className='text-black'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br /> Consectetur sint hic, veritatis deleniti consequatur <br /> aliquam veritatis deleniti consequatur</p>
                <button className='bg-black px-8 py-4 rounded-lg font-medium text-white mt-5'>Shop Now </button>
            </div>
            <div className='w-1/2 flex justify-center'>
            <img src={img} className='w-full rounded-bl-[150px]' alt="" />
            </div>
        </div>
    );
};

export default Landing;