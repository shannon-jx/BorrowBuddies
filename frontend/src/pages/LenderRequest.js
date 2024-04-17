import { useRef, useState } from "react";
import { IoImagesOutline } from "react-icons/io5";

import Nav from "../components/Nav";
import categories from "../data/category.json";
import { geolocatorService } from "../hooks/geolocatorService";

function LenderRequest({ existingData = null }) {
    // State changes
    const [selectedConditions, setSelectedConditions] = useState(
        existingData ? existingData.selectedConditions : []
    );
    const [productTitle, setProductTitle] = useState(
        existingData ? existingData.productTitle : ""
    );
    const [productDescription, setProductDescription] = useState(
        existingData ? existingData.productDescription : ""
    );
    const [category, setCategory] = useState(
        existingData ? existingData.category : ""
    );
    const [images, setImages] = useState(existingData ? existingData.images : []);
    const [loanPrice, setLoanPrice] = useState(
        existingData ? existingData.loanPrice : ""
    );
    const [depositPrice, setDepositPrice] = useState(
        existingData ? existingData.depositPrice : ""
    );
    const [query, setQuery] = useState(existingData ? existingData.query : "");
    const [coordinates, setCoordinates] = useState(
        existingData ? existingData.coordinates : null
    );
    const [error, setError] = useState("");
    const componentTypeSubmit = existingData ? "Confirm Changes" : "Create Listing";
    const listingType = existingData ? "Edit Your Lend Listing" : "What are you lending?";


    // Other hooks
    const fileInputRef = useRef();

    const handleButtonClick = (condition) => {
        setSelectedConditions((prev) => {
            if (prev.includes(condition)) {
                return prev.filter((c) => c !== condition);
            } else {
                return [...prev, condition];
            }
        });
    };

    const handleSubmitSearch = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const coords = await geolocatorService.getCoordinatesByPostalCode(query);
            setCoordinates(coords);
            console.log(coords);
        } catch (error) {
            setError(error.message);
            setCoordinates(null);
        }
    };

    // Uploading Files
    const handleFiles = (event) => {
        const files = event.target.files;
        if (files) {
            let newImages = Array.from(files).map((file) =>
                URL.createObjectURL(file)
            );
            const spaceAvailable = 5 - images.length;
            if (spaceAvailable <= 0) {
                alert("You can upload a maximum of 5 photos.");
                return;
            }

            if (newImages.length > spaceAvailable) {
                newImages = newImages.slice(0, spaceAvailable);
                alert(`Only ${spaceAvailable} more photo(s) can be uploaded.`);
            }
            setImages([...images, ...newImages]);
        }
    };

    // Submit information
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({
            productTitle,
            productDescription,
            category,
            images,
            selectedConditions,
            query,
            coordinates,
            loanPrice,
            depositPrice,
        });
    };

    return (
        <>
            <div className="fixed z-20">
                <Nav />
            </div>
            <div className="w-full relative flex flex-col items-center pt-20 pb-14">
                <form onSubmit={handleSubmit}>
                    <div className="self-start pt-10">
                        <p className="font-poppins font-semibold lg:text-[30px] md:text-[26px] sm:text-[24px] text-dark-blue">
                            {listingType}
                        </p>
                    </div>
                    <div className="flex md:flex-row flex-col justify-center">
                        <div className="pt-7 md:mr-10 sm:mr-5 flex flex-col relative items-center">
                            <div className="relative bg-white border border-gray-200 rounded-lg shadow-custom items-center justify-center w-full sm:w-[527px] w-[360px] h-[367px]">
                                <p className="sm:p-7 p-5 z-10 font-poppins font-semibold text-[16px]">
                                    Upload photos
                                </p>
                                <div
                                    className="sm:ml-7 ml-4 flex justify-center items-center absolute border-dashed border border-gray-300 rounded-md w-[90%] h-[70%]"
                                    onClick={() => fileInputRef.current.click()}
                                >
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        ref={fileInputRef}
                                        onChange={handleFiles}
                                        className="hidden"
                                    />
                                    <div className="relative flex flex-col items-center">
                                        <IoImagesOutline
                                            className="z-10"
                                            color="#23A6F0"
                                            size={"3rem"}
                                        />
                                        <span className="relative z-12 pt-2 flex flex-row text-[12px] font-poppins">
                                            Drop your images here, or
                                            <p className="font-semibold text-light-blue">
                                                &nbsp;Browse
                                            </p>
                                        </span>
                                        <div className="relative pt-1 text-[10px] text-gray-400 font-poppins">
                                            Up to 5 photos
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-row flex-wrap mt-5 justify-center items-center sm:w-[527px] w-[360px]">
                                {images.map((image, index) => (
                                    <img
                                        key={index}
                                        src={image}
                                        alt={`Uploaded ${index + 1}`}
                                        className="w-24 h-24 mr-2 mb-2"
                                    />
                                ))}
                            </div>
                        </div>
                        <div className="pt-7 flex flex-col relative items-center">
                            <div className="w-full sm:w-[527px] w-[360px] mb-10 relative bg-white border border-gray-200 rounded-lg shadow-custom items-center justify-center">
                                <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                    Product Title
                                </p>
                                <input
                                    type="text"
                                    value={productTitle}
                                    placeholder="Enter product title"
                                    className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                                    onChange={(e) => setProductTitle(e.target.value)}
                                />
                                <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                    Product Description
                                </p>
                                <textarea
                                    id="product-description"
                                    value={productDescription}
                                    placeholder="Write a product description here..."
                                    className="sm:ml-7 sm:mr-7 ml-4 mr-4 h-24 w-[90%] rounded-md bg-white text-[10px] p-2 border border-gray-200 resize-none"
                                    onChange={(e) => setProductDescription(e.target.value)}
                                />
                                <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                    Loan Price
                                </p>
                                <input
                                    type="number"
                                    value={loanPrice}
                                    placeholder="Enter loan price for daily rates"
                                    className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                                    onChange={(e) => setLoanPrice(e.target.value)}
                                    step="0.01"
                                />
                                <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                    Deposit Price
                                </p>
                                <input
                                    type="number"
                                    value={depositPrice}
                                    placeholder="Enter deposit price for daily rates"
                                    className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                                    onChange={(e) => setDepositPrice(e.target.value)}
                                    step="0.01"
                                />
                                <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                    Category
                                </p>
                                <div className="flex flex-col sm:pl-7 pl-6 font-poppins mb-7">
                                    <select
                                        name="Select category"
                                        value={category}
                                        className="mr-7 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                                        onChange={(e) => setCategory(e.target.value)}
                                    >
                                        {categories.map((category, index) => (
                                            <option key={index} value={category["ProductCategory"]}>
                                                {category["CategoryName"]}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <p className="px-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                    Condition
                                </p>
                                <div className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] mb-7">
                                    <button
                                        className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${selectedConditions.includes("Brand new")
                                            ? "border-blue-500"
                                            : "border-gray-200"
                                            }`}
                                        onClick={() => handleButtonClick("Brand new")}
                                    >
                                        Brand new
                                    </button>
                                    <button
                                        className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${selectedConditions.includes("Like new")
                                            ? "border-blue-500"
                                            : "border-gray-200"
                                            }`}
                                        onClick={() => handleButtonClick("Like new")}
                                    >
                                        Like new
                                    </button>
                                    <button
                                        className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${selectedConditions.includes("Lightly used")
                                            ? "border-blue-500"
                                            : "border-gray-200"
                                            }`}
                                        onClick={() => handleButtonClick("Lightly used")}
                                    >
                                        Lightly used
                                    </button>
                                    <button
                                        className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${selectedConditions.includes("Well used")
                                            ? "border-blue-500"
                                            : "border-gray-200"
                                            }`}
                                        onClick={() => handleButtonClick("Well used")}
                                    >
                                        Well used
                                    </button>
                                </div>
                            </div>
                            <div className="w-full sm:w-[527px] w-[360px] relative bg-white border border-gray-200 rounded-lg shadow-custom">
                                <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                                    Collection Location
                                </p>
                                <div className="flex flex-col items-center">
                                    <input
                                        type="text"
                                        placeholder="Enter Postal Code"
                                        className="w-[90%] h-7 rounded-md border border-gray-200 p-2 text-[10px] mb-3"
                                        value={query}
                                        onChange={(e) => setQuery(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        onClick={handleSubmitSearch}
                                        className="w-[90%] h-7 bg-light-blue text-white rounded-md text-[10px] p-2 mb-3"
                                    >
                                        Search
                                    </button>
                                    {error && (
                                        <p className="text-red-500 text-[10px] mt-2">{error}</p>
                                    )}
                                    {coordinates && (
                                        <p className="text-turquoise text-[10px] mt-2 mb-4">
                                            Latitude: {coordinates.latitude}, Longitude:{" "}
                                            {coordinates.longitude}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="w-full flex justify-end pt-7">
                                <button
                                    type="submit"
                                    className="font-medium font-poppins bg-blue rounded-md text-white text-[12px] p-1 pl-2 pr-2 sm:w-[25%] w-[50%]"
                                >
                                    {componentTypeSubmit}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}

export default LenderRequest;
