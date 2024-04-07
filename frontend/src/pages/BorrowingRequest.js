import { IoImagesOutline } from "react-icons/io5";
import { useState, useEffect, useCallback, useRef } from "react";
import meetupOptions from "../data/sgLocations.json";
import Slider from "../components/MultiRangeSlider";
import Nav from "../components/Nav";

function BorrowingRequest() {
  // State changes
  const [pickupInfo, setPickupInfo] = useState(false);
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [productTitle, setProductTitle] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [images, setImages] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100 });
  // Other hooks
  const fileInputRef = useRef();

  const handleRangeChange = useCallback((range) => {
    setPriceRange(range);
  }, []); 

  const handleButtonClick = (condition) => {
    setSelectedConditions((prev) => {
      if (prev.includes(condition)) {
        return prev.filter((c) => c !== condition);
      } else {
        return [...prev, condition];
      }
    });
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
      pickupInfo,
      pickupLocation,
      images,
      selectedConditions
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
            What are you borrowing?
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
                placeholder="Enter product title"
                className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                onChange={(e) => setProductTitle(e.target.value)}
              />
              <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                Product Description
              </p>
              <textarea
                id="product-description"
                placeholder="Write a product description here..."
                className="sm:ml-7 sm:mr-7 ml-4 mr-4 h-24 w-[90%] rounded-md bg-white text-[10px] p-2 border border-gray-200 resize-none"
                onChange={(e) => setProductDescription(e.target.value)}
              />
              <div className="flex flex-col">
                <div className="flex flex-row">
                  <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                    Loan Price
                  </p>
                  <p className="p-7 pb-2 z-10 font-poppins text-mid-grey font-semibold text-[14px]">
                    ${priceRange.min} - ${priceRange.max}
                  </p>
                </div>
                <Slider min={0} max={100} onChange={handleRangeChange} />
              </div>
              <p className="p-7 pb-2 z-10 font-poppins font-semibold text-[14px]">
                Condition
              </p>
              <div className="sm:ml-7 sm:mr-7 sm:h-7 ml-4 mr-4 h-7 w-[90%] mb-7">
                <button
                  className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${
                    selectedConditions.includes("Brand new")
                      ? "border-blue-500"
                      : "border-gray-200"
                  }`}
                  onClick={() => handleButtonClick("Brand new")}
                >
                  Brand new
                </button>
                <button
                  className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${
                    selectedConditions.includes("Like new")
                      ? "border-blue-500"
                      : "border-gray-200"
                  }`}
                  onClick={() => handleButtonClick("Like new")}
                >
                  Like new
                </button>
                <button
                  className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${
                    selectedConditions.includes("Lightly used")
                      ? "border-blue-500"
                      : "border-gray-200"
                  }`}
                  onClick={() => handleButtonClick("Lightly used")}
                >
                  Lightly used
                </button>
                <button
                  className={`text-[10px] sm:p-2 sm:mr-3 p-1.5 mr-1 bg-white rounded-md border ${
                    selectedConditions.includes("Well used")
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
                Collection Options
              </p>
              <div className="flex flex-col sm:pl-7 pl-6 font-poppins mb-7">
                <select
                  name="Select pickup location"
                  className="mr-7 h-7 w-[90%] rounded-md bg-white placeholder:: text-[10px] pl-[8px] bg-white border border-gray-200"
                  onChange={(e) => setPickupLocation(e.target.value)}
                >
                  {meetupOptions.map((station, index) => (
                    <option key={index} value={station["Station"]}>
                      {station["Station Name"]}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="w-full flex justify-end pt-7">
              <button
                type="submit"
                className="font-medium font-poppins bg-light-blue rounded-md text-white text-[12px] p-1 pl-2 pr-2 sm:w-[25%] w-[50%]"
              >
                Confirm Listing
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
    </>
  );
}

export default BorrowingRequest;
