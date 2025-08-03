
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
const LoginForm = () => {

    const [identifier, setIdentifier] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate();

    const handleLoginForm = (e) => {
        e.preventDefault();

        const savedUser = JSON.parse(localStorage.getItem('user'));
        if(savedUser && (savedUser.name == identifier || savedUser.email == identifier) && savedUser.password == password){
            localStorage.setItem('isLoggedIn', 'true');
            alert("Login Successfully");
            navigate('/')
        }else{
             alert('Invalid credentials');
        }
    }

    return (
        <div className="card formCard">
            <form onSubmit={handleLoginForm}>
                <div className="mb-4">
                    <h2>LOGIN FORM</h2>
                </div>
                <div className="">
                    <div className="p-2">
                        <input type="text" className="form-control" required value={identifier} onChange={e => setIdentifier(e.target.value)} placeholder="Name or Email"/>
                    </div>
                    <div className="p-2">
                        <input type="password" className="form-control" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Password"/>
                    </div>
                    <div className="" style={{borderBottom:'1px dashed #f1356d',padding:"8px 8px 20px 8px",marginBottom:"20px",}}>
                        <button type="submit" className="submitBtn">Login</button>
                    </div>

                    {/* <hr /> */}

                    <Link to='/Signup' className="loginLinkStyle">I don't have account</Link>
                </div>
            </form>
        </div>
    )
}

export default LoginForm;