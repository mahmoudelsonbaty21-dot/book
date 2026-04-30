import {Routes,Route} from 'react-router-dom';
import Navbar from "./components/shared/navbar";
import Footer from "./components/shared/footer";
import Home from "./components/pages/home";
import Contact from "./components/pages/contact";
import Createbooks from "./components/pages/Createbooks";
import Books from "./components/pages/Books";
import Details from "./components/pages/details";
import Notmatch from "./components/errors/notmatch";
import Edit from './components/pages/Edit';

function App() {
  return ( 
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />}/>
      <Route path="/books" element={<Books />}/>
      <Route path="/contact" element={<Contact />}/>
      <Route path="/createbooks" element={<Createbooks />}/>
      <Route path="/books/:id" element={<Details/>}/>
      <Route path="/books/edit/:id" element={<Edit/>}/>
      <Route path="*" element={<Notmatch />}/>
    </Routes>
    <Footer />
    </>
   );
}

export default App;