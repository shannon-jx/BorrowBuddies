import { Field, Form, Formik } from "formik";
import { useEffect, useRef, useState } from "react";
import { IoImagesOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import axios from "../api/axios.js";
import LoadingSpinner from "../components/Loading/Loading.js";
import Nav from "../components/Nav";
import { useAuth } from "../context/AuthContext.js";
import { geolocatorService } from "../hooks/geolocatorService";
import { ListingType, ProductCategory } from "../types/enums.ts";

const LenderRequestSchema = Yup.object().shape({
    itemName: Yup.string().required("Product title is required"),
    description: Yup.string().required("Product description is required"),
    pricePerDay: Yup.number().positive().required("Loan price is required"),
    depositAmount: Yup.number().positive().required("Deposit amount is required"),
    productCategory: Yup.string().required("productCategory is required"),
    condition: Yup.string().required("A condition must be selected"),
    postalCode: Yup.string().required("Postal code is required"),
});

function LenderRequest({ existingData = null }) {

    const { user } = useAuth();

    const navigate = useNavigate();

    const fileInputRef = useRef();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const initialValues = {
        itemName: existingData?.itemName || "",
        description: existingData?.description || "",
        pricePerDay: existingData?.pricePerDay || "",
        depositAmount: existingData?.depositPrice || "",
        productCategory: existingData?.productCategory || "",
        condition: existingData?.condition || "",
        postalCode: existingData?.postalCode || "",
        images: existingData?.images || [],
        imagePreviews: [],
    };

    const productCategoryOptions = Object.values(ProductCategory).map(
        (category) => ({
            value: category,
            label: revertCategoryFormat(category),
        })
    );

    function revertCategoryFormat(formattedCategory) {
        if (formattedCategory && formattedCategory !== "") {
            const stringWithSpaces = formattedCategory.replace(/_/g, " ");
            const originalCategory = stringWithSpaces
                .toLowerCase()
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

            return originalCategory;
        }
        return "";
    }

    const [coordinates, setCoordinates] = useState("");

    const handleSubmit = async (values, actions) => {
        console.log("Form values on submit:", values);
        actions.setSubmitting(true);
        setIsLoading(true);
        try {
            const response = await axios.post("/listings", {
                userId: user.id,
                listingType: ListingType.LENDER,
                ...values,
            }, {
                timeout: 10000,
            });
            console.log("Form submitted successfully:", response.data);
            const listingId = response.data.listing.id;
            if (values.images.length > 0) {
                await uploadImages(listingId, values.images);
            }
            toast.success("Listing created successfully!");
            navigate(`/user/${user.id}`);
        } catch (error) {
            console.error("Failed to process form:", error);
            if (error.code === 'ECONNABORTED') {
                toast.error("Submission timed out. Please try again.");
            } else {
                const errorMessage = error.response?.data.message || "An error occurred while submitting your form.";
                toast.error(errorMessage);
                actions.setErrors({ submit: errorMessage });
            }
        } finally {
            setIsLoading(false);
            actions.setSubmitting(false);
        }
    };

    const uploadImages = async (listingId, images) => {
        for (let image of images) {
            const formData = new FormData();
            formData.append("image", image);
            try {
                await axios.post(`/images/listings/${listingId}`, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }, {
                    timeout: 10000,
                });
                console.log("Image uploaded successfully");
            } catch (error) {
                console.error("Failed to upload image:", error);
            }
        }
    };

    useEffect(() => {
        return () => {
            setIsLoading(false);
            setIsSubmitting(false);
        };
    }, []);

    const handleFileChange = (setFieldValue, values) => (event) => {
        const files = Array.from(event.target.files);
        const existingFiles = values.images || [];
        const existingImagePreviews = values.imagePreviews || [];
        if (files.length + existingFiles.length > 5) {
            toast.error("You can only upload up to 5 images.");
            return;
        }
        const newFiles = [...existingFiles, ...files];
        const newImageUrls = files.map(file => URL.createObjectURL(file));
        const newImagePreviews = [...existingImagePreviews, ...newImageUrls];
        setFieldValue("images", newFiles);
        setFieldValue("imagePreviews", newImagePreviews);
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <>
            <div className="fixed z-20">
                <Nav />
            </div>
            <div className="w-full relative flex flex-col items-center pt-20 pb-14">
                <ToastContainer position="top-right" />
                <Formik
                    initialValues={initialValues}
                    validationSchema={LenderRequestSchema}
                    onSubmit={handleSubmit}
                >
                    {({
                        setFieldValue,
                        values,
                        errors,
                        touched,
                        isValid,
                        isSubmitting,
                    }) => (
                        <Form className="w-full">
                            <div className="self-start pt-10">
                                <p className="ml-20 font-poppins font-semibold lg:text-[30px] md:text-[26px] sm:text-[24px] text-dark-blue">
                                    {existingData
                                        ? "Edit Your Lender Listing"
                                        : "What are you lending?"}
                                </p>
                            </div>
                            <div className="flex md:flex-row flex-col justify-center">
                                <div className="pt-7 md:mr-10 sm:mr-5 flex flex-col relative items-center">
                                    <div className="relative bg-white border border-gray-200 rounded-lg shadow-custom items-center justify-center w-full sm:w-[527px] h-[367px]">
                                        <p className="sm:p-7 p-5 z-10 font-poppins font-semibold text-[16px]">
                                            Upload photos
                                        </p>
                                        <div
                                            className="sm:ml-7 ml-4 flex flex-col justify-center items-center absolute border-dashed border border-gray-300 rounded-md w-[90%] h-[70%]"
                                            onClick={() => fileInputRef.current.click()}
                                        >
                                            <input
                                                type="file"
                                                multiple
                                                accept="image/*"
                                                ref={fileInputRef}
                                                onChange={(e) => handleFileChange(setFieldValue, values)(e)}
                                                className="hidden"
                                            />
                                            {values.imagePreviews.length === 0 ? (
                                                <>
                                                    <IoImagesOutline
                                                        className="z-10"
                                                        color="#23A6F0"
                                                        size="3rem"
                                                    />
                                                    <span className="relative z-12 pt-2 flex flex-row text-[12px] font-poppins">
                                                        Drop your images here, or{" "}
                                                        <p className="font-semibold text-light-blue">
                                                            {" "}
                                                            &nbsp;Browse
                                                        </p>
                                                    </span>
                                                    <div className="relative pt-1 text-[10px] text-gray-400 font-poppins">
                                                        Up to 5 photos
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="flex flex-row flex-wrap mt-5 justify-center items-center sm:w-[527px] w-[360px]">
                                                    {values.imagePreviews.map((image, index) => (
                                                        <img key={index} src={image} alt={`Uploaded ${index + 1}`} className="w-20 h-20 mr-2 mb-2" />
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex flex-row flex-wrap mt-5 justify-center items-center sm:w-[527px] w-[360px]">
                                    </div>

                                </div>
                                <div className="pt-7 flex flex-col relative items-center">
                                    <div className="relative bg-white border border-gray-200 rounded-lg shadow-custom items-center justify-center w-full sm:w-[527px] w-[360px] mb-10">
                                        <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                            Product Title
                                        </p>
                                        <Field
                                            name="itemName"
                                            type="text"
                                            placeholder="Enter product title"
                                            className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                                        />
                                        {errors.itemName && touched.itemName && (
                                            <div className="ml-7 mt-2 text-red-500 text-xs">
                                                * {errors.itemName}.
                                            </div>
                                        )}

                                        <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                            Product Description
                                        </p>
                                        <Field
                                            name="description"
                                            as="textarea"
                                            placeholder="Write a product description here..."
                                            className="sm:ml-7 sm:mr-7 ml-4 mr-4 h-24 w-[90%] rounded-md bg-white text-[10px] p-2 border border-gray-200 resize-none"
                                        />
                                        {errors.description && touched.description && (
                                            <div className="ml-7 mt-2 text-red-500 text-xs">
                                                * {errors.description}.
                                            </div>
                                        )}

                                        <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                            Loan Price
                                        </p>
                                        <Field
                                            name="pricePerDay"
                                            type="number"
                                            placeholder="Enter loan price for daily rates"
                                            className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                                            step="0.01"
                                        />
                                        {errors.pricePerDay && touched.pricePerDay && (
                                            <div className="ml-7 mt-2 text-red-500 text-xs">
                                                * {errors.pricePerDay}.
                                            </div>
                                        )}

                                        <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                            Deposit Amount
                                        </p>
                                        <Field
                                            name="depositAmount"
                                            type="number"
                                            placeholder="Enter deposit amount for the product"
                                            className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                                            step="0.01"
                                        />
                                        {errors.depositAmount && touched.depositAmount && (
                                            <div className="ml-7 mt-2 text-red-500 text-xs">
                                                * {errors.depositAmount}.
                                            </div>
                                        )}

                                        <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                            Product Category
                                        </p>
                                        <Field
                                            as="select"
                                            name="productCategory"
                                            className="pl-2 ml-7 mr-7 h-7 w-[90%] rounded-md bg-white text-[10px] bg-white border border-gray-200"
                                        >
                                            <option value="">Select a category...</option>
                                            {productCategoryOptions.map((category) => (
                                                <option key={category.value} value={category.value}>
                                                    {category.label}
                                                </option>
                                            ))}
                                        </Field>

                                        <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                            Condition
                                        </p>
                                        <div className="flex flex-wrap ml-7 mr-7 justify-center">
                                            {[
                                                "Brand new",
                                                "Like new",
                                                "Lightly used",
                                                "Well used",
                                            ].map((condition) => (
                                                <label
                                                    key={condition}
                                                    className="flex items-center mr-2"
                                                >
                                                    <Field
                                                        type="radio"
                                                        name="condition"
                                                        value={condition}
                                                    />
                                                    <span className="ml-2 text-[10px]">{condition}</span>
                                                </label>
                                            ))}
                                        </div>

                                        <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                            Collection Location
                                        </p>
                                        <div className="flex items-center">
                                            <Field
                                                name="postalCode"
                                                type="text"
                                                placeholder="Enter Postal Code"
                                                className="items-center w-[90%] ml-7 h-7 rounded-md border border-gray-200 p-2 text-[10px] mb-3"
                                            />

                                            <button
                                                type="button"
                                                className="flex items-center text-xs bg-black text-white shadow px-5 py-2 rounded-md ml-2 mr-2 mb-3"
                                                onClick={async () => {
                                                    try {
                                                        const coords =
                                                            await geolocatorService.getCoordinatesByPostalCode(
                                                                values.postalCode
                                                            );
                                                        console.log(coords);
                                                        setCoordinates(
                                                            coords.latitude + ", " + coords.longitude
                                                        );
                                                    } catch (error) {
                                                        setCoordinates(
                                                            "Unable to fetch coordinates for the postal code provided"
                                                        );
                                                    }
                                                }}
                                            >
                                                Search
                                            </button>
                                        </div>
                                        {errors.postalCode && touched.postalCode && (
                                            <div className="ml-7 text-red-500 text-xs mb-1">
                                                * {errors.postalCode}.
                                            </div>
                                        )}
                                        {coordinates !== "" && (
                                            <p className="ml-7 text-red-500 text-xs mb-1">
                                                * Coordinates: {coordinates}
                                            </p>
                                        )}
                                    </div>

                                    <div className="w-full flex justify-end">
                                        <button
                                            type="submit"
                                            disabled={!isValid || isSubmitting}
                                            className="font-medium font-poppins bg-blue rounded-md text-white text-s p-2 px-8 cursor-pointer"
                                        >
                                            {existingData ? "Confirm Changes" : "Create Listing"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div >
        </>
    );
}

export default LenderRequest;
