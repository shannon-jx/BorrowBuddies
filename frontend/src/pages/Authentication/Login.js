import { ErrorMessage, Field, Form, Formik } from 'formik';
import React, { useState } from 'react';
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import * as Yup from 'yup';

import axios from '../../api/axios.js';
import Background from '../../assets/images/auth_background.png';
import { useAuth } from '../../context/AuthContext.js';
import LoadingSpinner from '../../components/Loading/Loading.js';

const LoginSchema = Yup.object().shape({
    email: Yup.string().email('Invalid email').required('Email is required'),
    password: Yup.string().required('Password is required'),
});


const Login = ({ setRegister }) => {

    const { login } = useAuth();

    const navigate = useNavigate();

    const [serverError, setServerError] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    const handleRegister = () => {
        setRegister(true);
    };

    const handleSubmit = async (values, { setSubmitting }) => {
        setIsLoading(true);
        try {
            const response = await axios.post('/users/login', values);
            setServerError('');
            setRegister(false);
            login(response.data);
            navigate('/');
        } catch (error) {
            console.error('Login error:', error);
            if (error.response) {
                setServerError(error.response.data.message || 'An error occurred. Please try again.');
            }
            setSubmitting(false);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <Formik
            initialValues={{
                email: '',
                password: '',
            }}
            validationSchema={LoginSchema}
            onSubmit={handleSubmit}
        >
            {({ isSubmitting }) => (
                <>
                    <Form className="flex flex-row justify-center items-center w-[70%] mt-5 bg-light-grey rounded-lg">

                        <div className="relative flex flex-col w-full md:w-3/4 justify-center items-center h-[60%] rounded-lg mt-[10%] mb-[10%]">

                            <h1 className="mb-3 font-semibold text-[18px] md:text-[24px] text-dark-blue">Login</h1>

                            {/* Email input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Email
                                </p>
                                <Field name="email" type="email" placeholder="Email" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="email" component="div" />
                                </div>
                            </div>

                            {/* Password input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Password
                                </p>
                                <Field name="password" type="password" placeholder="Password" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="password" component="div" />
                                </div>
                            </div>

                            {/* Server error message */}
                            {serverError && <div className="text-red-500 text-center w-full">{serverError}</div>}

                            {/* Login button */}
                            <button type="submit" className="bg-dark-blue text-white w-2/3 rounded-lg mt-3 px-4 py-2" disabled={isSubmitting}>
                                Login
                            </button>


                            {/* Navigation to Register page */}
                            <div className="flex flex-col">
                                <span className="text-[9px] md:text-[12px] mt-3 flex flex-row">
                                    Don't have an account?
                                    <p onClick={handleRegister} className="text-turquoise ml-[5px] font-semibold cursor-pointer">
                                        Sign up
                                    </p>
                                </span>
                            </div>

                            {/* Google login button */}
                            <button className="flex flex-row bg-white rounded-md mt-10 pt-1.5 pb-1.5 w-[75%] justify-center">
                                <FcGoogle className="mt-[1px] mr-[7px]" />
                                <p className="text-[12px] md:text-[14px] text-dark-grey font-semibold">
                                    Continue with Google
                                </p>
                            </button>

                        </div>

                        {/* Background image */}
                        <div className="hidden md:flex flex-initial m-[20px] md:w-[60%] lg:w-[60%] xl:w-[60%]" style={{ maxWidth: "1000px" }}>
                            <img
                                src={Background}
                                className="rounded-lg object-cover w-full"
                                alt="Background"
                            />
                        </div>


                    </Form >
                </>
            )}
        </Formik >
    );
};

export default Login;
