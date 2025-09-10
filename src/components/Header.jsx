

import { Link } from "react-router-dom";


function Header (props) {
    return(

        <header>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/About">About</Link>
                    </li>
                    <li>
                        <Link to="/Contact">Contact</Link>
                    </li>
                    <li>
                        <Link to="/Services">Services</Link>
                    </li>
                </ul>
            </nav>

            <h1>{props.text}</h1>
        </header>

    )
}

export default Header