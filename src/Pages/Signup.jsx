
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const Signup = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const navigate = useNavigate();

    const handleRegisterForm = (e) => {
        e.preventDefault();

        const user = {name, email, password};
        localStorage.setItem('user',JSON.stringify(user));
        alert('Registered Successfully');
        navigate('/LoginPage');
    }


    return (
        <div className="card formCard">
            <form onSubmit={handleRegisterForm}>

                <div className="mb-4">
                    <h2>Registration Form</h2>
                </div>
                <div className="">
                    <div className="p-2">
                        <input type="text" className="form-control" required value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
                    </div>
                    <div className="p-2">
                        <input type="email" className="form-control" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
                    </div>
                    <div className="p-2">
                        <input type="password" className="form-control" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
                    </div>
                    <div className="p-2">
                        <input type="password" className="form-control" required value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} placeholder="Confirm Password" />
                    </div>
                    <div className="" style={{borderBottom:'1px dashed #f1356d',padding:"8px 8px 20px 8px",marginBottom:"20px",}}>
                        <button type="submit" className="submitBtn">Login</button>
                    </div>

                    <Link to='/LoginPage' className="loginLinkStyle">I already have an account</Link>
                </div>
            </form>
        </div>
    )
}
export default Signup;