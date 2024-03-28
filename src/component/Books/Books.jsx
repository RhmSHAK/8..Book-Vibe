import { useEffect, useState } from "react";
import Book from "../Book/Book";


const Books = () => {
    const [books,setBooks] = useState([]);

    useEffect(()=>{
        fetch('card_data.json')
        .then(res => res.json())
        .then(data => setBooks(data))
    },[])
    return (
        <div className="">
            <div className="mt-24">

            <h1 className="text-4xl text-center font-bold">Books</h1>

        </div>
        
        <div className="grid grid-cols-3 gap-6 mt-10 mb-7">

            {
                books.map(book => <Book key={book.bookId} book={book}></Book>)
            }
            
        </div>

        </div>
    );
};

export default Books;