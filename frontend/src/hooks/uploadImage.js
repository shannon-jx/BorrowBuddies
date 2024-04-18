import React, { useRef, useState } from 'react';
import { IoImagesOutline } from 'react-icons/io5';

const UploadImage = () => {
    const fileInputRef = useRef();
    const [images, setImages] = useState([]);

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

    return (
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
                            <IoImagesOutline className="z-10" color="#23A6F0" size={"3rem"} />
                            <span className="relative z-12 pt-2 flex flex-row text-[12px] font-poppins">
                                Drop your images here, or
                                <p className="font-semibold text-light-blue">&nbsp;Browse</p>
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
        </div>
    );
};

export default UploadImage;