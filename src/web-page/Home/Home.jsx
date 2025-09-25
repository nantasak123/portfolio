// component file
import Header from "./Header/Header";
import Works from "./Works/Works";
import Contact from "./Contact/Contact.jsx"

function Home (){
    return(
        <div className="home">
            <Header/>
            <Works/>
            <Contact/>
        </div>
    )
}

export default Home;