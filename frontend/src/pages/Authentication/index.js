import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function Authentication() {

  const [register, setRegister] = useState(false);

  return (
    <div className="bg-dark-blue flex flex-col h-full w-full font-poppins">
      <div className="mt-10 mb-10 flex flex-col justify-center items-center ">
        {!register && (
          <Login setRegister={setRegister} />
        )}
        {register && (
          <Register setRegister={setRegister} />
        )}
      </div>
    </div>
  );
}

export default Authentication;
