import { Button } from "bootstrap";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        alert('Logged out successfully')
        navigate('/LoginPage')
    }

    const isLoggedIn = localStorage.getItem('isLoggedIn')

    return  (
        <nav className="navbar">
            <Link to="/"><h1>The Blog</h1></Link>

            <div className="links nav-links">
                {!isLoggedIn && <Link to="/Signup">Signup</Link>}
                {!isLoggedIn && <Link to="/LoginPage">Login</Link>}
                {isLoggedIn && <Link to="/">Home</Link>}
                {isLoggedIn && <Link to="/CreateBlogPage">New Blog</Link>}
                
                {isLoggedIn && <button onClick={handleLogout} className="submitBtn">Logout</button>}
            </div>
        </nav>
    );
} 

export default Navbar;