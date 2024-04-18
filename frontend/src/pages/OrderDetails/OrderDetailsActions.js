import CustomButton from "../../components/CustomButton";
import DialogBox2 from "../../components/DialogBox2";
import DialogBox from "../../components/DialogBox";
import React, { useState } from "react";
import ReviewDialog from "../../components/ReviewDialog";
import { OrderStatus } from "../../types/enums.ts";

export const BorrowerOrderDetailsActions = ({ order }) => {
    const [open, setOpen] = useState(false);
    const [open2, setOpen2] = useState(false);
    const [openReview, setOpenReview] = useState(false);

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
                    <CustomButton className="bg-[#E74040] text-white">
                        Cancel Order
                    </CustomButton>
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

export const LenderOrderDetailsActions = ({ order }) => {
    return (
        <>
            {order.orderStatus === OrderStatus.CONFIRMED ? (
                <CustomButton className="bg-red text-white">Cancel Order</CustomButton>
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
                <CustomButton className="bg-blue text-white">Write Review</CustomButton>
            )}
        </>
    );
};
