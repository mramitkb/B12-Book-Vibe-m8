import React from 'react';
import Banner from '../Header/Banner';
import Books from '../Books/Books';
import { useLoaderData } from 'react-router';

// fetch promise for load api data
// const booksDataPromise = async () => {
//     const res = await fetch('booksData.json');
//     return res.json();
// }
// const booksData = booksDataPromise();

const Home = () => {
    const books = useLoaderData();
    
    return (
        <div>
            {/* <Banner></Banner> */}
            <Books books={books}></Books>
        </div>
    );
};

export default Home;