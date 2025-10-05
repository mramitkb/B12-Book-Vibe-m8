import React from 'react';
import bannerImg from '../../assets/books.jpg';
const Banner = () => {
    return (
        <div className='bg-gray-100 rounded-xl flex flex-col md:flex-row items-center justify-around gap-5 p-5 md:p-24 my-10'>
            <div className='space-y-6 w-full md:w-1/2 text-center md:text-start'>
                <h1 className='text-2xl md:text-3xl lg:text-[60px] font-bold'>Books to freshen up <br /> your bookshelf</h1>
                <button className='btn bg-[#23BE0A] rounded-lg text-white text-xl md:py-6 py-4 px-5 md:px-7'>View List</button>
            </div>
            <div className='w-full md:w-1/2'>
                <img className='rounded-xl w-full' src={bannerImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;