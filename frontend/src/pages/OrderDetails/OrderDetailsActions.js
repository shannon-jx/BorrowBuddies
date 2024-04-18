import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "../../api/axios.js";
import CustomButton from "../../components/CustomButton";
import DialogBox from "../../components/DialogBox";
import DialogBox2 from "../../components/DialogBox2";
import ReviewDialog from "../../components/ReviewDialog";
import { OrderStatus } from "../../types/enums.ts";
import { useNavigate } from "react-router-dom";

export const BorrowerOrderDetailsActions = ({ order, fetchOrderData }) => {

    const [open, setOpen] = useState(false);
    const [open2, setOpen2] = useState(false);
    const [openReview, setOpenReview] = useState(false);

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

    const handleClickToOpen = () => {
        setOpen(true);
    };

    const handleToClose = () => {
        setOpen(false);
    };

    const handleClickToOpen2 = () => {
        setOpen2(true);
    };

    const handleToClose2 = () => {
        setOpen2(false);
    };

    const handleClickToOpenReview = () => {
        setOpenReview(true);
    }

    const handleToCloseReview = () => {
        setOpenReview(false);
    }

    return (
        <>
            {open && <DialogBox open={open} onClose={handleToClose} />}
            {open2 && <DialogBox2 open={open2} onClose={handleToClose2} />}
            {openReview && <ReviewDialog open={openReview} onClose={handleToCloseReview} />}
            {order.orderStatus === OrderStatus.CONFIRMED ? (
                <>
                    <CustomButton className="bg-green text-white" onClick={handleClickToOpen}>
                        Ready to Collect
                    </CustomButton>
                    <div className="h-[7px]" />
                    <div onClick={handleCancelOrder}>
                        <CustomButton className="bg-[#E74040] text-white">
                            Cancel Order
                        </CustomButton>
                    </div>
                </>
            ) : order.orderStatus === OrderStatus.COLLECTED ? (
                <CustomButton className="bg-blue text-white" onClick={handleClickToOpen2}>
                    Ready to Return
                </CustomButton>

            ) : (
                <CustomButton className="bg-blue text-white" onClick={handleClickToOpenReview}>Write Review</CustomButton>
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
                    <CustomButton className="bg-green text-white whitespace-nowrap">
                        Confirm Returned
                    </CustomButton>
                    <div className="h-[7px]" />
                    <CustomButton className="bg-red text-white">Dispute</CustomButton>
                </>
            ) : (
                <div></div>
            )}
        </>
    );
};
