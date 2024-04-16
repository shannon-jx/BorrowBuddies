import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Logo from '../../assets/images/BBLogo.png';
import Login from "./Login";
import Register from "./Register";

function Authentication() {

    const navigate = useNavigate();

    const [register, setRegister] = useState(false);

    return (
        <div className="bg-dark-blue flex flex-col h-full w-full font-poppins">
            <div className="mt-10 mb-10 flex flex-col justify-center items-center ">
                
                {/* BorrowBuddies Logo - navigates to Home */}
                <img
                    src={Logo}
                    className="sm:w-1/3 md:w-1/5 lg:w-1/12 pb-3 cursor-pointer"
                    alt="Logo"
                    onClick={() => navigate('/home')}
                />
                
                {/* Login Component */}
                {!register && (
                    <Login setRegister={setRegister} />
                )}
                
                {/* Register Component */}
                {register && (
                    <Register setRegister={setRegister} />
                )}

            </div>
        </div>
    );
}

export default Authentication;
