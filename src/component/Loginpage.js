import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

function Loginpage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailerror] = useState("");
  const [passwordError, setPassworderror] = useState("");
  
  const login = ()=>{
    setEmailerror("");
    setPassworderror("");
    let isValid = true;

    if (email.trim() === ""){
      setEmailerror("Email is required ")
      isValid = false;
    }

    if (password.trim() === ""){
      setPassworderror("password is required")
      isValid = false;
    }

    if(!email.includes("@")){
      setEmailerror("enter valid email")
    }

    let users = JSON.parse(localStorage.getItem("users"))
    let checkUser = users.find((items) => items.email === email && items.password === password);

    if (checkUser){
      toast.success("Login Successfully")
      localStorage.setItem("isLogin",true)
      setTimeout(()=>{
        navigate("/adduser")
      },1500) 
    }else {
      toast.error("Invalid email or password")
    }
  }


  return (
    <div className="bg-white">
      <div className="container">
        <div className="row justify-content-center align-items-center vh-100">

          <div className="col-md-4">

            <div className="card shadow-lg border-0 rounded-0">

              <div className="card-body text-center p-4 bg-white">

                <div className="mb-3">
                  <img
                    src="user.jpeg"
                    alt=""
                    style={{ width: "70px" }}
                  />
                </div>

                <h2 className="mb-4">Login Page</h2>


                <input type="email" className="form-control rounded-pill mt-3" placeholder="Enter Email" value={email} onChange={(e) => setEmail(e.target.value)} />

                {emailError && (
                  <small className="text-danger">
                    {emailError}
                  </small>
                )}

                <input type="password" className="form-control rounded-pill mt-3" placeholder="Enter Password" value={password} onChange={(e) => setPassword(e.target.value)} />

                {passwordError && (
                  <small className="text-danger">
                    {passwordError}
                  </small>
                )}

                <div className="mt-4">

                  <button className="btn btn-success px-5 rounded-pill" onClick={login}>
                    Login
                  </button>

                </div>

                <div className="mt-4 text-danger">

                  <p>Don't have an account?</p>

                  <p className="text-dark" style={{ cursor: "pointer" }} onClick={() => navigate("/login")}>
                    Register
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      <ToastContainer
        position="top-right"
        autoClose={2000}
      // theme="colored"
      />

    </div>
  );
}


export default Loginpage