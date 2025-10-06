import React from 'react';
import { FaStar } from "react-icons/fa";

const Book = ({book}) => {
    // const booksData = use(booksDataPromise);
    // console.log(booksData);
    
    const {name, author, image, category, rating, tags} = book;
    
    return (
        <div className='border-2 border-[#F3F3F3] rounded-xl p-5 space-y-3'>
            <div className='bg-[#F3F3F3] py-10 rounded-xl'>
                <img className='h-60 w-48 mx-auto rounded-lg' src={image} alt="" />
            </div>
            <div className='flex items-center gap-4'>
                {tags.map((tag, index) => <p key={index} className='text-[#23BE0A] font-medium px-4 py-2 bg-[#F4FCF3] rounded-3xl'>{tag}</p>)}
            </div>
            <h1 className='font-bold text-2xl'>{name}</h1>
            <p className='font-medium'>By: {author}</p>
            <hr className='border-dashed border-gray-200'/>
            <div className='flex items-center justify-between font-medium'>
                <p>{category}</p>
                <div className='flex items-center justify-center gap-2'>
                    <p>{rating}</p> <FaStar className='text-yellow-500'/>
                </div>
            </div>
        </div>
    );
};

export default Book;