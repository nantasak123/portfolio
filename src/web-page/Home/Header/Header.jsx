// css file
import "./Header.css"
// component file
import NavBar from "./NavBar/NavBar";
import HeaderContain from "./HeadContair/HeaderContain";

function Header(){
    return(
        <header>
            <NavBar/>
            <HeaderContain/>
        </header>
    )
}

export default Header;