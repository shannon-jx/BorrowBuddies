import gucci from "../assets/images/gucci.png";
import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';

function OrderItem({ item, onItemClick }) {
    const navigate = useNavigate();
  const status = item.status;
  const statusTask = item.statusTask;

//   const handleClick = () => {
//     navigate(`/order-details/${item.id}`);
//   };

  // Status methods
  const statusStyles = (currentStatus) => {
    switch (currentStatus) {
      case "Confirmed":
        return "bg-green";
      case "Cancelled":
        return "bg-red";
      case "Completed":
        return "bg-blue";
      default:
        return "";
    }
  };

  return (
    <div className="bg-offwhite w-[85%] md:w-[70%] flex relative border">
      <div className="flex flex-row sm:flex-col my-3 md:my-5 items-center justify-center">
        <div className="flex">
          <div className="flex mr-2 ml-4 md:mr-8 md:ml-8">
            <img
              className="h-[50px] md:h-[150px]"
              src={gucci}
              alt="Gucci Bag"
            />
          </div>
          <div className="flex flex-col justify-center mr-2 md:mr-8">
            <p className="md:text-[24px] text-[10px] font-semibold text-dark-blue">
              {item.orderItem}
            </p>
            <p className="text-dark-blue md:text-[16px] text-[10px]">
              {item.loan}
            </p>
            <p className="text-dark-grey md:text-[13px] text-[8px]">
              Deposit price: {item.deposit}
            </p>
          </div>
        </div>
        <div className="flex justify-center items-center">
          <button
            className={`absolute top-3 md:top-10 right-4 md:right-11 h-5 md:h-10 ${statusStyles(
              status
            )} flex justify-center items-center md:px-3 md:text-[14px] text-[8px] whitespace-nowrap`}
            disabled
          >
            <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
              {item.status}
            </span>
          </button>
          <button
            className="absolute bottom-3 md:bottom-10 right-3 md:right-10 h-5 md:h-10 bg-turquoise rounded-md flex justify-center items-center md:px-3 text-[8px] md:text-[14px] whitespace-nowrap"
            // onClick={handleClick}
          >
            <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
              {statusTask}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderItem;