import { useEffect, useState } from "react";
import { deletebook, getBooks } from "../../services/booksservice";
import {Link } from 'react-router-dom'
import Swal from "sweetalert2";
function Books() {
   const [books,setbooks]=useState([])
   useEffect(()=>{
    getBooks()
    .then(res =>setbooks(res.data))
   },[])

   useEffect(()=>{
    getBooks()
    .then(res =>setbooks(res.data))
   },[books])

   const removeBook = (id) =>{
        Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
    if (result.isConfirmed){
        deletebook(id)
        .then(()=>{
            Swal.fire("Deleted!", "Book has been deleted.", "success");
        })
    }
    })
   }

    return (
        <>
        <header className="bg-dark text-light text-center w-50 mx-auto container py-3 shadow rounded">
            <h1>All Books</h1>
        </header>
        
        <section className="container my-5">
    {
        books.length >0?(
        <table className="table table-striped">
       <thead>
        <tr>
         <th>ID</th>
         <th>TITLE</th>
         <th>PRICE</th>
         <th>AUTHOR</th>
         <th>DISCRIPTION</th>   
         <th>ACTIONS</th>
        </tr>
        </thead> 
        <tbody>
                {
                    books.map(book =>(
                        <tr key={book.id}>
                            <td>{book.id}</td>
                            <td>{book.title}</td>
                            <td>{book.price}</td>
                            <td>{book.author}</td>
                            <td>{book.description}</td>
                            <td>
                                <Link to={`/books/edit/${book.id}`} className="btn btn-primary btn-sm mx-1">Edit</Link>
                                <button className="btn btn-danger btn-sm mx-1"onClick={()=>removeBook(book.id)}>Delete</button>
                                <Link to={`/books/${book.id}`} className="btn btn-info btn-sm mx-1">View</Link>
                            </td>
                        </tr>
                    ))
                }
        </tbody>
    </table>) :
    <div className="alert alert-warning py-3">
        No Books Founded
    </div>
}
</section>
        </>
      );
}

export default Books;