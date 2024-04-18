import React from "react";
import { OrderStatus } from "../types/enums.ts";

const OrderStatusPill = ({ orderStatus }) => {

    const getColour = () => {
        if (orderStatus === OrderStatus.CONFIRMED) {
            return "bg-green";
        } else if (orderStatus === OrderStatus.COLLECTED) {
            return "bg-light-turquoise";
        } else if (orderStatus === OrderStatus.RETURNED) {
            return "bg-turquoise";
        } else if (orderStatus === OrderStatus.COMPLETED) {
            return "bg-blue";
        } else if (orderStatus === OrderStatus.CANCELLED) {
            return "bg-red";
        } else {
            return "bg-black";
        }
    }

    return(
        <div className={`flex items-center justify-center border w-[150px] h-[45px] text-white ${getColour()}`}>
            {orderStatus}
        </div>
    );
}

export default OrderStatusPill;