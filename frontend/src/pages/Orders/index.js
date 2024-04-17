import Nav from "../../components/Nav";
import gucci from "../../assets/images/gucci.png";
import { useEffect, useState } from "react";
import Pagination from "../../components/Pagination";
import OrderComponent from "../../components/OrderComponent";
import DialogBox from "../../components/DialogBox";
import OfferComponent from "../../components/OfferComponent";

function Orders() {
  const [borrowing, setBorrowing] = useState(true);
  const [lending, setLending] = useState(false);
  const [status, setStatus] = useState("Cancelled");
  const [statusTask, setStatusTask] = useState("");
  const [viewDialog, setViewDialog] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [activeTab, setActiveTab] = useState("Orders"); 

  const orderList = [
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 2,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Cancelled",
      statusTask: "View Details",
    },
    {
      id: 3,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Completed",
      statusTask: "View Details",
    },
    {
      id: 4,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 5,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Gucci MATELASSÉ Shoulder Bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Hi bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
    {
      id: 1,
      orderItem: "Hi bag",
      deposit: "$300",
      loan: "$20/day",
      status: "Confirmed",
      statusTask: "View Details",
    },
  ];

  const offerList = [
    {
      id: 1,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Pending",
      offeree: {
        id: 1
      }
    },
    {
      id: 2,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Accepted",
      offeree: {
        id: 2
      }
    },
    {
      id: 3,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Rejected",
      offeree: {
        id: 3
      }
    },
    {
      id: 4,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Withdrawn",
      offeree: {
        id: 1
      }
    },
    {
      id: 5,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Blocked",
      offeree: {
        id: 2
      }
    },
    {
      id: 1,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Pending",
      offeree: {
        id: 1
      }
    },
    {
      id: 2,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Pending",
      offeree: {
        id: 2
      }
    },
    {
      id: 3,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Pending",
      offeree: {
        id: 1
      }
    },
    {
      id: 4,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Pending",
      offeree: {
        id: 1
      }
    },
    {
      id: 5,
      listing: {
        itemName: "Gucci MATELASSÉ Shoulder Bag",
        depositAmount: "$300",
        pricePerDay: "$20/day",
        images: [
          gucci,
          "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp"
        ],
      },
      offerStatus: "Pending",
      offeree: {
        id: 2
      }
    }
  ]

  // Pagination
  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const handlePageChange = (page) => {
    setCurrentPage(page);
  }; 
  
  // Set selected item
  const handleItemClick = (itemId) => {
    setSelectedId(itemId);
    setViewDialog(true); // Show the dialog when an item is clicked
  };

  const handleCloseDialog = () => {
    setViewDialog(false); // Hide the dialog
  };

  // Intention methods
  function toggleIntention() {
    console.log("initial borrowing: " + borrowing);
    console.log("initial lending: " + lending);
    setBorrowing(!borrowing);
    setLending(!lending);
  }

  useEffect(() => {
    console.log("final borrowing: " + borrowing);
    console.log("final lending: " + lending);
  }, [borrowing, lending]);

  const checkStatusTask = (currentStatus) => {
    switch (currentStatus) {
      case "Confirmed":
        return "View Details";
      case "Cancelled":
        return "View Details";
      case "Completed":
        return "Leave a Review";
      default:
        return "";
    }
  };

  useEffect(() => {
    setStatusTask(checkStatusTask(status));
  }, [status]);

  return (
    <div className="z-0 font-poppins w-full flex flex-col items-center">
    <div className="fixed top-0 left-0 w-full z-20">
      <Nav />
    </div>
      {viewDialog && (
        <DialogBox 
          id={selectedId} 
          onClose={handleCloseDialog} 
        />
      )}
      <div className="w-[85%] md:w-[70%] flex flex-col pt-14 mt-14">
        <p className="font-semibold lg:text-[40px] md:text-[36px] sm:text-[32px] text-dark-blue">
          My Orders
        </p>
        <div className="flex flex-col items-end pb-8">
          <div className="">
            <span className="flex flex-row items-start-2 text-[12px] md:text-[16px]">
              <input
                onChange={toggleIntention}
                type="checkbox"
                id="borrowing"
                checked={borrowing}
                className="font-normal mr-5 text-[10px] md:text-[16px]"
              />
              <label className="text-dark-grey">Items I'm borrowing</label>
            </span>
            <span className="flex flex-row justify-start text-[12px] md:text-[16px]">
              <input
                onChange={toggleIntention}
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
              className={`mr-4 px-4 py-2 rounded-lg ${
                activeTab === "Orders" ? "bg-gray-200" : ""
              }`}
            >
              Orders
            </button>
            <button
              onClick={() => setActiveTab("Offers")}
              className={`px-4 py-2 rounded-lg ${
                activeTab === "Offers" ? "bg-gray-200" : ""
              }`}
            >
              Offers
            </button>
          </div>
        </div>
      </div>
      {activeTab === "Orders" && (
        <OrderComponent 
          orderList={orderList}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          handleItemClick={handleItemClick} />
      )}
      {activeTab === "Offers" && (
        <OfferComponent 
          orderList={offerList}
          itemsPerPage={itemsPerPage}
          currentPage={currentPage}
          handleItemClick={handleItemClick} />
      )}
      <Pagination
        currentPage={currentPage}
        handlePageChange={handlePageChange}
        itemList={orderList}
      />
    </div>
  );
}

export default Orders;
