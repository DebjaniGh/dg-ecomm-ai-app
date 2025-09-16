import  {useState} from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthNavbar from '../components/AuthNavbar';

const SignupPage = () => {
    const navigate = useNavigate(); // redirect user to login/signup page
    
    /** formData holds the input data.
     * inputData is initially empty 
     * setFormData is used to update the state whenever user types in the input fields
     */
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    /** copies the existing state (formData) and updates it with user-enetered data */
    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        setFormData({ ...formData, [event.target.name]: event.target.value });
    }

    function handleSubmit(event: React.ChangeEvent<HTMLFormElement>) {
        event.preventDefault(); // prevents the default behaviour of form submission (page reload)
        console.log(formData);
        navigate("/login"); // redirect to login page after signup
    }

    return (
        <>          
        <AuthNavbar />
        <div className="auth-container">
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit} className="auth-form">
                <input 
                    type="text" 
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required 
                />

                <input 
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required 
                />

                <input 
                    type="password" 
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required 
                />
                <button type="submit">Sign Up</button>
            </form>
            <p>
                Already have an account? <Link to="/login" className="login-link">Login here</Link>
            </p>
        </div>
        </>
    )
}

export default SignupPage;