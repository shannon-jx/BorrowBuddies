import Logo from "../../assets/images/BBLogo.png";
import { FcGoogle } from "react-icons/fc";
import { IoIosArrowBack } from "react-icons/io";
import { useState } from "react";

function Login() {
  const [register, setRegister] = useState(false);

  const handleRegister = () => {
    setRegister(true);
  };

  const arrowIconStyle = {
    position: "absolute",
    left: "19%",
    top: "26%",
    zIndex: 10,
  };

  return (
    <div className="bg-dark-blue flex flex-col justify-center items-center h-screen w-full font-poppins">
      {!register && (
        <>
          <img src={Logo} className="w-1/3" alt="Logo" />
          <div className="flex flex-col bg-light-grey w-[80%] justify-center items-center mt-5 h-[60%] rounded-lg">
            <h1 className="flex flex-col justify-center items-center mb-3 font-semibold text-[18px] text-dark-blue">
              Login
            </h1>
            <div className="w-[75%] mb-[2%] text-dark-blue">
              <p className="text-[12px] mb-[4px] font-medium">Email</p>
              <input
                type="text"
                placeholder="Email"
                className="h-7 w-full rounded-md bg-white placeholder:: text-[10px] pl-[8px]"
              />
            </div>
            <div className="w-[75%] mb-[2%] text-dark-blue">
              <p className="text-[12px] mb-[4px] font-medium">Password</p>
              <input
                type="password"
                placeholder="Password"
                className="h-7 w-full rounded-md bg-white placeholder:: text-[10px] pl-[8px]"
              />
            </div>
            <button className="h-7 bg-dark-blue text-white w-[75%] rounded-lg text-[12px] mt-3 font-medium">
              Login
            </button>
            <div className="flex flex-col">
              <span className="text-[9px] mt-3 flex flex-row">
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
              <p className="text-[12px] text-dark-grey font-semibold">
                Continue with Google
              </p>
            </button>
          </div>
        </>
      )}
      {register && (
        <>
          <img src={Logo} className="w-1/3" alt="Logo" />
          <div className="flex flex-col bg-light-grey w-[80%] justify-center items-center mt-5 h-[65%] rounded-lg">
            <IoIosArrowBack
              style={arrowIconStyle}
              onClick={() => setRegister(false)}
            />
            <h1 className="flex flex-col justify-center items-center mb-[2%] font-semibold text-[18px] text-dark-blue">
              Register
            </h1>
            <div className="w-[75%] mb-[2%] text-dark-blue">
              <p className="text-[12px] mb-[4px] font-medium">Name</p>
              <input
                type="text"
                placeholder="Name"
                className="h-7 w-full rounded-md bg-white placeholder:: text-[10px] pl-[8px]"
              />
            </div>
            <div className="w-[75%] mb-[2%] text-dark-blue">
              <p className="text-[12px] mb-[4px] font-medium">Email</p>
              <input
                type="text"
                placeholder="Email"
                className="h-7 w-full rounded-md bg-white placeholder:: text-[10px] pl-[8px]"
              />
            </div>
            <div className="w-[75%] mb-[2%] text-dark-blue">
              <p className="text-[12px] mb-[4px] font-medium">Password</p>
              <input
                type="password"
                placeholder="Password"
                className="h-7 w-full rounded-md bg-white placeholder:: text-[10px] pl-[8px]"
              />
            </div>
            <div className="w-[75%] mb-[2%] text-dark-blue">
              <p className="text-[12px] mb-[4px] font-medium">
                Confirm Password
              </p>
              <input
                type="password-confirmation"
                placeholder="Confirm Password"
                className="h-7 w-full rounded-md bg-white placeholder:: text-[10px] pl-[8px]"
              />
            </div>
            <button className="h-7 bg-dark-blue text-white w-[75%] rounded-lg text-[12px] mt-[5%] mb-[2%] font-medium">
              Create account
            </button>
            <p
              onClick={handleRegister}
              className="text-[9px] mt-1 text-dark-blue font-semibold"
            >
              or
            </p>
            <button className="flex flex-row bg-white rounded-md mt-1 pt-1.5 pb-1.5 w-[75%] justify-center">
              <FcGoogle className="mt-[1px] mr-[7px]" />
              <p className="text-[12px] text-dark-grey font-semibold">
                Continue with Google
              </p>
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Login;
