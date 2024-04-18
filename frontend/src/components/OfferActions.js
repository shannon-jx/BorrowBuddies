import { useAuth } from "../context/AuthContext";

function OfferActions({ offer }) {

    const { user } = useAuth();

    return (
        <>
            {user.id === offer.offereeId && offer.offerStatus === "Pending" ? (
                <div className="flex flex-row px-5">
                    <button
                        className={`mr-2 md:mr-4 h-5 md:h-10 bg-green rounded-md flex justify-center items-center md:px-3 text-[8px] md:text-[14px] whitespace-nowrap`}
                    >
                        <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
                            Accept
                        </span>
                    </button>
                    <button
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
