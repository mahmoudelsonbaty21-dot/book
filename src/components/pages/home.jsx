import {Link} from 'react-router-dom'
function Home() {
    return ( 
        <>
        <header className="text-center">
            <h1>Welcome to react</h1>
            <Link to="/books">show books</Link>
        </header>
        </>
     );
}

export default Home;