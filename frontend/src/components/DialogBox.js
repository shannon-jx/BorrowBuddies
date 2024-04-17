import React from "react";
import collectingItem from "../assets/json/collectingItem.json";
import { useState } from "react";

const DialogBox = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1 collectingItem={collectingItem} onContinue={handleNext} />
        );
      case 2:
        return <Step2 onContinue={handleNext} onBack={handlePrev} />;
      default:
        return <div>Unknown step</div>;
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
      <p className="text-[18px] flex justify-center mb-7 font-semibold">
        Step 2
      </p>
      <p className="pl-5 text-[14px] mb-3">Here's what you need to do:</p>

      <div className="text-[14px] pl-5 pr-5 mt-3 mb-3">
        <h2 className="font-bold">Step 2</h2>
        <p>Step 2</p>
      </div>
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
