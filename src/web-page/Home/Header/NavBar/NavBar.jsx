// package file
import { Link } from "react-router-dom";
// css file
import "./NavBar.css"
// component
function NavBar(){
    return(
        <div className="nav-bar">
            <div className="nav-bar-list">
                <a href="#mini-project" className="nav-link">Mini Project</a>
                <a href="#contact" className="nav-link">Contact</a>
            </div>
        </div>
    )
}

export default NavBar;