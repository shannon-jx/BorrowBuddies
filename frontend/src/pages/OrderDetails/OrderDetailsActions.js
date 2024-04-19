import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "../../api/axios.js";
import CustomButton from "../../components/CustomButton";
import CollectionDialog from "../../components/CollectionDialog.js";
import ReturnDialog from "../../components/ReturnDialog.js";
import { OrderStatus } from "../../types/enums.ts";

export const BorrowerOrderDetailsActions = ({ order, fetchOrderData }) => {

    const [showCollectionDialog, setShowCollectionDialog] = useState(false);

    const [showReturnDialog, setShowReturnDialog] = useState(false);

    const handleCancelOrder = async () => {
        try {
            await axios.delete(`/orders/${order.id}`);
            toast.success("Order cancelled!");
            fetchOrderData();
        } catch (error) {
            console.log("Failed to cancel order:", error);
            toast.error(error.response.data.message || "Failed to cancel order");
        }
    };

    const toggleCollectionDialog = () => setShowCollectionDialog(!showCollectionDialog);

    const toggleReturnDialog = () => setShowReturnDialog(!showReturnDialog);

    return (
        <>
            {showCollectionDialog && (
                <CollectionDialog orderId={order.id} onClose={toggleCollectionDialog} fetchOrderData={fetchOrderData} />
            )}
            {showReturnDialog && (
                <ReturnDialog orderId={order.id} onClose={toggleReturnDialog} fetchOrderData={fetchOrderData} />
            )}
            {order.orderStatus === OrderStatus.CONFIRMED ? (
                <>
                    <div onClick={toggleCollectionDialog}>
                        <CustomButton className="bg-green text-white">
                            Ready to Collect
                        </CustomButton>
                    </div>
                    <div className="h-[7px]" />
                    <div onClick={handleCancelOrder}>
                        <CustomButton className="bg-[#E74040] text-white">
                            Cancel Order
                        </CustomButton>
                    </div>
                </>
            ) : order.orderStatus === OrderStatus.COLLECTED ? (
                <div onClick={toggleReturnDialog}>
                    <CustomButton className="bg-blue text-white">
                        Ready to Return
                    </CustomButton>
                </div>
            ) : (
                <></>
            )}
        </>
    );
};

export const LenderOrderDetailsActions = ({ order, fetchOrderData }) => {

    const handleCancelOrder = async () => {
        try {
            await axios.delete(`/orders/${order.id}`);
            toast.success("Order cancelled!");
            fetchOrderData();
        } catch (error) {
            console.log("Failed to cancel order:", error);
            toast.error(error.response.data.message || "Failed to cancel order");
        }
    };

    const handleConfirmReturnedOrder = async () => {
        try {
            await axios.put(`/orders/${order.id}`, {
                orderStatus: OrderStatus.COMPLETED,
            });
            fetchOrderData();
        } catch (error) {
            console.error("Failed to update order status:", error);
            toast.error(error.response.data.message || "Failed to update order status");
        }
    };

    return (
        <>
            {order.orderStatus === OrderStatus.CONFIRMED ? (
                <div onClick={handleCancelOrder}>
                    <CustomButton className="bg-red text-white">
                        Cancel Order
                    </CustomButton>
                </div>
            ) : order.orderStatus === OrderStatus.COLLECTED ? (
                <div></div>
            ) : order.orderStatus === OrderStatus.RETURNED ? (
                <>
                    <div onClick={handleConfirmReturnedOrder}>
                        <CustomButton className="bg-green text-white whitespace-nowrap">
                            Confirm Returned
                        </CustomButton>
                    </div>
                    <div className="h-[7px]" />
                    <CustomButton className="bg-red text-white">Dispute</CustomButton>
                </>
            ) : (
                <div></div>
            )}
        </>
    );
};
