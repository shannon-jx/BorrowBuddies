import Logo from "../../assets/images/BBLogo.png";
import Background from "../../assets/images/auth_background.png";
import { FcGoogle } from "react-icons/fc";
import { IoIosArrowBack } from "react-icons/io";
import { useState } from "react";

function Login() {
  const [register, setRegister] = useState(false);

  const handleRegister = () => {
    setRegister(true);
  };

  return (
    <div className="bg-dark-blue flex flex-col justify-center items-center h-screen w-full font-poppins">
      {!register && (
        <>
          <img src={Logo} className="sm: w-1/3 md:w-1/5 lg:w-1/12 pb-3" alt="Logo" /> 
          <div className="flex flex-row justify-center items-center w-[70%] mt-5 bg-light-grey rounded-lg">
            <div className="flex flex-col w-full md:w-3/4 justify-center items-center h-[60%] rounded-lg mt-[10%] mb-[10%]">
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
              <button className="h-7 bg-dark-blue text-white w-[75%] rounded-lg text-[12px] mt-3 pt-1.5 pb-1.5 font-medium">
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
          </div>
        </>
      )}
      {register && (
        <>
          <img src={Logo} className="sm: w-1/3 md:w-1/5 lg:w-1/12  pb-3" alt="Logo" /> 
          <div className="flex flex-row justify-center items-center w-[70%] mt-5 bg-light-grey rounded-lg">
            <div className="relative flex flex-col w-full md:w-3/4 justify-center items-center h-[60%] rounded-lg mt-[10%] mb-[10%]">
            <IoIosArrowBack
                className="absolute -top-12 md:-top-20 left-5 z-10 text-[15px] md:text-[20px]"
                onClick={() => setRegister(false)}
            />
              <h1 className="flex flex-col justify-center items-center mb-3 font-semibold text-[18px] text-dark-blue">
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
              <button className="h-7 bg-dark-blue text-white w-[75%] rounded-lg text-[12px] mt-3 pt-1.5 pb-1.5 font-medium">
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
          </div>
        </>
      )}
    </div>
  );
}

export default Login;
