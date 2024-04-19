import { ErrorMessage, Field, Form, Formik } from 'formik';
import React, { useState } from 'react';
import { IoIosArrowBack } from "react-icons/io";
import * as Yup from 'yup';

import axios from '../../api/axios.js';
import Background from '../../assets/images/auth_background.png';
import LoadingSpinner from '../../components/Loading/Loading.js';
import { Gender } from '../../types/enums.ts';

const RegistrationSchema = Yup.object().shape({
    username: Yup.string().min(3).max(30).required('Username is required'),
    firstName: Yup.string().required('First name is required'),
    lastName: Yup.string().required('Last name is required'),
    email: Yup.string().email('Invalid email').required('Email is required'),
    gender: Yup.string().required('Gender is required'),
    contactNumber: Yup.string().required('Contact number is required'),
    birthday: Yup.date().required('Birthday is required'),
    password: Yup.string().min(6, 'Password must be at least 6 characters long').required('Password is required'),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Confirm password is required'),
});

const formatGenderOption = (genderKey) => {
    return genderKey.split('_')
        .map(word => word.charAt(0) + word.slice(1).toLowerCase())
        .join(' ');
};

const Register = ({ setRegister }) => {

    const [serverError, setServerError] = useState('');

    const [isLoading, setIsLoading] = useState(false);

    const genderOptions = Object.values(Gender).map(gender => (
        <option key={gender} value={gender}>
            {formatGenderOption(gender)}
        </option>
    ));

    const handleSubmit = async (values, { setSubmitting }) => {
        setServerError('');
        setIsLoading(true);
        try {
            const formattedValues = {
                ...values,
                birthday: values.birthday ? new Date(values.birthday).toISOString() : ''
            };
            const response = await axios.post('/users', formattedValues);
            console.log('Server Response:', response);
            setRegister(false);
        } catch (error) {
            console.error('Error data:', error);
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
                username: '',
                firstName: '',
                lastName: '',
                email: '',
                password: '',
                confirmPassword: '',
                gender: '',
                contactNumber: '',
                birthday: '',
            }}
            validationSchema={RegistrationSchema}
            onSubmit={handleSubmit}
        >
            {({ errors, touched, isSubmitting }) => (
                <>
                    <Form className="flex flex-row justify-center items-center w-[70%] mt-5 bg-light-grey rounded-lg">

                        <div className="relative flex flex-col w-full md:w-3/4 justify-center items-center h-[60%] rounded-lg mt-[10%] mb-[10%]">

                            {/* Navigate back arrow */}
                            <IoIosArrowBack
                                className="absolute -top-12 md:-top-20 left-5 z-10 text-[15px] md:text-[20px] cursor-pointer"
                                onClick={() => setRegister(false)}
                            />
                            <h1 className="mb-3 font-semibold text-[18px] md:text-[24px] text-dark-blue">Register</h1>

                            {/* Username input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Username
                                </p>
                                <Field name="username" type="text" placeholder="Username" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="username" component="div" />
                                </div>
                            </div>

                            {/* First Name input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    First Name
                                </p>
                                <Field name="firstName" type="text" placeholder="First Name" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="firstName" component="div" />
                                </div>
                            </div>

                            {/* Last Name input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Last Name
                                </p>
                                <Field name="lastName" type="text" placeholder="Last Name" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="lastName" component="div" />
                                </div>
                            </div>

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

                            {/* Gender dropdown */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Gender
                                </p>
                                <Field as="select" name="gender" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]">
                                    <option value="">Select Gender</option>
                                    {genderOptions}
                                </Field>
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="gender" component="div" />
                                </div>
                            </div>

                            {/* Contact Number input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Contact Number
                                </p>
                                <Field name="contactNumber" type="text" placeholder="Contact Number" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="contactNumber" component="div" />
                                </div>
                            </div>

                            {/* Birthday input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Birthday
                                </p>
                                <Field name="birthday" type="date" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="birthday" component="div" />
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

                            {/* Confirm Password input field */}
                            <div className="w-[75%] mb-[2%] text-dark-blue">
                                <p className="text-[12px] md:text-[14px] mb-[4px] font-medium">
                                    Confirm Password
                                </p>
                                <Field name="confirmPassword" type="password" placeholder="Confirm Password" className="h-8 w-full rounded-md bg-white placeholder:: text-[10px] md:text-[12px] pl-[8px]" />
                                <div className="text-red-500 text-xs mt-1 ml-2">
                                    <ErrorMessage name="confirmPassword" component="div" />
                                </div>
                            </div>

                            {/* Server error message */}
                            {serverError && <div className="text-red-500 text-center w-full">{serverError}</div>}

                            {/* Create account button */}
                            <button type="submit" className="bg-dark-blue text-white rounded-lg mt-3 px-4 py-2">
                                Create account
                            </button>

                        </div>

                        {/* Background image */}
                        <div className="md:flex flex-initial mr-[40px] md:w-[60%] lg:w-[60%] xl:w-[60%]" style={{ maxWidth: "1000px" }}>
                            <img
                                src={Background}
                                className="rounded-lg object-cover w-full"
                                alt="Background"
                            />
                        </div>

                    </Form>
                </>
            )}
        </Formik>
    );
}

export default Register;