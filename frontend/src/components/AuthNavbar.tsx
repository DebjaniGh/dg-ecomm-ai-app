import {Link} from "react-router-dom";

const AuthNavbar = () => {
    return (
        <nav className="auth-navbar">
            <div className="auth-logo">LOGO</div>
            <div>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/signup" className="nav-link">Sign Up</Link>
            </div>
        </nav>
    )
}

export default AuthNavbar;