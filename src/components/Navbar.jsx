import {Link} from "react-router";

export function Navbar() {
    return (<nav className="navbar navbar-expand-sm bg-dark navbar-dark">

        <div className="container-fluid">

            <Link className="navbar-brand" to="/">HENKITECH</Link>

            <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#collapsibleNavbar">

                <span className="navbar-toggler-icon"></span>

            </button>

            <div className="collapse navbar-collapse" id="collapsibleNavbar">

                <ul className="navbar-nav ms-auto">

                    <li className="nav-item">

                        <Link className="nav-link" to="/">Home</Link>

                    </li>

                    <li className="nav-item">

                        <Link className="nav-link" to="/about">About</Link>

                    </li>

                    <li className="nav-item">

                        <Link className="nav-link" to="/services">Services</Link>

                    </li>

                </ul>

            </div>

        </div>

    </nav>)
}