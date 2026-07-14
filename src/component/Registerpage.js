import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css"

function Registerpage() {
    const navigate = useNavigate();
    const [username ,setUsername] = useState("");
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");

    const [usernameError , setUsernameerror] = useState("");
    const [emailError,setEmailerror] = useState("");
    const [passwordError , setPassworderror] = useState("");

    const register = () =>{
        setUsernameerror("");
        setEmailerror("");
        setPassworderror("");
        let isValid = true ;
        
        if(username.trim() === ""){
            setUsernameerror("Email is Required")
            isValid = false
        }

        if(email.trim() === ""){
            setEmailerror("Email is required")
            isValid = false
        }

        if (email !=="" && !email.includes("@")){
            setEmailerror("email is invalid")
            isValid = false
        }

        if (password.trim() === ""){
            setPassworderror("Password is required")
            isValid = false
        }

        if (password !=="" && password.length < 5){
            setPassworderror("Enter valid password")
            isValid = false
        }

        if (!isValid){
            toast.error("Enter fill all required fields")
            return;
        }

        let users = JSON.parse(localStorage.getItem("users")) || [];
        let checkUser = users.find((item) => item.email === email);
        if (checkUser){
            toast.error("user alraedy exists");
            return;
        }

        users.push({
            username,
            email,
            password
        })

        localStorage.setItem("users",JSON.stringify(users));
        toast.success("Register successfully")
        setTimeout(()=>{
            navigate("/")
        },1500)
    }

    return (
        <div className='bg-white'>
            <div className='container'>
                <div className='row justify-content-center align-items-center vh-100'>
                    <div className='col-md-4'>
                        <div className='card shadow-lg border-0 rounded-0'>
                            <div className='card-body text-center p-4 bg-white'>
                                <div className='mb-3'>
                                    <img src='user.png' alt="" style={{ width: "70px" }} />

                                </div>
                                <h2 className='mb-4'>Register Page</h2>
                                <input type='text' className='form-control rounded-pill' placeholder='Enter username' value={username} onChange={(e) => setUsername(e.target.value)} />
                                {usernameError && (<small className='text-danger'>{usernameError}</small>)}

                                <input type='text' className='form-control rounded-pill mt-3' placeholder='Enter Email' value={email} onChange={(e) => setEmail(e.target.value)} />
                                {emailError && (<small className='text-danger'>{emailError}</small>)}

                                <input type='password' className='form-control rounded-pill mt-3' placeholder='Enter password' value={password} onChange={(e) => setPassword(e.target.value)} />
                                {passwordError && (<small className='text-danger'>{passwordError}</small>)}

                                <div className='mt-3'>
                                    <button className='btn btn-success px-5 rounded-pill' onClick={register}>Register</button>
                                </div>

                                <div className='mt-4 text-danger'>
                                    <p>Already Have a account</p>
                                    <p className='text-dark' onClick={() => navigate("/")}>Login</p>
                                </div>


                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastContainer position='top-right'
            autoClose={2000}/>

        </div>
    )
}

export default Registerpage