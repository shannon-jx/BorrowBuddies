import Logo from "../../assets/images/BBLogo.png";
import Background from "../../assets/images/auth_background.png";
import { FcGoogle } from "react-icons/fc";
import { IoIosArrowBack } from "react-icons/io";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Home from "../Home";


function Login({ setRegister }) {
  const { login } = useAuth();
  const [errorMessages, setErrorMessages] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const navigate = useNavigate();

  // Dummy database
  const database = [
    {
      id: 1,
      email: "email1",
      password: "pass1"
    },
    {
      id: 2,
      email: "email2",
      password: "pass2"
    }
  ];

  const errors = {
    email: "No such username found!",
    pass: "You have entered the wrong password"
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    var { email, pass } = document.forms[0];
    console.log("email : ", email.value);
    console.log("pass : ", pass.value);

    // Verify user information
    const userData = database.find((user) => user.email === email.value);
    if (userData) {
      if (userData.password !== pass.value) {
        setErrorMessages({ name: "pass", message: errors.pass });
      } else {
        setIsSubmitted(true);
        handleLogin(userData.id, email.value, pass.value)
        navigate("/home");
      }
    } else {
      setErrorMessages({ name: "email", message: errors.email });
    }
  };

  // Display error message
  const renderErrorMessage = (name) =>
    name === errorMessages.name && (
      <div className="mt-1 text-[10px] text-red">{errorMessages.message}</div>
    );

  const handleRegister = () => {
    setRegister(true);
  };

  const handleLogin = (id, email, password) => {
    login({
      id: id,
      email: email,
      password: password,
    });
  };

    return (
        <>
          <img src={Logo} className="sm: w-1/3 md:w-1/5 lg:w-1/12 pb-3" alt="Logo" /> 
          <form onSubmit={handleSubmit} className="flex flex-row justify-center items-center w-[70%] mt-5 bg-light-grey rounded-lg">
            <div className="flex flex-col w-full md:w-3/4 justify-center items-center h-[60%] rounded-lg mt-[10%] mb-[10%]">
              <h1 className="flex flex-col justify-center items-center mb-3 font-semibold text-[18px] md:text-[24px] text-dark-blue">
                Login
              </h1>
              <div className="w-[75%] mb-[2%] text-dark-blue">
                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">Email</p>
                <input
                  type="text"
                  placeholder="Email"
                  name="email" required 
                  className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]"
                />
                {renderErrorMessage("email")}
              </div>
              <div className="w-[75%] mb-[2%] text-dark-blue">
                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">Password</p>
                <input
                  type="password"
                  placeholder="Password"
                  name="pass" required
                  className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]"
                />
                {renderErrorMessage("pass")}
              </div>
              <button className="h-8 bg-dark-blue text-white w-[75%] rounded-lg text-[12px] md:text-[14px] mt-3 pt-1.5 pb-1.5 font-medium">
                <input type="submit" value="Login"/>
              </button>
              <div className="flex flex-col">
                <span className="text-[9px] md:text-[12px] mt-3 flex flex-row">
                  Don't have an account?
                  <p
                    onClick={handleRegister}
                    className="text-turquoise ml-[5px] font-semibold"
                  >
                    Sign up
                  </p>
                </span>
              </div>
              <button className="flex flex-row bg-white rounded-md mt-10 pt-1.5 pb-1.5 w-[75%] justify-center">
                <FcGoogle className="mt-[1px] mr-[7px]" />
                <p className="text-[12px] md:text-[14px] text-dark-grey font-semibold">
                  Continue with Google
                </p>
              </button>
            </div>
            <div
              className="hidden md:flex flex-initial m-[20px] md:w-[60%] lg:w-[60%] xl:w-[60%]"
              style={{ maxWidth: "1000px" }}
            >
              <img
                src={Background}
                className="rounded-lg object-cover w-full"
                alt="Background"
              />
            </div>
          </form>
        </>
    );
}

export default Login;