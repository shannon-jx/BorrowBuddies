import { useAuth } from "../context/AuthContext";
import { OfferStatus } from "../types/enums.ts";
import axios from  "../api/axios.js";
import { toast } from "react-toastify";

function OfferActions({ offer, fetchOffers }) {
    
    const { user } = useAuth();

    const handleAccept = async () => {
        try {
            await axios.put(`/offers/${offer.id}`, {
                offerStatus: 'ACCEPTED'
            });
            fetchOffers();
            toast.success('Offer accepted!');
        } catch (error) {
            console.error('Error accepting the offer:', error);
        }
    };

    const handleReject = async () => {
        try {
            await axios.put(`/offers/${offer.id}`, {
                offerStatus: 'REJECTED'
            });
            fetchOffers();
            toast.error('Offer rejected!');
        } catch (error) {
            console.error('Error rejecting the offer:', error);
        }
    };

    return (
        <>
            {user.id === offer.offereeId && offer.offerStatus === OfferStatus.PENDING ? (
                <div className="flex flex-row px-5">
                    <button
                        onClick={handleAccept}
                        className={`mr-2 md:mr-4 h-5 md:h-10 bg-green rounded-md flex justify-center items-center md:px-3 text-[8px] md:text-[14px] whitespace-nowrap`}
                    >
                        <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
                            Accept
                        </span>
                    </button>
                    <button
                        onClick={handleReject}
                        className={`h-5 md:h-10 bg-red rounded-md flex justify-center items-center md:px-3 text-[8px] md:text-[14px] whitespace-nowrap`}
                    >
                        <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
                            Reject
                        </span>
                    </button>
                </div>
            ) : (
                <div></div>
            )}
        </>
    );
}

export default OfferActions;
