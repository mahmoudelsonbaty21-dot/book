import { useState } from "react";
import { storebook } from "../../services/booksservice";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2"
function Createbooks() {
    const [book,setBook]=useState({
        title :"",
        price :"",
        author :"",
        description :""
    })

    const navigate = useNavigate();
    const addBook = (event) => {
        if(book.title==="" || book.price==="" || book.author==="" || book.description===""){
            alert("All inputs are req")

        }else{
            event.preventDefault();
                Swal.fire({
                 title: "Do you want to save the changes?",
                 showDenyButton: true,
                showCancelButton: true,
                confirmButtonText: "Save",
                denyButtonText: `Don't save`
                }).then((result) => {
                 if (result.isConfirmed){
                    storebook(book)
                    .then(async ()=>{
                    await Swal.fire("Saved!", "", "success"); 
                     navigate("/books")
                    })
                }
                else if (result.isDenied) Swal.fire("Changes are not saved", "", "info");
                })
        }
    }
    return ( 
        <>
         <header className="bg-dark text-light text-center w-50 mx-auto container py-3 shadow rounded">
            <h1>Create New Book </h1>
        </header>

        <section className="my-5 container">
            <form className="w-50 mx-auto" onSubmit={addBook}>
                <div className="form-group my-2"> 
                    <label htmlFor="title" className="fw-bold">Book Title</label>
                    <input type="text" onChange={(event)=>setBook({...book,title:event.target.value})} className="form-control" id="title" /></div>
                <div className="form-group my-2">
                    <label htmlFor="price" className="fw-bold">Book Price</label>
                    <input type="text" onChange={(event)=>setBook({...book,price:event.target.value})} className="form-control" id="price" /></div>
                <div className="form-group my-2">
                    <label htmlFor="author" className="fw-bold">Book Author</label>
                    <input type="text" onChange={(event)=>setBook({...book,author:event.target.value})} className="form-control" id="author" /></div>
                <div className="form-group my-2">
                    <label htmlFor="description" className="fw-bold">Book Description</label>
                    <textarea onChange={(event)=>setBook({...book,description:event.target.value})} className="form-control" id="description" ></textarea>
                    </div>
                    <input type="submit" value="Add Book" className="btn btn-dark mt-2" />
                </form>
        </section>
        </>
     );
}

export default Createbooks;