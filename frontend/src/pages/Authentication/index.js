import Logo from "../../assets/images/BBLogo.png";
import Background from "../../assets/images/auth_background.png";
import { FcGoogle } from "react-icons/fc";
import { IoIosArrowBack } from "react-icons/io";
import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function Authentication() {
  const [register, setRegister] = useState(false);

  const handleRegister = () => {
    setRegister(true);
  };

  return (
    <div className="bg-dark-blue flex flex-col justify-center items-center h-screen w-full font-poppins">
      {!register && (
        <Login setRegister={setRegister}/>
      )}
      {register && (
        <Register setRegister={setRegister} />
      )}
    </div>
  );
}

export default Authentication;
