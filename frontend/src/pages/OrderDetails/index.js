import React, { useEffect, useState } from "react";
import Nav from "../../components/Nav";
import Card from "../../components/Card";
import OrderStatusPill from "../../components/OrderStatusPill";
import CustomButton from "../../components/CustomButton";
import personImage from '../../assets/images/person.jpg';
import chatIcon from '../../assets/images/chat.png';
import arrowIcon from '../../assets/images/right-arrow.png';
import { BorrowerOrderDetailsActions, LenderOrderDetailsActions } from "./OrderDetailsActions";


const OrderDetails = () => {
    const user = {
        id: 1,
        username: "john_doe",
        email: "john.doe@example.com",
        password: "password123",
        firstName: "John",
        lastName: "Doe",
        gender: "MALE",
        defaultPostalCode: 123456,
        profileDescription: "Hello, I'm John!",
        isBanned: false,
        createdAt: "2024-03-01T00:00:00Z",
        updatedAt: "2024-03-01T00:00:00Z",
    };

    const order = {
        orderStatus: "Confirmed",
        collectionPhoto: null,
        returnPhoto: null,
        listingId: 1,
        offerId: 1,
        lenderId: 1,
        borrowerId: 2,
        createdAt: "2024-03-10T00:00:00Z",
        updatedAt: "2024-03-10T00:00:00Z",
        listing: {
            itemName: "Listing 1",
            description: "Description of Listing 1",
            condition: "NEW", // use enum?
            images: [
                "https://media.gucci.com/style/DarkGray_Center_0_0_490x490/1659974403/443496_DTDIT_1000_001_066_0000_Light.jpg"
            ]
        },
        offer: {
            startDate: "2024-03-01T00:00:00Z",
            endDate: "2024-03-10T00:00:00Z",
            pricePerDay: 50.0,
            depositAmount: 100.0,
            offerStatus: "ACTIVE",
            listingId: 1,
            lenderId: 1,
            borrowerId: 2,
            createdAt: "2024-03-01T00:00:00Z",
            updatedAt: "2024-03-01T00:00:00Z",
            
        
        }
    };

    return (
        <div>
        <div className="flex flex-col overflow-y-auto">
            <div className="sticky top-0 z-50">
            <Nav />
            </div>
        </div>

        <div className="flex flex-col items-center justify-center w-full">
            <div className="text-[30px] font-bold text-[#141416] mt-[100px]">
            Order Details
            </div>

            <div className="mx-[10px] p-[10px] w-full">
                <p className="text-[20px] font-bold">Order #93823234</p>
                <Card>
                    <div className="flex flex-row">
                        <img src={order.listing.images[0]} alt="Product" width={150} height={150} className="px-[10px]"/>
                        <div className="flex-col grow">
                            <OrderStatusPill order={order}/>
                            <div className="text-[20px] font-medium">{order.listing.itemName}</div>
                            <div className="text-[14px] font-medium">Description</div>
                            <div className="text-[12px]">{order.listing.description}</div>
                        </div>
                        <div className="flex flex-col justify-center">
                            {user.id === order.lenderId ?
                                <LenderOrderDetailsActions order={order} /> :
                                <BorrowerOrderDetailsActions order={order} />
                            }
                        </div>
                    </div>
                </Card>
                <div className="h-[10px]" />
                <p className="text-[20px] font-bold">Lender Details</p>
                <Card>
                    <div className="flex flex-row items-center">
                        <img src={personImage} alt="Person" width={50} height={50} className="rounded-full mx-[10px]" />
                        <div className="flex flex-col grow">
                            <span>{user.firstName} {user.lastName}</span>
                            <span>@{user.username}</span>
                        </div>
                        {(order.orderStatus === "Completed" || order.orderStatus === "Cancelled") &&
                            <CustomButton className="bg-turquoise text-white h-[35px] flex justify-center items-center mx-[5px]" >
                                Review User
                            </CustomButton>
                        }
                        <CustomButton className="bg-[#F3F3F3] text-[#252B42] border border-[#252B42] h-[35px] flex flex-row justify-center items-center mx-[5px]" >
                            <img src={chatIcon} alt="Chat Icon" width={14} height={8} />
                            <span className="pl-[5px] pt-[2px]">Chat</span>
                        </CustomButton>
                        <CustomButton className="bg-[#252B42] text-white h-[35px] flex flex-row justify-center items-center mx-[5px]" >
                            <span className="pl-[5px] pt-[2px]">View Profile</span>
                            <img src={arrowIcon} alt="Arrow Icon" width={14} height={8} className="pl-[5px]" />
                        </CustomButton>
                    </div>
                </Card>
                <div className="h-[10px]" />
                <p className="text-[20px] font-bold">Offer Summary</p>
                <Card>
                    <div className="flex flex-row items-center justify-between">
                        <div className="flex flex-col text-[#737373]">
                            <div>
                                <span>Price per Day: </span>
                                <span className="font-bold">$20{}</span>
                            </div>
                            <div>
                                <span>Start Date: </span>
                                <span className="font-bold">{}12 May 2024</span>
                            </div>
                            <div>
                                <span>End Date: </span>
                                <span className="font-bold">{}24 May 2024</span>
                            </div>
                            <div>
                                <span>Deposit Amount: </span>
                                <span className="font-bold">$300{}</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-[#737373]">Pay upon collection:</span>
                            <span className="text-[#23856D] font-bold text-[20px]">$600{}</span>
                            <span className="text-[#737373]">Amount on Hold:</span>
                            <span className="text-[#E77C40] font-bold">$300{}</span>
                        </div>
                        <CustomButton className="bg-white text-[#1B4B66] border-[2px] border-[#1B4B66] rounded-[10px] h-[35px]" >
                            Print Receipt
                        </CustomButton>
                    </div>
                </Card>
            </div>  
        </div>
        </div>
    );
};

export default OrderDetails;
