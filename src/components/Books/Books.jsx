import React, { Suspense } from 'react';
import Book from '../Book/Book';


const Books = ({books}) => {
    
    // useEffect - method: to get api data
    // const [allBooks, setAllBooks] = useState([]);
    // useEffect(()=>{
    //     fetch('booksData.json')
    //     .then(res => res.json())
    //     .then(data => {
    //         console.log(data);
    //         setAllBooks(data);
    //     }
    //     )
    // }, []);


    // const booksDataPromise = fetch('booksData.json')
    // .then(res => res.json());
    
    return (
        <div className='my-24'>
            <h1 className='text-center font-bold text-3xl'>Books</h1>
            <Suspense fallback={<span>Loading...</span>}>
                <div className='mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
                    {books.map(book => <Book book={book} key={book.bookId}></Book>)}
                </div>
            </Suspense>
        </div>
    );
};

export default Books;