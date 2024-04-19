import React, { useState } from "react";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "../../api/axios.js";
import { useAuth } from "../../context/AuthContext.js";
import { ListingType } from "../../types/enums.ts";
import LoadingSpinner from "../Loading/Loading.js";

const OfferDialog = ({ listingId, ownerId, listingType, onClose, isOpen }) => {

    const { user } = useAuth();

    const [pricePerDay, setPricePerDay] = useState("");

    const [startDate, setStartDate] = useState("");

    const [endDate, setEndDate] = useState("");

    const [depositAmount, setDepositAmount] = useState("");

    const [isLoading, setIsLoading] = useState(false);

    const handleCancelOffer = () => {
        onClose();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        const formattedValues = {
            pricePerDay,
            startDate: new Date(startDate).toISOString(),
            endDate: (() => {
                const nextDay = new Date(endDate);
                nextDay.setUTCHours(23, 59, 59, 999);
                return nextDay.toISOString();
            })(),
            depositAmount,
        };
        try {
            const response = await axios.post('/offers', {
                listingId,
                offererId: user.id,
                offereeId: ownerId,
                lenderId: listingType === ListingType.LENDER ? ownerId : user.id,
                borrowerId: listingType === ListingType.BORROWER ? ownerId : user.id,
                ...formattedValues
            }, {
                timeout: 10000,
            });
            toast.success('Offer created successfully!');
            onClose();
        } catch (error) {
            if (error.code === 'ECONNABORTED') {
                toast.error("Request timed out. Please try again.");
            } else {
                toast.error(error.response?.data.message || 'Failed to create offer');
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            {isOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
                    <div className="w-[50%] bg-white p-6 rounded-xl shadow-lg font-poppins mx-auto">
                        <h2 className="text-lg font-semibold mb-4">
                            You're making an offer!
                        </h2>
                        {/* Add your offer form or content here */}
                        <form className="flex flex-col" onSubmit={handleSubmit}>
                            <label>
                                Price per Day:
                                <input
                                    type="number"
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline mb-4"
                                    placeholder="Enter price per day"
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
                                    min={new Date().toISOString().split('T')[0]}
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
                                    min={startDate || new Date().toISOString().split('T')[0]}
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
                                    placeholder="Enter deposit amount"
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
                                    type="submit"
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
