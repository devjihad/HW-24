import React from 'react';

const Navbar = () => {
    return (
        <div  className='flex justify-between items-center py-5  px-20'>
            <h1 className='text-3xl font-bold'>Fresh</h1>
            <ul className='flex gap-5 font-medium'>
                <li>Men</li>
                <li>Women</li>
                <li>Kids</li>
                <li>Collection</li>
                <li>Trend</li>
            </ul>
            <div>
                <button className='bg-gray-500 px-5 py-2 rounded-lg font-medium text-white mr-3'>Login</button>
                <button className='bg-stone-500 px-5 py-2 rounded-lg font-medium text-white'>Sign-up</button>
            </div>
        </div>
    );
};

export default Navbar;