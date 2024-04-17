import React from "react";
import collectingItem from "../assets/json/collectingItem.json";
import { useState } from "react";
import UploadImage from "../hooks/uploadImage";

const DialogBox = ({ onClose }) => {
    const [currentStep, setCurrentStep] = useState(1);

    const handleNext = () => {
        setCurrentStep((prevStep) => prevStep + 1);
    };

    const handlePrev = () => {
        setCurrentStep((prevStep) => prevStep - 1);
    };

    const handleDone = () => {
        onClose();
    }

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <Step1 collectingItem={collectingItem} onContinue={handleNext} />
                );
            //take photo
            case 2:
                return <Step2 onContinue={handleNext} onBack={handlePrev} />;

            case 3:
                return <Step3 onDone={handleDone} onBack={handlePrev} />;

            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
            <div className="w-[50%] bg-white p-6 rounded-xl shadow-lg font-poppins mx-auto">
                <button onClick={onClose}>Close</button>
                {renderStep()}
            </div>
        </div>
    );
};

export default DialogBox;

function Step1({ collectingItem, onContinue, onCancel }) {
    return (

        <div>

            <p className="text-[18px] flex justify-center mb-7 font-semibold">
                Collecting Item
            </p>
            <p className="pl-5 text-[14px] mb-3">Here's what you need to do:</p>

            {collectingItem.steps.map((step, index) => (
                <div className="text-[14px] pl-5 pr-5 mt-3 mb-3" key={index}>
                    <h2 className="font-bold">{step.header}</h2>
                    <p>{step.text}</p>
                </div>
            ))}
            <div className="flex flex-row justify-center pt-10 text-[12px]">
                <button
                    onClick={onCancel}
                    className="bg-white shadow px-3 py-2 rounded-md ml-2 mr-2"
                >
                    Cancel
                </button>
                <button
                    onClick={onContinue}
                    className="bg-blue shadow px-5 py-2 rounded-md ml-2 mr-2"
                >
                    Next
                </button>
            </div>
        </div>
    );
}

function Step2({ onContinue, onBack }) {
    return (
        <div>
            <UploadImage />
            <div className="flex flex-row justify-center pt-10 text-[12px]">
                <button
                    onClick={onBack}
                    className="bg-white shadow px-3 py-2 rounded-md ml-2 mr-2"
                >
                    Back
                </button>
                <button
                    onClick={onContinue}
                    className="bg-blue shadow px-5 py-2 rounded-md ml-2 mr-2"
                >
                    Next
                </button>
            </div>
        </div>
    );
}

function Step3({ onDone, onBack }) {
    return (

        <div>

            <p className="text-[18px] flex justify-center mb-7 font-semibold">
                Liability for Damages
            </p>
            <p className="pl-5 text-[14px] mb-3">You will be prompted to upload similar condition photos of the item after its use, before returning it to the lender.</p>
            <p className="pl-5 text-[14px] mb-3 font-bold">Please be aware that you are liable for any damages incurred to the item during the borrowing period.</p>
            <p className="pl-5 text-[14px] mb-3">In the event of damage, the compensation amount will be assessed and deducted from the deposit you provided.</p>
            <p className="pl-5 text-[14px] mb-3">By following these steps, you contribute to a trustworthy and community-focused sharing experience.</p>
            <p className="pl-5 text-[14px] mb-3">Thank you for being a responsible member of BorrowBuddies.</p>

            <div className="flex flex-row justify-center pt-10 text-[12px]">
                <button
                    onClick={onBack}
                    className="bg-white shadow px-3 py-2 rounded-md ml-2 mr-2"
                >
                    Back
                </button>
                <button
                    onClick={onDone}
                    className="bg-black text-white shadow px-5 py-2 rounded-md ml-2 mr-2"
                >
                    Done
                </button>
            </div>
        </div>
    );
}