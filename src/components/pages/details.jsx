import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBook } from "../../services/booksservice";
import {Link } from 'react-router-dom'

function details() {
   const id= useParams().id;

   const [book,setBook]=useState({})

   useEffect(()=>{
    getBook(id)
    .then(res =>setBook(res.data))
   },[])
    
    return ( 
        <>
        <header className="bg-dark text-light text-center w-50 mx-auto container py-3 shadow rounded">
            <h1> Book Details</h1>
        </header>

        <section className="my-5 text-center container">

            <div class="card">
            <div class="card-header">
            Book title:{book.title}
            </div>
            <div class="card-body">
            <h5 class="card-title">Book Price {book.price}</h5>
            <p class="card-text">{book.description}</p>
            <hr />
                <Link to="/books" class="btn btn-primary">Return to books</Link>
            </div>
            </div>

        </section>
        </>
    );
}

export default details;