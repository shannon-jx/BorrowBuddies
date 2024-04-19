import { useCallback, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import axios from "../../api/axios.js";
import Nav from "../../components/Nav";
import OfferComponent from "../../components/OfferComponent";
import OrderComponent from "../../components/OrderComponent";
import Pagination from "../../components/Pagination";
import { useAuth } from "../../context/AuthContext";
import LoadingSpinner from "../../components/Loading/Loading.js";

function Orders() {
    const { user } = useAuth();

    const [borrowing, setBorrowing] = useState(true);

    const [lending, setLending] = useState(false);

    const [viewDialog, setViewDialog] = useState(false);

    const [selectedId, setSelectedId] = useState(null);

    const [activeTab, setActiveTab] = useState("Orders");

    const [orderList, setOrderList] = useState([]);

    const [offerList, setOfferList] = useState([]);

    const [isLoading, setIsLoading] = useState(true);

    const toggleState = (state) => {
        if (state === "borrowing") {
            setBorrowing(true);
            setLending(false);
        } else {
            setBorrowing(false);
            setLending(true);
        }
    };

    const fetchData = useCallback(async () => {
        const pathSegment = borrowing ? 'borrower' : 'lender';
        const baseEndpoint = `/users/${user.id}/${activeTab.toLowerCase()}/${pathSegment}`;
        try {
            const response = await axios.get(baseEndpoint);
            if (activeTab === "Orders") {
                setOrderList(response.data.orders);
            } else {
                setOfferList(response.data.offers);
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }, [activeTab, user.id, borrowing]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const itemsPerPage = 12;

    const [currentPage, setCurrentPage] = useState(1);

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleItemClick = (itemId) => {
        setSelectedId(itemId);
        setViewDialog(true);
    };

    const handleCloseDialog = () => {
        setViewDialog(false);
    };

    useEffect(() => {
        console.log("final borrowing: " + borrowing);
        console.log("final lending: " + lending);
    }, [borrowing, lending]);

    const toggleBorrowing = () => {
        toggleState("borrowing");
    }

    const toggleLending = () => {
        toggleState("lending");
    }

    useEffect(() => {
        if (isLoading) {
          const timeout = setTimeout(() => {
            window.location.reload();
          }, 1000);
    
          return () => clearTimeout(timeout);
        }
      }, [isLoading]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <>
            <ToastContainer position="top-right" />
            <div className="z-0 font-poppins w-full flex flex-col items-center">
                <div className="fixed top-0 left-0 w-full z-20">
                    <Nav />
                </div>
                <div className="w-[85%] md:w-[70%] flex flex-col pt-14 mt-14">
                    <p className="font-semibold lg:text-[40px] md:text-[36px] sm:text-[32px] text-dark-blue">
                        {activeTab === "Orders" ? "My Orders" : "My Offers"}
                    </p>
                    <div className="flex flex-col items-end pb-8">
                        <div className="">
                            <span className="flex flex-row items-start-2 text-[12px] md:text-[16px]">
                                <input
                                    onChange={toggleBorrowing}
                                    type="checkbox"
                                    id="borrowing"
                                    checked={borrowing}
                                    className="font-normal mr-5 text-[10px] md:text-[16px]"
                                />
                                <label className="text-dark-grey">Items I'm borrowing</label>
                            </span>
                            <span className="flex flex-row justify-start text-[12px] md:text-[16px]">
                                <input
                                    onChange={toggleLending}
                                    type="checkbox"
                                    id="lending"
                                    checked={lending}
                                    className="font-normal mr-5 text-[10px] md:text-[16px]"
                                />
                                <label className="text-dark-grey justify-start">
                                    Items I'm lending
                                </label>
                            </span>
                        </div>
                        <div className="flex mt-4 mr-auto border rounded-lg">
                            <button
                                onClick={() => setActiveTab("Orders")}
                                className={`mr-4 px-4 py-2 rounded-lg ${activeTab === "Orders" ? "bg-gray-200" : ""}`}
                            >
                                Orders
                            </button>
                            <button
                                onClick={() => setActiveTab("Offers")}
                                className={`px-4 py-2 rounded-lg ${activeTab === "Offers" ? "bg-gray-200" : ""}`}
                            >
                                Offers
                            </button>
                        </div>
                    </div>
                </div>
                {activeTab === "Orders" && (
                    <>
                        {orderList.length > 0 ? (
                            <OrderComponent
                                orderList={orderList}
                                itemsPerPage={itemsPerPage}
                                currentPage={currentPage}
                                handleItemClick={handleItemClick}
                            />
                        ) : (
                            <div className="text-center text-gray-500">No orders yet.</div>
                        )}
                    </>
                )}

                {activeTab === "Offers" && (
                    <>
                        {offerList.length > 0 ? (
                            <OfferComponent
                                offerList={offerList}
                                itemsPerPage={itemsPerPage}
                                currentPage={currentPage}
                                handleItemClick={handleItemClick}
                                fetchOffers={fetchData}
                            />
                        ) : (
                            <div className="text-center text-gray-500">No offers yet.</div>
                        )}
                    </>
                )}
                <div className="mt-4">
                    <Pagination
                        currentPage={currentPage}
                        handlePageChange={handlePageChange}
                        itemList={orderList}
                    />
                </div>
            </div>
        </>
    );
}

export default Orders;
