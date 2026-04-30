import { useEffect, useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { getBook, updatebook } from "../../services/booksservice";


function Edit() {
    const {id}=useParams()
    const navigate = useNavigate();
    const [book,setbook]=useState({
        id:id,
        title :"",
        price:"",
        author :"",
        description :""
    })
    useEffect(()=>{
    getBook(id)
    .then(res =>setbook(res.data))
    },[])

    const editbook = (event) =>{
        event.preventDefault();
         if(book.title==="" || book.price==="" || book.author==="" || book.description===""){
            alert("All inputs are req")
         }else{
            updatebook(id,book)
            .then(()=>{
                alert("Book Updated Successfully")
                navigate("/books")
            })
         }
    }
    return ( 
        <>
         <header className="bg-dark text-light text-center w-50 mx-auto container py-3 shadow rounded ">
            <h1>Edit Book </h1>
        </header>

        <section className="my-5 container">
            <form className="w-50 mx-auto " onSubmit={editbook}>
                <div className="form-group my-2"> 
                    <label htmlFor="title" className="fw-bold">Book Title</label>
                    <input type="text"  className="form-control" id="title" value={book.title} onChange={(event)=>setbook({...book,title:event.target.value})}/></div>
                <div className="form-group my-2">
                    <label htmlFor="price" className="fw-bold">Book Price</label>
                    <input type="text" className="form-control" id="price" value={book.price} onChange={(event)=>setbook({...book,price:event.target.value})}/></div>
                <div className="form-group my-2">
                    <label htmlFor="author" className="fw-bold">Book Author</label>
                    <input type="text"  className="form-control" id="author" value={book.author} onChange={(event)=>setbook({...book,author:event.target.value})}/></div>
                <div className="form-group my-2">
                    <label htmlFor="description" className="fw-bold">Book Description</label>
                    <textarea  className="form-control" id="description" value={book.description} onChange={(event)=>setbook({...book,description:event.target.value})}></textarea>
                    </div>
                    <input type="submit" value="Edit Book" className="btn btn-dark mt-2" />
                </form>
        </section>
        </>
     );
}

export default Edit;