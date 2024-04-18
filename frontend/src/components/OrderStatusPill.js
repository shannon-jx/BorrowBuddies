import React from "react";

const OrderStatusPill = ({ order }) => { // to continue after integration
    const getColour = () => {
        if (order.orderStatus === "Confirmed") {
            return "bg-green";
        } else if (order.orderStatus === "Collected") {
            return "bg-light-turquoise";
        } else if (order.orderStatus === "Returned") {
            return "bg-turquoise";
        } else if (order.orderStatus === "Completed") {
            return "bg-blue";
        } else if (order.orderStatus === "Cancelled") {
            return "bg-red";
        } else {
            return "bg-black";
        }
    }

    return(
        <div className={`flex items-center justify-center border w-[150px] h-[45px] text-white ${getColour()}`}>
            {order.orderStatus}
        </div>
    );
}

export default OrderStatusPill;