import { useEffect,useRef,useState } from "react";

function Contact() {
    const url = "http://localhost:3000/books"
    const [userID,setuserID]=useState(1)
    const [theme,setTheme]=useState('light')
    const textinputref = useRef(null)


    useEffect(()=>{
            document.body.className=theme;
            fetch(`http://localhost:3000/books/${userID}`)
            .then(res=>res.json())
            .then(data=>console.log(data))        
    },[userID])

    useEffect(()=>{
            document.body.className=theme;       
    },[theme])

    useEffect(()=>{
       textinputref.current.focus();
       textinputref.current.style.color="red";
       textinputref.current.style.backgroundColor="blackn ";
    },[])

    return ( 
        <>
           <div className="container my-5">
             <input type="text" ref={textinputref}/>
             <button onClick={()=>setTheme(theme === "light" ? "dark" : "light")}>
                Toggle Theme
            </button>
            <button onClick={()=>setuserID(userID+1)}>Increment UserID</button>
            <button onClick={()=>setuserID(userID-1)}>Decrement UserID</button>
            
            <h1>User ID : {userID}</h1>
           </div>
        </>
     );
}

export default Contact;