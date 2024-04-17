import CustomButton from "../../components/CustomButton";

export const BorrowerOrderDetailsActions = ({ order }) => {
    return (
        <>
            {order.orderStatus === "Confirmed" ? (
                <>
                    <CustomButton className="bg-green text-white" >
                        Ready to Collect
                    </CustomButton>
                    <div className="h-[7px]" />
                    <CustomButton className="bg-[#E74040] text-white" >
                        Cancel Order
                    </CustomButton>
                </>
            ) : order.orderStatus === "Collected" ? (
                <CustomButton className="bg-blue text-white" >
                    Ready to Return
                </CustomButton>
            ) : (
                <CustomButton className="bg-blue text-white" >
                    Write Review
                </CustomButton>
            )}   
        </>
    );
}

export const LenderOrderDetailsActions = ({ order }) => {
    return (
        <>
            {order.orderStatus === "Confirmed" ? (
                <CustomButton className="bg-red text-white" >
                    Cancel Order
                </CustomButton>
            ) : order.orderStatus === "Collected" ? (
                <div></div>
            ) : order.orderStatus === "Returned" ? (
                <>
                    <CustomButton className="bg-green text-white whitespace-nowrap" >
                        Confirm Returned
                    </CustomButton>
                    <div className="h-[7px]" />
                    <CustomButton className="bg-red text-white" >
                        Dispute
                    </CustomButton>
                </>
            ) : (
                <CustomButton className="bg-blue text-white" >
                    Write Review
                </CustomButton>
            )}   
        </>
    );
}