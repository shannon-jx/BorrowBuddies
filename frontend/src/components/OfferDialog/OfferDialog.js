import React, { useState } from "react";

const OfferDialog = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [pricePerDay, setPricePerDay] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [depositAmount, setDepositAmount] = useState("");

  const openDialog = () => {
    setIsOpen(true);
  };

  const closeDialog = () => {
    setIsOpen(false);
    onClose(); // Call the onClose callback when dialog is closed
  };

  const handleConfirmOffer = () => {
    // Validate form inputs
    if (!pricePerDay || !startDate || !endDate || !depositAmount) {
      alert("Please fill in all required fields.");
      return;
    }

    const rentalDuration = `${startDate} to ${endDate}`;

    // Calculate total amount to hold
    const totalPrice = pricePerDay * calculateNumberOfDays(startDate, endDate);
    const offerSummary = {
      pricePerDay: pricePerDay,
      rentalDuration: rentalDuration + " days",
      depositAmount: depositAmount,
      amountOnHold: totalPrice,
    };

    // Logic to confirm the offer (e.g., send offer data to backend)
    console.log("Offer confirmed:", offerSummary);

    // Close the dialog after confirming the offer
    onClose();
  };

  const handleCancelOffer = () => {
    // Logic to cancel the offer (if needed)
    console.log("Offer canceled");

    // Close the dialog
    onClose();
  };

  const calculateNumberOfDays = (start, end) => {
    // Calculate the number of days between start and end date (assuming they are in YYYY-MM-DD format)
    const startDate = new Date(start);
    const endDate = new Date(end);
    const timeDifference = endDate.getTime() - startDate.getTime();
    const numberOfDays = timeDifference / (1000 * 3600 * 24); // Milliseconds to days
    return numberOfDays;
  };

  return (
    <>
      {(
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
          <div className="w-[50%] bg-white p-6 rounded-xl shadow-lg font-poppins mx-auto">
            <h2 className="text-lg font-semibold mb-4">
              You're making an offer!
            </h2>
            {/* Add your offer form or content here */}
            <form className="flex flex-col">
              <label>
                Price per Day:
                <input
                  type="number"
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-4"
                  value={pricePerDay}
                  onChange={(e) => setPricePerDay(e.target.value)}
                  required
                />
              </label>
              <label>
                Start Date:
                <input
                  type="date"
                  value={startDate}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-4"
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </label>
              <label>
                End Date:
                <input
                  type="date"
                  value={endDate}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-4"
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </label>
              <label>
                Deposit Amount:
                <input
                  type="number"
                  value={depositAmount}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  onChange={(e) => setDepositAmount(e.target.value)}
                  required
                />
              </label>

              <div className="flex flex-row justify-center pt-10 text-[12px]">
                <button
                  onClick={handleCancelOffer}
                  className="bg-white shadow px-3 py-2 rounded-md ml-2 mr-2"
                >
                  Cancel
                </button>
                <button
                  
                  className="bg-black text-white shadow px-5 py-2 rounded-md ml-2 mr-2"
                >
                  Confirm Offer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default OfferDialog;
