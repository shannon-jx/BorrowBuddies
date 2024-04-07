import Logo from "../../assets/images/BBLogo.png";
import Background from "../../assets/images/auth_background.png";
import { FcGoogle } from "react-icons/fc";
import { IoIosArrowBack } from "react-icons/io";
import { useState } from "react";

function Register({ setRegister }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: "",
      }));
    }
  };

  const handleRegister = () => {
    setRegister(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log("Form Data:", formData);
      setRegister(false);
    }
  };
  const validateForm = () => {
    let isValid = true;
    let errors = {};

    if (!formData.name.trim()) {
      isValid = false;
      errors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      isValid = false;
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      isValid = false;
      errors.email = "Email is invalid";
    }

    if (!formData.password) {
      isValid = false;
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      isValid = false;
      errors.password = "Password must be at least 6 characters long";
    } else {
      if (formData.password !== formData.confirmPassword) {
        isValid = false;
        errors.confirmPassword = "Passwords do not match";
      }
    }

    setErrors(errors);
    console.log("form data: ", formData);
    if (!isValid) {
      console.log("errors: ", errors);
    } else {
      setRegister(false);
    }
  };

  return (
    <>
      <img
        src={Logo}
        className="sm: w-1/3 md:w-1/5 lg:w-1/12  pb-3"
        alt="Logo"
      />
      <form
        onSubmit={handleSubmit}
        className="flex flex-row justify-center items-center w-[70%] mt-5 bg-light-grey rounded-lg"
      >
        <div className="relative flex flex-col w-full md:w-3/4 justify-center items-center h-[60%] rounded-lg mt-[10%] mb-[10%]">
          <IoIosArrowBack
            className="absolute -top-12 md:-top-20 left-5 z-10 text-[15px] md:text-[20px]"
            onClick={() => setRegister(false)}
          />
          <h1 className="flex flex-col justify-center items-center mb-3 font-semibold text-[18px] md:text-[24px] text-dark-blue">
            Register
          </h1>

          <div className="w-[75%] mb-[2%] text-dark-blue">
            <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
              Name
            </p>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]"
            />
            {errors.name && (
              <div className="text-red1-500 text-xs">{errors.name}</div>
            )}
          </div>
          <div className="w-[75%] mb-[2%] text-dark-blue">
            <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
              Email
            </p>
            <input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]"
            />
            {errors.email && (
              <div className="mt-1 text-[10px] text-red">{errors.email}</div>
            )}
          </div>
          <div className="w-[75%] mb-[2%] text-dark-blue">
            <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
              Password
            </p>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
              className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]"
            />
            {errors.password && (
              <div className="mt-1 text-[10px] text-red1">
                {errors.password}
              </div>
            )}
          </div>
          <div className="w-[75%] mb-[2%] text-dark-blue">
            <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
              Confirm Password
            </p>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              required
              className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]"
            />
            {errors.confirmPassword && (
              <div className="mt-1 text-[10px] text-red1">
                {errors.confirmPassword}
              </div>
            )}
          </div>
          <button
            type="submit"
            className="h-8 bg-dark-blue text-white w-[75%] rounded-lg text-[12px] md:text-[13px] mt-3 pt-1.5 pb-1.5 font-medium"
          >
            Create account
          </button>

          <p
            onClick={handleRegister}
            className="text-[10px] md:text-[12px] mt-1 text-dark-blue font-semibold"
          >
            or
          </p>
          <button className="flex flex-row bg-white rounded-md mt-1 pt-1.5 pb-1.5 w-[75%] justify-center">
            <FcGoogle className="mt-[1px] mr-[7px]" />
            <p className="text-[12px] md:text-[13px] text-dark-grey font-semibold">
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

export default Register;
